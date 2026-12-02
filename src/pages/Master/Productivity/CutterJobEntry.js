import React, { useState } from "react";
import { FaSave, FaTicketAlt, FaArrowRight, FaSearch, FaCheckCircle, FaTrash } from "react-icons/fa";
import classes from "./CutterJobEntry.module.css";

const CutterJobEntry = () => {
  // Configured default state string pointing to the first item in mock datasets for fast validation clicks
  const [jobCardSearchInput, setJobCardSearchInput] = useState("JC-CUT01-R001-101");
  const [activeJobCard, setActiveJobCard] = useState(null);

  // Production dataset pooling mock inputs populated from your AssignCutterMachine stage
  const mockStagedJobs = [
    { jobCardNo: "JC-CUT01-R001-101", childReel: "CR-MA001-101", jumboRollNo: "R001", gsm: 300, product: "DUPLEX BOARD", netWeight: "19.3 MT", sizeA: 96.5, sizeB: 91.5, totalSheets: 12450 },
    { jobCardNo: "JC-CUT02-R001-102", childReel: "CR-MA001-102", jumboRollNo: "R001", gsm: 300, product: "DUPLEX BOARD", netWeight: "17.9 MT", sizeA: 80.0, sizeB: 78.5, totalSheets: 14200 },
    { jobCardNo: "JC-CUT03-R002-301", childReel: "CR-MA003-301", jumboRollNo: "R002", gsm: 250, product: "KRAFT PAPER", netWeight: "17.9 MT", sizeA: 91.5, sizeB: 78.5, totalSheets: 11800 },
    { jobCardNo: "JC-CUT05-R003-501", childReel: "CR-MA005-501", jumboRollNo: "R003", gsm: 220, product: "LINER BOARD", netWeight: "19.3 MT", sizeA: 58.5, sizeB: 58.5, totalSheets: 18550 }
  ];

  // Forms management state layout matching user parameters
  const [productionForm, setProductionForm] = useState({
    primeSheet: "",
    stockLot: "",
    mix: ""
  });

  const [calculatedMetrics, setCalculatedMetrics] = useState({
    repulpSheets: 0,
    totalReams: "0.00",
    noReamsInBundle: 0,
    bundles: 0,
    looseReams: 0,
    looseSheets: 0,
    isValid: false
  });

  // Master calculation core engine using the referenced math logic rules
  const runLiveCalculations = (formValues, jobData) => {
    const prime = parseFloat(formValues.primeSheet) || 0;
    const stock = parseFloat(formValues.stockLot) || 0;
    const mixSheets = parseFloat(formValues.mix) || 0;

    // Waste calculations
    const repulpSheets = Math.max(0, jobData.totalSheets - prime - stock - mixSheets);
    
    const sheetPerReam1 = 144;
    const sheetPerReam2 = 72;
    let sheetPerReam = sheetPerReam1;

    let initialWeight = ((jobData.gsm * jobData.sizeA * jobData.sizeB * sheetPerReam1) / 10000000).toFixed(2);
    let reamWeight = parseFloat(initialWeight);

    if (reamWeight > 32.5) {
      reamWeight = parseFloat(((jobData.gsm * jobData.sizeA * jobData.sizeB * sheetPerReam2) / 10000000).toFixed(2));
      sheetPerReam = sheetPerReam2;
    }

    const noR = (65.0 / reamWeight) + 0.5;
    let noReamsInBundle = Math.round(noR);
    let bundleWeight = Math.round(noReamsInBundle * reamWeight);

    while (bundleWeight > 65) {
      noReamsInBundle -= 1;
      bundleWeight = Math.round(noReamsInBundle * reamWeight);
    }

    // Packaging metrics breakdown based exclusively on inputted PRIME sheets
    const totalPrimeReams = prime / sheetPerReam;
    const bundles = Math.floor(totalPrimeReams / noReamsInBundle) || 0;
    const rawLooseReams = totalPrimeReams % noReamsInBundle;
    const looseReams = Math.floor(rawLooseReams) || 0;
    const decimalRemainder = rawLooseReams - looseReams;
    const looseSheets = Math.round(decimalRemainder * sheetPerReam) || 0;

    setCalculatedMetrics({
      repulpSheets,
      totalReams: totalPrimeReams.toFixed(2),
      noReamsInBundle,
      bundles,
      looseReams,
      looseSheets,
      isValid: prime > 0 && repulpSheets >= 0
    });
  };

  const handleSearchJobCard = () => {
    if (!jobCardSearchInput.trim()) return;
    
    const targetClean = jobCardSearchInput.trim().toUpperCase();
    const matchedJob = mockStagedJobs.find(j => j.jobCardNo.toUpperCase().includes(targetClean));

    if (matchedJob) {
      setActiveJobCard(matchedJob);
      // Reset variables on new record match load
      const clearedForm = { primeSheet: "", stockLot: "", mix: "" };
      setProductionForm(clearedForm);
      setCalculatedMetrics({
        repulpSheets: matchedJob.totalSheets,
        totalReams: "0.00",
        noReamsInBundle: 0,
        bundles: 0,
        looseReams: 0,
        looseSheets: 0,
        isValid: false
      });
    } else {
      alert("Job Card Number reference entry not discovered on floor databases.");
    }
  };

  const handleInputChange = (field, value) => {
    const updatedForm = { ...productionForm, [field]: value };
    setProductionForm(updatedForm);
    if (activeJobCard) {
      runLiveCalculations(updatedForm, activeJobCard);
    }
  };

  const handleClearActiveJob = () => {
    setActiveJobCard(null);
    // When clearing out a parsed active card profile, reset input to original default string for convenient re-clicks
    setJobCardSearchInput("JC-CUT01-R001-101");
  };

  const handleFinalizeProduction = () => {
    alert(`Production results saved successfully for Job Card reference entry: ${activeJobCard.jobCardNo}`);
    handleClearActiveJob();
  };

  return (
    <div className={classes['job-entry-container']}>
      <div className={classes['page-header']}>
        <h2>Conversion QC</h2>
      </div>

      {/* SEARCH ROW CONTROLLER BAR */}
      <div className={classes['search-sticky-bar']}>
        <div className={classes['search-input-wrapper']}>
          <FaTicketAlt className={classes['input-left-icon']} />
          <input 
            type="text" 
            placeholder="Enter Job Card No (e.g. JC-CUT01-R001-101)..."
            value={jobCardSearchInput}
            onChange={(e) => setJobCardSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearchJobCard()}
          />
          <button onClick={handleSearchJobCard} className={classes['search-submit-btn']}>
            <FaSearch /> Load Job Card
          </button>
        </div>
        {activeJobCard && (
          <button className={classes['clear-active-btn']} onClick={handleClearActiveJob}>
            <FaTrash /> Change Card
          </button>
        )}
      </div>

      {/* DASHBOARD GRID WORKSPACE */}
      {!activeJobCard ? (
        <div className={classes['empty-dashboard-placeholder']}>
          <FaTicketAlt className={classes['large-placeholder-icon']} />
          <h3>Awaiting Job Card Entry Registration</h3>
          <p>Please supply a verified unique Job Card reference string above to populate tracking metrics blocks.</p>
        </div>
      ) : (
        <div className={classes['main-layout']}>
          
          {/* LEFT SECTION: Child Reel Details Data Staging Card */}
          <div className={classes['panel-section-left']}>
            <div className={classes['section-header-title']}>
              <h3>Child Reel</h3>
              <span className={classes['active-card-tag']}>{activeJobCard.jobCardNo}</span>
            </div>

            <div className={classes['profile-data-box']}>
              <div className={classes['data-row-item']}>
                <label>Reel Identifier No:</label>
                <strong>{activeJobCard.childReel}</strong>
              </div>
              <div className={classes['data-row-item']}>
                <label>Parent Jumbo Roll:</label>
                <span className={classes['jumbo-pill']}>{activeJobCard.jumboRollNo}</span>
              </div>
              <div className={classes['data-row-item']}>
                <label>Product Mapping Type:</label>
                <span>{activeJobCard.product}</span>
              </div>
              <div className={classes['data-row-item']}>
                <label>Material Base Weight:</label>
                <strong>{activeJobCard.gsm} GSM</strong>
              </div>
              <div className={classes['data-row-item']}>
                <label>Dimensions Profile:</label>
                <span>{activeJobCard.sizeA} mm × {activeJobCard.sizeB} mm</span>
              </div>
              <div className={classes['data-row-item']}>
                <label>Net Input Weight:</label>
                <span>{activeJobCard.netWeight}</span>
              </div>

              <div className={classes['total-sheets-highlight-strip']}>
                <span>Total Pool Sheets Input:</span>
                <strong>{activeJobCard.totalSheets.toLocaleString()} Pcs</strong>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION: Production Inputs and Calculated Metrics Grid Panel */}
          <div className={classes['panel-section-right']}>
            <div className={classes['section-header-title']}>
              <h3>Quality Allocation : </h3>
            </div>

            <div className={classes['form-metrics-container-grid']}>
              {/* Manual Input Grouping Container Box */}
              <div className={classes['inputs-form-block']}>
                <div className={classes['form-field-wrapper']}>
                  <label>Prime Sheets Count:</label>
                  <input 
                    type="number"
                    min="0"
                    placeholder="Enter prime sheet output count"
                    value={productionForm.primeSheet}
                    onChange={(e) => handleInputChange("primeSheet", e.target.value)}
                  />
                </div>

                <div className={classes['form-field-wrapper']}>
                  <label>Stock Lot Sheets:</label>
                  <input 
                    type="number"
                    min="0"
                    placeholder="0"
                    value={productionForm.stockLot}
                    onChange={(e) => handleInputChange("stockLot", e.target.value)}
                  />
                </div>

                <div className={classes['form-field-wrapper']}>
                  <label>Mix Lot Sheets:</label>
                  <input 
                    type="number"
                    min="0"
                    placeholder="0"
                    value={productionForm.mix}
                    onChange={(e) => handleInputChange("mix", e.target.value)}
                  />
                </div>

                <div className={classes['calc-item-row']}>
                  <span>Re-Pulp Waste (Calculated):</span>
                  <strong className={calculatedMetrics.repulpSheets > 1000 ? classes['alert-red'] : classes['text-green']}>
                    {calculatedMetrics.repulpSheets.toLocaleString()} Sheets
                  </strong>
                </div>
              </div>

              {/* Automatic Calculations Breakdown Staging Box */}
              <div className={classes['calculations-display-block']}>
                <h4>Details</h4>

              

                <div className={classes['calc-item-row']}>
                  <span>Total Prime Reams:</span>
                  <strong className={classes['metric-blue']}>{calculatedMetrics.totalReams} Rm</strong>
                </div>

                <div className={classes['calc-item-row']}>
                  <span>Reams Per Bundle Allocation:</span>
                  <strong>{calculatedMetrics.noReamsInBundle} Rm/Bndl</strong>
                </div>

                <div className={classes['calc-item-row']}>
                  <span>Total Bundles Generated:</span>
                  <strong className={classes['metric-green']}>{calculatedMetrics.bundles} Bndl</strong>
                </div>

                <div className={classes['calc-item-row']}>
                  <span>Balance Reems:</span>
                  <strong className={classes['metric-orange']}>{calculatedMetrics.looseReams} Rm</strong>
                </div>

                <div className={classes['calc-item-row']} style={{ borderTop: '1px dashed #dee2e6', paddingTop: '6px' }}>
                  <span>Balance Sheet:</span>
                  <span>{calculatedMetrics.looseSheets} Sh</span>
                </div>
              </div>
            </div>

            {/* ACTION FOOTER BAR ROW */}
            <div className={classes['workspace-footer-action-row']}>
              <button 
                className={classes['submit-finalize-btn']}
                disabled={!calculatedMetrics.isValid}
                onClick={handleFinalizeProduction}
              >
                <FaSave style={{ marginRight: '8px' }} /> Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CutterJobEntry;