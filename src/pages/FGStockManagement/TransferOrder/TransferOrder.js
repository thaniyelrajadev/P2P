import React, { useEffect, useMemo, useState, useCallback } from 'react';
import styles from './TransferOrder.module.css';
import {
    fetchDealers,
    fetchCustomers,
    fetchProducts,
    fetchOrders,
    transferOrder,
} from './Data';

/* ---------------------------- small icon set ---------------------------- */

const ChevronIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className={styles.selectChevron}>
        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const SearchIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className={styles.searchIcon}>
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const ArrowRightIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CheckCircleIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
    </svg>
);

const CloseIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

/* ------------------------------- component ------------------------------- */

export default function TransferOrder() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [dealers, setDealers] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    // filters
    const [dealerFilter, setDealerFilter] = useState('all');
    const [customerFilter, setCustomerFilter] = useState('all');
    const [productFilter, setProductFilter] = useState('all');
    const [search, setSearch] = useState('');

    // transfer drawer
    const [activeOrderId, setActiveOrderId] = useState(null);
    const [drawerCustomer, setDrawerCustomer] = useState('');
    const [drawerOrderNo, setDrawerOrderNo] = useState('');
    const [drawerQty, setDrawerQty] = useState('');
    const [drawerRemarks, setDrawerRemarks] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        Promise.all([fetchDealers(), fetchCustomers(), fetchProducts(), fetchOrders()])
            .then(([d, c, p, o]) => {
                if (!isMounted) return;
                setDealers(d);
                setCustomers(c);
                setProducts(p);
                setOrders(o);
                setError(null);
            })
            .catch((err) => {
                if (isMounted) setError(err.message || 'Failed to load inventory data');
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });
        return () => {
            isMounted = false;
        };
    }, []);

    const activeOrder = useMemo(
        () => orders.find((o) => o.id === activeOrderId) || null,
        [orders, activeOrderId]
    );

    // Orders belonging to the chosen customer for the same product 
    // used to populate the "Order No" list once a customer is picked.
    const customerOrderOptions = useMemo(() => {
        if (!drawerCustomer || !activeOrder) return [];
        return orders.filter(
            (o) => o.customerId === drawerCustomer && o.productId === activeOrder.productId
        );
    }, [orders, drawerCustomer, activeOrder]);

    const filteredOrders = useMemo(() => {
        const term = search.trim().toLowerCase();
        return orders.filter((o) => {
            if (dealerFilter !== 'all' && o.dealerId !== dealerFilter) return false;
            if (customerFilter !== 'all' && o.customerId !== customerFilter && o.transferredCustomerId !== customerFilter) return false;
            if (productFilter !== 'all' && o.productId !== productFilter) return false;
            if (term) {
                const haystack = `${o.orderNo} ${o.productName} ${o.gsm} ${o.size}`.toLowerCase();
                if (!haystack.includes(term)) return false;
            }
            return true;
        });
    }, [orders, dealerFilter, customerFilter, productFilter, search]);

    const groupedOrders = useMemo(() => {
        const groups = new Map();
        filteredOrders.forEach((o) => {
            if (!groups.has(o.productId)) {
                groups.set(o.productId, {
                    productId: o.productId,
                    productName: o.productName,
                    productColor: o.productColor,
                    gsm: o.gsm,
                    rows: [],
                });
            }
            groups.get(o.productId).rows.push(o);
        });
        return Array.from(groups.values());
    }, [filteredOrders]);

    const filtersActive =
        dealerFilter !== 'all' || customerFilter !== 'all' || productFilter !== 'all' || search.trim() !== '';

    const clearFilters = () => {
        setDealerFilter('all');
        setCustomerFilter('all');
        setProductFilter('all');
        setSearch('');
    };

    const openTransfer = useCallback((order) => {
        setActiveOrderId(order.id);
        setDrawerCustomer('');
        setDrawerOrderNo('');
        setDrawerQty(String(order.fgStockQty));
        setDrawerRemarks('');
    }, []);

    const closeDrawer = useCallback(() => {
        setActiveOrderId(null);
        setDrawerCustomer('');
        setDrawerOrderNo('');
        setDrawerQty('');
        setDrawerRemarks('');
    }, []);

    // Reset the order-no selection whenever the customer changes,
    // since the list of valid order numbers depends on the customer.
    const handleCustomerChange = (value) => {
        setDrawerCustomer(value);
        setDrawerOrderNo('');
    };

    const canSave =
        !!activeOrder && !!drawerCustomer && !!drawerOrderNo && drawerRemarks.trim() !== '' && !saving;

    const handleSaveTransfer = async () => {
        if (!canSave) return;
        const customer = customers.find((c) => c.id === drawerCustomer);
        if (!customer) return;
        setSaving(true);
        try {
            const updated = await transferOrder(
                activeOrder.id,
                customer.id,
                customer.name,
                Number(drawerQty) || activeOrder.fgStockQty,
                drawerOrderNo,
                drawerRemarks.trim()
            );
            setOrders((prev) => prev.map((o) => (o.id === updated.id ? { ...o, ...updated } : o)));
            closeDrawer();
        } catch (err) {
            setError(err.message || 'Transfer failed, please try again');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className={styles.page}>
            {/* Filters */}
            <div className={styles.filterBar}>
                <span className={styles.filterLabel}>FILTER</span>

                <div className={styles.selectWrap}>
                    <select
                        className={styles.select}
                        value={dealerFilter}
                        onChange={(e) => setDealerFilter(e.target.value)}
                        aria-label="Filter by dealer"
                    >
                        <option value="all">All dealers</option>
                        {dealers.map((d) => (
                            <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                    </select>
                    <ChevronIcon />
                </div>

                <div className={styles.selectWrap}>
                    <select
                        className={styles.select}
                        value={customerFilter}
                        onChange={(e) => setCustomerFilter(e.target.value)}
                        aria-label="Filter by customer"
                    >
                        <option value="all">All customers</option>
                        {customers.map((c) => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                    </select>
                    <ChevronIcon />
                </div>

                <div className={styles.selectWrap}>
                    <select
                        className={styles.select}
                        value={productFilter}
                        onChange={(e) => setProductFilter(e.target.value)}
                        aria-label="Filter by product"
                    >
                        <option value="all">All products</option>
                        {products.map((p) => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                    </select>
                    <ChevronIcon />
                </div>

                <div className={styles.searchWrap}>
                    <SearchIcon />
                    <input
                        className={styles.searchInput}
                        placeholder="Search order no., product or size"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <button className={styles.clearBtn} onClick={clearFilters} disabled={!filtersActive}>
                    Clear filters
                    <span className={styles.clearCount}>
                        {[dealerFilter !== 'all', customerFilter !== 'all', productFilter !== 'all', search.trim() !== ''].filter(Boolean).length}
                    </span>
                </button>
            </div>

            {/* Table */}
            <div className={styles.tableCard}>
                {filtersActive && (
                    <div className={styles.cardHeader}>
                        <span className={styles.cardMeta}>{filteredOrders.length} orders</span>
                    </div>
                )}

                <div className={styles.tableScroll}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Order No</th>
                                <th>GSM</th>
                                <th>Size</th>
                                <th className={styles.thNum}>Qty</th>
                                <th className={styles.thNum}>FG Stock Qty</th>
                                <th>Order Type</th>
                                <th className={styles.thNum}>Reel</th>
                                <th className={styles.thNum}>Bundle</th>
                                <th className={styles.thNum}>Reams</th>
                                <th style={{ textAlign: 'center' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && (
                                <tr>
                                    <td colSpan={7}>
                                        <div className={styles.loadingState}>Loading FG stock orders</div>
                                    </td>
                                </tr>
                            )}

                            {!loading && !filtersActive && (
                                <tr>
                                    <td colSpan={7}>
                                        <div className={styles.promptState}>
                                            <div className={styles.promptTitle}>Select a filter to view stock details</div>
                                            Choose a dealer, customer or product above (or search) to see matching orders here.
                                        </div>
                                    </td>
                                </tr>
                            )}

                            {!loading && filtersActive && groupedOrders.length === 0 && (
                                <tr>
                                    <td colSpan={7}>
                                        <div className={styles.emptyState}>
                                            <div className={styles.emptyTitle}>No orders match these filters</div>
                                            Try a different dealer, customer or product, or clear filters to see everything.
                                        </div>
                                    </td>
                                </tr>
                            )}

                            {!loading &&
                                filtersActive &&
                                groupedOrders.map((group) => (
                                    <React.Fragment key={group.productId}>
                                        <tr className={styles.groupRow}>
                                            <td colSpan={7}>
                                                <span className={styles.swatch} style={{ background: group.productColor }} />
                                                <span className={styles.groupProductName}>{group.productName}</span>
                                                <span className={styles.groupGsm}>{group.gsm}</span>
                                            </td>
                                        </tr>
                                        {group.rows.map((order) => (
                                            <tr
                                                key={order.id}
                                                className={`${styles.row} ${order.id === activeOrderId ? styles.rowSelected : ''}`}
                                            >
                                                <td className={styles.orderNo}>{order.orderNo}</td>
                                                <td>{order.gsm}</td>
                                                <td>{order.size}</td>
                                                <td className={styles.numCell}>{order.qty.toLocaleString()}</td>
                                                <td className={styles.numCell}>
                                                    {order.fgStockQty > 0 ? (
                                                        <span className={styles.fgQty}>{order.fgStockQty.toLocaleString()}</span>
                                                    ) : (
                                                        <span className={styles.fgQtyZero}>0</span>
                                                    )}
                                                </td>
                                                <td>
                                                    <span className={styles.orderTypeBadge}>{order.orderType}</span>
                                                </td>
                                                <td className={styles.numCell}>{order.reel}</td>
                                                <td className={styles.numCell}>{order.bundle.toLocaleString()}</td>
                                                <td className={styles.numCell}>{order.reams}</td>
                                                <td className={styles.actionCell}>
                                                    {order.status === 'approved' ? (
                                                        <span className={`${styles.approvedBadge} ${styles.tooltipTrigger}`}>
                                                            <CheckCircleIcon />
                                                            Approved
                                                            <span className={styles.tooltipBubble}>
                                                                Transferred to <strong>{order.transferredTo}</strong>
                                                                {order.transferredQty != null && (
                                                                    <> · Qty- {order.transferredQty.toLocaleString()}</>
                                                                )}
                                                                {order.transferredOrderNo && (
                                                                    <> · Order No-{order.transferredOrderNo}</>
                                                                )}
                                                            </span>
                                                        </span>
                                                    ) : (
                                                        <button className={styles.transferBtn} onClick={() => openTransfer(order)}>
                                                            Transfer
                                                            <ArrowRightIcon />
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </React.Fragment>
                                ))}
                        </tbody>
                    </table>
                </div>

                <div className={styles.footerBar}>
                    {error ? <span style={{ color: '#8c1e27' }}>{error}</span> : `Showing ${filteredOrders.length} of ${orders.length} orders`}
                </div>
            </div>

            {/* Transfer drawer */}
            {activeOrder && (
                <>
                    <div className={styles.backdrop} onClick={closeDrawer} />
                    <aside className={styles.drawer} role="dialog" aria-label="Transfer FG stock">
                        <div className={styles.drawerHeader}>
                            <div>
                                <div className={styles.drawerTitle}>Transfer FG stock</div>
                                <div className={styles.drawerSubtitle}>{activeOrder.orderNo} · {activeOrder.productName}</div>
                            </div>
                            <button className={styles.drawerClose} onClick={closeDrawer} aria-label="Close">
                                <CloseIcon />
                            </button>
                        </div>

                        <div className={styles.drawerBody}>
                            <div className={styles.orderSummary}>
                                <span className={styles.summaryLabel}>ORDER DETAILS</span>
                                <div className={styles.summaryGrid}>
                                    <div className={styles.summaryItem}>
                                        <span className={styles.summaryLabel}>Product Name</span>
                                        <span className={styles.summaryValue}>{activeOrder.productName}</span>
                                    </div>
                                    <div className={styles.summaryItem}>
                                        <span className={styles.summaryLabel}>Order No</span>
                                        <span className={styles.summaryValue}>{activeOrder.orderNo}</span>
                                    </div>
                                    <div className={styles.summaryItem}>
                                        <span className={styles.summaryLabel}>GSM</span>
                                        <span className={styles.summaryValue}>{activeOrder.gsm}</span>
                                    </div>
                                    <div className={styles.summaryItem}>
                                        <span className={styles.summaryLabel}>Size</span>
                                        <span className={styles.summaryValue}>{activeOrder.size}</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.fieldGroup}>
                                <label className={styles.fieldLabel} htmlFor="transfer-customer">
                                    Transfer to customer
                                </label>
                                <select
                                    id="transfer-customer"
                                    className={styles.customerSelect}
                                    value={drawerCustomer}
                                    onChange={(e) => handleCustomerChange(e.target.value)}
                                >
                                    <option value="">Choose a customer</option>
                                    {customers.map((c) => (
                                        <option key={c.id} value={c.id}>{c.name}</option>
                                    ))}
                                </select>
                                <div className={styles.fieldHint}>The selected quantity moves out of this order into the customer's account.</div>
                            </div>

                            {drawerCustomer && (
                                <div className={styles.fieldGroup}>
                                    <label className={styles.fieldLabel} htmlFor="transfer-order-no">
                                        Order No
                                    </label>
                                    <select
                                        id="transfer-order-no"
                                        className={styles.customerSelect}
                                        value={drawerOrderNo}
                                        onChange={(e) => setDrawerOrderNo(e.target.value)}
                                    >
                                        <option value="">Choose an order no</option>
                                        {customerOrderOptions.map((o) => (
                                            <option key={o.id} value={o.orderNo}>{o.orderNo}</option>
                                        ))}
                                    </select>
                                    {customerOrderOptions.length === 0 && (
                                        <div className={styles.fieldHint}>No orders found for this customer under this product.</div>
                                    )}
                                </div>
                            )}

                            <div className={styles.fieldGroup}>
                                <label className={styles.fieldLabel} htmlFor="transfer-qty">
                                    Quantity to transfer
                                </label>
                                <input
                                    id="transfer-qty"
                                    type="number"
                                    min="0"
                                    max={activeOrder.fgStockQty}
                                    className={styles.qtyInput}
                                    value={drawerQty}
                                    onChange={(e) => setDrawerQty(e.target.value)}
                                />
                            </div>

                            <div className={styles.fieldGroup}>
                                <label className={styles.fieldLabel} htmlFor="transfer-remarks">
                                    Remarks
                                </label>
                                <textarea
                                    id="transfer-remarks"
                                    className={styles.remarksInput}
                                    rows={3}
                                    placeholder="Add a note about this transfer"
                                    value={drawerRemarks}
                                    onChange={(e) => setDrawerRemarks(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className={styles.drawerFooter}>
                            <button className={styles.btnSecondary} onClick={closeDrawer}>
                                Cancel
                            </button>
                            <button
                                className={styles.btnPrimary}
                                onClick={handleSaveTransfer}
                                disabled={!canSave}
                            >
                                {saving ? <span className={styles.spinner} /> : <CheckCircleIcon />}
                                {saving ? 'Saving' : 'Save transfer'}
                            </button>
                        </div>
                    </aside>
                </>
            )}
        </div>
    );
}