import React, { useState, useEffect } from "react";
import { FaCut, FaSave, FaTimesCircle, FaCheckCircle, FaArrowRight } from "react-icons/fa";
import classes from "./ChangeCutterMachine.module.css";
import DataTable from "./DataTable";


const ChangeCutterMachine = () => {
  // Cutter machines, each pre-loaded with some open (pending) child reel jobs
  const [cutterMachines, setCutterMachines] = useState([
    {
      id: "CUT-01", name: "High-Speed Slitter Cutter A", unit: "Unit 1", location: "Bay 1",
      currentJobs: [
        { id: "j1", childReel: "202607001C01", product: "DUPLEX BOARD", gsm: 300, jobCardNo: "JC-CUT01-202607001-C01" },
        { id: "j2", childReel: "202607001C02", product: "DUPLEX BOARD", gsm: 300, jobCardNo: "JC-CUT01-202607001-C02" },
      ]
    },
    {
      id: "CUT-02", name: "Duplex Board Rotary Cutter B", unit: "Unit 1", location: "Bay 1",
      currentJobs: [
        { id: "j3", childReel: "202607002C01", product: "KRAFT PAPER", gsm: 250, jobCardNo: "JC-CUT02-202607002-C01" },
      ]
    },
    {
      id: "CUT-03", name: "Heavy Duty Kraft Slitter C", unit: "Unit 1", location: "Bay 2",
      currentJobs: []
    },
    {
      id: "CUT-04", name: "Precision Trim Cutter D", unit: "Unit 2", location: "Bay 3",
      currentJobs: [
        { id: "j4", childReel: "202607003C01", product: "LINER BOARD", gsm: 220, jobCardNo: "JC-CUT04-202607003-C01" },
      ]
    },
    {
      id: "CUT-05", name: "Synchro Sheeter Machine E", unit: "Unit 2", location: "Bay 4",
      currentJobs: []
    },
  ]);

  const [selectedMachineId, setSelectedMachineId] = useState("");

  const [tableJobs, setTableJobs] = useState([]);

  const [targetSelections, setTargetSelections] = useState({});

  const selectedMachine = cutterMachines.find(m => m.id === selectedMachineId);

  useEffect(() => {
    if (!selectedMachineId) {
      setTableJobs([]);
      setTargetSelections({});
      return;
    }
    const machine = cutterMachines.find(m => m.id === selectedMachineId);
    const snapshot = (machine?.currentJobs || []).map(job => ({
      ...job,
      originalMachineId: selectedMachineId,  
      changedToMachineId: null,              
      isSaved: false
    }));
    setTableJobs(snapshot);
    setTargetSelections({});
    
  }, [selectedMachineId]);

  const handleMachineSelect = (id) => {
    setSelectedMachineId(id);
  };

  const handleTargetChange = (jobId, newMachineId) => {
    setTargetSelections(prev => ({ ...prev, [jobId]: newMachineId }));
  };

  const handleSave = (job) => {
    const targetMachineId = targetSelections[job.id];
    const moveFromMachineId = job.changedToMachineId || job.originalMachineId;
    if (!targetMachineId || targetMachineId === moveFromMachineId) return;

    // Move the reel in the underlying machine data (so other screens stay accurate)
    setCutterMachines(prev => {
      let updated = prev.map(m => {
        if (m.id === moveFromMachineId) {
          return { ...m, currentJobs: m.currentJobs.filter(j => j.id !== job.id) };
        }
        return m;
      });

      updated = updated.map(m => {
        if (m.id === targetMachineId) {
          const targetMachineClean = targetMachineId.replace("-", "");
          const reelSuffix = job.childReel.includes("C")
            ? job.childReel.substring(job.childReel.indexOf("C"))
            : "C01";
          const rollNo = job.childReel.replace(reelSuffix, "");
          const movedJob = {
            id: job.id,
            childReel: job.childReel,
            product: job.product,
            gsm: job.gsm,
            jobCardNo: `JC-${targetMachineClean}-${rollNo}-${reelSuffix}`
          };
          return { ...m, currentJobs: [...m.currentJobs, movedJob] };
        }
        return m;
      });

      return updated;
    });

    // Row stays visible  "Changed To Machine" column now shows the new machine
    setTableJobs(prev => prev.map(j => {
      if (j.id !== job.id) return j;
      const targetMachineClean = targetMachineId.replace("-", "");
      const reelSuffix = j.childReel.includes("C")
        ? j.childReel.substring(j.childReel.indexOf("C"))
        : "C01";
      const rollNo = j.childReel.replace(reelSuffix, "");
      return {
        ...j,
        changedToMachineId: targetMachineId,
        jobCardNo: `JC-${targetMachineClean}-${rollNo}-${reelSuffix}`,
        isSaved: true
      };
    }));

    // Clear the dropdown selection for that row after saving
    setTargetSelections(prev => {
      const copy = { ...prev };
      delete copy[job.id];
      return copy;
    });
  };

  const handleCancelSelection = (jobId) => {
    setTargetSelections(prev => {
      const copy = { ...prev };
      delete copy[jobId];
      return copy;
    });
  };

  return (
    <div className={classes['change-machine-dashboard']}>
      <div className={classes['dashboard-header']}>
        <h2>Change Cutter Machine</h2>

        <div className={classes['top-control-bar']}>
          <div className={classes['control-group']}>
            <label>Select Cutter Machine</label>
            <select
              className={classes['control-select']}
              value={selectedMachineId}
              onChange={(e) => handleMachineSelect(e.target.value)}
            >
              <option value="">Select Machine</option>
              {cutterMachines.map(m => (
                <option key={m.id} value={m.id}>
                  {m.id}  {m.name} ({m.unit} / {m.location})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className={classes['panel-section']}>
        {!selectedMachine ? (
          <div className={classes['empty-state']}>
            <p>Select a Cutter Machine above to view its open child reels.</p>
          </div>
        ) : tableJobs.length === 0 ? (
          <div className={classes['empty-state']}>
            <p>No open child reels found on <strong>{selectedMachine.id}</strong>.</p>
          </div>
        ) : (
          (() => {
            const columns = [
              { key: "childReel", label: "Child Reel No" },
              { key: "product", label: "Product" },
              { key: "gsm", label: "GSM" },
              {
                key: "currentMachine",
                label: "Current Machine",
                render: (job) => (
                  <span className={classes['current-machine-badge']}>
                    <FaCut style={{ marginRight: '6px' }} /> {job.originalMachineId}
                  </span>
                ),
              },
              {
                key: "changedToMachine",
                label: "Changed To Machine",
                render: (job) =>
                  job.changedToMachineId ? (
                    <span className={classes['changed-to-badge']}>
                      <FaArrowRight style={{ marginRight: '6px', fontSize: '0.7rem' }} />
                      {job.changedToMachineId}
                    </span>
                  ) : (
                    <span className={classes['no-change-placeholder']}></span>
                  ),
              },
              { key: "jobCardNo", label: "Job Card No" },
              {
                key: "changeToMachine",
                label: "Change To Machine",
                render: (job) => {
                  const activeMachineId = job.changedToMachineId || job.originalMachineId;
                  const otherMachines = cutterMachines.filter(m => m.id !== activeMachineId);
                  const chosenTarget = targetSelections[job.id] || "";
                  return (
                    <select
                      className={classes['reassign-select']}
                      value={chosenTarget}
                      onChange={(e) => handleTargetChange(job.id, e.target.value)}
                    >
                      <option value="">Select New Machine</option>
                      {otherMachines.map(m => (
                        <option key={m.id} value={m.id}>
                          {m.id}  {m.name}
                        </option>
                      ))}
                    </select>
                  );
                },
              },
              {
                key: "action",
                label: "Action",
                render: (job) => {
                  const chosenTarget = targetSelections[job.id] || "";
                  return (
                    <div className={classes['action-btn-row']}>
                      <button
                        className={`${classes['save-btn']} ${job.isSaved ? classes['save-btn-success'] : ''}`}
                        onClick={() => handleSave(job)}
                        disabled={!chosenTarget}
                        title={job.isSaved ? "Saved" : "Save"}
                      >
                        {job.isSaved ? <FaCheckCircle /> : <FaSave />}
                      </button>
                      {chosenTarget && (
                        <button
                          className={classes['cancel-btn']}
                          onClick={() => handleCancelSelection(job.id)}
                          title="Cancel"
                        >
                          <FaTimesCircle />
                        </button>
                      )}
                    </div>
                  );
                },
              },
            ];

            return (
              <DataTable
                columns={columns}
                data={tableJobs}
                rowKey={(job) => job.id}
                rowClassName={(job) => (job.isSaved ? classes['row-saved'] : "")}
              />
            );
          })()
        )}
      </div>
    </div>
  );
};

export default ChangeCutterMachine;