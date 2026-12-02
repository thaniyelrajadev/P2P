// Static mock data for ScheduleProductionSplit.jsx
// Shapes here intentionally mirror what the real /jumboSchedule/headers and
// /childReel/options endpoints would return, so swapping back to the live
// `post(...)` calls later requires no changes to the component.

// statusId: 12 = Unplanned, 13 = Planned, 14 = Locked/Completed (read-only)

export const MOCK_HEADERS_LIST = [
  {
    jumSchedProdId: 1001,
    product: "Kraft Paper",
    gsm: "120",
    shedDate: "2026-09-01",
    statusId: 13,
    statusMaster: { statusName: "Planned" },
    items: [
      { manufacturingAdviceNo: "MA-2026-0001", batchNo: "20260901-001", totalWeight: 4.25 },
      { manufacturingAdviceNo: "MA-2026-0002", batchNo: "20260901-001", totalWeight: 3.8 },
    ],
  },
  {
    jumSchedProdId: 1002,
    product: "Duplex Board",
    gsm: "250",
    shedDate: "2026-09-02",
    statusId: 12,
    statusMaster: { statusName: "Unplanned" },
    items: [],
  },
  {
    jumSchedProdId: 1003,
    product: "Kraft Paper",
    gsm: "150",
    shedDate: "2026-09-03",
    statusId: 14,
    statusMaster: { statusName: "Completed" },
    items: [
      { manufacturingAdviceNo: "MA-2026-0010", batchNo: "20260903-001", totalWeight: 5.1 },
      { manufacturingAdviceNo: "MA-2026-0011", batchNo: "20260903-001", totalWeight: 4.6 },
      { manufacturingAdviceNo: "MA-2026-0012", batchNo: "20260903-001", totalWeight: 3.95 },
    ],
  },
  {
    jumSchedProdId: 1004,
    product: "Craft Liner",
    gsm: "180",
    shedDate: "2026-09-04",
    statusId: 12,
    statusMaster: { statusName: "Unplanned" },
    items: [],
  },
  {
    jumSchedProdId: 1005,
    product: "Duplex Board",
    gsm: "220",
    shedDate: "2026-09-05",
    statusId: 13,
    statusMaster: { statusName: "Planned" },
    items: [
      { manufacturingAdviceNo: "MA-2026-0020", batchNo: "20260905-001", totalWeight: 6.3 },
    ],
  },
];

export default { MOCK_HEADERS_LIST };