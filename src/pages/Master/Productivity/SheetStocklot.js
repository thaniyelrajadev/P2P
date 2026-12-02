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
} from "react-icons/fa";
import classes from "./SheetStockLotWorkflow.module.css";
import DataTable from "./DataTable";

// ---------------------------------------------------------------------------
// Constants / sample data
// ---------------------------------------------------------------------------
const REAM_WEIGHT_KG = 0.45; // approx weight of a single ream, used to derive bundle weight
const PALLET_MAX_CAPACITY_KG = 1000;

const todayStr = () => new Date().toISOString().split("T")[0];
const formatDisplayDate = (iso) => {
    const [y, m, d] = iso.split("-");
    return `${d}-${m}-${y}`;
};

const TODAY = todayStr();

const INITIAL_LOTS = [
    {
        id: "LOT-1001",
        date: TODAY,
        batchNo: "B-1001",
        childReelNo: "CR-10231",
        totalReels: 8,
        completedReels: 8,
        pendingReels: 0,
        slReams: 240,
        product: "Maplitho",
        gsm: 70,
        sizeA: "23 in",
        sizeB: "36 in",
        customer: "Sundaram Papers",
    },
    {
        id: "LOT-1002",
        date: TODAY,
        batchNo: "B-1002",
        childReelNo: "CR-10232",
        totalReels: 6,
        completedReels: 6,
        pendingReels: 0,
        slReams: 182,
        product: "Art Paper",
        gsm: 120,
        sizeA: "17 in",
        sizeB: "22 in",
        customer: "Alpha Packaging Corp",
    },
    {
        id: "LOT-1003",
        date: TODAY,
        batchNo: "B-1003",
        childReelNo: "CR-10233",
        totalReels: 10,
        completedReels: 7,
        pendingReels: 3,
        slReams: 150,
        product: "Coated Paper",
        gsm: 90,
        sizeA: "20 in",
        sizeB: "25 in",
        customer: "Omega Prints Ltd",
    },
    {
        id: "LOT-1004",
        date: TODAY,
        batchNo: "B-1004",
        childReelNo: "CR-10234",
        totalReels: 5,
        completedReels: 5,
        pendingReels: 0,
        slReams: 96,
        product: "Kraft Paper",
        gsm: 80,
        sizeA: "18 in",
        sizeB: "24 in",
        customer: "Century Paper Mills",
    },
];

// Sequence of stages so numbering communicates real workflow order
const STEPS = [
    { key: "lots", label: "Sheet Stock Lot", icon: <FaClipboardList /> },
    { key: "packing", label: "Packing", icon: <FaBoxOpen /> },
    { key: "pallet", label: "Load Pallet", icon: <FaPallet /> },
];

