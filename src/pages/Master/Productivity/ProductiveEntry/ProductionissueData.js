
export const ALL_FIELDS = [
  { label: "Unit",                key: "unit",                bold: false, addable: true,  group: "unit"         },
  { label: "Customer Name",       key: "customerName",        bold: false, addable: false                        },
  { label: "Order Number",        key: "orderNumber",         bold: false, addable: false                        },
  { label: "Order Deckle",        key: "orderDeckle",         bold: false, addable: true,  group: "orderDeckle"  },
  { label: "Quality",             key: "quality",             bold: false, addable: false                        },
  { label: "GSM",                 key: "gsm",                 bold: false, addable: false                        },
  { label: "Order Size",          key: "orderSize",           bold: false, addable: true,  group: "orderSize"    },
  { label: "Order Qty",           key: "orderQty",            bold: false, addable: true,  group: "orderQty"     },
  { label: "Roll No",             key: "rollNo",              bold: true,  addable: true,  group: "bold"         },
  { label: "Lot Number",          key: "lotNumber",           bold: true,  addable: true,  group: "bold"         },
  { label: "Machine Speed",       key: "machineSpeed",        bold: true,  addable: true,  group: "bold"         },
  { label: "Draw",                key: "draw",                bold: true,  addable: true,  group: "bold"         },
  { label: "Put Time",            key: "putTime",             bold: true,  addable: true,  group: "bold"         },
  { label: "Out Time",            key: "outTime",             bold: true,  addable: true,  group: "bold"         },
  { label: "Theoretical Product", key: "theoreticalProduct",  bold: true,  addable: true,  group: "bold"         },
  { label: "Slip No",             key: "slipNo",              bold: true,  addable: true,  group: "bold"         },
  { label: "Remarks",             key: "remarks",             bold: false, addable: true,  group: "remarks"      },
];

/* Bold fields collected into ONE popup (production-floor entry, added
   after the MA is opened  these are NOT part of the static DB seed). */
export const BOLD_FIELDS = ALL_FIELDS.filter((f) => f.group === "bold");
export const BOLD_FIELD_KEYS = BOLD_FIELDS.map((f) => f.key);

/* --------------------------------------------
   PRODUCT GROUP COLORS  (UI only  not a DB column)
-------------------------------------------- */
export const GROUP_STYLE = {
  Paper:     { bg: "#e6f1fb", color: "#185fa5", border: "#85b7eb" },
  Tissue:    { bg: "#e1f5ee", color: "#0f6e56", border: "#5dcaa5" },
  Packaging: { bg: "#faeeda", color: "#854f0b", border: "#ef9f27" },
};
export const gStyle = (g) => GROUP_STYLE[g] || { bg: "#f1f5f9", color: "#475569", border: "#cbd5e1" };

