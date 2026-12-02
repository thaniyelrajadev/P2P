import React, { useMemo, useState } from "react";
import Barcode from "react-barcode";
import { FaArrowLeft, FaSearch, FaPrint, FaMapMarkerAlt } from "react-icons/fa";
import classes from "./ReelQc.module.css";
import { getStatusStyle, DEFAULT_STATUS } from "./ReelQc";

const ReelFinishing = ({ rollNo, maNo, setNo, rows = [], fgLocations = {}, onSaveLocation, onBack }) => {
  const [searchInput, setSearchInput] = useState("");
  const [scannedId, setScannedId] = useState(null);
  const [searchError, setSearchError] = useState("");

  const [editingLocationId, setEditingLocationId] = useState(null);
  const [locationEditValue, setLocationEditValue] = useState("");

  // Scan Reel or pick a reel from the list: typing + Enter narrows to one row;
  // clearing the box (or "Show full list") goes back to showing every reel in the Set.
  const handleScanSubmit = (e) => {
    e.preventDefault();
    const term = searchInput.trim().toUpperCase();
    setSearchError("");

    if (!term) {
      setScannedId(null);
      return;
    }

    const match = (Array.isArray(rows) ? rows : []).find((row) => row.childReel.trim().toUpperCase() === term);
    if (match) {
      setScannedId(match.id);
    } else {
      setScannedId(null);
      setSearchError(`No Child Reel found for "${searchInput}" in this Set.`);
    }
  };

  const handlePickFromList = (row) => {
    setScannedId(row.id);
    setSearchInput(row.childReel);
    setSearchError("");
  };

  const handleShowFullList = () => {
    setScannedId(null);
    setSearchInput("");
    setSearchError("");
  };

  const rowsToShow = useMemo(() => {
    const safeRows = Array.isArray(rows) ? rows : [];
    if (!scannedId) return safeRows;
    return safeRows.filter((row) => row.id === scannedId);
  }, [rows, scannedId]);

  const openLocationEditor = (row) => {
    setEditingLocationId(row.id);
    setLocationEditValue(fgLocations[row.id] || "");
  };

  const saveLocation = (id) => {
    onSaveLocation(id, locationEditValue.trim());
    setEditingLocationId(null);
  };

  const handleLocationKeyDown = (e, id) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveLocation(id);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setEditingLocationId(null);
    }
  };

  // Prints one "FG Location" sticker for a single Child Reel: barcode + QC status + location.
  const printLocationSticker = (row) => {
    const location = fgLocations[row.id] || "NOT SET";
    const printWindow = window.open("", "_blank");

    const html = `
    <html>
    <head>
      <title>FG Location Sticker</title>
      <style>
        @page{ size:100mm 60mm; margin:5mm; }
        body{ margin:0; padding:0; font-family:Arial,sans-serif; }
        .sticker{
          width:90mm; height:50mm;
          display:flex; flex-direction:column; justify-content:center; align-items:center;
          border:1px solid #000;
        }
        .title{ font-size:20px; font-weight:bold; margin-bottom:6px; }
        .barcode{ margin:6px 0; }
        .row{ font-size:14px; margin-top:4px; }
        .loc{ font-size:22px; font-weight:bold; letter-spacing:1px; margin-top:8px; }
        .qc{ font-size:13px; font-weight:bold; text-transform:uppercase; padding:2px 10px; border-radius:999px; border:1px solid #000; margin-top:4px; }
      </style>
    </head>
    <body>
      <div class="sticker">
        <div class="title">${row.childReel}</div>
        <svg class="barcode" id="bc-loc-${row.id}"></svg>
        <div class="qc">QC: ${row.qcStatus || "New"}</div>
        <div class="row">${row.sizeA} × ${row.sizeB} &nbsp;|&nbsp; ${row.reelWeight} MT</div>
        <div class="loc">FG LOCATION: ${location}</div>
      </div>
      <script src="https://cdn.jsdelivr.net/npm/jsbarcode/dist/JsBarcode.all.min.js"></script>
      <script>
        JsBarcode("#bc-loc-${row.id}", "${row.childReel}", { displayValue:false, height:40, width:2 });
        window.onload = function(){ setTimeout(function(){ window.print(); window.close(); }, 300); };
      </script>
    </body>
    </html>
    `;

    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
  };

  return (
    <div className={classes['jumbo-dashboard']} style={{ flexDirection: 'column', overflowY: 'auto', height: 'auto' }}>
      <div className={classes['master-panel']} style={{ width: '100%' }}>
        <div className={classes['panel-header']}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button
              className={classes.drawerCloseBtn}
              onClick={onBack}
              title="Back to MA Details"
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <FaArrowLeft color="blue" />
            </button>
            <div>
              <h2 style={{ margin: 0 }}>Reel Finishing</h2>
              <p style={{ margin: '2px 0 0', fontSize: '13px', color: '#6c757d' }}>
                <span className={classes['roll-badge']} style={{ marginRight: '8px' }}>{rollNo}</span>
                <span className={classes['ma-tag']} style={{ marginRight: '8px' }}>{maNo}</span>
                Set {setNo}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <form onSubmit={handleScanSubmit} className={classes['search-container-box']}>
              <input
                type="text"
                placeholder="Scan Reel or type Child Reel Ref..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className={classes['search-input-field']}
              />
              <button type="submit" className={classes['search-btn-trigger']}>
                <FaSearch style={{ marginRight: '4px' }} /> Search
              </button>
            </form>
            {searchError && (
              <p style={{ margin: 0, fontSize: '12px', color: '#c0392b' }}>{searchError}</p>
            )}
          </div>
        </div>

        {scannedId && (
          <p className={classes.infoText}>
            Showing scanned Child Reel only.{" "}
            <span style={{ cursor: 'pointer', textDecoration: 'underline' }} onClick={handleShowFullList}>
              Show full list
            </span>
          </p>
        )}
      </div>

      <div className={classes.tableCard} style={{ width: "100%", overflowX: "hidden", marginTop: '14px' }}>
        <div className={classes['table-responsive']}>
          <table className={classes['production-table']} style={{ width: "100%" }}>
            <thead style={{ backgroundColor: '#f8f9fa' }}>
              <tr>
                <th>Child Reel Ref</th>
                <th>Size A × Size B</th>
                <th>Net Weight</th>
                <th>QC Status</th>
                <th>FG Location</th>
                <th>Print Location Sticker</th>
              </tr>
            </thead>
            <tbody>
              {rowsToShow.map((row) => {
                const isEditingLocation = editingLocationId === row.id;
                const savedLocation = fgLocations[row.id] || "";
                const statusStyle = getStatusStyle(row.qcStatus || DEFAULT_STATUS);

                return (
                  <tr
                    key={row.id}
                    onClick={() => !scannedId && handlePickFromList(row)}
                    style={{ cursor: !scannedId ? 'pointer' : 'default' }}
                    title={!scannedId ? "Click row to focus this Child Reel" : undefined}
                  >
                    <td><span className={classes['ma-tag']}>{row.childReel}</span></td>
                    <td>{row.sizeA} mm × {row.sizeB} mm</td>
                    <td><strong>{row.reelWeight} MT</strong></td>
                    <td>
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '4px 10px',
                          borderRadius: '999px',
                          fontSize: '12px',
                          fontWeight: 600,
                          ...statusStyle,
                        }}
                      >
                        {row.qcStatus || DEFAULT_STATUS}
                      </span>
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      {isEditingLocation ? (
                        <div className={classes['weight-edit-container']}>
                          <input
                            type="text"
                            placeholder="e.g. A1-03"
                            className={classes['weight-input']}
                            value={locationEditValue}
                            onChange={(e) => setLocationEditValue(e.target.value)}
                            onKeyDown={(e) => handleLocationKeyDown(e, row.id)}
                            onBlur={() => saveLocation(row.id)}
                            autoFocus
                          />
                          <button
                            className={classes['save-weight-btn']}
                            onClick={() => saveLocation(row.id)}
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <span
                          className={classes['weight-trigger-text']}
                          onClick={() => openLocationEditor(row)}
                          title="Click to set / change FG Location"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        >
                          <FaMapMarkerAlt style={{ color: savedLocation ? '#1e7e34' : '#adb5bd' }} />
                          {savedLocation || "Not set"}
                        </span>
                      )}
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <div style={{ display: 'none' }}>
                        <Barcode id={`hidden-bc-${row.id}`} value={row.childReel} width={1.2} height={40} fontSize={10} />
                      </div>
                      <button
                        className={classes['download-btn-sm']}
                        onClick={() => printLocationSticker(row)}
                        title="Print Location Sticker"
                      >
                        <FaPrint />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {rowsToShow.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '18px', color: '#6c757d' }}>
                    No Child Reels to show.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReelFinishing;
