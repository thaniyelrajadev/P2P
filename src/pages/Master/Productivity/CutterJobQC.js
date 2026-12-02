import React, { useState } from "react";
import { FaTicketAlt, FaSearch, FaCheck, FaTimes, FaTrash, FaExclamationTriangle, FaClipboardCheck, FaSave, FaBarcode } from "react-icons/fa";
import classes from "./CutterJobQC.module.css";

const CutterJobQC = () => {
  // Pre-loaded example Job Card Number for simple single-click searching
  const [jobCardSearchInput, setJobCardSearchInput] = useState("JC-CUT01-R001-101");
  const [activeJobCard, setActiveJobCard] = useState(null);
  const [generatedRouteCard, setGeneratedRouteCard] = useState("");

  // Simulated Database containing the quantities already calculated in the previous Cutter Job Entry screen
  const mockStagedJobs = [
    { 
      jobCardNo: "JC-CUT01-R001-101", 
      childReel: "CR-MA001-101", 
      jumboRollNo: "R001", 
      gsm: 300, 
      product: "DUPLEX BOARD", 
      netWeight: "19.3 MT", 
      sizeA: 96.5, 
      sizeB: 91.5, 
      totalSheets: 12450,
      // Imported values calculated from the entry screen:
      importedPrimeSheets: 11500,
      importedStockSheets: 500,
      importedMixSheets: 200,
      repulpSheets: 250, 
      totalReams: "79.86", 
      noReamsInBundle: 12, 
      bundles: 6, 
      looseReams: 7, 
      looseSheets: 120 
    },
    { 
      jobCardNo: "JC-CUT02-R001-102", 
      childReel: "CR-MA001-102", 
      jumboRollNo: "R001", 
      gsm: 300, 
      product: "DUPLEX BOARD", 
      netWeight: "17.9 MT", 
      sizeA: 80.0, 
      sizeB: 78.5, 
      totalSheets: 14200,
      importedPrimeSheets: 13500,
      importedStockSheets: 400,
      importedMixSheets: 100,
      repulpSheets: 200, 
      totalReams: "93.75", 
      noReamsInBundle: 15, 
      bundles: 6, 
      looseReams: 3, 
      looseSheets: 108 
    }
  ];

  // Quality Control Workflow States
  const [bundleQC, setBundleQC] = useState({ status: null, rejectedQty: "", remarks: "" });
  const [reamQC, setReamQC] = useState({ status: null, rejectedQty: "", remarks: "" });
  const [activeRejectPanel, setActiveRejectPanel] = useState(null); // 'bundle' or 'ream'

  const handleSearchJobCard = () => {
    if (!jobCardSearchInput.trim()) return;
    const matchedJob = mockStagedJobs.find(j => j.jobCardNo.toUpperCase().includes(jobCardSearchInput.trim().toUpperCase()));

    if (matchedJob) {
      setActiveJobCard(matchedJob);
      setGeneratedRouteCard(""); 
      setBundleQC({ status: null, rejectedQty: "", remarks: "" });
      setReamQC({ status: null, rejectedQty: "", remarks: "" });
      setActiveRejectPanel(null);
    } else {
      alert("Job Card registration record reference not discovered.");
    }
  };

  const handleClearActiveJob = () => {
    setActiveJobCard(null);
    setJobCardSearchInput("JC-CUT01-R001-101"); 
    setGeneratedRouteCard("");
  };

  // Automatically builds Route Card reference safely from verified states on finalize click
  const handleFinalizeQCReport = () => {
    const cleanPrefixNo = activeJobCard.jobCardNo.replace("JC-", "RC-");
    setGeneratedRouteCard(cleanPrefixNo);
    alert(`Success! QC Report submitted and Route Card ${cleanPrefixNo} has been automatically created.`);
  };

  return (
    <div className={classes['qc-dashboard-container']}>
      <div className={classes['page-header']}>
        <h2>Route Card (QC Check)</h2>
              </div>

      {/* SEARCH COMMAND STRIP BAR */}
      <div className={classes['search-sticky-bar']}>
        <div className={classes['search-input-wrapper']}>
          <FaTicketAlt className={classes['input-left-icon']} />
          <input 
            type="text" 
            placeholder="Scan or enter Job Card ID..."
            value={jobCardSearchInput}
            onChange={(e) => setJobCardSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearchJobCard()}
          />
          <button onClick={handleSearchJobCard} className={classes['search-submit-btn']}>
            <FaSearch /> Load Inspection Sheet
          </button>
        </div>
        {activeJobCard && (
          <button className={classes['clear-active-btn']} onClick={handleClearActiveJob}>
            <FaTrash /> Change Card
          </button>
        )}
      </div>

      {/* WORKSPACE LAYER MAPPING */}
      {!activeJobCard ? (
        <div className={classes['empty-dashboard-placeholder']}>
          <FaClipboardCheck className={classes['large-placeholder-icon']} />
          <h3>Awaiting Quality Control Sheet Authorization</h3>
          <p>Click "Load Inspection Sheet" to view data metrics fetched from the Entry Screen.</p>
        </div>
      ) : (
        <div className={classes['main-layout']}>
          
          {/* LEFT SECTION: Read-Only Imported Metadata */}
          <div className={classes['panel-section-left']}>
            <div className={classes['section-header-title']}>
              <h3>Job Card</h3>
              <span className={classes['active-card-tag']}>{activeJobCard.jobCardNo}</span>
            </div>

            <div className={classes['profile-data-box']}>
              <div className={classes['data-row-item']}><label>Reel No:</label><strong>{activeJobCard.childReel}</strong></div>
              <div className={classes['data-row-item']}><label>Jumbo Roll:</label><span className={classes['jumbo-pill']}>{activeJobCard.jumboRollNo}</span></div>
              <div className={classes['data-row-item']}><label>Product :</label><span>{activeJobCard.product}</span></div>
              
              <div className={classes['data-row-item']}><label>Base Weight:</label><strong>{activeJobCard.gsm} GSM</strong></div>
              
              <div className={classes['divider-line']}></div>
              
              <div className={classes['data-row-item']}><label>Prime Sheets Staged:</label><span className={classes['quantity-badge']}>{activeJobCard.importedPrimeSheets.toLocaleString()} sh</span></div>
              <div className={classes['data-row-item']}><label>Stock Lot Sheets:</label><span>{activeJobCard.importedStockSheets.toLocaleString()} sh</span></div>
              <div className={classes['data-row-item']}><label>Mix Lot Sheets:</label><span>{activeJobCard.importedMixSheets.toLocaleString()} sh</span></div>
              
              <div className={classes['total-sheets-highlight-strip']}>
                <span>Total Pool Sheets Input:</span><strong>{activeJobCard.totalSheets.toLocaleString()} Pcs</strong>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION: Interactive Quality Checking Verification Zone */}
          <div className={classes['panel-section-right']}>
            {/* <div className={classes['section-header-title']}>
              <h3>Quality Evaluation Workbench</h3>
            </div> */}

            {/* Dynamic success notice strip after route card processes */}
            {generatedRouteCard && (
              <div className={classes['route-card-success-banner']}>
                <FaBarcode className={classes['success-banner-icon']} />
                <div>
                  <strong>Route Card Created Automatically:</strong>
                  <span className={classes['route-card-text-highlight']}> {generatedRouteCard}</span>
                </div>
              </div>
            )}

            <div className={classes['qc-split-layout']}>
              
              {/* Primary Evaluation Operations Controls Column */}
              <div className={classes['qc-main-controls']}>
                
                {/* 1. BUNDLES AUDIT UNIT CARD */}
                <div className={`${classes['qc-row-box']} ${bundleQC.status === 'accepted' ? classes['box-accepted'] : bundleQC.status === 'rejected' ? classes['box-rejected'] : ''}`}>
                  <div className={classes['qc-metric-header']}>
                    <span>Total Bundles Generated</span>
                    <strong className={classes['metric-green']}>{activeJobCard.bundles} Bndl</strong>
                  </div>
                  <div className={classes['qc-action-triggers']}>
                    <button 
                      className={`${classes['btn-qc-ok']} ${bundleQC.status === 'accepted' ? classes['btn-active-ok'] : ''}`}
                      disabled={activeJobCard.bundles === 0}
                      onClick={() => { setBundleQC({ status: 'accepted', rejectedQty: '', remarks: '' }); if(activeRejectPanel=='bundle') setActiveRejectPanel(null); }}
                    >
                      <FaCheck /> Prime OK
                    </button>
                    <button 
                      className={`${classes['btn-qc-reject']} ${bundleQC.status === 'rejected' ? classes['btn-active-reject'] : ''}`}
                      disabled={activeJobCard.bundles === 0}
                      onClick={() => { setBundleQC(p => ({ ...p, status: 'rejected' })); setActiveRejectPanel('bundle'); }}
                    >
                      <FaTimes /> Reject
                    </button>
                  </div>
                </div>

                {/* 2. LOOSE REAMS AUDIT UNIT CARD */}
                <div className={`${classes['qc-row-box']} ${reamQC.status === 'accepted' ? classes['box-accepted'] : reamQC.status === 'rejected' ? classes['box-rejected'] : ''}`}>
                  <div className={classes['qc-metric-header']}>
                    <span>Balance Reams</span>
                    <strong className={classes['metric-orange']}>{activeJobCard.looseReams} Rm</strong>
                  </div>
                  <div className={classes['qc-action-triggers']}>
                    <button 
                      className={`${classes['btn-qc-ok']} ${reamQC.status === 'accepted' ? classes['btn-active-ok'] : ''}`}
                      disabled={activeJobCard.looseReams === 0}
                      onClick={() => { setReamQC({ status: 'accepted', rejectedQty: '', remarks: '' }); if(activeRejectPanel=='ream') setActiveRejectPanel(null); }}
                    >
                      <FaCheck /> Prime OK
                    </button>
                    <button 
                      className={`${classes['btn-qc-reject']} ${reamQC.status === 'rejected' ? classes['btn-active-reject'] : ''}`}
                      disabled={activeJobCard.looseReams === 0}
                      onClick={() => { setReamQC(p => ({ ...p, status: 'rejected' })); setActiveRejectPanel('ream'); }}
                    >
                      <FaTimes /> Reject
                    </button>
                  </div>
                </div>

                {/* 3. LOOSE BALANCE SHEETS REJECTION DATA BLOCK */}
                <div className={`${classes['qc-row-box']} ${classes['box-auto-failed']}`}>
                  <div className={classes['qc-metric-header']}>
                    <span>Balance Sheets Remnants</span>
                    <strong className={classes['metric-gray']}>{activeJobCard.looseSheets} Sh</strong>
                  </div>
                  <div className={classes['auto-reject-alert']}>
                    <FaExclamationTriangle /> Auto-Rejected (Fails Full Ream)
                  </div>
                </div>

                {/* RUN SUMMARY FOOTER STRIP */}
                <div className={classes['info-strip-footer']}>
                  <span>Re-Pulp Waste: <strong>{activeJobCard.repulpSheets.toLocaleString()} Sh</strong></span>
                  <span>Total Prime Reams: <strong>{activeJobCard.totalReams} Rm</strong></span>
                  <span>Reams Per Bundle: <strong>{activeJobCard.noReamsInBundle} Rm</strong></span>
                </div>

                {/* SUBMIT COMPONENT ACTION */}
                <div className={classes['workspace-footer-action-row']}>
                  <button 
                    className={classes['submit-finalize-btn']}
                    disabled={
                      (activeJobCard.bundles > 0 && !bundleQC.status) || 
                      (activeJobCard.looseReams > 0 && !reamQC.status)
                    }
                    onClick={handleFinalizeQCReport}
                  >
                    <FaSave style={{ marginRight: '8px' }} /> Finalize Floor Audit Logs
                  </button>
                </div>
              </div>

              {/* DYNAMIC SIDE-PANEL DATA DRAWER LOGGING REJECTIONS INLINE */}
              {activeRejectPanel && (
                <div className={classes['qc-rejection-side-panel']}>
                  <h4>{activeRejectPanel === 'bundle' ? "Bundle Rejection Log" : "Ream Rejection Log"}</h4>
                  
                  <div className={classes['form-field-wrapper']}>
                    <label>Qty Rejected ({activeRejectPanel === 'bundle' ? 'Bundles' : 'Reams'}):</label>
                    <input 
                      type="number" 
                      min="1" 
                      max={activeRejectPanel === 'bundle' ? activeJobCard.bundles : activeJobCard.looseReams}
                      placeholder="Enter quantity count" 
                      value={activeRejectPanel === 'bundle' ? bundleQC.rejectedQty : reamQC.rejectedQty}
                      onChange={(e) => {
                        const val = e.target.value;
                        if(activeRejectPanel === 'bundle') setBundleQC(p => ({ ...p, rejectedQty: val }));
                        else setReamQC(p => ({ ...p, rejectedQty: val }));
                      }}
                    />
                  </div>

                  <div className={classes['form-field-wrapper']}>
                    <label>Defect Discrepancy Remarks:</label>
                    <textarea 
                      rows="4"
                      placeholder="Specify reasoning for failure log..."
                      value={activeRejectPanel === 'bundle' ? bundleQC.remarks : reamQC.remarks}
                      onChange={(e) => {
                        const val = e.target.value;
                        if(activeRejectPanel === 'bundle') setBundleQC(p => ({ ...p, remarks: val }));
                        else setReamQC(p => ({ ...p, remarks: val }));
                      }}
                    />
                  </div>
                  
                  <button 
                    className={classes['btn-close-panel']}
                    onClick={() => setActiveRejectPanel(null)}
                  >
                    Lock Defect Parameters
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default CutterJobQC;