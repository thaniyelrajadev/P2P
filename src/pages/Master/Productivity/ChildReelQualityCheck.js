import React, { useState, useMemo } from "react";
import { FaSearch } from "react-icons/fa"; 
import classes from "./ChildReelQualityCheck.module.css";

// Integrated Core Reducer Processing Utilities
const groupByMA = (rows) => {
  return rows.reduce((acc, row) => {
    if (!acc[row.maNo]) acc[row.maNo] = [];
    acc[row.maNo].push(row);
    return acc;
  }, {});
};

const groupBySet = (rows) => {
  return rows.reduce((acc, row) => {
    if (!acc[row.setNo]) acc[row.setNo] = [];
    acc[row.setNo].push(row);
    return acc;
  }, {});
};

// Dynamic child reel set builder
const createSet = (maNo, setNo, productGroup, product, gsm, rowsPerSet, startId, ccDates) => {
  const template = [
    { sizeA: 96.5, sizeB: 91.5, grain: "GLW", reelWeight: 19.3, orderNumber: "0446" },
    { sizeA: 80, sizeB: 78.5, grain: "BDL", reelWeight: 17.9, orderNumber: "0458" },
    { sizeA: 91.5, sizeB: 78.5, grain: "BDL", reelWeight: 17.9, orderNumber: "0458" },
    { sizeA: 58.5, sizeB: 58.5, grain: "GSW", reelWeight: 19.3, orderNumber: "0446" },
  ];
  const activeRows = template.slice(0, rowsPerSet);
  const dynamicDeckle = activeRows.map(row => row.sizeA).join("+");

  return activeRows.map((row, index) => ({
    id: startId + index,
    maNo,
    setNo,
    productGroup,
    product,
    gsm,
    childReel: `CR-${maNo}-${String(startId + index).padStart(3, "0")}`,
    ccDate: ccDates[index] || ccDates[0],
    deckle: dynamicDeckle,
    ...row,
  }));
};

// Master Dummy Dataset
const masterDummyData = [
  ...createSet("MA001", 1, "DUPLEX BOARD", "NANO AST", 300, 2, 101, ["2026-06-06", "2026-06-10"]),
  ...createSet("MA001", 2, "DUPLEX BOARD", "NANO AST", 300, 2, 103, ["2026-06-06", "2026-06-10"]),
  ...createSet("MA003", 1, "KRAFT PAPER", "KRAFT GOLD", 250, 3, 301, ["2026-01-01", "2026-01-05"]),
  ...createSet("MA003", 2, "KRAFT PAPER", "KRAFT GOLD", 250, 3, 304, ["2026-01-01", "2026-01-05"]),
  ...createSet("MA004", 1, "KRAFT PAPER", "ECO LINE", 180, 2, 401, ["2026-02-12"]),
  ...createSet("MA005", 1, "LINER BOARD", "WHITE TOP", 200, 4, 501, ["2026-03-20", "2026-03-22"]),
  ...createSet("MA005", 2, "LINER BOARD", "WHITE TOP", 200, 2, 505, ["2026-03-20", "2026-03-22"]),
  ...createSet("MA10", 1, "RECYCLED BOARD", "TESTLINER", 150, 3, 1001, ["2026-04-05"])
];

