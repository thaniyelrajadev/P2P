import React, { useState } from "react";
import Barcode from "react-barcode";
import { FaDownload, FaSearch, FaBarcode, FaBoxes, FaScroll, FaLayerGroup, FaCheckCircle, FaUndo, FaPrint, FaEye, FaStickerMule, FaArrowLeft } from "react-icons/fa";
import classes from "./FinishedGoodsBarcodes.module.css";
import DataTable from "./DataTable";

const FinishedGoodsBarcodes = () => {
  const [finalizedProductionPool] = useState([
    { id: "JOB-101", jumboRollNo: "202607001", childReel: "202607001C01", lotType: "Prime Lot", routeCardNo: "RC-MA001-101-01", product: "DUPLEX BOARD", gsm: 300, sizeA: 96.5, sizeB: 91.5, noBundles: 10, reamsPerBundle: 5, looseReams: 5, looseSheets: 10 },
    { id: "JOB-102", jumboRollNo: "202607001", childReel: "202607001C02", lotType: "Stock Lot", routeCardNo: "RC-MA001-102-01", product: "DUPLEX BOARD", gsm: 300, sizeA: 80.0, sizeB: 78.5, noBundles: 4, reamsPerBundle: 6, looseReams: 2, looseSheets: 45 },
    { id: "JOB-103", jumboRollNo: "202607002", childReel: "202607002C01", lotType: "Prime Lot", routeCardNo: "RC-MA003-301-01", product: "KRAFT PAPER", gsm: 250, sizeA: 91.5, sizeB: 78.5, noBundles: 8, reamsPerBundle: 4, looseReams: 1, looseSheets: 12 },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [customPrintCounts, setCustomPrintCounts] = useState({});
  const [completedJobs, setCompletedJobs] = useState({});
  const [selectedJob, setSelectedJob] = useState(null);
  const [viewMode, setViewMode] = useState("table"); // "table" or "detail"

  const handleCountChange = (jobId, type, value) => {
    const numValue = parseInt(value) || 0;
    setCustomPrintCounts(prev => ({
      ...prev,
      [`${jobId}_${type}`]: numValue
    }));
  };

  const handleToggleJobCompletion = (jobId) => {
    setCompletedJobs(prev => ({
      ...prev,
      [jobId]: !prev[jobId]
    }));
  };

  const processDownload = (elementId, fileName) => {
    const svgElement = document.getElementById(elementId);
    if (!svgElement) return;

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const URL = window.URL || window.webkitURL || window;
    const blobURL = URL.createObjectURL(svgBlob);

    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0);

      const png = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = png;
      downloadLink.download = fileName;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };
    image.src = blobURL;
  };

  const downloadQuantifiedLabels = (jobId, prefix, defaultCount) => {
    const countKey = `${jobId}_${prefix.toLowerCase()}`;
    const targetCount = countKey in customPrintCounts ? customPrintCounts[countKey] : defaultCount;

    for (let idx = 1; idx <= targetCount; idx++) {
      setTimeout(() => {
        processDownload(`barcode-master-${jobId}-${prefix}`, `${prefix}_Label_Copy_${idx}.png`);
      }, idx * 150);
    }
  };

  const makePayloadStr = (item, type) => {
    return `RC:${item.routeCardNo}|CRRef:${item.childReel}|Lot:${item.lotType}|Prod:${item.product}|GSM:${item.gsm}|Type:${type}`;
  };

  const filteredProductionPool = (() => {
    const normalizeQuery = searchQuery.trim().toLowerCase();
    if (!normalizeQuery) return finalizedProductionPool;

    return finalizedProductionPool.filter((job) =>
      job.routeCardNo.toLowerCase().includes(normalizeQuery) ||
      job.childReel.toLowerCase().includes(normalizeQuery) ||
      job.product.toLowerCase().includes(normalizeQuery)
    );
  })();

  const handleViewJob = (job) => {
    setSelectedJob(job);
    setViewMode("detail");
  };

  const handleBackToTable = () => {
    setViewMode("table");
    setSelectedJob(null);
  };

  const groupedByJumboRolls = selectedJob ? { [selectedJob.jumboRollNo]: [selectedJob] } : (() => {
    return filteredProductionPool.reduce((acc, job) => {
      if (!acc[job.jumboRollNo]) acc[job.jumboRollNo] = [];
      acc[job.jumboRollNo].push(job);
      return acc;
    }, {});
  })();

  const jobCardsColumns = [
    {
      key: "childReel",
      label: "Child Reel",
      render: (job) => <span className={classes['badge-reel']}>{job.childReel}</span>,
    },
    { key: "product", label: "Product" },
    { key: "gsm", label: "GSM", render: (job) => `${job.gsm} gsm` },
    { key: "size", label: "Size (mm)", render: (job) => `${job.sizeA} × ${job.sizeB}` },
    { key: "noBundles", label: "Bundles" },
    {
      key: "totalReams",
      label: "Total Reams",
      render: (job) => (job.noBundles * job.reamsPerBundle) + job.looseReams,
    },
    {
      key: "printSticker",
      label: "Print Sticker",
      render: (job) => (
        <button
          className={classes['view-icon-btn']}
          onClick={() => handleViewJob(job)}
          title="View Details"
        >
          <FaBarcode />
        </button>
      ),
    },
  ];

  return (
    <div className={classes['labels-dashboard-container']}>
      <div className={classes['page-header-with-search']}>
        <h2>Print Reem / Bundle Sticker</h2>
        <div className={classes['search-bar-wrapper']}>
          <div className={classes['search-input-field']}>
            <FaSearch className={classes['search-icon']} />
            <input
              type="text"
              placeholder="Search Route Card / Reel / Product..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {viewMode === "table" ? (
        <>
          {filteredProductionPool.length > 0 ? (
            <div className={classes['table-wrapper']}>
              <DataTable
                columns={jobCardsColumns}
                data={filteredProductionPool}
                rowKey={(job) => job.id}
                rowClassName={(job) => (completedJobs[job.id] ? classes['table-row-completed'] : '')}
              />
            </div>
          ) : (
            <div className={classes['empty-search-state']}>
              <FaBarcode className={classes['empty-icon']} />
              <p>No jobs found for: <strong>"{searchQuery}"</strong></p>
            </div>
          )}
        </>
      ) : (
        <>


          {Object.entries(groupedByJumboRolls).map(([jumboRollNo, childJobs]) => (
            <div key={jumboRollNo} className={classes['jumbo-group-wrapper']}>
              <div className={classes['jumbo-master-banner']}>
                <h3>
                  Jumbo Roll :{" "}
                  <span className={classes['banner-highlight']}>
                    {jumboRollNo}
                  </span>
                </h3>

                <button
                  className={classes['back-icon-btn']}
                  onClick={handleBackToTable}
                  title="Back to Job Cards"
                >
                  <FaArrowLeft color="blue" />
                </button>
              </div>

              {childJobs.map((job) => {
                const totalReamsInProduction = (job.noBundles * job.reamsPerBundle) + job.looseReams;
                const bundlePrintCount = `${job.id}_bundle` in customPrintCounts ? customPrintCounts[`${job.id}_bundle`] : job.noBundles;
                const reamPrintCount = `${job.id}_ream` in customPrintCounts ? customPrintCounts[`${job.id}_ream`] : totalReamsInProduction;
                const isJobFinished = !!completedJobs[job.id];

                return (
                  <div key={job.id} className={`${classes['child-reel-card-block']} ${isJobFinished ? classes['card-block-completed'] : ""}`}>

                    <div className={classes['child-specs-strip']}>
                      <div className={classes['specs-meta-left']}>
                        <span className={classes['route-card-id-badge']}><FaBarcode /> {job.routeCardNo}</span>
                        <span>Reel: <strong className={classes['badge-text-green']}>{job.childReel}</strong></span>

                        <span className={job.lotType === "Prime Lot" ? classes['lot-tag-prime'] : classes['lot-tag-stock']}>
                          {job.lotType}
                        </span>

                        <span>{job.product}</span>
                        <span><strong>{job.gsm} gsm</strong></span>
                        <span>{job.sizeA} × {job.sizeB} mm</span>
                      </div>
                    </div>

                    {isJobFinished ? (
                      <div className={classes['global-success-card-banner']}>
                        <FaCheckCircle className={classes['banner-success-icon']} />
                        <div>
                          <h4>All Stickers Completed!</h4>
                          <p>Every dynamic barcode identity has been printed and sticked safely onto finished logistics volumes.</p>
                        </div>
                      </div>
                    ) : (
                      <div className={classes['print-management-panel']}>

                        {totalReamsInProduction > 0 && (
                          <div className={classes['control-row-item']}>
                            <div className={classes['row-info-left']}>
                              <FaScroll className={classes['icon-o']} />
                              <div>
                                <strong>Total Reams</strong>
                                <p className={classes['row-desc-sub']}>
                                  Requires <strong>{totalReamsInProduction} Total</strong> ({job.noBundles * job.reamsPerBundle} for Bundles + {job.looseReams} Loose Reams)
                                </p>
                              </div>
                            </div>

                            <div style={{ display: 'none' }}>
                              <Barcode id={`barcode-master-${job.id}-Ream`} value={makePayloadStr(job, "Ream")} width={1.4} height={55} fontSize={9} />
                            </div>

                            <div className={classes['action-controls-right']}>
                              <label>Print Qty:</label>
                              <input
                                type="number"
                                min="1"
                                className={classes['quantity-input']}
                                value={reamPrintCount}
                                onChange={(e) => handleCountChange(job.id, "ream", e.target.value)}
                              />
                              <button className={classes['execute-dl-btn']} onClick={() => downloadQuantifiedLabels(job.id, "Ream", totalReamsInProduction)}>
                                <FaPrint />
                              </button>
                            </div>
                          </div>
                        )}

                        {job.noBundles > 0 && (
                          <div className={classes['control-row-item']}>
                            <div className={classes['row-info-left']}>
                              <FaBoxes className={classes['icon-b']} />
                              <div>
                                <strong>Total Bundles</strong>
                                <p className={classes['row-desc-sub']}>Allocated Total in Pool: {job.noBundles} bundles</p>
                              </div>
                            </div>

                            <div style={{ display: 'none' }}>
                              <Barcode id={`barcode-master-${job.id}-Bundle`} value={makePayloadStr(job, "Bundle")} width={1.4} height={55} fontSize={9} />
                            </div>

                            <div className={classes['action-controls-right']}>
                              <label>Print Qty:</label>
                              <input
                                type="number"
                                min="1"
                                className={classes['quantity-input']}
                                value={bundlePrintCount}
                                onChange={(e) => handleCountChange(job.id, "bundle", e.target.value)}
                              />
                              <button className={classes['execute-dl-btn']} onClick={() => downloadQuantifiedLabels(job.id, "Bundle", job.noBundles)}>
                                <FaPrint />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <div className={classes['card-action-footer']}>
                      <button
                        type="button"
                        className={`${classes['global-complete-btn']} ${isJobFinished ? classes['btn-state-undo'] : classes['btn-state-complete']}`}
                        onClick={() => handleToggleJobCompletion(job.id)}
                      >
                        {isJobFinished ? (
                          <><FaUndo style={{ marginRight: '6px' }} /> Reopen Card Layout</>
                        ) : (
                          <><FaCheckCircle style={{ marginRight: '6px' }} /> Mark All Printed & Sticked Successfully</>
                        )}
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default FinishedGoodsBarcodes;