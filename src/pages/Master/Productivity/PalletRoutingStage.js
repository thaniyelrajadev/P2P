import React, { useState } from "react";
import { FaSearch, FaPallet, FaMapMarkerAlt, FaSave, FaBarcode, FaBoxOpen } from "react-icons/fa";
import classes from "./PalletRoutingStage.module.css";

const PalletRoutingStage = () => {
  // 1. Search Bar Default State Value
  const [searchQuery, setSearchQuery] = useState("PLT-11072026-412");
  const [activePallet, setActivePallet] = useState(null);

  // Dropdown target state options mapping contexts
  const [selectedUnit, setSelectedUnit] = useState("");
  const [selectedGodown, setSelectedGodown] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");

  // Simulated Database mapping both Roll and Child Reel properties to uniform format architectures
  const simulatedPalletDatabase = {
    "PLT-11072026-412": {
      id: "PLT-11072026-412",
      totalWeight: 654.5,
      bundles: 10,
      reams: 6,
      sheets: 0,
      routeCardNo: "RC-MA001-101-01",
      childReel: "202607001C01",
      jumboRollNo: "202607001",
      status: "Sealed Pending Dispatch"
    }
  };

  const handlePalletSearch = () => {
    const trimmed = searchQuery.trim();
    const match = simulatedPalletDatabase[trimmed];

    if (match) {
      setActivePallet(match);
      // Pre-populate empty selections or let user configure clean maps
      setSelectedUnit("PM1");
      setSelectedGodown("Godown-A");
      setSelectedLocation("Zone-1");
    } else {
      setActivePallet(null);
      alert(`Pallet Reference "${trimmed}" not found in current staging database logs.`);
    }
  };

  const handleSaveRouting = () => {
    if (!selectedUnit || !selectedGodown || !selectedLocation) {
      alert("Missing parameter validation fields. Please map Unit, Godown, and Location configurations.");
      return;
    }

    const payloadManifest = {
      palletId: activePallet.id,
      assignedUnit: selectedUnit,
      assignedGodown: selectedGodown,
      assignedLocation: selectedLocation,
      timestamp: new Date().toLocaleString()
    };

    console.log("Saving routed configuration mapping data payload:", payloadManifest);
    alert(`Pallet ${activePallet.id} routed successfully to ${selectedUnit} -> ${selectedGodown} (${selectedLocation})`);
  };

  return (
    <div className={classes['palletizer-container']}>
      <div className={classes['page-header']}>
        <h2>Storage Allocation</h2>
        
      </div>

      {/* SEARCH ENGINE FRAMEWORK BLOCK */}
      <div className={classes['search-bar-wrapper']}>
        <div className={classes['search-input-field']}>
          <FaSearch className={classes['search-icon']} />
          <input 
            type="text"
            placeholder="Scan or input Target Pallet Barcode ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className={classes['search-submit-btn']} onClick={handlePalletSearch}>Search</button>
      </div>

      {!activePallet ? (
        <div className={classes['waiting-state-container']}>
          <div className={classes['waiting-graphic-box']}><FaBarcode className={classes['waiting-icon']} /></div>
          <h3>Awaiting Pallet Validation Lookup</h3>
          <p>Please click Search to pull structural payload verification manifests from the system floor ledger.</p>
        </div>
      ) : (
        <div className={classes['dual-column-workbench']}>
          
          {/* LEFT PANEL: READONLY PALLET SPECIFICATIONS DETAILS MAP */}
          <div className={classes['workbench-card-column']}>
            <div className={classes['column-header-strip']}>
              <h3><FaBoxOpen style={{ color: '#6c757d', marginRight: '6px' }} /> Pallet Specifications</h3>
              <span className={classes['counter-pill-gray']}>{activePallet.status}</span>
            </div>

            <div className={classes['details-card-wrapper']}>
              <div className={classes['data-item-row']}>
                <span>Pallet Identifier ID:</span>
                <strong>{activePallet.id}</strong>
              </div>
              <div className={classes['data-item-row']}>
                <span>Route Card No:</span>
                <strong>{activePallet.routeCardNo}</strong>
              </div>
              <div className={classes['data-item-row']}>
                <span>Child Reel No:</span>
                <strong>{activePallet.childReel}</strong>
              </div>
              <div className={classes['data-item-row']}>
                <span>Jumbo Source Roll:</span>
                <strong>{activePallet.jumboRollNo}</strong>
              </div>

              <hr className={classes['divider-line']} />

              <div className={classes['breakdown-grid-mini']}>
                <div className={classes['metric-pill-box']}>
                  <small>Bundles</small>
                  <strong>{activePallet.bundles} pcs</strong>
                </div>
                <div className={classes['metric-pill-box']}>
                  <small>Balance Reams</small>
                  <strong>{activePallet.reams} pcs</strong>
                </div>
                <div className={classes['metric-pill-box']}>
                  <small>Balance Sheets</small>
                  <strong>{activePallet.sheets} pcs</strong>
                </div>
              </div>

              <div className={classes['weight-total-highlight-row']}>
                <span>Total Staged Payload Gross Mass:</span>
                <strong>{activePallet.totalWeight.toFixed(1)} kg</strong>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: EDITABLE ROUTING INTERFACE FORM DROPDOWNS */}
          <div className={classes['workbench-card-column'] + ' ' + classes['highlight-border']}>
            <div className={classes['column-header-strip']}>
              <h3><FaMapMarkerAlt style={{ color: '#0d6efd' }} /> Allocation Destination</h3>
            </div>

            <div className={classes['routing-form-body']}>
              
              {/* DROPDOWN 1: UNIT SELECT */}
              <div className={classes['form-group-block']}>
                <label>Unit</label>
                <select 
                  className={classes['routing-dropdown-select']}
                  value={selectedUnit}
                  onChange={(e) => setSelectedUnit(e.target.value)}
                >
                  <option value="" disabled>-- Choose Plant Unit --</option>
                  <option value="PM1">PM 1</option>
                  <option value="PM2">PM 2</option>
                  
                </select>
              </div>

              {/* DROPDOWN 2: GODOWN SELECT */}
              <div className={classes['form-group-block']}>
                <label>Godown</label>
                <select 
                  className={classes['routing-dropdown-select']}
                  value={selectedGodown}
                  onChange={(e) => setSelectedGodown(e.target.value)}
                >
                  <option value="" disabled>-- Choose Target Godown --</option>
                  <option value="Godown-A">Godown A</option>
                  <option value="Godown-B">Godown B</option>
                  <option value="Godown-C">Godown C</option>
                </select>
              </div>

              {/* DROPDOWN 3: LOCATION STRATIFICATION */}
              <div className={classes['form-group-block']}>
                <label>Zone</label>
                <select 
                  className={classes['routing-dropdown-select']}
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                >
                  <option value="" disabled>-- Choose Specific Shelf Location Zone --</option>
                  <option value="Zone-1">Zone 1</option>
                  <option value="Zone-2">Zone 2</option>
                  <option value="Zone-3">Zone 3</option>
                  <option value="Buffer-Bay">Floor Buffer Bay Lane</option>
                </select>
              </div>

            </div>

            <div className={classes['workbench-actions-footer']}>
              <button className={classes['save-routing-btn']} onClick={handleSaveRouting}>
                <FaSave /> Commit & Save
              </button>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default PalletRoutingStage;