const ChildReelQualityCheck = () => {
  const [productionLogs] = useState([
    { rollNo: "R001", date: "2026-07-04", time: "08:00", shift: "A", startTime: "08:00", endTime: "16:00", theoreticalProduction: 1200, actualProduction: 1185, status: "Active" },
    { rollNo: "R002", date: "2026-07-04", time: "08:15", shift: "A", startTime: "08:00", endTime: "16:00", theoreticalProduction: 1250, actualProduction: 1220, status: "Active" },
    { rollNo: "R003", date: "2026-07-04", time: "09:00", shift: "A", startTime: "08:00", endTime: "16:00", theoreticalProduction: 1180, actualProduction: 1160, status: "Active" },
  ]);

  const [searchInput, setSearchInput] = useState("");
  const [selectedRoll, setSelectedRoll] = useState(null);
  
  // Dynamic status assignment
  const [childStatuses, setChildStatuses] = useState({});
  
  // Side Panel configuration states
  const [rejectingRow, setRejectingRow] = useState(null);
  const [defectType, setDefectType] = useState("");
  const [remarks, setRemarks] = useState("");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const match = productionLogs.find(
      (log) => log.rollNo.trim().toUpperCase() === searchInput.trim().toUpperCase()
    );
    if (match) {
      setSelectedRoll(match.rollNo);
    } else {
      setSelectedRoll(null);
      alert("Jumbo Roll not found! Use R001, R002, or R003.");
    }
  };

  const currentJumboData = useMemo(() => {
    return productionLogs.find((log) => log.rollNo === selectedRoll) || null;
  }, [selectedRoll, productionLogs]);

  const activeMAsForSelectedRoll = useMemo(() => {
    if (!selectedRoll) return {};
    let filteredData = [];
    if (selectedRoll === "R001") {
      filteredData = masterDummyData.filter(item => ["MA001", "MA005", "MA010"].includes(item.maNo));
    } else if (selectedRoll === "R002") {
      filteredData = masterDummyData.filter(item => ["MA003", "MA004"].includes(item.maNo));
    } else if (selectedRoll === "R003") {
      filteredData = masterDummyData.filter(item => ["MA001", "MA005"].includes(item.maNo));
    }
    return groupByMA(filteredData);
  }, [selectedRoll]);

  const handlePrimeOk = (id) => {
    setChildStatuses(prev => ({ ...prev, [id]: "Prime OK" }));
  };

  const triggerRejectPanel = (row) => {
    setRejectingRow(row);
    setDefectType("");
    setRemarks("");
  };

  const handleSaveReject = () => {
    if (!defectType) {
      alert("Please select a defect type.");
      return;
    }
    setChildStatuses(prev => ({ ...prev, [rejectingRow.id]: "Rejected" }));
    setRejectingRow(null);
  };

  return (
    <div className={classes['dashboard-wrapper']}>
      <div className={classes['jumbo-dashboard']} style={{ flexDirection: 'column', overflowY: 'auto', height: 'auto', flex: 1 }}>
        
        {/* Control Header Grid */}
        <div className={classes['master-panel']} style={{ width: '100%' }}>
          <div className={classes['panel-header']}>
            <div>
              <h2>Child Reel Quality Verification</h2>
             </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
              <div style={{ fontSize: '0.8rem', color: '#6c757d' }}>
                Reference Reels: <span className={classes['roll-badge']}>R001</span> <span className={classes['roll-badge']}>R002</span> <span className={classes['roll-badge']}>R003</span>
              </div>
              <form onSubmit={handleSearchSubmit} className={classes['search-container-box']}>
                <input 
                  type="text" 
                  placeholder="Search Jumbo Roll No..." 
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className={classes['search-input-field']}
                />
                <button type="submit" className={classes['search-btn-trigger']}>
                  <FaSearch style={{ marginRight: '4px' }} /> Search
                </button>
              </form>
            </div>
          </div>

          {/* Master Jumbo Row Layout */}
          {currentJumboData && (
            <div className={classes['table-responsive']} style={{ marginTop: '10px' }}>
              <table className={classes['production-table']}>
                <thead>
                  <tr>
                    <th>Roll No</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Shift</th>
                    <th>Start Time</th>
                    <th>End Time</th>
                    <th>Theoretical Prod.</th>
                    <th>Actual Shift Prod.</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className={classes['row-selected']}>
                    <td><span className={classes['roll-badge']}>{currentJumboData.rollNo}</span></td>
                    <td>{currentJumboData.date}</td>
                    <td>{currentJumboData.time}</td>
                    <td><strong>{currentJumboData.shift}</strong></td>
                    <td>{currentJumboData.startTime}</td>
                    <td>{currentJumboData.endTime}</td>
                    <td>{currentJumboData.theoreticalProduction}</td>
                    <td>{currentJumboData.actualProduction}</td>
                    <td>
                      <span className={`${classes['status-tag']} ${classes['status-active']}`}>
                        {currentJumboData.status}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Child Reel Multi-MA Stack Area */}
        {selectedRoll && Object.keys(activeMAsForSelectedRoll).length > 0 && (
          <div className={classes.previewContainer}>
            <hr className={classes.sectionDivider} />
            <h3 className={classes.previewTitle}>
              Roll No: <span style={{ color: '#0d6efd' }}>{selectedRoll}</span>
            </h3>

            {Object.entries(activeMAsForSelectedRoll).map(([maNo, maRows]) => {
              const groupedSets = groupBySet(maRows);
              return (
                <div key={maNo} className={classes.maGroupBlock} style={{ marginBottom: '35px', padding: '15px', background: '#f1f3f5', borderRadius: '8px' }}>
                 {/*  <h4 style={{ margin: '0 0 15px 5px', color: '#495057', fontSize: '1.1rem' }}>
                    MA No: <span className={classes['roll-badge']} style={{ fontSize: '1.05rem', backgroundColor: '#fff3bf', color: '#66a80f' }}>{maNo}</span>
                  </h4> */}

                  {Object.entries(groupedSets).map(([setNo, setRows]) => {
                    const currentDeckle = setRows[0]?.deckle || "N/A";
                    const productTitle = setRows[0]?.product || "N/A";
                    const productGroup = setRows[0]?.productGroup || "N/A";
                    const gsmValue = setRows[0]?.gsm || "N/A";

                    return (
                      <div key={`${maNo}_set_${setNo}`} className={classes.maCard} style={{ borderLeft: '5px solid #0d6efd', marginBottom: '25px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px' }}>
                          <div className={classes.headerGrid} style={{ flex: 1 }}>
                            <div>
                              <span className={classes.label}>Product Classification Group</span>
                              <strong>{productGroup} ({productTitle})</strong>
                            </div>
                            <div>
                              <span className={classes.label}>GSM Density Factor</span>
                              <strong>{gsmValue} gsm</strong>
                            </div>
                            <div>
                              <span className={classes.label}>Current Set Sequence</span>
                              <strong style={{ color: '#198754' }}>Set Slot #{setNo}</strong>
                            </div>
                            <div>
                              <span className={classes.label}>Deckle Configuration Structure</span>
                              <strong style={{ color: '#e03131' }}>{currentDeckle}</strong>
                            </div>
                          </div>
                        </div>

                        <div className={classes.tableCard} style={{ marginTop: '15px' }}>
                          <div className={classes['table-responsive']}>
                            <table className={classes['production-table']}>
                              <thead style={{ backgroundColor: '#f8f9fa' }}>
                                <tr>
                                  <th>Child Reel Ref</th>
                                  <th>Set Frame</th>
                                  <th>Size A (Deckle)</th>
                                  <th>Size B (Trim)</th>
                                  <th>Actual Weight</th>
                                  <th>Grain Line</th>
                                  <th>Order Number</th>
                                  <th>CC Target Date</th>
                                  <th>Status</th>
                                  <th style={{ textAlign: 'center' }}>Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {setRows.map((row) => {
                                  const currentStatus = childStatuses[row.id] || "Pending";
                                  
                                  return (
                                    <tr key={row.id} className={currentStatus === "Rejected" ? classes['row-rejected-style'] : ""}>
                                      <td><span className={classes['ma-tag']}>{row.childReel}</span></td>
                                      <td>Set Index {row.setNo}</td>
                                      <td>{row.sizeA} mm</td>
                                      <td>{row.sizeB} mm</td>
                                      <td><strong>{row.reelWeight} MT</strong></td>
                                      <td>{row.grain}</td>
                                      <td>Order #{row.orderNumber}</td>
                                      <td>{row.ccDate}</td>
                                      <td>
                                        <span className={`${classes['status-tag']} ${
                                          currentStatus === "Prime OK" ? classes['status-prime'] : 
                                          currentStatus === "Rejected" ? classes['status-rejected'] : classes['status-pending']
                                        }`}>
                                          {currentStatus}
                                        </span>
                                      </td>
                                      <td>
                                        <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                                          <button 
                                            className={classes['action-btn-ok']}
                                            onClick={() => handlePrimeOk(row.id)}
                                            disabled={currentStatus === "Prime OK"}
                                          >
                                            Prime OK
                                          </button>
                                          <button 
                                            className={classes['action-btn-reject']}
                                            onClick={() => triggerRejectPanel(row)}
                                          >
                                            Reject
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* RIGHT SIDE DRAWER PANEL OVERLAY */}
      {rejectingRow && (
        <div className={classes['side-panel-overlay']} onClick={() => setRejectingRow(null)}>
          <div className={classes['side-panel']} onClick={(e) => e.stopPropagation()}>
            <div className={classes['panel-content-header']}>
              <h3>Reject Reel Definition</h3>
              <p>Assign logs for <strong>{rejectingRow.childReel}</strong></p>
            </div>
            
            <div className={classes['panel-body-form']}>
              <div className={classes['form-item']}>
                <label>Defect Type <span style={{ color: 'red' }}>*</span></label>
                <select 
                  value={defectType} 
                  onChange={(e) => setDefectType(e.target.value)}
                  className={classes['panel-dropdown']}
                >
                  <option value="">-- Choose Defect --</option>
                  <option value="Wrinkles">Wrinkles / Creases</option>
                  <option value="Caliper Variation">Caliper Variation</option>
                  <option value="Crushed Core">Crushed Core</option>
                  <option value="Poor Winding">Poor Winding Tightness</option>
                  <option value="Joint Issue">Improper Tape Splicing</option>
                </select>
              </div>

              <div className={classes['form-item']}>
                <label>Remarks</label>
                <textarea 
                  rows="4"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Type investigation breakdown details here..."
                  className={classes['panel-textarea']}
                />
              </div>
            </div>

            <div className={classes['panel-footer-actions']}>
              <button className={classes['panel-btn-cancel']} onClick={() => setRejectingRow(null)}>
                Cancel
              </button>
              <button className={classes['panel-btn-save']} onClick={handleSaveReject}>
                Save Reject Status
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChildReelQualityCheck;