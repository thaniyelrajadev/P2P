import React, { useState, useMemo } from 'react';
import './ApproveGradeTransfer.css';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

// ---- Inline icons (no external icon lib dependency) ----
const IconTransfer = () => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
        <path d="M7 7h11l-3-3 1.4-1.4L21.8 8l-5.4 5.4L15 12l3-3H7z" />
        <path d="M17 17H6l3 3-1.4 1.4L2.2 16l5.4-5.4L9 12l-3 3h11z" />
    </svg>
);
const IconCheck = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
    </svg>
);
const IconSearch = () => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);

// ---- Existing "unplanned order" pool (source list to pull Product / GSM from) ----
const UNPLANNED_ORDERS = [
    { id: 'U1', orderNumber: '0501', product: 'NANO DELUXE', gsm: 80, sizeA: '96.5 mm', sizeB: '91.5 mm', calWgt: '19.3 MT', ccDate: '2026-06-06' },
    { id: 'U2', orderNumber: '0512', product: 'WHITE TOP', gsm: 100, sizeA: '96.5 mm', sizeB: '91.5 mm', calWgt: '18.7 MT', ccDate: '2026-06-06' },
    { id: 'U3', orderNumber: '0519', product: 'TESTLINER', gsm: 90, sizeA: '80 mm', sizeB: '78.5 mm', calWgt: '17.9 MT', ccDate: '2026-06-10' },
    { id: 'U4', orderNumber: '0524', product: 'NANO AST', gsm: 75, sizeA: '80 mm', sizeB: '78.5 mm', calWgt: '17.4 MT', ccDate: '2026-06-10' },
    { id: 'U5', orderNumber: '0530', product: 'KRAFT LINER', gsm: 120, sizeA: '91.5 mm', sizeB: '78.5 mm', calWgt: '17.9 MT', ccDate: '2026-03-20' },
    { id: 'U6', orderNumber: '0538', product: 'WHITE TOP', gsm: 70, sizeA: '58.5 mm', sizeB: '58.5 mm', calWgt: '19.3 MT', ccDate: '2026-03-20' },
    { id: 'U7', orderNumber: '0542', product: 'TESTLINER', gsm: 85, sizeA: '80 mm', sizeB: '78.5 mm', calWgt: '17.9 MT', ccDate: '2026-03-22' },
    { id: 'U8', orderNumber: '0555', product: 'NANO AST', gsm: 95, sizeA: '96.5 mm', sizeB: '91.5 mm', calWgt: '19.3 MT', ccDate: '2026-04-05' },
];

// ---- Reels currently flagged for Grade Transfer ----
const INITIAL_REELS = [
    { id: 1, childReelRef: '202607001C01', product: 'NANO AST', gsm: 80, sizeA: '96.5 mm', sizeB: '91.5 mm', calWgt: '19.3 MT', actWgt: '5 MT', orderNumber: '0446', ccDate: '2026-06-06', status: 'Grade Transfer' },
    { id: 2, childReelRef: '202607001C02', product: 'NANO AST', gsm: 78, sizeA: '80 mm', sizeB: '78.5 mm', calWgt: '17.9 MT', actWgt: '8 MT', orderNumber: '0458', ccDate: '2026-06-10', status: 'Grade Transfer' },
    { id: 3, childReelRef: '202607001C01', product: 'WHITE TOP', gsm: 90, sizeA: '96.5 mm', sizeB: '91.5 mm', calWgt: '19.3 MT', actWgt: '0 MT', orderNumber: '0446', ccDate: '2026-03-20', status: 'Grade Transfer' },
    { id: 4, childReelRef: '202607001C03', product: 'WHITE TOP', gsm: 88, sizeA: '91.5 mm', sizeB: '78.5 mm', calWgt: '17.9 MT', actWgt: '8 MT', orderNumber: '0458', ccDate: '2026-03-20', status: 'Grade Transfer' },
    { id: 5, childReelRef: '202607001C04', product: 'WHITE TOP', gsm: 70, sizeA: '58.5 mm', sizeB: '58.5 mm', calWgt: '19.3 MT', actWgt: '9 MT', orderNumber: '0446', ccDate: '2026-03-20', status: 'Grade Transfer' },
    { id: 6, childReelRef: '202607001C02', product: 'WHITE TOP', gsm: 92, sizeA: '80 mm', sizeB: '78.5 mm', calWgt: '17.9 MT', actWgt: '10 MT', orderNumber: '0458', ccDate: '2026-03-22', status: 'Grade Transfer' },
    { id: 7, childReelRef: '202607001C01', product: 'TESTLINER', gsm: 82, sizeA: '96.5 mm', sizeB: '91.5 mm', calWgt: '19.3 MT', actWgt: '6 MT', orderNumber: '0446', ccDate: '2026-04-05', status: 'Grade Transfer' },
];

