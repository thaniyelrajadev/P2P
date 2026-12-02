import React, { useState, useMemo } from "react";
import Barcode from "react-barcode";
import {
    FaArrowLeft,
    FaBoxOpen,
    FaPrint,
    FaCheck,
    FaPallet,
    FaBarcode,
    FaWeightHanging,
    FaClipboardList,
    FaPlus,
    FaTrash,
    FaRedo,
    FaSearch,
    FaMapMarkerAlt,
    FaLayerGroup,
    FaUndoAlt,
    FaQrcode,
} from "react-icons/fa";
import classes from "./SalesReturnStockWorkflow.module.css";
import DataTable from "./DataTable";
// ---------------------------------------------------------------------------
// Constants / sample data
// ---------------------------------------------------------------------------
const PALLET_MAX_CAPACITY_KG = 1000;

const todayStr = () => new Date().toISOString().split("T")[0];
const formatDisplayDate = (iso) => {
    const [y, m, d] = iso.split("-");
    return `${d}-${m}-${y}`;
};
const timeNow = () =>
    new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

const TODAY = todayStr();

const INITIAL_RETURN_ORDERS = [
    {
        id: "RSO-3001",
        date: TODAY,
        orderNo: "SR-77410",
        customer: "Sundaram Papers",
        product: "Maplitho",
        gsm: 70,
        sizeA: "23 in",
        sizeB: "36 in",
        orderType: "Reel",
        totalReels: 4,
        totalBundles: 0,
        reason: "Quality Rejection",
        status: "Pending",
    },
    {
        id: "RSO-3002",
        date: TODAY,
        orderNo: "SR-77418",
        customer: "Alpha Packaging Corp",
        product: "Art Paper",
        gsm: 120,
        sizeA: "17 in",
        sizeB: "22 in",
        orderType: "Bundle",
        totalReels: 0,
        totalBundles: 6,
        reason: "Excess Dispatch",
        status: "Pending",
    },
    {
        id: "RSO-3003",
        date: TODAY,
        orderNo: "SR-77422",
        customer: "Omega Prints Ltd",
        product: "Coated Paper",
        gsm: 90,
        sizeA: "20 in",
        sizeB: "25 in",
        orderType: "Mixed",
        totalReels: 3,
        totalBundles: 4,
        reason: "Wrong Grade Supplied",
        status: "Pending",
    },
    {
        id: "RSO-3004",
        date: TODAY,
        orderNo: "SR-77430",
        customer: "Century Paper Mills",
        product: "Kraft Paper",
        gsm: 80,
        sizeA: "18 in",
        sizeB: "24 in",
        orderType: "Reel",
        totalReels: 2,
        totalBundles: 0,
        reason: "Damaged in Transit",
        status: "Pending",
    },
];

const STEPS = [
    { key: "orders", label: "Sales Return Orders", icon: <FaUndoAlt /> },
    { key: "scan", label: "Scan & Capture", icon: <FaQrcode /> },
    { key: "pallet", label: "Load Pallet", icon: <FaPallet /> },
];

const orderTypeIcon = (t) =>
    t === "Reel" ? <FaBoxOpen /> : t === "Bundle" ? <FaLayerGroup /> : <FaClipboardList />;

