import React, { useState, useMemo } from 'react';
import styles from './ConvertToSheetOrder.module.css';
import { FaArrowLeft } from 'react-icons/fa';

// ---- Inline icons (no external icon lib dependency beyond react-icons) ----
const IconConvert = () => (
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
const IconArchive = () => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="4" rx="1" />
        <path d="M5 8v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8" />
        <line x1="10" y1="12" x2="14" y2="12" />
    </svg>
);

// ---- Pool of available Sheet Orders to convert a Godown reel into ----
const SHEET_ORDERS = [
    { id: 'S1', orderNumber: 'SH-2201', product: 'NANO DELUXE', gsm: 80, customer: 'Vishal Packaging', sizeA: '96.5 ', sizeB: '91.5 ', qty: '12000 Sheets' },
    { id: 'S2', orderNumber: 'SH-2214', product: 'WHITE TOP', gsm: 100, customer: 'Om Sri Corrugators', sizeA: '96.5 ', sizeB: '91.5 ', qty: '9600 Sheets' },
    { id: 'S3', orderNumber: 'SH-2229', product: 'TESTLINER', gsm: 90, customer: 'Sagar Boxes Pvt Ltd', sizeA: '80 ', sizeB: '78.5 ', qty: '15000 Sheets' },
    { id: 'S4', orderNumber: 'SH-2233', product: 'KRAFT LINER', gsm: 120, customer: 'Everest Cartons', sizeA: '91.5 ', sizeB: '78.5 ', qty: '7000 Sheets' },
    { id: 'S5', orderNumber: 'SH-2247', product: 'NANO AST', gsm: 75, customer: 'Vishal Packaging', sizeA: '80 ', sizeB: '78.5 ', qty: '11000 Sheets' },
    { id: 'S6', orderNumber: 'SH-2256', product: 'WHITE TOP', gsm: 70, customer: 'Om Sri Corrugators', sizeA: '58.5 ', sizeB: '58.5 ', qty: '8600 Sheets' },
];

// ---- Reels currently sitting in the Godown warehouse ----
const INITIAL_REELS = [
    { id: 1, childReelRef: '202608001C01', type: 'Full Reel', product: 'NANO DELUXE', gsm: 80, customer: 'Vishal Packaging', aging: 3, sizeA: '96.5 ', sizeB: '', calWgt: '19.3 MT', actWgt: '5 MT', status: 'Godown' },
    { id: 2, childReelRef: '202608001C02', type: 'Trim Reel', product: 'NANO AST', gsm: 75, customer: 'Vishal Packaging', aging: 9, sizeA: '80 ', sizeB: '', calWgt: '17.9 MT', actWgt: '8 MT', status: 'Godown' },
    { id: 3, childReelRef: '202608001C03', type: 'Full Reel', product: 'WHITE TOP', gsm: 100, customer: 'Om Sri Corrugators', aging: 1, sizeA: '96.5 ', sizeB: '', calWgt: '18.7 MT', actWgt: '0 MT', status: 'Godown' },
    { id: 4, childReelRef: '202608001C04', type: 'Rewinder', product: 'TESTLINER', gsm: 90, customer: 'Sagar Boxes Pvt Ltd', aging: 14, sizeA: '80 ', sizeB: '', calWgt: '17.9 MT', actWgt: '8 MT', status: 'Godown' },
    { id: 5, childReelRef: '202608001C05', type: 'Full Reel', product: 'KRAFT LINER', gsm: 120, customer: 'Everest Cartons', aging: 21, sizeA: '91.5 ', sizeB: '', calWgt: '17.9 MT', actWgt: '9 MT', status: 'Godown' },
    { id: 6, childReelRef: '202608001C06', type: 'Trim Reel', product: 'WHITE TOP', gsm: 70, customer: 'Om Sri Corrugators', aging: 5, sizeA: '58.5 ', sizeB: '', calWgt: '19.3 MT', actWgt: '10 MT', status: 'Godown' },
    { id: 7, childReelRef: '202608001C07', type: 'Full Reel', product: 'NANO AST', gsm: 75, customer: 'Vishal Packaging', aging: 7, sizeA: '80 ', sizeB: '', calWgt: '17.4 MT', actWgt: '6 MT', status: 'Godown' },
];


const PAGES = { LIST: 0, SELECT: 1, SAVED: 2 };