export default function SheetStockLotWorkflow() {
    // -------------------------------------------------------------------
    // Top-level navigation
    // -------------------------------------------------------------------
    const [view, setView] = useState("lots"); // 'lots' | 'packing' | 'pallet'
    const [lots] = useState(INITIAL_LOTS);
    const [selectedLot, setSelectedLot] = useState(null);
    const [searchLots, setSearchLots] = useState("");

    // -------------------------------------------------------------------
    // Packing screen state
    // -------------------------------------------------------------------
    const [numReams, setNumReams] = useState(0);
    const [reamsPerDbl, setReamsPerDbl] = useState(20);
    const [packingGenerated, setPackingGenerated] = useState(false);
    const [bundles, setBundles] = useState([]); // [{id, label, reamsInBundle, weight, ...lotFields}]
    const [looseReams, setLooseReams] = useState([]); // [{id, label, weight, ...lotFields}]
    const [printedIds, setPrintedIds] = useState(new Set());
    const [stickerPreview, setStickerPreview] = useState(null); // item being previewed for print
    const [searchPacking, setSearchPacking] = useState("");

    // -------------------------------------------------------------------
    // Pallet screen state
    // -------------------------------------------------------------------
    const [floorInventory, setFloorInventory] = useState([]);
    const [qtyInputs, setQtyInputs] = useState({});
    const [palletCart, setPalletCart] = useState([]);
    const [finalizedPallet, setFinalizedPallet] = useState(null);
    const [searchPallet, setSearchPallet] = useState("");

    // -------------------------------------------------------------------
    // Derived: only fully-completed lots dated today (+ search filter)
    // -------------------------------------------------------------------
    const readyLots = useMemo(
        () => lots.filter((l) => l.completedReels === l.totalReels && l.date === TODAY),
        [lots]
    );

    const filteredLots = useMemo(() => {
        const term = searchLots.trim().toLowerCase();
        if (!term) return readyLots;
        return readyLots.filter(
            (l) =>
                l.batchNo.toLowerCase().includes(term) ||
                l.childReelNo.toLowerCase().includes(term) ||
                l.product.toLowerCase().includes(term) ||
                l.customer.toLowerCase().includes(term)
        );
    }, [readyLots, searchLots]);

    // =====================================================================
    // SCREEN 1 -> SCREEN 2 navigation
    // =====================================================================
    const openPacking = (lot) => {
        setSelectedLot(lot);
        setNumReams(lot.slReams);
        setReamsPerDbl(20);
        setPackingGenerated(false);
        setBundles([]);
        setLooseReams([]);
        setPrintedIds(new Set());
        setSearchPacking("");
        setView("packing");
    };

    const backToLots = () => {
        setView("lots");
        setSelectedLot(null);
    };

    // -------------------------------------------------------------------
    // Build the packing list (DBL bundles + loose reams) from inputs
    // -------------------------------------------------------------------
    const generatePackingList = () => {
        const total = Number(numReams) || 0;
        const perDbl = Number(reamsPerDbl) || 1;

        const fullBundleCount = Math.floor(total / perDbl);
        const looseCount = total % perDbl;

        const lotFields = {
            childReelNo: selectedLot.childReelNo,
            product: selectedLot.product,
            gsm: selectedLot.gsm,
            sizeA: selectedLot.sizeA,
            sizeB: selectedLot.sizeB,
            batchNo: selectedLot.batchNo,
        };

        const newBundles = Array.from({ length: fullBundleCount }, (_, i) => ({
            id: `${selectedLot.batchNo}-DBL-${String(i + 1).padStart(2, "0")}`,
            label: `Bundle ${i + 1}`,
            reamsInBundle: perDbl,
            weight: +(perDbl * REAM_WEIGHT_KG).toFixed(2),
            ...lotFields,
        }));

        const newLoose = Array.from({ length: looseCount }, (_, i) => ({
            id: `${selectedLot.batchNo}-RM-${String(i + 1).padStart(3, "0")}`,
            label: `Loose Ream ${i + 1}`,
            weight: +REAM_WEIGHT_KG.toFixed(2),
            ...lotFields,
        }));

        setBundles(newBundles);
        setLooseReams(newLoose);
        setPrintedIds(new Set());
        setPackingGenerated(true);
    };

    const totalDbl = bundles.length;
    const totalLooseReams = looseReams.length;
    const allStickersPrinted =
        packingGenerated &&
        bundles.length + looseReams.length > 0 &&
        bundles.every((b) => printedIds.has(b.id)) &&
        looseReams.every((r) => printedIds.has(r.id));

    const filteredBundles = useMemo(() => {
        const term = searchPacking.trim().toLowerCase();
        if (!term) return bundles;
        return bundles.filter(
            (b) =>
                b.id.toLowerCase().includes(term) ||
                b.childReelNo.toLowerCase().includes(term) ||
                b.product.toLowerCase().includes(term)
        );
    }, [bundles, searchPacking]);

    const filteredLooseReams = useMemo(() => {
        const term = searchPacking.trim().toLowerCase();
        if (!term) return looseReams;
        return looseReams.filter(
            (r) =>
                r.id.toLowerCase().includes(term) ||
                r.childReelNo.toLowerCase().includes(term) ||
                r.product.toLowerCase().includes(term)
        );
    }, [looseReams, searchPacking]);

    const openStickerPreview = (item, kind) => {
        setStickerPreview({ ...item, kind });
    };

    const closeStickerPreview = () => setStickerPreview(null);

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

    const handlePrintSticker = () => {
        if (!stickerPreview) return;
        downloadBarcodePng("sticker-highres-node", `${stickerPreview.id}.png`);
        setPrintedIds((prev) => new Set(prev).add(stickerPreview.id));
        closeStickerPreview();
    };

    // =====================================================================
    // SCREEN 2 -> SCREEN 3 navigation
    // =====================================================================
    const proceedToPallet = () => {
        const inv = [];
        if (totalDbl > 0) {
            inv.push({
                id: "FL-BDL",
                type: "Bundle",
                label: `Bundles (${reamsPerDbl} reams/DBL)`,
                unitWeight: +(reamsPerDbl * REAM_WEIGHT_KG).toFixed(2),
                count: totalDbl,
                childReelNo: selectedLot.childReelNo,
                product: selectedLot.product,
                gsm: selectedLot.gsm,
                sizeA: selectedLot.sizeA,
                sizeB: selectedLot.sizeB,
            });
        }
        if (totalLooseReams > 0) {
            inv.push({
                id: "FL-RM",
                type: "Ream",
                label: "Loose Reams",
                unitWeight: +REAM_WEIGHT_KG.toFixed(2),
                count: totalLooseReams,
                childReelNo: selectedLot.childReelNo,
                product: selectedLot.product,
                gsm: selectedLot.gsm,
                sizeA: selectedLot.sizeA,
                sizeB: selectedLot.sizeB,
            });
        }
        setFloorInventory(inv);
        setQtyInputs({});
        setPalletCart([]);
        setFinalizedPallet(null);
        setSearchPallet("");
        setView("pallet");
    };

    const backToPacking = () => setView("packing");

    // -------------------------------------------------------------------
    // Pallet loading logic
    // -------------------------------------------------------------------
    const palletTotals = useMemo(
        () =>
            palletCart.reduce(
                (acc, item) => {
                    acc.weight += item.unitWeight * item.count;
                    if (item.type === "Bundle") acc.bundles += item.count;
                    if (item.type === "Ream") acc.reams += item.count;
                    return acc;
                },
                { weight: 0, bundles: 0, reams: 0 }
            ),
        [palletCart]
    );

    const filteredFloorInventory = useMemo(() => {
        const term = searchPallet.trim().toLowerCase();
        const base = floorInventory.filter((i) => i.count > 0);
        if (!term) return base;
        return base.filter(
            (i) =>
                i.label.toLowerCase().includes(term) ||
                i.type.toLowerCase().includes(term) ||
                i.childReelNo.toLowerCase().includes(term) ||
                i.product.toLowerCase().includes(term)
        );
    }, [floorInventory, searchPallet]);

    const handleQtyChange = (itemId, val, max) => {
        const parsed = parseInt(val, 10);
        if (isNaN(parsed) || parsed < 1) {
            setQtyInputs((prev) => ({ ...prev, [itemId]: "" }));
            return;
        }
        setQtyInputs((prev) => ({ ...prev, [itemId]: Math.min(parsed, max) }));
    };

    const handleAddToPallet = (item) => {
        const q = qtyInputs[item.id];
        const qty = q !== "" && q !== undefined ? Number(q) : item.count;
        if (qty <= 0 || qty > item.count) {
            alert("Please enter a valid quantity to load.");
            return;
        }
        const addedWeight = item.unitWeight * qty;
        if (palletTotals.weight + addedWeight > PALLET_MAX_CAPACITY_KG) {
            alert("Action blocked: pallet weight limit exceeded!");
            return;
        }
        setFloorInventory((prev) =>
            prev.map((i) => (i.id === item.id ? { ...i, count: i.count - qty } : i))
        );
        setPalletCart((prev) => [
            ...prev,
            { ...item, floorId: item.id, id: `${item.id}-${Date.now()}`, count: qty },
        ]);
        setQtyInputs((prev) => ({ ...prev, [item.id]: "" }));
    };

    const handleRemoveFromPallet = (item) => {
        setFloorInventory((prev) =>
            prev.map((i) => (i.id === item.floorId ? { ...i, count: i.count + item.count } : i))
        );
        setPalletCart((prev) => prev.filter((i) => i.id !== item.id));
    };

    const resetPallet = () => {
        setFloorInventory((prev) =>
            prev.map((floorItem) => {
                const matching = palletCart.filter((c) => c.floorId === floorItem.id);
                const restored = matching.reduce((acc, c) => acc + c.count, 0);
                return { ...floorItem, count: floorItem.count + restored };
            })
        );
        setPalletCart([]);
        setFinalizedPallet(null);
    };

    const finalizePallet = () => {
        if (palletCart.length === 0) {
            alert("Load at least one bundle or ream onto the pallet first.");
            return;
        }
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, "0");
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const yyyy = today.getFullYear();
        const uniqueId = Math.floor(100 + Math.random() * 900);
        const palletName = `PLT-${dd}${mm}${yyyy}-${uniqueId}`;
        const payload = `Pallet:${palletName}|Batch:${selectedLot.batchNo}|ChildReel:${selectedLot.childReelNo}|Customer:${selectedLot.customer}|Product:${selectedLot.product} ${selectedLot.gsm}gsm|BDL:${palletTotals.bundles}|RM:${palletTotals.reams}|Wt:${palletTotals.weight.toFixed(1)}kg`;
        setFinalizedPallet({ name: palletName, payload });
    };

    const finishWorkflow = () => {
        setView("lots");
        setSelectedLot(null);
        setFinalizedPallet(null);
        setPalletCart([]);
        setFloorInventory([]);
    };

    // =====================================================================
    // Step indicator (shared header across all 3 screens)
    // =====================================================================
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

    // =====================================================================
    // SCREEN 1: Sheet Stock Lot list
    // =====================================================================
    const lotsColumns = [
        { key: "date", label: "Date", render: (lot) => formatDisplayDate(lot.date) },
        {
            key: "batchNo",
            label: "Lot No",
            render: (lot) => <span className={classes["batch-badge"]}>{lot.batchNo}</span>,
        },
        { key: "childReelNo", label: "Child Reel No" },
        { key: "totalReels", label: "Total Reels" },
        {
            key: "completedReels",
            label: "Completed Reels",
            render: (lot) => <span className={classes["status-good"]}>{lot.completedReels}</span>,
        },
        {
            key: "pendingReels",
            label: "Pending Reels",
            render: (lot) => (
                <span className={lot.pendingReels === 0 ? classes["status-muted"] : classes["status-warn"]}>
                    {lot.pendingReels}
                </span>
            ),
        },
        {
            key: "slReams",
            label: "SL Reams",
            render: (lot) => (
                <button className={classes["reams-link"]} onClick={() => openPacking(lot)} title="Go to Packing">
                    {lot.slReams} <FaBoxOpen size={12} />
                </button>
            ),
        },
        { key: "product", label: "Product Name" },
        { key: "gsm", label: "GSM", render: (lot) => `${lot.gsm} gsm` },
        { key: "sizeA", label: "Size A" },
        { key: "sizeB", label: "Size B" },
        { key: "customer", label: "Customer" },
    ];

    const renderLotsScreen = () => (
        <>
            <div className={classes["page-header"]}>
                <div>
                    <h2>Sheet Stock Lot</h2>
                    {/* <p className={classes["page-subtitle"]}>
                        Completed reel lots for {formatDisplayDate(TODAY)}. Click SL Reams to start packing.
                    </p> */}
                </div>
                <SearchBar value={searchLots} onChange={setSearchLots} placeholder="Search batch, reel, product, customer..." />
            </div>

            <div className={classes["table-wrapper"]}>
                <DataTable
                    columns={lotsColumns}
                    data={filteredLots}
                    rowKey={(lot) => lot.id}
                    emptyMessage={`No fully completed lots match "${searchLots}".`}
                />
            </div>
        </>
    );

    // =====================================================================
    // SCREEN 2: Packing
    // =====================================================================
    const bundlesColumns = [
        {
            key: "id",
            label: "DBL No",
            render: (b) => <span className={classes["batch-badge"]}>{b.id}</span>,
        },
        { key: "childReelNo", label: "Child Reel No" },
        { key: "product", label: "Product" },
        { key: "gsm", label: "GSM", render: (b) => `${b.gsm} gsm` },
        { key: "sizeA", label: "Size A" },
        { key: "sizeB", label: "Size B" },
        { key: "reamsInBundle", label: "Reams in Bundle" },
        { key: "weight", label: "Weight", render: (b) => `${b.weight} kg` },
        {
            key: "stickerStatus",
            label: "Sticker Status",
            render: (b) => {
                const printed = printedIds.has(b.id);
                return (
                    <span className={printed ? classes["status-good"] : classes["status-warn"]}>
                        {printed ? "Printed" : "Pending"}
                    </span>
                );
            },
        },
        {
            key: "actions",
            label: "Actions",
            render: (b) => {
                const printed = printedIds.has(b.id);
                return (
                    <div className={classes["icon-action-group"]}>
                        <button
                            className={classes["icon-btn"]}
                            title="Print Sticker"
                            onClick={() => openStickerPreview(b, "Bundle")}
                        >
                            <FaPrint color="blue" />
                        </button>
                        <button
                            className={classes["icon-btn"]}
                            title="Go to Load Pallet"
                            disabled={!printed}
                            onClick={proceedToPallet}
                        >
                            <FaPallet color="blue" />
                        </button>
                    </div>
                );
            },
        },
    ];

    const renderPackingScreen = () => (
        <>
            <div className={classes["page-header"]}>
                <button className={classes["back-btn"]} onClick={backToLots}>
                    <FaArrowLeft color="blue"/>
                    Back to Sheet Stock Lot
                </button>

                {selectedLot && (
                    <div className={classes["header-right"]}>
                        <div className={classes["lot-summary-badge"]}>
                            <span className={classes["batch-badge"]}>
                                {selectedLot.batchNo}
                            </span>

                            <span>{selectedLot.childReelNo}</span>
                            <span>{selectedLot.product}</span>
                            <span>{selectedLot.gsm} gsm</span>
                            <span>
                                {selectedLot.sizeA} x {selectedLot.sizeB}
                            </span>

                            <span className={classes["muted-text"]}>
                                {selectedLot.customer}
                            </span>
                        </div>

                        {packingGenerated && (
                            <SearchBar
                                value={searchPacking}
                                onChange={setSearchPacking}
                                placeholder="Search DBL / ream / reel no..."
                            />
                        )}
                    </div>
                )}
            </div>

            <div className={classes["packing-config-card"]}>
                <div className={classes["config-field"]}>
                    <label>Num of Reams</label>
                    <input
                        type="number"
                        min="0"
                        value={numReams}
                        onChange={(e) => setNumReams(e.target.value)}
                    />
                </div>

                <div className={classes["config-field"]}>
                    <label>Reams per DBL</label>
                    <input
                        type="number"
                        min="1"
                        value={reamsPerDbl}
                        onChange={(e) => setReamsPerDbl(e.target.value)}
                    />
                </div>

                <div className={classes["config-field"]}>
                    <label>DBL (Bundles)</label>
                    <div className={classes["computed-value"]}>
                        {Math.floor(
                            (Number(numReams) || 0) / (Number(reamsPerDbl) || 1)
                        )}
                    </div>
                </div>

                <button
                    className={classes["primary-btn"]}
                    onClick={generatePackingList}
                >
                    <FaBoxOpen />
                    Generate Packing List
                </button>

                {packingGenerated && (
                    <div className={classes["packing-inline-summary"]}>
                        <div className={classes["summary-item"]}>
                            <FaBoxOpen />
                            <span>
                                {totalDbl} Bundle(s) × {reamsPerDbl} Reams
                            </span>
                        </div>

                        {/* <div className={classes["summary-item"]}>
                            <FaClipboardList />
                            <span>{totalLooseReams} Loose Ream(s)</span>
                        </div> */}

                        <div className={classes["summary-item"]}>
                            <FaCheck />
                            <span>
                                {printedIds.size} / {bundles.length + looseReams.length}
                                {" "}Stickers Printed
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {packingGenerated && (
                <>
                   

                    {/* -------- Bundles table -------- */}
                    <div className={classes["table-wrapper"]} style={{ marginBottom: 18 }}>
                        <div className={classes["table-title-row"]}>
                            <h3>Bundles (DBL)</h3>
                            <span className={classes["counter-pill"]}>{filteredBundles.length}</span>
                        </div>
                        <DataTable
                            columns={bundlesColumns}
                            data={filteredBundles}
                            rowKey={(b) => b.id}
                            emptyMessage="No bundles to show."
                        />
                    </div>

                    {/* -------- Loose reams table -------- */}
                    {/* <div className={classes["table-wrapper"]}>
            <div className={classes["table-title-row"]}>
              <h3>Loose Reams</h3>
              <span className={classes["counter-pill"]}>{filteredLooseReams.length}</span>
            </div>
            <table className={classes["data-table"]}>
              <thead>
                <tr>
                  <th>Ream No</th>
                  <th>Child Reel No</th>
                  <th>Product</th>
                  <th>GSM</th>
                  <th>Size A</th>
                  <th>Size B</th>
                  <th>Weight</th>
                  <th>Sticker Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLooseReams.length === 0 ? (
                  <tr>
                    <td className={classes["empty-cell"]} colSpan={9}>
                      No loose reams to show.
                    </td>
                  </tr>
                ) : (
                  filteredLooseReams.map((r) => {
                    const printed = printedIds.has(r.id);
                    return (
                      <tr key={r.id}>
                        <td>
                          <span className={classes["batch-badge"]}>{r.id}</span>
                        </td>
                        <td>{r.childReelNo}</td>
                        <td>{r.product}</td>
                        <td>{r.gsm} gsm</td>
                        <td>{r.sizeA}</td>
                        <td>{r.sizeB}</td>
                        <td>{r.weight} kg</td>
                        <td>
                          <span className={printed ? classes["status-good"] : classes["status-warn"]}>
                            {printed ? "Printed" : "Pending"}
                          </span>
                        </td>
                        <td>
                          <div className={classes["icon-action-group"]}>
                            <button
                              className={classes["icon-btn"]}
                              title="Print Sticker"
                              onClick={() => openStickerPreview(r, "Ream")}
                            >
                              <FaPrint />
                            </button>
                            <button
                              className={classes["icon-btn"]}
                              title="Go to Load Pallet"
                              disabled={!printed}
                              onClick={proceedToPallet}
                            >
                              <FaPallet />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div> */}

                    {/* <div className={classes["packing-footer"]}>
                        <button
                            className={classes["primary-btn"]}
                            disabled={!allStickersPrinted}
                            onClick={proceedToPallet}
                            title={!allStickersPrinted ? "Print all stickers before loading the pallet" : ""}
                        >
                            <FaPallet /> Proceed to Load Pallet
                        </button>
                    </div> */}
                </>
            )}
        </>
    );

    // =====================================================================
    // SCREEN 3: Load Pallet
    // =====================================================================
    const floorInventoryColumns = [
        {
            key: "type",
            label: "Type",
            render: (item) => (
                <span className={`${classes["type-tag"]} ${classes["tag-" + item.type]}`}>{item.type}</span>
            ),
        },
        { key: "childReelNo", label: "Child Reel No" },
        { key: "product", label: "Product" },
        { key: "gsm", label: "GSM", render: (item) => `${item.gsm} gsm` },
        { key: "sizeA", label: "Size A" },
        { key: "sizeB", label: "Size B" },
        { key: "unitWeight", label: "Unit Weight", render: (item) => `${item.unitWeight} kg` },
        // { key: "balance", label: "Balance", render: (item) => item.count },
        {
            key: "qty",
            label: "Qty",
            render: (item) => (
                <input
                    type="number"
                    min="1"
                    max={item.count}
                    placeholder="Qty"
                    className={classes["qty-input"]}
                    value={qtyInputs[item.id] !== undefined ? qtyInputs[item.id] : ""}
                    onChange={(e) => handleQtyChange(item.id, e.target.value, item.count)}
                />
            ),
        },
        {
            key: "actions",
            label: "Actions",
            render: (item) => (
                <div className={classes["icon-action-group"]}>
                    <button className={classes["icon-btn"]} title="Load onto Pallet" onClick={() => handleAddToPallet(item)}>
                        <FaPlus color="blue" />
                    </button>
                </div>
            ),
        },
    ];

    const palletCartColumns = [
        {
            key: "type",
            label: "Type",
            render: (item) => (
                <span className={`${classes["type-tag"]} ${classes["tag-" + item.type]}`}>{item.type}</span>
            ),
        },
        { key: "childReelNo", label: "Child Reel No" },
        { key: "product", label: "Product" },
        { key: "gsm", label: "GSM", render: (item) => `${item.gsm} gsm` },
        { key: "sizeA", label: "Size A" },
        { key: "sizeB", label: "Size B" },
        { key: "count", label: "Qty" },
        { key: "weight", label: "Weight", render: (item) => `${(item.unitWeight * item.count).toFixed(1)} kg` },
        {
            key: "actions",
            label: "Actions",
            render: (item) => (
                <div className={classes["icon-action-group"]}>
                    <button className={classes["icon-btn"]} title="Remove from Pallet" onClick={() => handleRemoveFromPallet(item)}>
                        <FaTrash color="red" />
                    </button>
                </div>
            ),
        },
    ];

    const renderPalletScreen = () => (
        <>
            <div className={classes["page-header"]}>
                <button className={classes["back-btn"]} onClick={backToPacking}>
                    <FaArrowLeft color="blue"/> Back to Packing
                </button>
                {selectedLot && (
                    <div className={classes["lot-summary-badge"]}>
                        <span className={classes["batch-badge"]}>{selectedLot.batchNo}</span>
                        <span>{selectedLot.childReelNo}</span>
                        <span>{selectedLot.product}</span>
                        <span>{selectedLot.gsm} gsm</span>
                        <span className={classes["muted-text"]}>{selectedLot.customer}</span>
                    </div>
                )}
                <SearchBar value={searchPallet} onChange={setSearchPallet} placeholder="Search reel, product, type..." />
            </div>

            {/* -------- Packed stock available table -------- */}
            <div className={classes["table-wrapper"]} style={{ marginBottom: 18 }}>
                <div className={classes["table-title-row"]}>
                    <h3>Packed Stock Available</h3>
                    <span className={classes["counter-pill"]}>{filteredFloorInventory.length}</span>
                </div>
                <DataTable
                    columns={floorInventoryColumns}
                    data={filteredFloorInventory}
                    rowKey={(item) => item.id}
                    emptyMessage="All packed stock has been loaded onto the pallet."
                />
            </div>

            {/* -------- Active pallet table -------- */}
            <div className={classes["table-wrapper"]}>
                <div className={classes["table-title-row"]}>
                    <h3>
                        <FaPallet /> Active Pallet
                    </h3>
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
                </div>

                <DataTable
                    columns={palletCartColumns}
                    data={palletCart}
                    rowKey={(item) => item.id}
                    emptyMessage="Pallet is empty. Load bundles or reams from the table above."
                />

                <div className={classes["pallet-actions-footer"]}>
                    {palletCart.length > 0 && (
                        <button className={classes["ghost-btn"]} onClick={resetPallet}>
                            <FaRedo color="orange"/> Reset
                        </button>
                    )}
                    <button className={classes["primary-btn"]} onClick={finalizePallet}>
                        <FaWeightHanging /> Seal &amp; Print Pallet Label
                    </button>
                </div>
            </div>

            {finalizedPallet && (
                <div className={classes["overlay"]}>
                    <div className={classes["print-card"]}>
                        <div className={classes["print-card-header"]}>
                            <h4>
                                <FaBarcode /> Pallet Shipping Label
                            </h4>
                            <button className={classes["close-btn"]} onClick={() => setFinalizedPallet(null)}>
                                &times;
                            </button>
                        </div>
                        <div className={classes["print-card-body"]}>
                            <div className={classes["pallet-name-title"]}>{finalizedPallet.name}</div>
                            <small className={classes["muted-text"]}>
                                Batch {selectedLot.batchNo} &middot; {selectedLot.childReelNo} &middot; {selectedLot.customer}
                            </small>

                            <div className={classes["print-details"]}>
                                <div>
                                    Bundles: <strong>{palletTotals.bundles}</strong>
                                </div>
                                <div>
                                    Reams: <strong>{palletTotals.reams}</strong>
                                </div>
                                <div>
                                    Weight: <strong>{palletTotals.weight.toFixed(1)} kg</strong>
                                </div>
                            </div>

                            <div className={classes["barcode-box"]}>
                                <Barcode value={finalizedPallet.payload} width={0.8} height={45} fontSize={8} />
                                <div style={{ display: "none" }}>
                                    <Barcode id="pallet-highres-node" value={finalizedPallet.payload} width={1.4} height={70} fontSize={10} />
                                </div>
                                <button
                                    className={classes["primary-btn"]}
                                    onClick={() => downloadBarcodePng("pallet-highres-node", `${finalizedPallet.name}.png`)}
                                >
                                    <FaPrint color="blue"/> Print Label
                                </button>
                            </div>

                            <button className={classes["ghost-btn"]} onClick={finishWorkflow}>
                                Finish &amp; Return to Lot List
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );

    // =====================================================================
    // Sticker print preview modal (shared by Screen 2)
    // =====================================================================
    const renderStickerModal = () =>
        stickerPreview && (
            <div className={classes["overlay"]}>
                <div className={classes["print-card"]}>
                    <div className={classes["print-card-header"]}>
                        <h4>
                            <FaBarcode /> {stickerPreview.kind} Sticker
                        </h4>
                        <button className={classes["close-btn"]} onClick={closeStickerPreview}>
                            &times;
                        </button>
                    </div>
                    <div className={classes["print-card-body"]}>
                        <div className={classes["pallet-name-title"]}>{stickerPreview.id}</div>
                        <small className={classes["muted-text"]}>
                            {stickerPreview.childReelNo} &middot; {stickerPreview.product} &middot; {stickerPreview.gsm} gsm &middot;{" "}
                            {stickerPreview.sizeA} x {stickerPreview.sizeB}
                        </small>
                        <div className={classes["print-details"]}>
                            <div>
                                Customer: <strong>{selectedLot.customer}</strong>
                            </div>
                            <div>
                                Batch: <strong>{selectedLot.batchNo}</strong>
                            </div>
                            <div>
                                Weight: <strong>{stickerPreview.weight} kg</strong>
                            </div>
                        </div>
                        <div className={classes["barcode-box"]}>
                            <Barcode
                                value={`${stickerPreview.kind}:${stickerPreview.id}|Reel:${stickerPreview.childReelNo}|Batch:${selectedLot.batchNo}|Wt:${stickerPreview.weight}kg`}
                                width={0.8}
                                height={45}
                                fontSize={8}
                            />
                            <div style={{ display: "none" }}>
                                <Barcode
                                    id="sticker-highres-node"
                                    value={`${stickerPreview.kind}:${stickerPreview.id}|Reel:${stickerPreview.childReelNo}|Batch:${selectedLot.batchNo}|Wt:${stickerPreview.weight}kg`}
                                    width={1.4}
                                    height={70}
                                    fontSize={10}
                                />
                            </div>
                            <button className={classes["primary-btn"]} onClick={handlePrintSticker}>
                                <FaPrint /> Print &amp; Mark Done
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );

    // =====================================================================
    // Root render
    // =====================================================================
    return (
        <div className={classes["workflow-container"]}>
            {/* <StepHeader /> */}
            {view === "lots" && renderLotsScreen()}
            {view === "packing" && renderPackingScreen()}
            {view === "pallet" && renderPalletScreen()}
            {renderStickerModal()}
        </div>
    );
}