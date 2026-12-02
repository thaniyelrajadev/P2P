export const AGE_BUCKETS = ["0-10", "11-30", "31-45", "46-60", "61-90", "91-120", ">120"];

export const AGE_LABEL = {
  "0-10": "010 Days",
  "11-30": "1130 Days",
  "31-45": "3145 Days",
  "46-60": "4660 Days",
  "61-90": "6190 Days",
  "91-120": "91120 Days",
  ">120": "> 120 Days",
};

export const AGE_COLOR = {
  "0-10": "var(--age-0)",
  "11-30": "var(--age-1)",
  "31-45": "var(--age-2)",
  "46-60": "var(--age-3)",
  "61-90": "var(--age-4)",
  "91-120": "var(--age-5)",
  ">120": "var(--age-6)",
};

export const PRODUCT_COLOR = {
  "Astral Ideal1": "#2E7DA6",
  "Nano Deluxe": "#7E1E2B",
  "Nano Gloss": "#C9862B",
  "Nano Regular": "#3F8F5D",
  "Nano Super": "#4A5A9E",
};

export const UNITS = ["Unit 1", "Unit 2", "Unit 3", "Unit 4"];
export const LOCATIONS = ["Zone A", "Zone B", "Zone C", "Zone D", "Zone E", "Cold Storage"];
export const ORDER_TYPES = ["Local", "Export", "Bulk", "Replacement"];

// Finest-grain stock records. All aggregations (product totals, customer
// totals, GSM x age grid, rack lists) are derived from this array.
export const RECORDS = [
  { product: "Astral Ideal1", gsm: 300, bucket: ">120", mfg: "2025-11-02", rack: "AI-01", sizeA: 635, sizeB: 965, bundles: 19, reams: 1, kg: 1222.92, unit: "Unit 1", location: "Zone A", orderType: "Local", orderNo: "SO-24118", customer: "Everest Packaging Ltd" },

  { product: "Nano Deluxe", gsm: 80, bucket: "0-10", mfg: "2026-06-25", rack: "A-01", sizeA: 700, sizeB: 1000, bundles: 800, reams: 42, kg: 43700.00, unit: "Unit 1", location: "Zone A", orderType: "Export", orderNo: "SO-24501", customer: "Acme Paper Mills" },
  { product: "Nano Deluxe", gsm: 80, bucket: "11-30", mfg: "2026-06-10", rack: "A-02", sizeA: 700, sizeB: 1000, bundles: 650, reams: 34, kg: 35500.00, unit: "Unit 1", location: "Zone A", orderType: "Local", orderNo: "SO-24487", customer: "Silverline Traders" },
  { product: "Nano Deluxe", gsm: 80, bucket: "31-45", mfg: "2026-05-20", rack: "B-05", sizeA: 610, sizeB: 860, bundles: 420, reams: 22, kg: 22960.00, unit: "Unit 2", location: "Zone B", orderType: "Bulk", orderNo: "SO-24390", customer: "Coastal Print Co" },
  { product: "Nano Deluxe", gsm: 100, bucket: "46-60", mfg: "2026-05-05", rack: "C-11", sizeA: 635, sizeB: 965, bundles: 500, reams: 26, kg: 27300.00, unit: "Unit 2", location: "Zone C", orderType: "Export", orderNo: "SO-24312", customer: "Acme Paper Mills" },
  { product: "Nano Deluxe", gsm: 100, bucket: "91-120", mfg: "2026-03-15", rack: "C-14", sizeA: 635, sizeB: 965, bundles: 400, reams: 21, kg: 21850.00, unit: "Unit 3", location: "Cold Storage", orderType: "Local", orderNo: "SO-24177", customer: "Everest Packaging Ltd" },
  { product: "Nano Deluxe", gsm: 100, bucket: ">120", mfg: "2025-12-18", rack: "D-02", sizeA: 635, sizeB: 965, bundles: 200, reams: 11, kg: 10942.75, unit: "Unit 4", location: "Zone E", orderType: "Replacement", orderNo: "SO-23988", customer: "Blue Ocean Exports" },

  { product: "Nano Gloss", gsm: 100, bucket: "0-10", mfg: "2026-06-24", rack: "E-01", sizeA: 700, sizeB: 1000, bundles: 300, reams: 18, kg: 16500.00, unit: "Unit 1", location: "Zone A", orderType: "Local", orderNo: "SO-24499", customer: "Silverline Traders" },
  { product: "Nano Gloss", gsm: 100, bucket: "31-45", mfg: "2026-05-18", rack: "E-04", sizeA: 700, sizeB: 1000, bundles: 250, reams: 15, kg: 13750.00, unit: "Unit 2", location: "Zone B", orderType: "Export", orderNo: "SO-24355", customer: "Coastal Print Co" },
  { product: "Nano Gloss", gsm: 100, bucket: "61-90", mfg: "2026-04-14", rack: "F-02", sizeA: 635, sizeB: 965, bundles: 150, reams: 9, kg: 8250.00, unit: "Unit 1", location: "Zone C", orderType: "Bulk", orderNo: "SO-24240", customer: "Acme Paper Mills" },
  { product: "Nano Gloss", gsm: 100, bucket: ">120", mfg: "2026-01-08", rack: "F-09", sizeA: 635, sizeB: 965, bundles: 88, reams: 5, kg: 4833.84, unit: "Unit 3", location: "Cold Storage", orderType: "Local", orderNo: "SO-24022", customer: "Blue Ocean Exports" },

  { product: "Nano Regular", gsm: 70, bucket: "0-10", mfg: "2026-06-27", rack: "G-01", sizeA: 700, sizeB: 1000, bundles: 40, reams: 2, kg: 2126.00, unit: "Unit 1", location: "Zone A", orderType: "Export", orderNo: "SO-24512", customer: "Everest Packaging Ltd" },
  { product: "Nano Regular", gsm: 70, bucket: ">120", mfg: "2025-10-11", rack: "G-05", sizeA: 700, sizeB: 1000, bundles: 44, reams: 2, kg: 2339.05, unit: "Unit 2", location: "Zone D", orderType: "Local", orderNo: "SO-23890", customer: "Silverline Traders" },

  { product: "Nano Super", gsm: 90, bucket: "0-10", mfg: "2026-06-26", rack: "H-01", sizeA: 635, sizeB: 965, bundles: 500, reams: 25, kg: 27500.00, unit: "Unit 1", location: "Zone A", orderType: "Bulk", orderNo: "SO-24505", customer: "Acme Paper Mills" },
  { product: "Nano Super", gsm: 90, bucket: "11-30", mfg: "2026-06-08", rack: "H-03", sizeA: 635, sizeB: 965, bundles: 400, reams: 20, kg: 22000.00, unit: "Unit 2", location: "Zone B", orderType: "Export", orderNo: "SO-24460", customer: "Coastal Print Co" },
  { product: "Nano Super", gsm: 90, bucket: "46-60", mfg: "2026-05-04", rack: "H-07", sizeA: 610, sizeB: 860, bundles: 300, reams: 15, kg: 16500.00, unit: "Unit 4", location: "Zone E", orderType: "Local", orderNo: "SO-24298", customer: "Everest Packaging Ltd" },
  { product: "Nano Super", gsm: 90, bucket: ">120", mfg: "2026-01-20", rack: "H-12", sizeA: 610, sizeB: 860, bundles: 222, reams: 10, kg: 12386.11, unit: "Unit 1", location: "Cold Storage", orderType: "Export", orderNo: "SO-24060", customer: "Blue Ocean Exports" },
];

export const CUSTOMERS = [...new Set(RECORDS.map((r) => r.customer))].sort();