export default function ConvertToSheetOrder() {
    const [reels, setReels] = useState(INITIAL_REELS);
    const [savedOrders, setSavedOrders] = useState([]);
    const [activePage, setActivePage] = useState(PAGES.LIST);
    const [selectedReel, setSelectedReel] = useState(null);
    const [confirmedOrderId, setConfirmedOrderId] = useState(null);
    const [recentlyUpdatedId, setRecentlyUpdatedId] = useState(null);
    const [toast, setToast] = useState(null);

    
    const [filters, setFilters] = useState({ type: '', product: '', gsm: '', customer: '', aging: '' });

    const updateFilter = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));

   
    const filteredReels = useMemo(() => {
        return reels.filter(r => {
            const matchesType = filters.type ? r.type.toLowerCase().includes(filters.type.toLowerCase()) : true;
            const matchesProduct = filters.product ? r.product.toLowerCase().includes(filters.product.toLowerCase()) : true;
            const matchesGsm = filters.gsm ? String(r.gsm).includes(filters.gsm) : true;
            const matchesCustomer = filters.customer ? r.customer.toLowerCase().includes(filters.customer.toLowerCase()) : true;
            const matchesAging = filters.aging ? String(r.aging).includes(filters.aging) : true;
            return matchesType && matchesProduct && matchesGsm && matchesCustomer && matchesAging;
        });
    }, [reels, filters]);

    const matchingSheetOrders = useMemo(() => {
        if (!selectedReel) return [];
        return SHEET_ORDERS.filter(o => o.product === selectedReel.product && o.gsm === selectedReel.gsm);
    }, [selectedReel]);

   
    const handleSizeAChange = (id, value) => {
        setReels(prev => prev.map(r => (r.id === id ? { ...r, sizeA: value } : r)));
    };
    const handleSizeBChange = (id, value) => {
        setReels(prev => prev.map(r => (r.id === id ? { ...r, sizeB: value } : r)));
    };

    
    const handleOpenConvert = (reel) => {
        if (!reel.sizeB || !reel.sizeB.trim()) {
            setToast({ type: 'error', message: `Enter Size B for ${reel.childReelRef} before converting.` });
            setTimeout(() => setToast(null), 2500);
            return;
        }
        setSelectedReel(reel);
        setConfirmedOrderId(null);
        setActivePage(PAGES.SELECT);
    };

    const handleBackToList = () => {
        setActivePage(PAGES.LIST);
        setSelectedReel(null);
        setConfirmedOrderId(null);
    };

    const handleViewSaved = () => {
        setActivePage(PAGES.SAVED);
    };

  
    const handleConfirmOrder = (order) => {
        if (!selectedReel) return;

        const savedEntry = {
            id: `SAVED-${selectedReel.id}-${order.id}`,
            childReelRef: selectedReel.childReelRef,
            product: selectedReel.product,
            gsm: selectedReel.gsm,
            customer: selectedReel.customer,
            sizeA: selectedReel.sizeA,
            sizeB: selectedReel.sizeB,
            orderNumber: order.orderNumber,
            qty: order.qty,
            status: 'Converted',
        };

        setSavedOrders(prev => [savedEntry, ...prev]);
        setReels(prev => prev.map(r => (r.id === selectedReel.id ? { ...r, status: 'Converted' } : r)));
        setConfirmedOrderId(order.id);
        setRecentlyUpdatedId(selectedReel.id);

        setToast({ type: 'success', message: `${selectedReel.childReelRef} converted to Sheet Order ${order.orderNumber} successfully.` });

        setTimeout(() => {
            handleBackToList();
            setTimeout(() => setRecentlyUpdatedId(null), 1500);
            setTimeout(() => setToast(null), 2000);
        }, 700);
    };

    return (
        <div className={styles.container}>

            {/* ---------- Toast ---------- */}
            {toast && (
                <div className={`${styles.toast} ${toast.type === 'success' ? styles.toastSuccess : styles.toastError}`}>
                    {toast.type === 'success' ? <IconCheck /> : '!'}
                    <span>{toast.message}</span>
                </div>
            )}

            {/* ---------- Header ---------- */}
            <div className={styles.header}>
                <div className={styles.headerTop}>
                    <div>
                        <h1 className={styles.title}>Convert to Sheet Order</h1>
                        {/* <p className={styles.subtitle}>Child reels in Godown warehouse. Set Size A / Size B, then match against a Sheet Order.</p> */}
                    </div>
                    <div className={styles.headerActions}>
                        <button
                            className={`${styles.tabBtn} ${activePage !== PAGES.SAVED ? styles.tabBtnActive : ''}`}
                            onClick={handleBackToList}
                        >
                            Godown Reels
                        </button>
                        <button
                            className={`${styles.tabBtn} ${activePage === PAGES.SAVED ? styles.tabBtnActive : ''}`}
                            onClick={handleViewSaved}
                        >
                            <IconArchive /> Saved Orders ({savedOrders.length})
                        </button>
                    </div>
                </div>

                {/* ---------- Search filters (only relevant on the list page) ---------- */}
                {activePage === PAGES.LIST && (
                    <div className={styles.filterRow}>
                        <div className={styles.filterBox}>
                            <IconSearch />
                            <input
                                type="text"
                                className={styles.filterInput}
                                placeholder="Type"
                                value={filters.type}
                                onChange={(e) => updateFilter('type', e.target.value)}
                            />
                        </div>
                        <div className={styles.filterBox}>
                            <IconSearch />
                            <input
                                type="text"
                                className={styles.filterInput}
                                placeholder="Product"
                                value={filters.product}
                                onChange={(e) => updateFilter('product', e.target.value)}
                            />
                        </div>
                        <div className={styles.filterBox}>
                            <IconSearch />
                            <input
                                type="text"
                                className={styles.filterInput}
                                placeholder="GSM"
                                value={filters.gsm}
                                onChange={(e) => updateFilter('gsm', e.target.value)}
                            />
                        </div>
                        <div className={styles.filterBox}>
                            <IconSearch />
                            <input
                                type="text"
                                className={styles.filterInput}
                                placeholder="Customer"
                                value={filters.customer}
                                onChange={(e) => updateFilter('customer', e.target.value)}
                            />
                        </div>
                        <div className={styles.filterBox}>
                            <IconSearch />
                            <input
                                type="text"
                                className={styles.filterInput}
                                placeholder="Aging (days)"
                                value={filters.aging}
                                onChange={(e) => updateFilter('aging', e.target.value)}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* ---------- Sliding 3-panel wrapper ---------- */}
            <div className={styles.tableWrapper}>
                <div
                    className={styles.slideWrapper}
                    style={{ transform: `translateX(-${activePage * (100 / 3)}%)` }}
                >

                    {/* PAGE 0: Godown reel list */}
                    <div className={styles.slidePage}>
                        <table className={styles.table}>
                            <thead>
                                <tr className={styles.tableHead}>
                                    <th className={styles.th}>Child Reel Ref</th>
                                    <th className={styles.th}>Type</th>
                                    <th className={styles.th}>Product</th>
                                    <th className={styles.th}>GSM</th>
                                    <th className={styles.th}>Customer</th>
                                    <th className={styles.th}>Aging</th>
                                    <th className={styles.th}>Size A</th>
                                    <th className={styles.th}>Size B</th>
                                    <th className={styles.th}>Cal. Wgt</th>
                                    <th className={styles.th}>Act. Wgt</th>
                                    <th className={styles.th}>Status</th>
                                    <th className={styles.th}>Convert</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredReels.length === 0 ? (
                                    <tr>
                                        <td className={styles.td} colSpan={12}>
                                            <div className={styles.emptyState}>No reels match your search.</div>
                                        </td>
                                    </tr>
                                ) : filteredReels.map((reel) => (
                                    <tr key={reel.id} className={`${styles.tr} ${recentlyUpdatedId === reel.id ? styles.trFlash : ''}`}>
                                        <td className={styles.td}><span className={styles.refBadge}>{reel.childReelRef}</span></td>
                                        <td className={styles.td}>{reel.type}</td>
                                        <td className={styles.td}>{reel.product}</td>
                                        <td className={styles.td}>{reel.gsm} gsm</td>
                                        <td className={styles.td}>{reel.customer}</td>
                                        <td className={styles.td}>
                                            <span className={reel.aging > 10 ? styles.agingHigh : styles.agingBadge}>{reel.aging}d</span>
                                        </td>
                                        <td className={styles.td}>
                                            <input
                                                type="text"
                                                className={styles.sizeInput}
                                                value={reel.sizeA}
                                                disabled={reel.status === 'Converted'}
                                                onChange={(e) => handleSizeAChange(reel.id, e.target.value)}
                                            />
                                        </td>
                                        <td className={styles.td}>
                                            <input
                                                type="text"
                                                className={styles.sizeInput}
                                                placeholder="Enter Size B"
                                                value={reel.sizeB}
                                                disabled={reel.status === 'Converted'}
                                                onChange={(e) => handleSizeBChange(reel.id, e.target.value)}
                                            />
                                        </td>
                                        <td className={styles.td}>{reel.calWgt}</td>
                                        <td className={styles.td}><span className={styles.actWgt}>{reel.actWgt}</span></td>
                                        <td className={styles.td}>
                                            <span className={reel.status === 'Converted' ? styles.approved : styles.statusBadge}>
                                                {reel.status}
                                            </span>
                                        </td>
                                        <td className={`${styles.td} ${styles.actionCell}`}>
                                            <button
                                                className={styles.convertBtn}
                                                title="Convert to Sheet Order"
                                                disabled={reel.status === 'Converted'}
                                                onClick={() => handleOpenConvert(reel)}
                                            >
                                                <IconConvert />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* PAGE 1: Sheet Order matching / selection */}
                    <div className={`${styles.slidePage} ${styles.selectPage}`}>
                        <div className={styles.pageHeader}>
                            <h2 className={styles.pageTitle}>Select Sheet Order</h2>
                            <button className={styles.backBtn} onClick={handleBackToList}>
                                <FaArrowLeft /> Back
                            </button>
                        </div>

                        {selectedReel && (
                            matchingSheetOrders.length > 0 ? (
                                <table className={styles.table}>
                                    <thead>
                                        <tr className={styles.tableHead}>
                                            <th className={styles.th}>Child Reel Ref</th>
                                            <th className={styles.th}>Order Number</th>
                                            <th className={styles.th}>Product</th>
                                            <th className={styles.th}>GSM</th>
                                            <th className={styles.th}>Customer</th>
                                            <th className={styles.th}>Size A</th>
                                            <th className={styles.th}>Size B</th>
                                            <th className={styles.th}>Qty</th>
                                            <th className={styles.th}>Status</th>
                                            <th className={styles.th}>Confirm</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {matchingSheetOrders.map(order => {
                                            const isConfirmed = confirmedOrderId === order.id;
                                            return (
                                                <tr key={order.id} className={styles.tr}>
                                                    <td className={styles.td}><span className={styles.refBadge}>{selectedReel.childReelRef}</span></td>
                                                    <td className={styles.td}>{order.orderNumber}</td>
                                                    <td className={styles.td}>{order.product}</td>
                                                    <td className={styles.td}>{order.gsm} gsm</td>
                                                    <td className={styles.td}>{order.customer}</td>
                                                    <td className={styles.td}>{selectedReel.sizeA}</td>
                                                    <td className={styles.td}>{selectedReel.sizeB}</td>
                                                    <td className={styles.td}>{order.qty}</td>
                                                    <td className={styles.td}>
                                                        <span className={isConfirmed ? styles.approved : styles.statusBadge}>
                                                            {isConfirmed ? 'Saved' : 'Pending'}
                                                        </span>
                                                    </td>
                                                    <td className={`${styles.td} ${styles.actionCell}`}>
                                                        <button
                                                            className={`${styles.confirmBtn} ${isConfirmed ? styles.selected : ''}`}
                                                            disabled={isConfirmed}
                                                            title="Confirm this Sheet Order"
                                                            onClick={() => handleConfirmOrder(order)}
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
                                <div className={styles.emptyState}>No sheet orders match this reel's Product &amp; GSM.</div>
                            )
                        )}
                    </div>

                    {/* PAGE 2: Saved Orders */}
                    <div className={`${styles.slidePage} ${styles.selectPage}`}>
                        <div className={styles.pageHeader}>
                            <h2 className={styles.pageTitle}>Saved Orders</h2>
                            <button className={styles.backBtn} onClick={handleBackToList}>
                                <FaArrowLeft /> Back
                            </button>
                        </div>

                        {savedOrders.length > 0 ? (
                            <table className={styles.table}>
                                <thead>
                                    <tr className={styles.tableHead}>
                                        <th className={styles.th}>Child Reel Ref</th>
                                        <th className={styles.th}>Order Number</th>
                                        <th className={styles.th}>Product</th>
                                        <th className={styles.th}>GSM</th>
                                        <th className={styles.th}>Customer</th>
                                        <th className={styles.th}>Size A</th>
                                        <th className={styles.th}>Size B</th>
                                        <th className={styles.th}>Qty</th>
                                        <th className={styles.th}>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {savedOrders.map(o => (
                                        <tr key={o.id} className={styles.tr}>
                                            <td className={styles.td}><span className={styles.refBadge}>{o.childReelRef}</span></td>
                                            <td className={styles.td}>{o.orderNumber}</td>
                                            <td className={styles.td}>{o.product}</td>
                                            <td className={styles.td}>{o.gsm} gsm</td>
                                            <td className={styles.td}>{o.customer}</td>
                                            <td className={styles.td}>{o.sizeA}</td>
                                            <td className={styles.td}>{o.sizeB}</td>
                                            <td className={styles.td}>{o.qty}</td>
                                            <td className={styles.td}><span className={styles.approved}>{o.status}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className={styles.emptyState}>No sheet orders saved yet. Convert a reel from the Godown list to see it here.</div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
