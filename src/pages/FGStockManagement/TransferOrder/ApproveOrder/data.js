// data.js
// Simulated data source  in a real app this file would be replaced by
// actual API calls (fetch/axios) to your backend service.

const DEALERS = [
    { id: 'd1', name: 'Sri Balaji Paper Agencies' },
    { id: 'd2', name: 'Om Sai Paper Traders' },
    { id: 'd3', name: 'Kaveri Paper Mart' },
    { id: 'd4', name: 'Vishnu Paper Distributors' },
];

const CUSTOMERS = [
    { id: 'c1', name: 'Aarav Prints & Packaging' },
    { id: 'c2', name: 'Bhavani Offset Works' },
    { id: 'c3', name: 'Crescent Print Studio' },
    { id: 'c4', name: 'Deccan Packaging Co.' },
    { id: 'c5', name: 'Everest Print House' },
    { id: 'c6', name: 'Falcon Converters Pvt Ltd' },
    { id: 'c7', name: 'Ganga Print Solutions' },
];

const PRODUCTS = [
    { id: 'p1', name: 'Astral Ideal1', gsm: 'GSM 300', color: '#3B6FD6' },
    { id: 'p2', name: 'Nano Deluxe', gsm: 'GSM 80, GSM 100', color: '#8C1E27' },
    { id: 'p3', name: 'Nano Gloss', gsm: 'GSM 100', color: '#C97A1F' },
    { id: 'p4', name: 'Nano Regular', gsm: 'GSM 70', color: '#3F8C4A' },
    { id: 'p5', name: 'Nano Super', gsm: 'GSM 90', color: '#5B4FA8' },
];

const SIZES = ['18x23', '20x30', '23x36', '25x38', '19x24', '22x34'];
const ORDER_TYPES = ['Reel', 'Bundle', 'Reams'];

const REMARK_SAMPLES = [
    'Customer requested urgent dispatch',
    'Regular monthly allocation',
    'Adjustment as per dealer request',
    'Stock reserved earlier this week',
    'As discussed with sales team',
    'Confirmed against advance payment',
];

function seededRandom(seed) {
    let value = seed;
    return () => {
        value = (value * 9301 + 49297) % 233280;
        return value / 233280;
    };
}

function buildOrders() {
    const orders = [];
    let orderCounter = 1001;
    const rand = seededRandom(42);

    PRODUCTS.forEach((product) => {
        const orderCount = 7 + Math.floor(rand() * 4); // 7 - 10 orders per product
        for (let i = 0; i < orderCount; i++) {
            const dealer = DEALERS[Math.floor(rand() * DEALERS.length)];
            const customer = CUSTOMERS[Math.floor(rand() * CUSTOMERS.length)];
            const gsmOptions = product.gsm.split(', ');
            const gsm = gsmOptions[Math.floor(rand() * gsmOptions.length)];
            const size = SIZES[Math.floor(rand() * SIZES.length)];
            const reel = 1 + Math.floor(rand() * 5);
            const bundle = 20 + Math.floor(rand() * 400);
            const reams = Math.max(1, Math.round(bundle / 19));
            const qty = bundle + reel * 40;

            // Order Type indicates which unit this particular order was placed in
            const orderType = ORDER_TYPES[Math.floor(rand() * ORDER_TYPES.length)];

            // The customer / order no / remarks this order is already earmarked
            // to transfer to. These are shown read-only in the drawer and get
            // confirmed (not edited) when the user hits "Approve".
            const pendingCustomer = CUSTOMERS[Math.floor(rand() * CUSTOMERS.length)];
            const pendingOrderNo = `FG-${2000 + Math.floor(rand() * 900)}`;
            const pendingRemarks = REMARK_SAMPLES[Math.floor(rand() * REMARK_SAMPLES.length)];

            orders.push({
                id: `ord-${orderCounter}`,
                orderNo: `FG-${orderCounter}`,
                dealerId: dealer.id,
                dealerName: dealer.name,
                customerId: customer.id,
                customerName: customer.name,
                productId: product.id,
                productName: product.name,
                productColor: product.color,
                gsm,
                size,
                qty,
                fgStockQty: qty,
                orderType,
                reel,
                bundle,
                reams,
                status: 'pending', // 'pending' | 'approved'

                // Pre-set transfer details (already attached to this order)
                pendingCustomerId: pendingCustomer.id,
                pendingCustomerName: pendingCustomer.name,
                pendingOrderNo,
                pendingRemarks,

                transferredTo: null,
                transferredCustomerId: null,
                transferredQty: null,
                transferredOrderNo: null,
                remarks: null,
            });
            orderCounter += 1;
        }
    });

    return orders;
}

let ORDERS = buildOrders();

const NETWORK_DELAY = 350;

export function fetchDealers() {
    return new Promise((resolve) => {
        setTimeout(() => resolve([...DEALERS]), NETWORK_DELAY);
    });
}

export function fetchCustomers() {
    return new Promise((resolve) => {
        setTimeout(() => resolve([...CUSTOMERS]), NETWORK_DELAY);
    });
}

export function fetchProducts() {
    return new Promise((resolve) => {
        setTimeout(() => resolve([...PRODUCTS]), NETWORK_DELAY);
    });
}

export function fetchOrders() {
    return new Promise((resolve) => {
        setTimeout(() => resolve(ORDERS.map((o) => ({ ...o }))), NETWORK_DELAY);
    });
}

// Simulates a PATCH/POST call to approve a transfer.
// The customer / order no / remarks are NOT chosen here  they were already
// attached to the order (pendingCustomerName / pendingOrderNo / pendingRemarks).
// Approving simply confirms them and moves the FG stock qty out.
export function approveOrder(orderId, transferQty) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const idx = ORDERS.findIndex((o) => o.id === orderId);
            if (idx === -1) {
                reject(new Error('Order not found'));
                return;
            }
            const order = ORDERS[idx];
            ORDERS[idx] = {
                ...order,
                status: 'approved',
                transferredTo: order.pendingCustomerName,
                transferredCustomerId: order.pendingCustomerId,
                transferredQty: transferQty,
                transferredOrderNo: order.pendingOrderNo,
                remarks: order.pendingRemarks,
                fgStockQty: 0,
            };
            resolve({ ...ORDERS[idx] });
        }, NETWORK_DELAY);
    });
}