/* --------------------------------------------
   STATIC MA LIST  (replace with: SELECT * FROM ma_order)
   Shown in the LEFT panel  only maNumber is rendered there,
   but the rest of each record is what the detail screen reads
   once a row is clicked (simulating a DB row already containing
   everything except the bold/production fields).
-------------------------------------------- */
export const MA_LIST_DATA = [
  {
    maNumber: "MA-2024-001", productGroup: "Paper", productName: "Kraft Paper",
    gsm: "80", customerName: "ABC Corp", orderNumber: "ORD-1001",
    orderType: "Regular", ccDate: "2024-07-15",
    unit: "Unit 2", orderDeckle: "1020 mm", orderSize: "1000x1500", orderQty: "500 Kg", remarks: "",
  },
  {
    maNumber: "MA-2024-002", productGroup: "Tissue", productName: "Tissue Roll",
    gsm: "40", customerName: "XYZ Ltd", orderNumber: "ORD-1002",
    orderType: "Rush", ccDate: "2024-07-18",
    unit: "Unit 1", orderDeckle: "880 mm", orderSize: "850x1200", orderQty: "1200 Kg", remarks: "Urgent dispatch",
  },
  {
    maNumber: "MA-2024-003", productGroup: "Packaging", productName: "Duplex Board",
    gsm: "250", customerName: "PQR Inc", orderNumber: "ORD-1003",
    orderType: "Regular", ccDate: "2024-07-20",
    unit: "Unit 3", orderDeckle: "1120 mm", orderSize: "1100x1600", orderQty: "800 Kg", remarks: "",
  },
  {
    maNumber: "MA-2024-004", productGroup: "Paper", productName: "Newsprint",
    gsm: "45", customerName: "News House", orderNumber: "ORD-1004",
    orderType: "Regular", ccDate: "2024-07-22",
    unit: "Unit 2", orderDeckle: "960 mm", orderSize: "920x1300", orderQty: "1500 Kg", remarks: "",
  },
  {
    maNumber: "MA-2024-005", productGroup: "Tissue", productName: "Facial Tissue",
    gsm: "14", customerName: "RetailMart", orderNumber: "ORD-1005",
    orderType: "Rush", ccDate: "2024-07-25",
    unit: "Unit 1", orderDeckle: "780 mm", orderSize: "750x1050", orderQty: "2000 Kg", remarks: "Quality recheck needed",
  },
  {
    maNumber: "MA-2024-006", productGroup: "Packaging", productName: "Kraft Liner",
    gsm: "125", customerName: "BoxCo", orderNumber: "ORD-1006",
    orderType: "Regular", ccDate: "2024-07-28",
    unit: "Unit 3", orderDeckle: "1180 mm", orderSize: "1150x1700", orderQty: "950 Kg", remarks: "",
  },
  {
    maNumber: "MA-2024-007", productGroup: "Paper", productName: "Copier Paper",
    gsm: "75", customerName: "OfficeWorld", orderNumber: "ORD-1007",
    orderType: "Regular", ccDate: "2024-07-30",
    unit: "Unit 2", orderDeckle: "1000 mm", orderSize: "980x1400", orderQty: "700 Kg", remarks: "",
  },
  {
    maNumber: "MA-2024-008", productGroup: "Tissue", productName: "Kitchen Towel",
    gsm: "22", customerName: "HomeBase", orderNumber: "ORD-1008",
    orderType: "Regular", ccDate: "2024-08-02",
    unit: "Unit 1", orderDeckle: "840 mm", orderSize: "800x1150", orderQty: "1800 Kg", remarks: "",
  },
  {
    maNumber: "MA-2024-009", productGroup: "Packaging", productName: "Mono Carton",
    gsm: "300", customerName: "RST Pharma", orderNumber: "ORD-1009",
    orderType: "Regular", ccDate: "2024-08-05",
    unit: "Unit 3", orderDeckle: "1260 mm", orderSize: "1200x1800", orderQty: "650 Kg", remarks: "Pharma grade packaging",
  },
  {
    maNumber: "MA-2024-010", productGroup: "Paper", productName: "Bond Paper",
    gsm: "70", customerName: "JKL Offices", orderNumber: "ORD-1010",
    orderType: "Regular", ccDate: "2024-08-08",
    unit: "Unit 2", orderDeckle: "990 mm", orderSize: "960x1380", orderQty: "900 Kg", remarks: "",
  },
  {
    maNumber: "MA-2024-011", productGroup: "Tissue", productName: "Toilet Roll",
    gsm: "18", customerName: "MNO Supermart", orderNumber: "ORD-1011",
    orderType: "Rush", ccDate: "2024-08-10",
    unit: "Unit 1", orderDeckle: "760 mm", orderSize: "720x1000", orderQty: "2500 Kg", remarks: "High priority",
  },
  {
    maNumber: "MA-2024-012", productGroup: "Packaging", productName: "Rigid Box",
    gsm: "350", customerName: "YZA Gifts", orderNumber: "ORD-1012",
    orderType: "Regular", ccDate: "2024-08-12",
    unit: "Unit 3", orderDeckle: "1300 mm", orderSize: "1250x1900", orderQty: "550 Kg", remarks: "",
  },
  {
    maNumber: "MA-2024-013", productGroup: "Paper", productName: "Coated Paper",
    gsm: "130", customerName: "LMN Corp", orderNumber: "ORD-1013",
    orderType: "Regular", ccDate: "2024-08-15",
    unit: "Unit 2", orderDeckle: "1040 mm", orderSize: "1010x1450", orderQty: "1100 Kg", remarks: "",
  },
  {
    maNumber: "MA-2024-014", productGroup: "Tissue", productName: "Handkerchief Tissue",
    gsm: "12", customerName: "BCD Retail", orderNumber: "ORD-1014",
    orderType: "Regular", ccDate: "2024-08-18",
    unit: "Unit 1", orderDeckle: "720 mm", orderSize: "690x980", orderQty: "2200 Kg", remarks: "",
  },
  {
    maNumber: "MA-2024-015", productGroup: "Packaging", productName: "Corrugated Sheet",
    gsm: "120", customerName: "PQR Industries", orderNumber: "ORD-1015",
    orderType: "Regular", ccDate: "2024-08-20",
    unit: "Unit 3", orderDeckle: "1150 mm", orderSize: "1100x1650", orderQty: "1000 Kg", remarks: "",
  },
];

/* --------------------------------------------
   DB-style lookups (swap the body for real API calls later)
-------------------------------------------- */

/* Replace with: SELECT * FROM ma_order */
export const fetchMAList = () => Promise.resolve(MA_LIST_DATA);

/* Replace with: SELECT * FROM ma_order WHERE ma_number = :maNumber
   (the bold/production columns simply won't exist yet in that row
   until the floor operator fills them in via the "+" popup) */
export const fetchMADetailByNumber = (maNumber) => {
  const record = MA_LIST_DATA.find((m) => m.maNumber === maNumber) || {};
  const detail = {
    customerName: record.customerName,
    orderNumber: record.orderNumber,
    quality: record.productName,
    gsm: record.gsm,
    unit: record.unit || "",
    orderDeckle: record.orderDeckle || "",
    orderSize: record.orderSize || "",
    orderQty: record.orderQty || "",
    remarks: record.remarks || "",
  };
  // bold/production fields are never present in the static seed 
  // they only exist once saved through the popup (UPDATE ma_order SET ...)
  BOLD_FIELD_KEYS.forEach((key) => { detail[key] = ""; });
  return Promise.resolve(detail);
};