export default function SalesReturnStockWorkflow() {
    // -------------------------------------------------------------------
    // Top-level navigation
    // -------------------------------------------------------------------
    const [view, setView] = useState("orders"); // 'orders' | 'scan' | 'pallet'
    const [orders, setOrders] = useState(INITIAL_RETURN_ORDERS);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [searchOrders, setSearchOrders] = useState("");
    const [quickScan, setQuickScan] = useState("");

    // -------------------------------------------------------------------
    // Scan & Capture screen state
    // -------------------------------------------------------------------
    const [reelBarcode, setReelBarcode] = useState("");
    const [reelWeight, setReelWeight] = useState("");
    const [reelLocation, setReelLocation] = useState("");
    const [reelEntries, setReelEntries] = useState([]);

    const [bdlBarcode, setBdlBarcode] = useState("");
    const [bdlWeight, setBdlWeight] = useState("");
    const [bundleEntries, setBundleEntries] = useState([]);

    const [searchCaptured, setSearchCaptured] = useState("");

    // -------------------------------------------------------------------
    // Pallet screen state
    // -------------------------------------------------------------------
    const [floorInventory, setFloorInventory] = useState([]);
    const [palletCart, setPalletCart] = useState([]);
    const [fgLocation, setFgLocation] = useState("");
    const [finalizedPallet, setFinalizedPallet] = useState(null);
    const [searchPallet, setSearchPallet] = useState("");
    // Holds the user-entered Qty per floor-inventory item id (id -> string/number)
    // before it gets committed onto the pallet. Qty is now an editable field
    // instead of a hard-coded default of 1.
    const [quantityInputs, setQuantityInputs] = useState({});

    // -------------------------------------------------------------------
    // Derived: pending return orders (+ search filter)
    // -------------------------------------------------------------------
    const pendingOrders = useMemo(() => orders.filter((o) => o.status !== "Completed"), [orders]);

    const filteredOrders = useMemo(() => {
        const term = searchOrders.trim().toLowerCase();
        if (!term) return pendingOrders;
        return pendingOrders.filter(
            (o) =>
                o.orderNo.toLowerCase().includes(term) ||
                o.customer.toLowerCase().includes(term) ||
                o.product.toLowerCase().includes(term) ||
                o.orderType.toLowerCase().includes(term)
        );
    }, [pendingOrders, searchOrders]);

    // =====================================================================
    // SCREEN 1 -> SCREEN 2 navigation
    // =====================================================================
    const openScan = (order) => {
        setSelectedOrder(order);
        setReelEntries([]);
        setBundleEntries([]);
        setReelBarcode("");
        setReelWeight("");
        setReelLocation("");
        setBdlBarcode("");
        setBdlWeight("");
        setSearchCaptured("");
        setView("scan");
    };

    const handleQuickScan = () => {
        const term = quickScan.trim().toLowerCase();
        if (!term) return;
        const match = pendingOrders.find(
            (o) => o.orderNo.toLowerCase() === term || o.id.toLowerCase() === term
        );
        if (!match) {
            alert("No pending return order matches that barcode.");
            return;
        }
        setQuickScan("");
        openScan(match);
    };

    const backToOrders = () => {
        setView("orders");
        setSelectedOrder(null);
    };

    // -------------------------------------------------------------------
    // Reel capture (Reel Order / Mixed)
    // -------------------------------------------------------------------
    const showReelCapture = selectedOrder && (selectedOrder.orderType === "Reel" || selectedOrder.orderType === "Mixed");
    const showBundleCapture = selectedOrder && (selectedOrder.orderType === "Bundle" || selectedOrder.orderType === "Mixed");

    const saveReel = () => {
        if (!reelBarcode.trim()) {
            alert("Scan the reel barcode first.");
            return;
        }
        if (reelEntries.some((r) => r.id === reelBarcode.trim())) {
            alert("This reel has already been captured.");
            return;
        }
        const w = Number(reelWeight);
        if (!w || w <= 0) {
            alert("Enter a valid weight for the reel.");
            return;
        }
        if (!reelLocation.trim()) {
            alert("Enter the location before saving.");
            return;
        }
        setReelEntries((prev) => [
            ...prev,
            { id: reelBarcode.trim(), weight: w, location: reelLocation.trim(), capturedAt: timeNow() },
        ]);
        setReelBarcode("");
        setReelWeight("");
        setReelLocation("");
    };

    const removeReel = (id) => setReelEntries((prev) => prev.filter((r) => r.id !== id));

    // -------------------------------------------------------------------
    // Bundle capture (Bundle Order / Mixed)
    // -------------------------------------------------------------------
    const saveBundle = () => {
        if (!bdlBarcode.trim()) {
            alert("Scan the bundle (BDL) barcode first.");
            return;
        }
        if (bundleEntries.some((b) => b.id === bdlBarcode.trim())) {
            alert("This bundle has already been captured.");
            return;
        }
        const w = Number(bdlWeight);
        if (!w || w <= 0) {
            alert("Enter a valid weight for the bundle.");
            return;
        }
        setBundleEntries((prev) => [...prev, { id: bdlBarcode.trim(), weight: w, capturedAt: timeNow() }]);
        setBdlBarcode("");
        setBdlWeight("");
    };

    const removeBundle = (id) => setBundleEntries((prev) => prev.filter((b) => b.id !== id));

    const totalBundleWeight = useMemo(
        () => +bundleEntries.reduce((sum, b) => sum + b.weight, 0).toFixed(2),
        [bundleEntries]
    );
    const totalReelWeight = useMemo(
        () => +reelEntries.reduce((sum, r) => sum + r.weight, 0).toFixed(2),
        [reelEntries]
    );

    const captureComplete = selectedOrder && reelEntries.length + bundleEntries.length > 0;

    const capturedItems = useMemo(() => {
        const reelRows = reelEntries.map((r) => ({
            key: `R-${r.id}`,
            type: "Reel",
            barcode: r.id,
            weight: r.weight,
            location: r.location,
            capturedAt: r.capturedAt,
        }));
        const bdlRows = bundleEntries.map((b) => ({
            key: `B-${b.id}`,
            type: "Bundle",
            barcode: b.id,
            weight: b.weight,
            location: "-",
            capturedAt: b.capturedAt,
        }));
        const combined = [...reelRows, ...bdlRows];
        const term = searchCaptured.trim().toLowerCase();
        if (!term) return combined;
        return combined.filter(
            (i) => i.barcode.toLowerCase().includes(term) || i.type.toLowerCase().includes(term)
        );
    }, [reelEntries, bundleEntries, searchCaptured]);

    // =====================================================================
    // SCREEN 2 -> SCREEN 3 navigation
    // =====================================================================
    const proceedToPallet = () => {
        const common = {
            orderNo: selectedOrder.orderNo,
            product: selectedOrder.product,
            gsm: selectedOrder.gsm,
            sizeA: selectedOrder.sizeA,
            sizeB: selectedOrder.sizeB,
        };

        const inv = [
            ...reelEntries.map((r) => ({
                id: `R-${r.id}`,
                barcode: r.id,
                type: "Reel",
                weight: r.weight,
                qty: 1,
                location: r.location,
                ...common,
            })),
            ...bundleEntries.map((b) => ({
                id: `B-${b.id}`,
                barcode: b.id,
                type: "Bundle",
                weight: b.weight,
                qty: 1,
                location: "-",
                ...common,
            })),
        ];
        setFloorInventory(inv);
        setPalletCart([]);
        setFgLocation("");
        setFinalizedPallet(null);
        setSearchPallet("");
        setQuantityInputs({});
        setView("pallet");
    };

    const backToScan = () => setView("scan");

    // -------------------------------------------------------------------
    // Pallet loading logic
    // -------------------------------------------------------------------
    const palletTotals = useMemo(
        () =>
            palletCart.reduce(
                (acc, item) => {
                    acc.weight += item.weight;
                    acc.qty += item.qty || 1;
                    if (item.type === "Reel") acc.reels += 1;
                    if (item.type === "Bundle") acc.bundles += 1;
                    return acc;
                },
                { weight: 0, qty: 0, reels: 0, bundles: 0 }
            ),
        [palletCart]
    );

    const filteredFloorInventory = useMemo(() => {
        const term = searchPallet.trim().toLowerCase();
        if (!term) return floorInventory;
        return floorInventory.filter(
            (i) =>
                i.barcode.toLowerCase().includes(term) ||
                i.type.toLowerCase().includes(term) ||
                i.product.toLowerCase().includes(term)
        );
    }, [floorInventory, searchPallet]);


    const handleQtyInputChange = (itemId, value) => {

        setQuantityInputs((prev) => ({ ...prev, [itemId]: value }));
    };

    const handleAddToPallet = (item) => {
        const rawQty = quantityInputs[item.id];
        const enteredQty = rawQty === undefined || rawQty === "" ? item.qty || 1 : Number(rawQty);

        if (!enteredQty || enteredQty <= 0 || Number.isNaN(enteredQty)) {
            alert("Enter a valid quantity before loading onto the pallet.");
            return;
        }
        if (palletTotals.weight + item.weight > PALLET_MAX_CAPACITY_KG) {
            alert("Action blocked: pallet weight limit exceeded!");
            return;
        }
        const itemWithQty = { ...item, qty: enteredQty };
        setFloorInventory((prev) => prev.filter((i) => i.id !== item.id));
        setPalletCart((prev) => [...prev, itemWithQty]);
        setQuantityInputs((prev) => {
            const next = { ...prev };
            delete next[item.id];
            return next;
        });
    };

    const handleRemoveFromPallet = (item) => {
        setPalletCart((prev) => prev.filter((i) => i.id !== item.id));
        // reset qty back to the default of 1 when it returns to the floor
        setFloorInventory((prev) => [...prev, { ...item, qty: 1 }]);
        setQuantityInputs((prev) => {
            const next = { ...prev };
            delete next[item.id];
            return next;
        });
    };

    const resetPallet = () => {
        setFloorInventory((prev) => [...prev, ...palletCart.map((i) => ({ ...i, qty: 1 }))]);
        setPalletCart([]);
        setFinalizedPallet(null);
        setQuantityInputs({});
    };

    const finalizePallet = () => {
        if (palletCart.length === 0) {
            alert("Load at least one reel or bundle onto the pallet first.");
            return;
        }
        if (!fgLocation.trim()) {
            alert("Mark the FG location before sealing the pallet.");
            return;
        }
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, "0");
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const yyyy = today.getFullYear();
        const uniqueId = Math.floor(100 + Math.random() * 900);
        const palletName = `RPLT-${dd}${mm}${yyyy}-${uniqueId}`;
        const payload = `Pallet:${palletName}|Order:${selectedOrder.orderNo}|Product:${selectedOrder.product} ${selectedOrder.gsm}gsm|Reels:${palletTotals.reels}|BDL:${palletTotals.bundles}|Qty:${palletTotals.qty}|Wt:${palletTotals.weight.toFixed(1)}kg|FG:${fgLocation.trim()}`;
        setFinalizedPallet({ name: palletName, payload, fgLocation: fgLocation.trim() });
        setOrders((prev) =>
            prev.map((o) => (o.id === selectedOrder.id ? { ...o, status: "Completed" } : o))
        );
    };

    const finishWorkflow = () => {
        setView("orders");
        setSelectedOrder(null);
        setFinalizedPallet(null);
        setPalletCart([]);
        setFloorInventory([]);
        setFgLocation("");
        setQuantityInputs({});
    };


    const downloadBarcodePng = (elementId, fileName) => {
        const svgElement = document.getElementById(elementId);
        if (!svgElement) return;
        const svgString = new XMLSerializer().serializeToString(svgElement);
        const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
        const urlObj = window.URL || window.webkitURL || window;
        const blobURL = urlObj.createObjectURL(svgBlob);

        const image = new Image();
        image.onload = () => {
            const canvas = document.createElement("canvas");
            canvas.width = image.width;
            canvas.height = image.height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(image, 0, 0);
            const png = canvas.toDataURL("image/png");
            const link = document.createElement("a");
            link.href = png;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        };
        image.src = blobURL;
    };


    const StepHeader = () => {
        const activeIdx = STEPS.findIndex((s) => s.key === view);
        return (
            <div className={classes["step-rail"]}>
                {STEPS.map((s, idx) => (
                    <div
                        key={s.key}
                        className={`${classes["step-item"]} ${idx === activeIdx ? classes["step-active"] : ""} ${idx < activeIdx ? classes["step-done"] : ""}`}
                    >
                        <span className={classes["step-icon"]}>{idx < activeIdx ? <FaCheck /> : s.icon}</span>
                        <span className={classes["step-label"]}>{s.label}</span>
                        {idx < STEPS.length - 1 && <span className={classes["step-connector"]} />}
                    </div>
                ))}
            </div>
        );
    };

    const SearchBar = ({ value, onChange, placeholder }) => (
        <div className={classes["search-box"]}>
            <FaSearch className={classes["search-icon"]} />
            <input type="text" placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
        </div>
    );

    const OrderTypeBadge = ({ type }) => (
        <span className={`${classes["order-type-badge"]} ${classes["tag-" + type]}`}>
            {orderTypeIcon(type)} {type}
        </span>
    );

    // Screen 1
    const renderOrdersScreen = () => (
        <>
            <div
                className={classes["page-header"]}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}
            >
                <div>
                    <h2>Load Sales Return Stock</h2>
                    {/* <p className={classes["page-subtitle"]}>
                        Pending return orders  reel lots, bundle lots and mixed lots awaiting pallet loading.
                    </p> */}
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "nowrap" }}>
                    <div
                        className={classes["quick-scan-row"]}
                        style={{ margin: 0, width: "220px", flexShrink: 0 }}
                    >
                        <FaBarcode className={classes["quick-scan-icon"]} />
                        <input
                            type="text"
                            placeholder="Scan barcode..."
                            value={quickScan}
                            onChange={(e) => setQuickScan(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleQuickScan()}
                        />
                        <button className={classes["primary-btn"]} onClick={handleQuickScan}>
                            <FaQrcode /> Scan
                        </button>
                    </div>

                    <SearchBar value={searchOrders} onChange={setSearchOrders} placeholder="Search order, customer, product..." />
                </div>
            </div>

            <div className={classes["table-wrapper"]}>
                <DataTable
                    columns={[
                        { key: "date", label: "Date", render: (o) => formatDisplayDate(o.date) },
                        { key: "orderNo", label: "Return Order No", render: (o) => <span className={classes["batch-badge"]}>{o.orderNo}</span> },
                        { key: "customer", label: "Customer" },
                        { key: "product", label: "Product" },
                        { key: "gsm", label: "GSM", render: (o) => `${o.gsm} gsm` },
                        { key: "size", label: "Size", render: (o) => `${o.sizeA} x ${o.sizeB}` },
                        { key: "orderType", label: "Order Type", render: (o) => <OrderTypeBadge type={o.orderType} /> },
                        { key: "totalReels", label: "Reels", render: (o) => o.totalReels || "-" },
                        { key: "totalBundles", label: "Bundles", render: (o) => o.totalBundles || "-" },
                        { key: "status", label: "Status", render: (o) => <span className={classes["status-warn"]}>{o.status}</span> },
                        {
                            key: "actions",
                            label: "Actions",
                            render: (o) => (
                                <button className={classes["reams-link"]} onClick={() => openScan(o)} title="Scan & Load">
                                    Scan &amp; Load <FaBarcode size={12} />
                                </button>
                            ),
                        },
                    ]}
                    data={filteredOrders}
                    rowKey={(o) => o.id}
                    emptyMessage={`No pending return orders match "${searchOrders}".`}
                />
            </div>
        </>
    );

    // Screen 2
    const renderScanScreen = () => (
        <>
            <div className={classes["page-header"]}>
                <button className={classes["back-btn"]} onClick={backToOrders}>
                    <FaArrowLeft color="blue" />
                    Back to Return Orders
                </button>

                {selectedOrder && (
                    <div className={classes["lot-summary-badge"]}>
                        <span className={classes["batch-badge"]}>{selectedOrder.orderNo}</span>
                        <span>{selectedOrder.product}</span>
                        <span>{selectedOrder.gsm} gsm</span>
                        <span>{selectedOrder.sizeA} x {selectedOrder.sizeB}</span>
                        <OrderTypeBadge type={selectedOrder.orderType} />
                        <span className={classes["muted-text"]}>{selectedOrder.customer}</span>
                        <span className={classes["muted-text"]}>{selectedOrder.reason}</span>
                    </div>
                )}
            </div>

            <div className={classes["capture-grid"]}>
                {showReelCapture && (
                    <div className={classes["capture-card"]}>
                        <div className={classes["capture-card-header"]}>
                            <h3><FaBoxOpen /> Reel Order  Scan Each Reel</h3>
                            <span className={classes["counter-pill"]}>{reelEntries.length} captured</span>
                        </div>

                        <div className={classes["field-row"]}>
                            <div className={classes["config-field"]}>
                                <label>Reel Barcode</label>
                                <input
                                    type="text"
                                    placeholder="Scan reel barcode"
                                    value={reelBarcode}
                                    onChange={(e) => setReelBarcode(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && saveReel()}
                                />
                            </div>
                            <div className={classes["config-field"]}>
                                <label>Weight (kg)</label>
                                <input
                                    type="number"
                                    min="0"
                                    placeholder="0.00"
                                    value={reelWeight}
                                    onChange={(e) => setReelWeight(e.target.value)}
                                />
                            </div>
                            <div className={classes["config-field"]}>
                                <label>Location</label>
                                <input
                                    type="text"
                                    placeholder="Enter location"
                                    value={reelLocation}
                                    onChange={(e) => setReelLocation(e.target.value)}
                                />
                            </div>
                            <button className={classes["primary-btn"]} onClick={saveReel}>
                                <FaCheck /> Save
                            </button>
                        </div>

                        <DataTable
                            columns={[
                                { key: "id", label: "Reel Barcode", render: (r) => <span className={classes["batch-badge"]}>{r.id}</span> },
                                { key: "weight", label: "Weight", render: (r) => `${r.weight} kg` },
                                { key: "location", label: "Location", render: (r) => <>{<FaMapMarkerAlt color="#2563EB" />} {r.location}</> },
                                { key: "capturedAt", label: "Captured At" },
                                {
                                    key: "actions",
                                    label: "Actions",
                                    render: (r) => (
                                        <button className={classes["icon-btn"]} title="Remove" onClick={() => removeReel(r.id)}>
                                            <FaTrash color="red" />
                                        </button>
                                    ),
                                },
                            ]}
                            data={reelEntries}
                            rowKey={(r) => r.id}
                            emptyMessage="No reels captured yet."
                        />
                        {reelEntries.length > 0 && (
                            <div className={classes["capture-total"]}>
                                Total Reel Weight: <strong>{totalReelWeight} kg</strong>
                            </div>
                        )}
                    </div>
                )}

                {showBundleCapture && (
                    <div className={classes["capture-card"]}>
                        <div className={classes["capture-card-header"]}>
                            <h3><FaLayerGroup /> Bundle Order  Scan Each BDL</h3>
                            <span className={classes["counter-pill"]}>{bundleEntries.length} captured</span>
                        </div>

                        <div className={classes["field-row"]}>
                            <div className={classes["config-field"]}>
                                <label>BDL Barcode</label>
                                <input
                                    type="text"
                                    placeholder="Scan bundle barcode"
                                    value={bdlBarcode}
                                    onChange={(e) => setBdlBarcode(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && saveBundle()}
                                />
                            </div>
                            <div className={classes["config-field"]}>
                                <label>Weight (kg)</label>
                                <input
                                    type="number"
                                    min="0"
                                    placeholder="0.00"
                                    value={bdlWeight}
                                    onChange={(e) => setBdlWeight(e.target.value)}
                                />
                            </div>
                            <button className={classes["primary-btn"]} onClick={saveBundle}>
                                <FaCheck /> Save
                            </button>
                        </div>

                        <table className={classes["data-table"]}>
                            <thead>
                                <tr>
                                    <th>BDL Barcode</th>
                                    <th>Weight</th>
                                    <th>Captured At</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bundleEntries.length === 0 ? (
                                    <tr>
                                        <td className={classes["empty-cell"]} colSpan={4}>
                                            No bundles captured yet.
                                        </td>
                                    </tr>
                                ) : (
                                    bundleEntries.map((b) => (
                                        <tr key={b.id}>
                                            <td><span className={classes["batch-badge"]}>{b.id}</span></td>
                                            <td>{b.weight} kg</td>
                                            <td>{b.capturedAt}</td>
                                            <td>
                                                <button className={classes["icon-btn"]} title="Remove" onClick={() => removeBundle(b.id)}>
                                                    <FaTrash color="red" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                        {bundleEntries.length > 0 && (
                            <div className={classes["capture-total"]}>
                                Total Bundle Weight: <strong>{totalBundleWeight} kg</strong>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* -------- Unified capture details table -------- */}
            <div className={classes["table-wrapper"]}>
                <div className={classes["table-title-row"]}>
                    <h3><FaClipboardList /> Captured Item Details</h3>
                    <div className={classes["inline-search"]}>
                        <FaBarcode className={classes["inline-search-icon"]} />
                        <input
                            type="text"
                            placeholder="Scan or search..."
                            value={searchCaptured}
                            onChange={(e) => setSearchCaptured(e.target.value)}
                        />
                    </div>
                    <span className={classes["counter-pill"]}>{capturedItems.length}</span>
                </div>
                <table className={classes["data-table"]}>
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>Barcode</th>
                            <th>Order No</th>
                            <th>Product</th>
                            <th>GSM</th>
                            <th>Weight</th>
                            <th>Location</th>
                            <th>Captured At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {capturedItems.length === 0 ? (
                            <tr>
                                <td className={classes["empty-cell"]} colSpan={8}>
                                    Nothing captured yet  scan a reel or bundle above.
                                </td>
                            </tr>
                        ) : (
                            capturedItems.map((i) => (
                                <tr key={i.key}>
                                    <td>
                                        <span className={`${classes["type-tag"]} ${classes["tag-" + i.type]}`}>{i.type}</span>
                                    </td>
                                    <td><span className={classes["batch-badge"]}>{i.barcode}</span></td>
                                    <td>{selectedOrder?.orderNo}</td>
                                    <td>{selectedOrder?.product}</td>
                                    <td>{selectedOrder?.gsm} gsm</td>
                                    <td>{i.weight} kg</td>
                                    <td>{i.location}</td>
                                    <td>{i.capturedAt}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className={classes["packing-footer"]}>
                <button
                    className={classes["primary-btn"]}
                    disabled={!captureComplete}
                    onClick={proceedToPallet}
                    title={!captureComplete ? "Capture all reels / bundles for this order first" : ""}
                >
                    <FaPallet /> Proceed to Load Pallet
                </button>
            </div>
        </>
    );

    // Screen 3
    const renderPalletScreen = () => (
        <>
            <div className={classes["page-header"]}>
                <button className={classes["back-btn"]} onClick={backToScan}>
                    <FaArrowLeft color="blue" /> Back to Scan &amp; Capture
                </button>
                {selectedOrder && (
                    <div className={classes["lot-summary-badge"]}>
                        <span className={classes["batch-badge"]}>{selectedOrder.orderNo}</span>
                        <span>{selectedOrder.product}</span>
                        <span>{selectedOrder.gsm} gsm</span>
                        <OrderTypeBadge type={selectedOrder.orderType} />
                        <span className={classes["muted-text"]}>{selectedOrder.customer}</span>
                    </div>
                )}
                <SearchBar value={searchPallet} onChange={setSearchPallet} placeholder="Search reel / BDL / product..." />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", alignItems: "start" }}>
                {/* -------- LEFT COLUMN: Return Stock Ready to Load -------- */}
                <div className={classes["table-wrapper"]}>
                    <div className={classes["table-title-row"]}>
                        <h3>Return Stock Ready to Load</h3>
                        <span className={classes["counter-pill"]}>{filteredFloorInventory.length}</span>
                    </div>
                    <table className={classes["data-table"]}>
                        <thead>
                            <tr>
                                <th>Type</th>
                                <th>Barcode</th>
                                <th>Product</th>
                                <th>GSM</th>
                                <th>Size</th>
                                <th>Qty</th>
                                <th>Weight</th>
                                <th>Location</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredFloorInventory.length === 0 ? (
                                <tr>
                                    <td className={classes["empty-cell"]} colSpan={9}>
                                        All captured return stock has been loaded onto the pallet.
                                    </td>
                                </tr>
                            ) : (
                                filteredFloorInventory.map((item) => (
                                    <tr key={item.id}>
                                        <td>
                                            <span className={`${classes["type-tag"]} ${classes["tag-" + item.type]}`}>{item.type}</span>
                                        </td>
                                        <td><span className={classes["batch-badge"]}>{item.barcode}</span></td>
                                        <td>{item.product}</td>
                                        <td>{item.gsm} gsm</td>
                                        <td>{item.sizeA} x {item.sizeB}</td>
                                        <td>
                                            {/* Qty is now an editable input instead of a static default value */}
                                            <input
                                                type="number"
                                                min="1"
                                                step="1"
                                                className={classes["qty-input"]}
                                                style={{ width: "64px" }}
                                                value={quantityInputs[item.id] ?? item.qty}
                                                onChange={(e) => handleQtyInputChange(item.id, e.target.value)}
                                            />
                                        </td>
                                        <td>{item.weight} kg</td>
                                        <td>{item.location}</td>
                                        <td>
                                            <button className={classes["icon-btn"]} title="Load onto Pallet" onClick={() => handleAddToPallet(item)}>
                                                <FaPlus color="blue" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* -------- RIGHT COLUMN: Active Pallet -------- */}
                <div className={classes["table-wrapper"]}>
                    <div className={classes["table-title-row"]}>
                        <h3><FaPallet /> Active Pallet</h3>
                        <span className={classes["counter-pill"]}>{palletCart.length}</span>
                    </div>

                    <div className={classes["weight-bar-card"]}>
                        <div className={classes["bar-labels"]}>
                            <span>Payload</span>
                            <strong>
                                {palletTotals.weight.toFixed(1)} / {PALLET_MAX_CAPACITY_KG} kg
                            </strong>
                        </div>
                        <div className={classes["progress-track"]}>
                            <div
                                className={classes["progress-fill"]}
                                style={{ width: `${Math.min(100, (palletTotals.weight / PALLET_MAX_CAPACITY_KG) * 100)}%` }}
                            />
                        </div>
                        <div style={{ display: "flex", gap: "14px", marginTop: "8px", fontSize: "0.8rem", color: "#495057" }}>
                            <span>Reels: <strong>{palletTotals.reels}</strong></span>
                            <span>Bundles: <strong>{palletTotals.bundles}</strong></span>
                            <span>Total Qty: <strong>{palletTotals.qty}</strong></span>
                        </div>
                    </div>

                    <table className={classes["data-table"]}>
                        <thead>
                            <tr>
                                <th>Type</th>
                                <th>Barcode</th>
                                <th>Product</th>
                                <th>GSM</th>
                                <th>Qty</th>
                                <th>Weight</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {palletCart.length === 0 ? (
                                <tr>
                                    <td className={classes["empty-cell"]} colSpan={7}>
                                        Pallet is empty. Load reels or bundles from the table on the left.
                                    </td>
                                </tr>
                            ) : (
                                palletCart.map((item) => (
                                    <tr key={item.id}>
                                        <td>
                                            <span className={`${classes["type-tag"]} ${classes["tag-" + item.type]}`}>{item.type}</span>
                                        </td>
                                        <td><span className={classes["batch-badge"]}>{item.barcode}</span></td>
                                        <td>{item.product}</td>
                                        <td>{item.gsm} gsm</td>
                                        <td>{item.qty}</td>
                                        <td>{item.weight} kg</td>
                                        <td>
                                            <button className={classes["icon-btn"]} title="Remove from Pallet" onClick={() => handleRemoveFromPallet(item)}>
                                                <FaTrash color="red" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>

                    <div className={classes["fg-location-row"]}>
                        <FaMapMarkerAlt color="#2563EB" />
                        <label>FG Location</label>
                        <input
                            type="text"
                            placeholder="Mark the FG location for this pallet"
                            value={fgLocation}
                            onChange={(e) => setFgLocation(e.target.value)}
                        />
                    </div>

                    <div className={classes["pallet-actions-footer"]}>
                        {palletCart.length > 0 && (
                            <button className={classes["ghost-btn"]} onClick={resetPallet}>
                                <FaRedo color="orange" /> Reset
                            </button>
                        )}
                        <button className={classes["primary-btn"]} onClick={finalizePallet}>
                            <FaWeightHanging /> Seal &amp; Print Pallet Label
                        </button>
                    </div>
                </div>
            </div>

            {/* -------- Print sticker / finalized pallet label modal -------- */}
            {finalizedPallet && (
                <div className={classes["overlay"]}>
                    <div className={classes["print-card"]} style={{ maxWidth: "480px" }}>
                        <div className={classes["print-card-header"]}>
                            <h4><FaBarcode color="blue" /> Return Pallet Label</h4>
                            <button className={classes["close-btn"]} onClick={() => setFinalizedPallet(null)}>&times;</button>
                        </div>
                        <div className={classes["print-card-body"]} style={{ padding: "20px" }}>
                            <div style={{ textAlign: "center", marginBottom: "15px" }}>
                                <div className={classes["pallet-name-title"]} style={{ fontSize: "1.05rem" }}>
                                    Pallet: <span>{finalizedPallet.name}</span>
                                </div>
                                <small className={classes["muted-text"]}>
                                    Order {selectedOrder.orderNo} &middot; {selectedOrder.product} &middot; {selectedOrder.customer}
                                </small>
                            </div>

                            <div
                                style={{
                                    borderTop: "2px solid #212529",
                                    borderBottom: "2px solid #212529",
                                    padding: "8px 0",
                                    marginBottom: "15px",
                                }}
                            >
                                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", fontWeight: "bold" }}>
                                    <span>Reason: {selectedOrder.reason}</span>
                                    <span>Type: {selectedOrder.orderType}</span>
                                </div>
                                <div style={{ display: "flex", gap: "15px", marginTop: "6px", fontSize: "0.8rem", color: "#495057" }}>
                                    <div>Reels: <strong>{palletTotals.reels}</strong></div>
                                    <div>Bundles: <strong>{palletTotals.bundles}</strong></div>
                                    <div>Qty: <strong>{palletTotals.qty}</strong></div>
                                    <div>FG Location: <strong>{finalizedPallet.fgLocation}</strong></div>
                                </div>
                            </div>

                            <div
                                style={{
                                    textAlign: "center",
                                    marginBottom: "12px",
                                    fontSize: "0.85rem",
                                    background: "#f8f9fa",
                                    padding: "6px",
                                    borderRadius: "4px",
                                    border: "1px solid #e9ecef",
                                }}
                            >
                                Total Pallet Weight: <strong>{palletTotals.weight.toFixed(1)} kg</strong>
                            </div>

                            <div className={classes["barcode-box"]}>
                                <Barcode value={finalizedPallet.payload} width={0.8} height={45} fontSize={8} />
                                <div style={{ display: "none" }}>
                                    <Barcode id="return-pallet-highres-node" value={finalizedPallet.payload} width={1.4} height={70} fontSize={10} />
                                </div>
                                <button
                                    className={classes["primary-btn"]}
                                    onClick={() => downloadBarcodePng("return-pallet-highres-node", `${finalizedPallet.name}.png`)}
                                >
                                    <FaPrint color="blue" /> Print Label
                                </button>
                            </div>

                            <button className={classes["ghost-btn"]} onClick={finishWorkflow} style={{ marginTop: "12px" }}>
                                Finish &amp; Return to Order List
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );

    // =====================================================================
    // Root render
    // =====================================================================

    return (
        <div className={classes["workflow-container"]} style={{ minHeight: "100vh", height: "100%", display: "flex", flexDirection: "column" }}>
            {/* <StepHeader /> */}
            <div style={{ flex: 1 }}>
                {view === "orders" && renderOrdersScreen()}
                {view === "scan" && renderScanScreen()}
                {view === "pallet" && renderPalletScreen()}
            </div>
        </div>
    );
}