export default function GradeTransferReels() {
    const [reels, setReels] = useState(INITIAL_REELS);
    const [showTransferScreen, setShowTransferScreen] = useState(false);
    const [selectedReel, setSelectedReel] = useState(null);
    const [confirmedOrderId, setConfirmedOrderId] = useState(null);
    const [recentlyUpdatedId, setRecentlyUpdatedId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // ---- Step 1: filter main table by search ----
    const filteredReels = useMemo(() => {
        const term = searchTerm.trim().toLowerCase();
        if (!term) return reels;
        return reels.filter(r =>
            r.childReelRef.toLowerCase().includes(term) ||
            r.product.toLowerCase().includes(term) ||
            r.orderNumber.toLowerCase().includes(term) ||
            r.status.toLowerCase().includes(term)
        );
    }, [reels, searchTerm]);

    // ---- Step 2: find unplanned orders matching the selected reel's CC date ----
    const matchingUnplannedOrders = useMemo(() => {
        if (!selectedReel) return [];
        return UNPLANNED_ORDERS.filter(order => order.ccDate === selectedReel.ccDate);
    }, [selectedReel]);

    // ---- Step 3: open the slider on a specific reel ----
    const handleOpenTransfer = (reel) => {
        setSelectedReel(reel);
        setConfirmedOrderId(null);
        setShowTransferScreen(true);
    };

    // ---- Step 4: close slider / go back without changes ----
    const handleBack = () => {
        setShowTransferScreen(false);
        setSelectedReel(null);
        setConfirmedOrderId(null);
    };

    // ---- Step 5: confirm an order -> update reel -> flash -> slide back ----
    const handleConfirmTransfer = (order) => {
        if (!selectedReel) return;

        setReels(prev =>
            prev.map(r =>
                r.id === selectedReel.id
                    ? { ...r, product: order.product, gsm: order.gsm, orderNumber: order.orderNumber, status: 'Approved' }
                    : r
            )
        );

        setConfirmedOrderId(order.id);
        setRecentlyUpdatedId(selectedReel.id);

        setTimeout(() => {
            handleBack();
            setTimeout(() => setRecentlyUpdatedId(null), 1500);
        }, 700);
    };

    return (
        <div className="gt-container">

            {/* ---------- Header + Search ---------- */}
            <div className="gt-header">
                <div className="gt-header-top">
                    <div>
                        <h1 className="gt-title">Approve GradeTransfer</h1>
                        {/* <p className="gt-subtitle">Reels pending grade transfer. Match against unplanned orders sharing the same CC Date.</p> */}
                    </div>
                    <div className="gt-search-box">
                        <IconSearch />
                        <input
                            type="text"
                            className="gt-search-input"
                            placeholder="Search reel, product, order..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* ---------- Sliding table wrapper ---------- */}
            <div className="gt-table-wrapper">
                <div className={`gt-slide-wrapper ${showTransferScreen ? "open" : ""}`}>

                    {/* SCREEN 1: Main reel list */}
                    <div className="gt-slide-page">
                        <table className="gt-table">
                            <thead>
                                <tr className="gt-table-head">
                                    <th className="gt-th">Child Reel Ref</th>
                                    <th className="gt-th">Product</th>
                                    <th className="gt-th">GSM</th>
                                    <th className="gt-th">Size A</th>
                                    <th className="gt-th">Size B</th>
                                    <th className="gt-th">Cal. Wgt</th>
                                    <th className="gt-th">Act. Wgt</th>
                                    <th className="gt-th">Order Number</th>
                                    <th className="gt-th">CC Date</th>
                                    <th className="gt-th">Status</th>
                                    <th className="gt-th">Approve GT</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredReels.length === 0 ? (
                                    <tr>
                                        <td className="gt-td" colSpan={11}>
                                            <div className="gt-empty-state">No reels match "{searchTerm}".</div>
                                        </td>
                                    </tr>
                                ) : filteredReels.map((reel) => (
                                    <tr key={reel.id} className={`gt-tr ${recentlyUpdatedId === reel.id ? 'gt-tr-flash' : ''}`}>
                                        <td className="gt-td"><span className="gt-ref-badge">{reel.childReelRef}</span></td>
                                        <td className="gt-td">{reel.product}</td>
                                        <td className="gt-td">{reel.gsm} gsm</td>
                                        <td className="gt-td">{reel.sizeA}</td>
                                        <td className="gt-td">{reel.sizeB}</td>
                                        <td className="gt-td gt-td-strong">{reel.calWgt}</td>
                                        <td className="gt-td"><span className="gt-act-wgt">{reel.actWgt}</span></td>
                                        <td className="gt-td">{reel.orderNumber}</td>
                                        <td className="gt-td">{reel.ccDate}</td>
                                        <td className="gt-td">
                                            <span className={reel.status === 'Approved' ? 'gt-approved' : 'gt-status-badge'}>
                                                {reel.status}
                                            </span>
                                        </td>
                                        <td className="gt-td gt-action-cell">
                                            <button
                                                className="gt-transfer-btn"
                                                title="Change Product & GSM from unplanned orders"
                                                onClick={() => handleOpenTransfer(reel)}
                                            >
                                                <FaArrowRight />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* SCREEN 2: Grade Transfer matching screen */}
                    <div className="gt-slide-page gt-transfer-page">
                        <div className="gt-transfer-header">
                            <h2 className="gt-transfer-title">Grade Transfer</h2>

                            <button
                                className="gt-back-btn"
                                onClick={handleBack}
                            >
                                <FaArrowLeft /> Back
                            </button>
                        </div>

                        {selectedReel && (
                            matchingUnplannedOrders.length > 0 ? (
                                <table className="gt-table">
                                    <thead>
                                        <tr className="gt-table-head">
                                            <th className="gt-th">Child Reel Ref</th>
                                            <th className="gt-th">Order Number</th>
                                            <th className="gt-th">Old Product</th>
                                            <th className="gt-th">New Product</th>
                                            <th className="gt-th">Old GSM</th>
                                            <th className="gt-th">New GSM</th>
                                            <th className="gt-th">Size A</th>
                                            <th className="gt-th">Size B</th>
                                            <th className="gt-th">Cal. Wgt</th>
                                            <th className="gt-th">CC Date</th>
                                            <th className="gt-th">Status</th>
                                            <th className="gt-th">Confirm</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {matchingUnplannedOrders.map(order => {
                                            const isConfirmed = confirmedOrderId === order.id;
                                            return (
                                                <tr key={order.id} className="gt-tr">
                                                    <td className="gt-td"><span className="gt-ref-badge">{selectedReel.childReelRef}</span></td>
                                                    <td className="gt-td">{order.orderNumber}</td>
                                                    <td className="gt-td">{selectedReel.product}</td>
                                                    <td className="gt-td gt-td-strong">{order.product}</td>
                                                    <td className="gt-td">{selectedReel.gsm} gsm</td>
                                                    <td className="gt-td gt-td-strong">{order.gsm} gsm</td>
                                                    <td className="gt-td">{order.sizeA}</td>
                                                    <td className="gt-td">{order.sizeB}</td>
                                                    <td className="gt-td">{order.calWgt}</td>
                                                    <td className="gt-td">{order.ccDate}</td>
                                                    <td className="gt-td">
                                                        <span className={isConfirmed ? 'gt-approved' : 'gt-status-badge'}>
                                                            {isConfirmed ? 'Approved' : 'Pending'}
                                                        </span>
                                                    </td>
                                                    <td className="gt-td gt-action-cell">
                                                        <button
                                                            className={`gt-confirm-btn ${isConfirmed ? 'selected' : ''}`}
                                                            disabled={isConfirmed}
                                                            title="Confirm this order for grade transfer"
                                                            onClick={() => handleConfirmTransfer(order)}
                                                        >
                                                            <IconCheck />
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="gt-empty-state">No unplanned orders match this reel's CC Date.</div>
                            )
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}