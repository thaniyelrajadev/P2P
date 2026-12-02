import React, { useState, useMemo } from 'react';
import { FaExchangeAlt, FaTimes, FaCheckCircle } from 'react-icons/fa';
import './GradeTransferReels.css';

// ---- Existing "unplanned order" pool (source list to pull Product / GSM from) ----
const UNPLANNED_ORDERS = [
    { id: 'U1', orderNumber: '0501', product: 'NANO AST', gsm: 80, sizeA: '96.5 mm', sizeB: '91.5 mm', calWgt: '19.3 MT', ccDate: '2026-06-06' },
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
    { id: 1, childReelRef: '202607001C01', product: 'NANO AST', gsm: 80, sizeA: '96.5 mm', sizeB: '91.5 mm', calWgt: '19.3 MT', actWgt: '0 MT', orderNumber: '0446', ccDate: '2026-06-06', location: '', zone: '', status: 'Grade Transfer' },
    { id: 2, childReelRef: '202607001C02', product: 'NANO AST', gsm: 78, sizeA: '80 mm', sizeB: '78.5 mm', calWgt: '17.9 MT', actWgt: '0 MT', orderNumber: '0458', ccDate: '2026-06-10', location: '', zone: '', status: 'Grade Transfer' },
    { id: 3, childReelRef: '202607001C01', product: 'WHITE TOP', gsm: 90, sizeA: '96.5 mm', sizeB: '91.5 mm', calWgt: '19.3 MT', actWgt: '0 MT', orderNumber: '0446', ccDate: '2026-03-20', location: '', zone: '', status: 'Grade Transfer' },
    { id: 4, childReelRef: '202607001C03', product: 'WHITE TOP', gsm: 88, sizeA: '91.5 mm', sizeB: '78.5 mm', calWgt: '17.9 MT', actWgt: '0 MT', orderNumber: '0458', ccDate: '2026-03-20', location: '', zone: '', status: 'Grade Transfer' },
    { id: 5, childReelRef: '202607001C04', product: 'WHITE TOP', gsm: 70, sizeA: '58.5 mm', sizeB: '58.5 mm', calWgt: '19.3 MT', actWgt: '0 MT', orderNumber: '0446', ccDate: '2026-03-20', location: '', zone: '', status: 'Grade Transfer' },
    { id: 6, childReelRef: '202607001C02', product: 'WHITE TOP', gsm: 92, sizeA: '80 mm', sizeB: '78.5 mm', calWgt: '17.9 MT', actWgt: '0 MT', orderNumber: '0458', ccDate: '2026-03-22', location: '', zone: '', status: 'Grade Transfer' },
    { id: 7, childReelRef: '202607001C01', product: 'TESTLINER', gsm: 82, sizeA: '96.5 mm', sizeB: '91.5 mm', calWgt: '19.3 MT', actWgt: '0 MT', orderNumber: '0446', ccDate: '2026-04-05', location: '', zone: '', status: 'Grade Transfer' },
];

export default function GradeTransferReels() {
    const [reels, setReels] = useState(INITIAL_REELS);
    const [sliderOpen, setSliderOpen] = useState(false);
    const [activeReelId, setActiveReelId] = useState(null);
    const [recentlyUpdatedId, setRecentlyUpdatedId] = useState(null);

    const activeReel = reels.find(r => r.id === activeReelId);

    // Unplanned orders that share the same CC Date as the reel being transferred
    const matchingUnplannedOrders = useMemo(() => {
        if (!activeReel) return [];
        return UNPLANNED_ORDERS.filter(o => o.ccDate === activeReel.ccDate);
    }, [activeReel]);

    const handleOpenSlider = (reelId) => {
        setActiveReelId(reelId);
        setSliderOpen(true);
    };

    const handleCloseSlider = () => {
        setSliderOpen(false);
        setActiveReelId(null);
    };

    const handleSelectOrder = (order) => {
        setReels(prev => prev.map(r =>
            r.id === activeReelId
                ? { ...r, product: order.product, gsm: order.gsm, orderNumber: order.orderNumber }
                : r
        ));
        setRecentlyUpdatedId(activeReelId);
        setTimeout(() => setRecentlyUpdatedId(null), 1500);
        handleCloseSlider();
    };

    return (
        <div className="gt-container">
            <div className="gt-header">
                <h1 className="gt-title">Grade Transfer </h1>
                {/* <p className="gt-subtitle">Reels pending grade transfer. Match against unplanned orders sharing the same CC Date.</p> */}
            </div>

            <div className="gt-table-wrapper">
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
                            <th className="gt-th">Grade Transfer</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reels.map((reel) => (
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
                                    <span className="gt-status-badge">{reel.status}</span>
                                </td>
                                <td className="gt-td gt-action-cell">
                                    <button
                                        className="gt-transfer-btn"
                                        title="Change Product & GSM from unplanned orders"
                                        onClick={() => handleOpenSlider(reel.id)}
                                    >
                                        <FaExchangeAlt />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* SLIDE-OVER PANEL */}
            {/* POPUP */}
            {sliderOpen && (
                <div className="gt-popup-overlay" onClick={handleCloseSlider}>
                    <div
                        className="gt-popup"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="gt-popup-header">
                            <div>
                                <h2 className="gt-popup-title">Select Replacement Grade</h2>

                                {activeReel && (
                                    <p className="gt-popup-subtitle">
                                        For <strong>{activeReel.childReelRef}</strong> · CC Date{" "}
                                        <strong>{activeReel.ccDate}</strong>
                                    </p>
                                )}
                            </div>

                            <button
                                className="gt-popup-close"
                                onClick={handleCloseSlider}
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <div className="gt-popup-body">

                            {activeReel && (
                                <div className="gt-current-card">
                                    <span className="gt-current-label">
                                        Current Grade
                                    </span>

                                    <div className="gt-current-row">
                                        <span className="gt-current-product">
                                            {activeReel.product}
                                        </span>

                                        <span className="gt-current-gsm">
                                            {activeReel.gsm} gsm
                                        </span>
                                    </div>
                                </div>
                            )}

                            <div className="gt-list-label">
                                Unplanned Orders ({activeReel?.ccDate})
                            </div>

                            {matchingUnplannedOrders.length === 0 && (
                                <div className="gt-empty-state">
                                    No unplanned orders found for this CC Date.
                                </div>
                            )}

                            <div className="gt-order-list">
                                {matchingUnplannedOrders.map((order) => (
                                    <button
                                        key={order.id}
                                        className="gt-order-card"
                                        onClick={() => handleSelectOrder(order)}
                                    >
                                        <div className="gt-order-card-top">
                                            <span className="gt-order-product">
                                                {order.product}
                                            </span>

                                            <span className="gt-order-gsm">
                                                {order.gsm} gsm
                                            </span>
                                        </div>

                                        <div className="gt-order-card-meta">
                                            <span>Order #{order.orderNumber}</span>
                                            <span>
                                                {order.sizeA} × {order.sizeB}
                                            </span>
                                            <span>{order.calWgt}</span>
                                        </div>

                                        <span className="gt-order-select">
                                            <FaCheckCircle />
                                            Select
                                        </span>
                                    </button>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
