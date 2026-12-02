import React, { useState, useMemo } from "react";
import Barcode from "react-barcode";
import { FaDownload, FaPallet, FaWeightHanging, FaPlus, FaTrash, FaBarcode, FaSearch, FaPrint, FaArrowLeft, FaEdit, FaCheck } from "react-icons/fa";
import classes from "./PalletLoadStaging.module.css";

const PalletLoadStaging = () => {
  // Navigation state
  const [currentView, setCurrentView] = useState("jobCards"); // "jobCards" or "palletStaging"
  const [selectedJobCard, setSelectedJobCard] = useState(null);

  // Sample Job Cards Data
  const [jobCards] = useState([
    { id: "JC-4001", childReelNo: "CR-10231", customer: "Sundaram Papers", product: "Maplitho", gsm: "70", size: "23 x 36", routeCardNo: "RC-MA001-101-01" },
    { id: "JC-4002", childReelNo: "CR-10232", customer: "Alpha Packaging Corp", product: "Art Paper", gsm: "120", size: "17 x 22", routeCardNo: "RC-MA001-101-01" },
    { id: "JC-4003", childReelNo: "CR-10233", customer: "Omega Prints Ltd", product: "Coated Paper", gsm: "90", size: "20 x 25", routeCardNo: "RC-MA001-101-01" },
    { id: "JC-4004", childReelNo: "CR-10234", customer: "Global Paper Co", product: "Newsprint", gsm: "55", size: "25 x 38", routeCardNo: "RC-MA003-301-01" },
    { id: "JC-4005", childReelNo: "CR-10235", customer: "Century Paper Mills", product: "kraft Paper", gsm: "80", size: "18 x 24", routeCardNo: "RC-MA003-301-01" },
  ]);

  // Pallet Loading States
  const selectedUnit = "PM1";
  const selectedGodown = "Godown-A";
  const selectedLocation = "Zone-1";
  const palletMaxCapacity = 1000;

  const [searchQuery, setSearchQuery] = useState("");
  const [activeLoadedQuery, setActiveLoadedQuery] = useState("");
  const [floorInventory, setFloorInventory] = useState([
    { id: "INV-001", routeCardNo: "RC-MA001-101-01", type: "Bundle", unitWeight: 54.5, count: 65, label: "Bundles Stock" },
    { id: "INV-002", routeCardNo: "RC-MA001-101-01", type: "Ream", unitWeight: 18.2, count: 120, label: "Balance Reams Stock" },
    { id: "INV-007", routeCardNo: "RC-MA003-301-01", type: "Bundle", unitWeight: 62.0, count: 10, label: "Bundles Stock" },
  ]);

  const routeCardOrdersRegistry = {
    "RC-MA001-101-01": [
      { orderNo: "ORD-9901", customerName: "Alpha Packaging Corp" },
      { orderNo: "ORD-9902", customerName: "Omega Prints Ltd" }
    ],
    "RC-MA003-301-01": [
      { orderNo: "ORD-9903", customerName: "Global Paper Co" }
    ]
  };

  const [quantityInputs, setQuantityInputs] = useState({});
  const [palletCart, setPalletCart] = useState([]);
  const [editingItemId, setEditingItemId] = useState(null);
  const [finalizedPalletBarcode, setFinalizedPalletBarcode] = useState(null);

  // Handle job card load click
  const handleLoadJobCard = (jobCard) => {
    setSelectedJobCard(jobCard);
    setSearchQuery(jobCard.routeCardNo);
    setActiveLoadedQuery(jobCard.routeCardNo);
    setCurrentView("palletStaging");
  };

  // Handle back to job cards
  const handleBackToJobCards = () => {
    setCurrentView("jobCards");
    setSelectedJobCard(null);
    resetPalletizer();
  };

  // Pallet Functions
  const handleSearchSubmit = () => {
    setActiveLoadedQuery(searchQuery.trim());
  };

  const availableOrdersForRouteCard = useMemo(() => {
    if (!activeLoadedQuery) return [];
    return routeCardOrdersRegistry[activeLoadedQuery] || [];
  }, [activeLoadedQuery]);

  const visibleFloorInventory = useMemo(() => {
    if (!activeLoadedQuery) return [];
    return floorInventory.filter(item =>
      item.routeCardNo.toLowerCase().includes(activeLoadedQuery.toLowerCase()) && Number(item.count) > 0
    );
  }, [floorInventory, activeLoadedQuery]);

  const palletTotals = useMemo(() => {
    return palletCart.reduce(
      (acc, item) => {
        acc.weight += item.unitWeight * item.count;
        if (item.type === "Bundle") acc.bundles += item.count;
        if (item.type === "Ream") acc.reams += item.count;
        if (item.type === "SheetsTotal") acc.sheets += item.count;
        return acc;
      },
      { weight: 0, bundles: 0, reams: 0, sheets: 0 }
    );
  }, [palletCart]);

  const groupedPalletOrders = useMemo(() => {
    const groups = {};
    palletCart.forEach(item => {
      const key = item.orderNo;
      if (!groups[key]) {
        groups[key] = {
          orderNo: item.orderNo,
          customerName: item.customerName,
          bundles: 0,
          reams: 0,
          sheets: 0,
          weight: 0,
          items: [],
          isUnassigned: item.isUnassigned
        };
      }
      groups[key].items.push(item);
      groups[key].weight += item.unitWeight * item.count;
      if (item.type === "Bundle") groups[key].bundles += item.count;
      if (item.type === "Ream") groups[key].reams += item.count;
      if (item.type === "SheetsTotal") groups[key].sheets += item.count;
    });
    return Object.values(groups);
  }, [palletCart]);

  const hasUnassignedItems = palletCart.some(item => item.isUnassigned);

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

  const handleInputChange = (itemId, val, maxCapacity) => {
    const parsed = parseInt(val, 10);
    if (isNaN(parsed) || parsed < 1) {
      setQuantityInputs(prev => ({ ...prev, [itemId]: "" }));
      return;
    }
    const safeVal = Math.min(parsed, maxCapacity);
    setQuantityInputs(prev => ({ ...prev, [itemId]: safeVal }));
  };

  const handleAddItemToPallet = (item) => {
    const isBulkType = item.type === "Bundle" || item.type === "Ream";

    const userQtyInput = quantityInputs[item.id];
    const quantityToLoad = isBulkType
      ? (userQtyInput !== "" && userQtyInput !== undefined ? Number(userQtyInput) : 1)
      : Number(item.count);

    if (quantityToLoad <= 0 || quantityToLoad > Number(item.count)) {
      alert("Please enter a valid loading quantity amount.");
      return;
    }

    const absoluteAddedWeight = item.unitWeight * quantityToLoad;

    if (palletTotals.weight + absoluteAddedWeight > palletMaxCapacity) {
      alert(`Action Blocked: Weight limit exceeded!`);
      return;
    }

    setFloorInventory(prev =>
      prev.map(i => i.id === item.id ? { ...i, count: Number(i.count) - quantityToLoad } : i)
    );

    setPalletCart(prev => {
      return [...prev, {
        ...item,
        floorId: item.id,
        id: `${item.id}-${Date.now()}`,
        orderNo: "UNASSIGNED",
        customerName: "-- Assign Order --",
        count: quantityToLoad,
        isUnassigned: true
      }];
    });

    setQuantityInputs(prev => ({ ...prev, [item.id]: "" }));
  };

  const handleAssignOrder = (cartItemId, orderNo) => {
    const order = availableOrdersForRouteCard.find(o => o.orderNo === orderNo);
    if (!order) return;

    setPalletCart(prev =>
      prev.map(item =>
        item.id === cartItemId
          ? { ...item, orderNo, customerName: order.customerName, isUnassigned: false }
          : item
      )
    );
    setEditingItemId(null);
  };

  const handleRemoveItem = (item) => {
    setFloorInventory(prev =>
      prev.map(i => i.id === item.floorId ? { ...i, count: Number(i.count) + Number(item.count) } : i)
    );
    setPalletCart(prev => prev.filter(i => i.id !== item.id));
  };

  const handleFinalizePallet = () => {
    if (palletCart.length === 0) {
      alert("Please load package production stock assets onto the pallet registry first.");
      return;
    }

    if (hasUnassignedItems) {
      alert("Please assign all items to orders before printing. Click the edit icon on unassigned items.");
      return;
    }

    const today = new Date();
    const dd = String(today.getDate()).padStart(2, "0");
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const yyyy = today.getFullYear();
    const uniqueId = Math.floor(100 + Math.random() * 900);

    const generatedPalletName = `PLT-${dd}${mm}${yyyy}-${uniqueId}`;
    const orderSummary = groupedPalletOrders.map(g => `${g.orderNo}(B:${g.bundles},R:${g.reams})`).join(";");
    const barcodePayload = `PalletNo:${generatedPalletName}|Unit:${selectedUnit}|Orders:${orderSummary}|TotWt:${palletTotals.weight.toFixed(1)}kg`;

    setFinalizedPalletBarcode({
      name: generatedPalletName,
      payload: barcodePayload
    });
  };

  const resetPalletizer = () => {
    setFloorInventory(prev => {
      return prev.map(floorItem => {
        const matchingCartItems = palletCart.filter(c => c.floorId === floorItem.id);
        const totalRestoredCount = matchingCartItems.reduce((acc, c) => acc + Number(c.count), 0);
        return { ...floorItem, count: Number(floorItem.count) + totalRestoredCount };
      });
    });
    setPalletCart([]);
    setFinalizedPalletBarcode(null);
    setEditingItemId(null);
  };

  // ===== JOB CARDS VIEW =====
  if (currentView === "jobCards") {
    return (
      <div className={classes['palletizer-container']}>
        <div className={classes['page-header']}>
          <h2>Load Pallet</h2>
        </div>

        <div className={classes['job-cards-table-wrapper']}>
          <table className={classes['job-cards-table']}>
            <thead>
              <tr>
                <th>Child Reel No</th>
                <th>Customer</th>
                <th>Product</th>
                <th>GSM</th>
                <th>Size (A x B)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {jobCards.map((card) => (
                <tr key={card.id} className={classes['job-card-row']}>
                  <td className={classes['cell-reel']}>{card.childReelNo}</td>
                  <td className={classes['cell-customer']}>{card.customer}</td>
                  <td className={classes['cell-product']}>{card.product}</td>
                  <td className={classes['cell-gsm']}>{card.gsm}</td>
                  <td className={classes['cell-size']}>{card.size}</td>
                  <td className={classes['cell-action']}>
                    <button
                      className={classes['load-btn']}
                      onClick={() => handleLoadJobCard(card)}
                      title="Load Pallet for this Job Card"
                    >
                      <FaPallet /> Load
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // ===== PALLET STAGING VIEW =====
  return (
    <div className={classes['palletizer-container']}>
      {/* HEADER WITH BACK BUTTON AND SEARCH */}
      <div className={classes['pallet-header-layout']}>
        <div className={classes['header-left-section']}>
          <button className={classes['back-btn']} onClick={handleBackToJobCards}>
            <FaArrowLeft /> Back to Job Cards
          </button>
          {selectedJobCard && (
            <div className={classes['selected-jobcard-badge']}>
              <span className={classes['badge-label']}>Selected Job Card:</span>
              <span className={classes['badge-value']}>{selectedJobCard.id}</span>
              <span className={classes['badge-product']}>{selectedJobCard.product}</span>
            </div>
          )}
        </div>

        {/* SEARCH BAR ON RIGHT */}
        <div className={classes['header-right-section']}>
          <div className={classes['search-bar-wrapper-header']}>
            <div className={classes['search-input-field']}>
              <FaSearch className={classes['search-icon']} />
              <input
                type="text"
                placeholder="Route Card code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className={classes['search-submit-btn']} onClick={handleSearchSubmit}>Search</button>
          </div>
        </div>
      </div>

      {!activeLoadedQuery ? (
        <div className={classes['waiting-state-container']}>
          <div className={classes['waiting-graphic-box']}><FaBarcode className={classes['waiting-icon']} /></div>
          <h3>Awaiting Search Initialization</h3>
          <p>Search a Route Card identifier value to load structural asset metrics.</p>
        </div>
      ) : (
        <div className={classes['dual-column-workbench']}>

          {/* LEFT COLUMN: SOURCE STAGING FLOOR */}
          <div className={classes['workbench-card-column']}>
            <div className={classes['column-header-strip']}>
              <h3>Bundles and Reams Details</h3>
              <span className={classes['counter-pill-gray']}>{visibleFloorInventory.length} item lines</span>
            </div>

            <div className={classes['inventory-list-scroll']}>
              {visibleFloorInventory.length === 0 ? (
                <div className={classes['empty-state-notice']}>No matching stock lines available.</div>
              ) : (
                visibleFloorInventory.map(item => {
                  const isBulkType = item.type === "Bundle" || item.type === "Ream";
                  return (
                    <div key={item.id} className={classes['inventory-row-item']} style={{ flexDirection: 'column', alignItems: 'stretch', gap: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div className={classes['row-info-block']}>
                          <span className={`${classes['type-tag-micro']} ${classes['tag-' + item.type]}`}>{item.type}</span>
                          <strong className={classes['row-main-lbl']}>{item.label} ({item.unitWeight} kg/ea)</strong>
                          <small className={classes['row-ref-sub']}>Stock Balance: <strong>{item.count} units</strong></small>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'flex-end', paddingTop: '6px', borderTop: '1px dashed #f1f3f5' }}>
                        {isBulkType && (
                          <input
                            type="number"
                            min="1"
                            max={item.count}
                            placeholder="Qty"
                            className={classes['bulk-qty-input']}
                            value={quantityInputs[item.id] !== undefined ? quantityInputs[item.id] : ""}
                            onChange={(e) => handleInputChange(item.id, e.target.value, item.count)}
                          />
                        )}

                        <button className={classes['add-item-btn']} onClick={() => handleAddItemToPallet(item)}>
                          <FaPlus /> Load
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: ACTIVE PALLET */}
          <div className={classes['workbench-card-column'] + ' ' + classes['highlight-border']}>
            <div className={classes['column-header-strip']}>
              <h3><FaPallet style={{ color: '#0d6efd' }} /> Active Pallet Build Manifest</h3>
              {hasUnassignedItems && (
                <span style={{ fontSize: '0.7rem', background: '#fff3cd', color: '#856404', padding: '2px 8px', borderRadius: '4px', fontWeight: '600' }}>
                   Unassigned Items
                </span>
              )}
            </div>

            <div className={classes['pallet-weight-bar-card']}>
              <div className={classes['bar-labels-row']}>
                <span>Payload Capacity</span>
                <strong>{palletTotals.weight.toFixed(1)} / {palletMaxCapacity} kg</strong>
              </div>
              <div className={classes['progress-track-rail']}>
                <div className={classes['progress-fill-indicator']} style={{ width: `${Math.min(100, (palletTotals.weight / palletMaxCapacity) * 100)}%` }} />
              </div>
            </div>

            <div className={classes['inventory-list-scroll-short']}>
              {groupedPalletOrders.length === 0 ? (
                <div className={classes['empty-state-notice']}>Pallet is empty. Map and load staging items.</div>
              ) : (
                groupedPalletOrders.map((group) => (
                  <div key={group.orderNo} style={{ border: group.isUnassigned ? '2px solid #ffc107' : '1px solid #dee2e6', borderRadius: '6px', padding: '10px', marginBottom: '8px', backgroundColor: group.isUnassigned ? '#fffbf0' : '#fdfdfd' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #ced4da', paddingBottom: '4px', marginBottom: '6px', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: group.isUnassigned ? '#f59f00' : '#0d6efd' }}>
                        {group.isUnassigned ? ' UNASSIGNED' : `Order ID: ${group.orderNo}`}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: '#6c757d' }}>{group.customerName}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem', color: '#495057', marginBottom: '6px' }}>
                      <span>Bundles: <strong>{group.bundles}</strong></span>
                      <span>Reams: <strong>{group.reams}</strong></span>
                    </div>

                    {group.items.map(item => (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', border: '1px solid #f1f3f5', padding: '4px 8px', borderRadius: '4px', marginTop: '4px', fontSize: '0.75rem', position: 'relative' }}>
                        <span>{item.label} (×{item.count})</span>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          {item.isUnassigned && editingItemId === item.id ? (
                            <div style={{ display: 'flex', gap: '4px' }}>
                              <select
                                style={{ fontSize: '0.7rem', padding: '2px 4px', borderRadius: '3px', border: '1px solid #0d6efd', background: '#fff' }}
                                onChange={(e) => handleAssignOrder(item.id, e.target.value)}
                                autoFocus
                              >
                                <option value="">Select Order</option>
                                {availableOrdersForRouteCard.map(o => (
                                  <option key={o.orderNo} value={o.orderNo}>{o.orderNo}</option>
                                ))}
                              </select>
                              <button
                                style={{ padding: '2px 6px', background: '#198754', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '2px' }}
                                onClick={() => setEditingItemId(null)}
                              >
                                <FaCheck />
                              </button>
                            </div>
                          ) : item.isUnassigned ? (
                            <button
                              style={{ padding: '2px 6px', background: '#ffc107', color: '#000', border: 'none', borderRadius: '3px', cursor: 'pointer', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '2px', fontWeight: '600' }}
                              onClick={() => setEditingItemId(item.id)}
                            >
                              <FaEdit /> Assign
                            </button>
                          ) : null}
                          <button
                            className={classes['remove-item-btn']}
                            style={{ padding: '2px 6px', fontSize: '0.7rem' }}
                            onClick={() => handleRemoveItem(item)}
                          >
                            <FaTrash  color="red"/>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ))
              )}
            </div>

            <div className={classes['workbench-actions-footer']}>
              {palletCart.length > 0 && <button className={classes['clear-all-trigger']} onClick={resetPalletizer}>Reset Build</button>}
              <button 
                className={classes['seal-pallet-btn']} 
                onClick={handleFinalizePallet}
                disabled={hasUnassignedItems}
                style={{ opacity: hasUnassignedItems ? 0.5 : 1, cursor: hasUnassignedItems ? 'not-allowed' : 'pointer' }}
              >
                <FaWeightHanging /> Print Pallet Label
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FINALIZED BARCODE MODAL */}
      {finalizedPalletBarcode && (
        <div className={classes['finalized-label-overlay-deck']}>
          <div className={classes['label-card-print-profile']} style={{ maxWidth: '480px' }}>
            <div className={classes['profile-header']}>
              <h4><FaBarcode /> Shipping Manifest Label Tag</h4>
              <button className={classes['close-preview-btn']} onClick={() => setFinalizedPalletBarcode(null)}>×</button>
            </div>

            <div style={{ padding: '20px' }}>
              <div style={{ textAlign: 'center', marginBottom: '15px' }}>
                <div className={classes['pallet-name-title']} style={{ fontSize: '1.05rem' }}>
                  Pallet: <span>{finalizedPalletBarcode.name}</span>
                </div>
                <small style={{ color: '#6c757d' }}>Unit: {selectedUnit} | Hub: {selectedGodown} ({selectedLocation})</small>
              </div>

              <div style={{ borderTop: '2px solid #212529', borderBottom: '2px solid #212529', padding: '8px 0', marginBottom: '15px' }}>
                {groupedPalletOrders.map((group, idx) => (
                  <div key={group.orderNo} style={{ marginBottom: idx === groupedPalletOrders.length - 1 ? '0' : '10px', paddingBottom: idx === groupedPalletOrders.length - 1 ? '0' : '10px', borderBottom: idx === groupedPalletOrders.length - 1 ? 'none' : '1px dashed #dee2e6' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 'bold' }}>
                      <span>Order: {group.orderNo}</span>
                      <span>Customer: {group.customerName}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '15px', marginTop: '2px', fontSize: '0.8rem', color: '#495057' }}>
                      <div>Bundles: <strong>{group.bundles}</strong></div>
                      <div>Reams: <strong>{group.reams}</strong></div>
                      <div>Sub-Weight: <strong>{group.weight.toFixed(1)} kg</strong></div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ textAlign: 'center', marginBottom: '12px', fontSize: '0.85rem', background: '#f8f9fa', padding: '6px', borderRadius: '4px', border: '1px solid #e9ecef' }}>
                Total Pallet Weight: <strong>{palletTotals.weight.toFixed(1)} kg</strong>
              </div>

              <div className={classes['barcode-canvas-box']}>
                <Barcode value={finalizedPalletBarcode.payload} width={0.8} height={45} fontSize={8} />
                <div style={{ display: 'none' }}>
                  <Barcode id="pallet-highres-print-node" value={finalizedPalletBarcode.payload} width={1.4} height={70} fontSize={10} />
                </div>
                <button
                  className={classes['download-label-btn']}
                  onClick={() => processDownload("pallet-highres-print-node", `Pallet_Tag_${finalizedPalletBarcode.name}.png`)}
                >
                  <FaPrint /> Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PalletLoadStaging;
