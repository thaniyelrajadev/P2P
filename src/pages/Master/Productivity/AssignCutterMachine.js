import React, { useState, useMemo } from "react";
import {
  FaCheckCircle, FaArrowRight, FaLock, FaLockOpen,
  FaPrint, FaBookOpen, FaArrowLeft, FaBarcode,
  FaMapMarkerAlt, FaIndustry
} from "react-icons/fa";
import classes from "./AssignCutterMachine.module.css";
import DataTable from "./DataTable";

const AssignCutterMachine = () => {
  // Unit / Location master data
  const unitLocationMap = {
    "Unit 1": ["Bay 1", "Bay 2"],
    "Unit 2": ["Bay 3", "Bay 4"],
  };
  const unitsList = Object.keys(unitLocationMap);

  // Cutter Machines with Unit & Location tagging
  const [cutterMachines, setCutterMachines] = useState([
    { id: "CUT-01", name: "High-Speed Slitter Cutter A", unit: "Unit 1", location: "Bay 1", status: "Ready", currentJobs: [], isLocked: false },
    { id: "CUT-02", name: "Duplex Board Rotary Cutter B", unit: "Unit 1", location: "Bay 1", status: "Ready", currentJobs: [], isLocked: false },
    { id: "CUT-03", name: "Heavy Duty Kraft Slitter C", unit: "Unit 1", location: "Bay 2", status: "Ready", currentJobs: [], isLocked: false },
    { id: "CUT-04", name: "Precision Trim Cutter D", unit: "Unit 2", location: "Bay 3", status: "Ready", currentJobs: [], isLocked: false },
    { id: "CUT-05", name: "Synchro Sheeter Machine E", unit: "Unit 2", location: "Bay 4", status: "Ready", currentJobs: [], isLocked: false },
  ]);

  const mockDownloadedReels = [
    { childReel: "202607001C01", jumboRollNo: "202607001", sizeA: 96.5, sizeB: 91.5, gsm: 300, weight: "19.3 MT", product: "DUPLEX BOARD", calculatedSheets: 12450 },
    { childReel: "202607001C02", jumboRollNo: "202607001", sizeA: 80.0, sizeB: 78.5, gsm: 300, weight: "17.9 MT", product: "DUPLEX BOARD", calculatedSheets: 14200 },
    { childReel: "202607002C01", jumboRollNo: "202607002", sizeA: 91.5, sizeB: 78.5, gsm: 250, weight: "17.9 MT", product: "KRAFT PAPER", calculatedSheets: 11800 },
    { childReel: "202607003C01", jumboRollNo: "202607003", sizeA: 58.5, sizeB: 58.5, gsm: 220, weight: "19.3 MT", product: "LINER BOARD", calculatedSheets: 18550 }
  ];

  // Top bar selection state
  const [selectedUnit, setSelectedUnit] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedMachineId, setSelectedMachineId] = useState("");
  const [scanText, setScanText] = useState("");

  // View state: 'select' | 'jobcard'
  const [viewMode, setViewMode] = useState("select");
  const [activeMachineId, setActiveMachineId] = useState(null);

  const calculatePackagingMetrics = (sheetsCount, gsm, sizeA, sizeB) => {
    const sheetPerReam1 = 144;
    const sheetPerReam2 = 72;
    let sheetPerReam = sheetPerReam1;

    let initialWeight = ((gsm * sizeA * sizeB * sheetPerReam1) / 10000000).toFixed(2);
    let reamWeight = parseFloat(initialWeight);

    if (reamWeight > 32.5) {
      reamWeight = parseFloat(((gsm * sizeA * sizeB * sheetPerReam2) / 10000000).toFixed(2));
      sheetPerReam = sheetPerReam2;
    }

    const noR = (65.0 / reamWeight) + 0.5;
    let noReamsInBundle = Math.round(noR);
    let bundleWeight = Math.round(noReamsInBundle * reamWeight);

    while (bundleWeight > 65) {
      noReamsInBundle -= 1;
      bundleWeight = Math.round(noReamsInBundle * reamWeight);
    }

    const totalReams = Math.floor(sheetsCount / sheetPerReam) || 35;
    if (noReamsInBundle <= 0) noReamsInBundle = 3;

    const bundles = Math.floor(totalReams / noReamsInBundle);
    const looseReams = totalReams % noReamsInBundle;
    const looseSheets = sheetsCount % sheetPerReam;

    return { totalReams, noReamsInBundle, bundles, looseReams, looseSheets };
  };

  const filteredMachines = cutterMachines.filter(m =>
    (!selectedUnit || m.unit === selectedUnit) &&
    (!selectedLocation || m.location === selectedLocation)
  );

  const handleUnitChange = (val) => {
    setSelectedUnit(val);
    setSelectedLocation("");
    setSelectedMachineId("");
  };

  const handleSelectMachineForScan = (machine) => {
    if (machine.isLocked) return;
    setSelectedMachineId(prev => (prev === machine.id ? "" : machine.id));
  };

  const handleConfirmScan = () => {
    if (!selectedMachineId || !scanText.trim()) return;
    const machine = cutterMachines.find(c => c.id === selectedMachineId);
    if (!machine || machine.isLocked) return;

    const typedValue = scanText.trim().toUpperCase();
    const assignedData = mockDownloadedReels.find(r => r.childReel.toUpperCase().includes(typedValue))
      || mockDownloadedReels[0];

    const packaging = calculatePackagingMetrics(
      assignedData.calculatedSheets,
      assignedData.gsm,
      assignedData.sizeA,
      assignedData.sizeB
    );

    setCutterMachines(prev => prev.map(cutter => {
      if (cutter.id === selectedMachineId) {
        const targetMachineClean = cutter.id.replace("-", "");
        const tailSeparatorIndex = assignedData.childReel.indexOf("C");
        const targetReelClean = tailSeparatorIndex !== -1
          ? assignedData.childReel.substring(tailSeparatorIndex)
          : "C01";

        const generatedJobCardNo = cutter.currentJobs.length > 0
          ? cutter.currentJobs[0].jobCardNo
          : `JC-${targetMachineClean}-${assignedData.jumboRollNo}-${targetReelClean}`;

        const newJob = {
          ...assignedData,
          id: Date.now().toString(),
          childReel: scanText.trim(),
          jobCardNo: generatedJobCardNo,
          packaging,
          isCompleting: false,
          uploadedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        return {
          ...cutter,
          status: "Assigned",
          currentJobs: [...cutter.currentJobs, newJob]
        };
      }
      return cutter;
    }));

    setScanText("");
  };

  const handleCompleteAndSendForFinishing = (cutterId, jobId) => {
    setCutterMachines(prev => prev.map(cutter => {
      if (cutter.id === cutterId) {
        return {
          ...cutter,
          currentJobs: cutter.currentJobs.map(j => j.id === jobId ? { ...j, isCompleting: true } : j)
        };
      }
      return cutter;
    }));

    setTimeout(() => {
      setCutterMachines(prev => prev.map(cutter => {
        if (cutter.id === cutterId) {
          const updatedJobs = cutter.currentJobs.filter(j => j.id !== jobId);
          const hasJobs = updatedJobs.length > 0;
          return {
            ...cutter,
            status: hasJobs ? "Assigned" : "Ready",
            isLocked: hasJobs ? cutter.isLocked : false,
            currentJobs: updatedJobs
          };
        }
        return cutter;
      }));
    }, 800);
  };

  const handleToggleLock = (cutterId) => {
    setCutterMachines(prev => prev.map(cutter =>
      cutter.id === cutterId ? { ...cutter, isLocked: !cutter.isLocked } : cutter
    ));
  };

  const handlePrintJobCard = () => window.print();

  const navigateToJobCard = (machineId) => {
    setActiveMachineId(machineId);
    setViewMode("jobcard");
  };

  const navigateBackToSelection = () => {
    setViewMode("select");
    setActiveMachineId(null);
  };

  const activeMachine = cutterMachines.find(m => m.id === activeMachineId);

  return (
    <div className={classes['cutter-dashboard']}>
      <div className={classes['dashboard-header']}>
        <div className={classes['dashboard-header-top']}>
          <h2>Assign Cutter Machine</h2>

          {viewMode === "jobcard" && activeMachine && (
            <div className={classes['action-icons-cluster']}>
              <button className={classes['back-btn']} onClick={navigateBackToSelection}>
                <FaArrowLeft style={{ marginRight: '6px' }} /> Back to Machine List
              </button>
              <button className={classes['print-icon-btn']} onClick={handlePrintJobCard} title="Print / Save as PDF">
                <FaPrint color="blue" /> <span>Print / PDF</span>
              </button>
              <button
                className={classes['lock-toggle-btn']}
                onClick={() => handleToggleLock(activeMachine.id)}
                title={activeMachine.isLocked ? "Unlock Machine" : "Lock Machine"}
              >
                {activeMachine.isLocked ? <FaLock className={classes['icon-red']} /> : <FaLockOpen color="orange" className={classes['icon-amber']} />}
              </button>
            </div>
          )}
        </div>

        {viewMode === "select" && (
          <div className={classes['top-control-bar']}>
            <div className={classes['control-group']}>
              <label>Unit</label>
              <select
                className={classes['control-select']}
                value={selectedUnit}
                onChange={(e) => handleUnitChange(e.target.value)}
              >
                <option value="">All Units</option>
                {unitsList.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>

            <div className={classes['control-group']}>
              <label>Location</label>
              <select
                className={classes['control-select']}
                value={selectedLocation}
                onChange={(e) => { setSelectedLocation(e.target.value); setSelectedMachineId(""); }}
                disabled={!selectedUnit}
              >
                <option value="">All Locations</option>
                {(unitLocationMap[selectedUnit] || []).map(loc => <option key={loc} value={loc}>{loc}</option>)}
              </select>
            </div>

            <div className={`${classes['control-group']} ${classes['scan-group']}`}>
              <label>
                {selectedMachineId
                  ? <>Scan Child Reel  assigning to <strong>{selectedMachineId}</strong></>
                  : "Scan Child Reel No (select a machine in the table first)"}
              </label>
              <div className={classes['scan-input-wrapper']}>
                <input
                  type="text"
                  placeholder="Scan / Enter Reel ID..."
                  className={classes['scan-text-input']}
                  value={scanText}
                  onChange={(e) => setScanText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleConfirmScan()}
                  disabled={!selectedMachineId}
                />
                <button
                  className={classes['confirm-scan-btn']}
                  onClick={handleConfirmScan}
                  disabled={!selectedMachineId || !scanText.trim()}
                >
                  Confirm <FaArrowRight style={{ marginLeft: '6px' }} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ===== CUTTER MACHINE TABLE ===== */}
      {viewMode === "select" && (
        <div className={classes['panel-section']}>
          {filteredMachines.length === 0 ? (
            <div className={classes['empty-state']}>
              <p>No cutter machines found for this Unit / Location.</p>
            </div>
          ) : (
            (() => {
              const columns = [
                {
                  key: "machine",
                  label: "Machine",
                  render: (m) => (
                    <div className={classes['machine-id-cell']}>
                      <span className={classes['machine-id-badge']}>{m.id}</span>
                      <span className={classes['machine-row-name']}>{m.name}</span>
                    </div>
                  ),
                },
                {
                  key: "unitLocation",
                  label: "Unit / Location",
                  render: (m) => (
                    <div className={classes['machine-row-meta']}>
                      <span><FaIndustry className={classes['icon-blue']} /> {m.unit}</span>
                      <span><FaMapMarkerAlt className={classes['icon-orange']} /> {m.location}</span>
                    </div>
                  ),
                },
                {
                  key: "assignedReels",
                  label: "Assigned Reels",
                  render: (m) => {
                    const jobCount = m.currentJobs.length;
                    const previewReels = m.currentJobs.slice(0, 2);
                    const extraCount = jobCount - previewReels.length;
                    return jobCount === 0 ? (
                      <span className={classes['cell-dash']}></span>
                    ) : (
                      <div className={classes['job-chip-row']}>
                        {previewReels.map(job => (
                          <span key={job.id} className={classes['job-chip']}>{job.childReel}</span>
                        ))}
                        {extraCount > 0 && <span className={classes['job-chip-more']}>+{extraCount} more</span>}
                      </div>
                    );
                  },
                },
                {
                  key: "status",
                  label: "Status",
                  render: (m) => (
                    <span className={`${classes['status-pill']} ${classes['status-' + m.status.toLowerCase()]}`}>
                      {m.status}
                    </span>
                  ),
                },
                {
                  key: "action",
                  label: "Action",
                  render: (m) => {
                    const jobCount = m.currentJobs.length;
                    return (
                      <button
                        className={`${classes['book-icon-btn']} ${jobCount > 0 ? classes['book-icon-btn-active'] : ''}`}
                        title="Open Job Card"
                        disabled={jobCount === 0}
                        onClick={(e) => { e.stopPropagation(); navigateToJobCard(m.id); }}
                      >
                        <FaBookOpen color="blue" />
                      </button>
                    );
                  },
                },
              ];

              return (
                <DataTable
                  columns={columns}
                  data={filteredMachines}
                  rowKey={(m) => m.id}
                  onRowClick={(m) => handleSelectMachineForScan(m)}
                  rowClassName={(m) =>
                    `${selectedMachineId === m.id ? classes['machine-row-selected'] : ''} ${m.isLocked ? classes['machine-row-locked'] : ''}`
                  }
                />
              );
            })()
          )}
        </div>
      )}

      {/* ===== JOB CARD VIEW  CENTERED DOCUMENT-STYLE FORM ===== */}
      {viewMode === "jobcard" && activeMachine && (
        <div className={classes['jobcard-page']}>
          {activeMachine.currentJobs.length === 0 ? (
            <div className={classes['empty-state']}>
              <p>All reels on this machine have been sent for finishing.</p>
            </div>
          ) : (
            <div className={`${classes['job-form-grid']} printable-jobcards-deck`}>
              {activeMachine.currentJobs.map(job => (
                <JobCardForm
                  key={job.id}
                  job={job}
                  machine={activeMachine}
                  onFinish={() => handleCompleteAndSendForFinishing(activeMachine.id, job.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* ===================== JOB CARD  CENTERED DOCUMENT FORM ===================== */
const JobCardForm = ({ job, machine, onFinish }) => {
  const bars = useMemo(() => generateBarcodeBars(job.jobCardNo || job.childReel), [job.jobCardNo, job.childReel]);

  const reelFields = [
    { label: "Child Reel No", value: job.childReel },
    { label: "Jumbo Roll No", value: job.jumboRollNo },
    { label: "Product", value: job.product },
    { label: "GSM", value: job.gsm },
    { label: "Size (A x B)", value: `${job.sizeA} x ${job.sizeB} cm` },
    { label: "Reel Weight", value: job.weight },
  ];

  const packagingFields = [
    { label: "Total Sheets", value: job.calculatedSheets.toLocaleString() },
    { label: "Total Reams", value: job.packaging.totalReams, highlight: "blue" },
    { label: "Reams / Bundle", value: job.packaging.noReamsInBundle },
    { label: "Bundles", value: job.packaging.bundles, highlight: "green" },
    { label: "Loose Reams", value: job.packaging.looseReams, highlight: "orange" },
    { label: "Loose Sheets", value: job.packaging.looseSheets },
  ];

  return (
    <div className={`${classes['job-form-card']} ${job.isCompleting ? classes['row-completing'] : ""}`}>
      <span className={classes['job-form-ribbon']}>JOB CARD</span>

      <div className={classes['job-form-header']}>
        <div className={classes['job-form-title']}>{job.jobCardNo}</div>
        <div className={classes['job-form-sub']}>
          {machine.id} <span>·</span> {machine.name} <span>·</span> {machine.unit} / {machine.location}
        </div>
      </div>

      <div className={classes['job-form-barcode-wrap']}>
        <svg className={classes['barcode-svg']} viewBox={`0 0 ${bars.length * 3} 34`} preserveAspectRatio="none" aria-label={`Barcode for ${job.jobCardNo}`}>
          {bars.map((w, i) => (
            <rect key={i} x={i * 3} y="0" width={w} height="26" fill="#212529" />
          ))}
        </svg>
        <div className={classes['barcode-caption']}>
          <FaBarcode style={{ marginRight: '5px', opacity: 0.7 }} />{job.jobCardNo}
        </div>
      </div>

      <div className={classes['job-form-section']}>
        <div className={classes['job-form-section-title']}>Reel Details</div>
        <div className={classes['job-form-cells']}>
          {reelFields.map(f => (
            <div key={f.label} className={classes['form-cell']}>
              <span className={classes['form-cell-label']}>{f.label}</span>
              <span className={classes['form-cell-value']}>{f.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={classes['job-form-section']}>
        <div className={classes['job-form-section-title']}>Packaging Breakdown</div>
        <div className={classes['job-form-cells']}>
          {packagingFields.map(f => (
            <div key={f.label} className={classes['form-cell']}>
              <span className={classes['form-cell-label']}>{f.label}</span>
              <span className={`${classes['form-cell-value']} ${f.highlight ? classes['fv-' + f.highlight] : ''}`}>
                {f.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className={classes['job-form-footer']}>
        <span>Uploaded {job.uploadedAt}</span>
      </div>

      <button
        className={`${classes['finish-btn']} ${job.isCompleting ? classes['btn-success-flash'] : ''}`}
        onClick={onFinish}
        disabled={job.isCompleting}
      >
        {job.isCompleting ? (
          <><FaCheckCircle color="green" style={{ marginRight: '6px' }} /> Sent for Finishing</>
        ) : (
          <><FaCheckCircle color="blue" style={{ marginRight: '6px' }} /> Complete & Send for Finishing</>
        )}
      </button>
    </div>
  );
};

// Deterministic pseudo-barcode bar widths derived from a string (visual reference only, not a scannable symbology)
function generateBarcodeBars(str) {
  const source = String(str || "0000000000").padEnd(24, "0");
  const widths = [];
  for (let i = 0; i < source.length; i++) {
    const code = source.charCodeAt(i);
    widths.push((code % 3) + 1); // bar width 13, drawn inside a fixed 3px-wide slot so a gap always shows
  }
  return widths;
}

export default AssignCutterMachine;
