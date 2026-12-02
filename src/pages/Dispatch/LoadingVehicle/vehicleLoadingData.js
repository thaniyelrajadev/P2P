
export const STATIC_INVOICES = [
  {
    id: "INV-1001",
    invoiceName: "INV-1001 / Sharma Paper Traders",
    vehicleNo: "KA-05 AB 1234",
    driver: "Ramesh Kumar",
    products: [
      {
        id: "P1",
        name: 'Newsprint Reel 42"',
        reel: { available: 120 },
        bundle: { available: 50 },
        reams: { available: 20 },
      },
      {
        id: "P2",
        name: 'Art Paper Reel 36"',
        reel: { available: 150 },
        bundle: { available: 80 },
        reams: { available: 30 },
      },
      {
        id: "P3",
        name: "Kraft Paper Bundle",
        reel: { available: 180 },
        bundle: { available: 150 },
        reams: { available: 220 },
      },
    ],
  },
  {
    id: "INV-1002",
    invoiceName: "INV-1002 / Balaji Print House",
    vehicleNo: "KA-09 CD 5678",
    driver: "Suresh Naik",
    products: [
      {
        id: "P4",
        name: 'Newsprint Reel 30"',
        reel: { available: 90 },
        bundle: { available: 40 },
        reams: { available: 700 },
      },
      {
        id: "P5",
        name: "Ream Bundle A4",
        reel: { available: 0 },
        bundle: { available: 0 },
        reams: { available: 900 },
      },
    ],
  },
  {
    id: "INV-1003",
    invoiceName: "INV-1003 / Ganesh Packaging",
    vehicleNo: "KA-01 EF 9012",
    driver: "Vinod Shetty",
    products: [
      {
        id: "P6",
        name: 'Duplex Board Reel 44"',
        reel: { available: 70 },
        bundle: { available: 20 },
        reams: { available: 0 },
      },
    ],
  },
];

// The three loadable quantity types for a product
export const LOAD_TYPES = ["reel", "bundle", "reams"];

// Vehicle loading positions
export const POSITIONS = [
  { value: "front", label: "Front" },
  { value: "middle", label: "Middle" },
  { value: "back", label: "Back" },
];

// Empty per-type / per-position loading record, used to seed state
export const emptyLoadingRecord = () => ({
  reel: { front: 0, middle: 0, back: 0 },
  bundle: { front: 0, middle: 0, back: 0 },
  reams: { front: 0, middle: 0, back: 0 },
});