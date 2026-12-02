
export const SEED_ORDERS = [
  {
    poNumber: "PO-4521",
    poDate: "2026-07-10",
    deliveryAddress: "Plot 14, Industrial Area Phase 2, Bengaluru",
    customerName: "Global Traders",
    gstNo: "29ABCDE1234F1Z5",
  },
  {
    poNumber: "PO-4522",
    poDate: "2026-07-12",
    deliveryAddress: "No. 8, Steel Market Road, Chennai",
    customerName: "Sripathi Steels",
    gstNo: "33PQRSX5678K1Z2",
  },
];

export const SEED_INVOICES = [
  { id: 1, custName: "Global Traders", invoiceDate: "2026-07-10", dnName: "DN-1001" },
  { id: 2, custName: "Global Traders", invoiceDate: "2026-07-11", dnName: "DN-1002" },
  { id: 3, custName: "Sripathi Steels", invoiceDate: "2026-07-12", dnName: "DN-1003" },
  { id: 4, custName: "Sripathi Steels", invoiceDate: "2026-07-13", dnName: "DN-1004" },
  { id: 5, custName: "Anand Enterprises", invoiceDate: "2026-07-14", dnName: "DN-1005" },
  { id: 6, custName: "Anand Enterprises", invoiceDate: "2026-07-15", dnName: "DN-1006" },
  { id: 7, custName: "Vasavi Metals", invoiceDate: "2026-07-16", dnName: "DN-1007" },
];

export const SEED_INVOICE_PRODUCTS = {
  1: [{ productName: "MS Coil 2mm", qty: 12, gst: 18 }],
  2: [{ productName: "MS Sheet 4mm", qty: 8, gst: 18 }],
  3: [
    { productName: "MS Coil 2mm", qty: 20, gst: 18 },
    { productName: "MS Angle 25mm", qty: 6, gst: 12 },
  ],
  4: [{ productName: "TMT Bar 12mm", qty: 15, gst: 12 }],
  5: [{ productName: "MS Sheet 4mm", qty: 10, gst: 18 }],
  6: [{ productName: "MS Pipe 50mm", qty: 18, gst: 18 }],
  7: [
    { productName: "TMT Bar 16mm", qty: 22, gst: 12 },
    { productName: "MS Coil 2mm", qty: 9, gst: 18 },
  ],
};

export const STEPS = ["Order Details", "Invoice List", "Invoice Details", "Approve"];
export const WEIGHT_TOLERANCE_PCT = 10;
export const THEORETICAL_WT_PER_UNIT = 50; // placeholder qty -> theoretical weight conversion

export const emptyOrderForm = {
  poNumber: "",
  poDate: "",
  deliveryAddress: "",
  customerName: "",
  gstNo: "",
};