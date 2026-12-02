import React, { useState } from "react";
import { FaSearch, FaPallet, FaMapMarkerAlt, FaFilter, FaThList, FaCheck } from "react-icons/fa";
import classes from "./ViewPalletStore.module.css";
import DataTable from "./DataTable";

const ViewPalletStore = () => {
  // Updated mock database mapping jumboRollNo and childReel properties to uniform sequential format frameworks
  const [storePallets, setStorePallets] = useState([
    { id: "PLT-11072026-412", routeCardNo: "RC-MA001-101-01", childReel: "202607001C01", jumboRollNo: "202607001", totalWeight: 654.5, bundles: 10, reams: 6, sheets: 0, unit: "PM1", godown: "Godown-A", location: "Zone-1", status: "Allocated", timestamp: "7/11/2026, 02:45 PM", isCheckingIn: false },
    { id: "PLT-11072026-413", routeCardNo: "RC-MA001-102-01", childReel: "202607001C02", jumboRollNo: "202607001", totalWeight: 720.0, bundles: 12, reams: 4, sheets: 15, unit: "PM1", godown: "Godown-A", location: "Zone-2", status: "Allocated", timestamp: "7/11/2026, 03:12 PM", isCheckingIn: false },
    { id: "PLT-12072026-501", routeCardNo: "RC-MA003-301-01", childReel: "202607002C01", jumboRollNo: "202607002", totalWeight: 590.2, bundles: 8,  reams: 2, sheets: 50, unit: "PM2", godown: "Godown-B", location: "Zone-1", status: "Allocated", timestamp: "7/12/2026, 09:30 AM", isCheckingIn: false },
    { id: "PLT-12072026-502", routeCardNo: "RC-MA005-501-01", childReel: "202607003C01", jumboRollNo: "202607003", totalWeight: 450.8, bundles: 6,  reams: 0, sheets: 80, unit: "PM2", godown: "Godown-C", location: "Buffer-Bay", status: "Allocated", timestamp: "7/12/2026, 11:15 AM", isCheckingIn: false }
  ]);

  // Filter & Input State tracking
  const [textFilter, setTextFilter] = useState("");
  const [filterUnit, setFilterUnit] = useState("ALL");
  const [filterGodown, setFilterGodown] = useState("ALL");
  const [filterZone, setFilterZone] = useState("ALL");

  // Track extended row inspection state
  const [expandedPalletId, setExpandedPalletId] = useState(null);

  const toggleExpandRow = (id) => {
    setExpandedPalletId(prev => (prev === id ? null : id));
  };

  // Process the Check In warehouse transition log
  const handleCheckInPallet = (palletId) => {
    // 1. Instantly trigger visual success state change
    setStorePallets(prev => prev.map(pallet => 
      pallet.id === palletId ? { ...pallet, isCheckingIn: true, status: "Checked In" } : pallet
    ));

    // 2. Clear out log item from active tracking floor data pool after confirmation delay
    setTimeout(() => {
      setStorePallets(prev => prev.filter(pallet => pallet.id !== palletId));
      if (expandedPalletId === palletId) setExpandedPalletId(null);
    }, 800);
  };

  // Processing composite structural layout filters
  const filteredPallets = storePallets.filter((pallet) => {
    const searchMatch = 
      pallet.id.toLowerCase().includes(textFilter.toLowerCase()) ||
      pallet.routeCardNo.toLowerCase().includes(textFilter.toLowerCase()) ||
      pallet.childReel.toLowerCase().includes(textFilter.toLowerCase());
      
    const unitMatch = filterUnit === "ALL" || pallet.unit === filterUnit;
    const godownMatch = filterGodown === "ALL" || pallet.godown === filterGodown;
    const zoneMatch = filterZone === "ALL" || pallet.location === filterZone;

    return searchMatch && unitMatch && godownMatch && zoneMatch;
  });

  const columns = [
    {
      key: "idBlock",
      label: "Pallet ID / Assigned Route",
      render: (pallet) => (
        <>
          <div className={classes['pallet-tag-badge']}>
            <FaPallet className={classes['tag-pallet-icon']} /> {pallet.id}
          </div>
          <div className={classes['timestamp-stamp-lbl']}>{pallet.timestamp}</div>
        </>
      ),
    },
    {
      key: "routeCardNo",
      label: "Route Card Reference",
      render: (pallet) => <strong>{pallet.routeCardNo}</strong>,
    },
    {
      key: "childReel",
      label: "Child Reel Identifier",
      render: (pallet) => <span className={classes['reel-pill']}>{pallet.childReel}</span>,
    },
    {
      key: "totalWeight",
      label: "Total Weight",
      render: (pallet) => (
        <strong className={classes['weight-bold-text']}>{pallet.totalWeight.toFixed(1)} kg</strong>
      ),
    },
    {
      key: "mapping",
      label: "Structural Mapping",
      render: (pallet) => (
        <div className={classes['mapping-flow-trail']}>
          <span>{pallet.unit}</span> &rarr; <span>{pallet.godown}</span> &rarr; <span className={classes['zone-highlight-tag']}>{pallet.location}</span>
        </div>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      align: "center",
      render: (pallet) => {
        const isExpanded = expandedPalletId === pallet.id;
        return (
          <div className={classes['action-cell-layout']}>
            <button 
              className={classes['inspect-action-btn']}
              onClick={() => toggleExpandRow(pallet.id)}
              disabled={pallet.isCheckingIn}
            >
              {isExpanded ? "Hide Details" : "Breakdown"}
            </button>
            <button
              className={`${classes['checkin-action-btn']} ${pallet.isCheckingIn ? classes['btn-success-active'] : ""}`}
              onClick={() => handleCheckInPallet(pallet.id)}
              disabled={pallet.isCheckingIn}
            >
              {pallet.isCheckingIn ? (
                <><FaCheck /> Checked In</>
              ) : (
                "Check In"
              )}
            </button>
          </div>
        );
      },
    },
  ];

  const expandedPallet = filteredPallets.find((p) => p.id === expandedPalletId);

  return (
    <div className={classes['store-container']}>
      <div className={classes['page-header']}>
        <h2>Store Inventory</h2>
      </div>

      {/* COMPACT FILTER SYSTEM CONTROLLER SINGLE ROW BOX */}
      <div className={classes['filter-panel-wrapper']}>
        <div className={classes['filter-row-unified']}>
          {/* SEARCH COMPONENT INPUT */}
          <div className={classes['search-input-field']}>
            <FaSearch className={classes['search-icon']} />
            <input 
              type="text"
              placeholder="Filter by Pallet, Route Card, Reel ID..."
              value={textFilter}
              onChange={(e) => setTextFilter(e.target.value)}
            />
          </div>

          {/* UNIT DROPDOWN */}
          <div className={classes['filter-group']}>
            <label><FaFilter className={classes['mini-icon']} /> Unit:</label>
            <select value={filterUnit} onChange={(e) => setFilterUnit(e.target.value)} className={classes['filter-select']}>
              <option value="ALL">All Plant Units</option>
              <option value="PM1">PM 1</option>
              <option value="PM2">PM 2</option>
            </select>
          </div>

          {/* GODOWN DROPDOWN */}
          <div className={classes['filter-group']}>
            <label><FaMapMarkerAlt className={classes['mini-icon']} /> Godown:</label>
            <select value={filterGodown} onChange={(e) => setFilterGodown(e.target.value)} className={classes['filter-select']}>
              <option value="ALL">All Godowns</option>
              <option value="Godown-A">Godown A</option>
              <option value="Godown-B">Godown B</option>
              <option value="Godown-C">Godown C</option>
            </select>
          </div>

          {/* ZONE DROPDOWN */}
          <div className={classes['filter-group']}>
            <label><FaThList className={classes['mini-icon']} /> Zone:</label>
            <select value={filterZone} onChange={(e) => setFilterZone(e.target.value)} className={classes['filter-select']}>
              <option value="ALL">All Zones / Bays</option>
              <option value="Zone-1">Zone 1</option>
              <option value="Zone-2">Zone 2</option>
              <option value="Zone-3">Zone 3</option>
              <option value="Buffer-Bay">Floor Buffer Bay</option>
            </select>
          </div>
        </div>
      </div>

      {/* STORAGE INVENTORY RECORD DATATABLE CONTAINER */}
      <div className={classes['table-card-container']}>
        {filteredPallets.length === 0 ? (
          <div className={classes['empty-store-placeholder']}>
            <FaPallet className={classes['large-placeholder-icon']} />
            <h3>No Pallet Records Matched Filters</h3>
            <p>Modify search criteria strings or adjust selection drop-downs to match tracked configurations.</p>
          </div>
        ) : (
          <>
            <DataTable
              columns={columns}
              data={filteredPallets}
              rowKey={(pallet) => pallet.id}
              rowClassName={(pallet) => 
                `${classes['data-table-row']} ${expandedPalletId === pallet.id ? classes['row-selected-active'] : ""} ${pallet.isCheckingIn ? classes['row-checked-out'] : ""}`
              }
              emptyMessage="No Pallet Records Matched Filters"
            />

            {expandedPallet && (
              <div className={classes['expanded-panel-cell']}>
                <div className={classes['expanded-container-box']}>
                  <h4>Detailed Content Output Breakdown Manifest:</h4>
                  <div className={classes['breakdown-grid-mini']}>
                    <div className={classes['metric-pill-box']}>
                      <small>Bundles Count</small>
                      <strong>{expandedPallet.bundles} pcs</strong>
                    </div>
                    <div className={classes['metric-pill-box']}>
                      <small>Balance Reams</small>
                      <strong>{expandedPallet.reams} pcs</strong>
                    </div>
                    <div className={classes['metric-pill-box']}>
                      <small>Balance Sheets</small>
                      <strong>{expandedPallet.sheets} pcs</strong>
                    </div>
                    <div className={classes['metric-pill-box']}>
                      <small>Source Jumbo Roll</small>
                      <strong style={{ fontFamily: 'monospace' }}>{expandedPallet.jumboRollNo}</strong>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ViewPalletStore;