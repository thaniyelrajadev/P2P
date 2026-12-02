// Static mock data for available (unassigned) Manufacturing Advice numbers,
// used by ScheduleProductionSplit.jsx's wizard Step 1 table and also used
// as a filler source for the LIST page's Lot No / Total Weight columns.
// 18 rows so pagination (MA_PAGE_SIZE = 8) has something to page through.

export const MOCK_MA_LIST = [
  { manufacturingAdviceNo: "MA-2026-0101", totalSets: 12, totalReels: 48, totalWeight: 3.2 },
  { manufacturingAdviceNo: "MA-2026-0102", totalSets: 10, totalReels: 40, totalWeight: 2.85 },
  { manufacturingAdviceNo: "MA-2026-0103", totalSets: 15, totalReels: 60, totalWeight: 4.1 },
  { manufacturingAdviceNo: "MA-2026-0104", totalSets: 8, totalReels: 32, totalWeight: 2.1 },
  { manufacturingAdviceNo: "MA-2026-0105", totalSets: 20, totalReels: 80, totalWeight: 5.6 },
  { manufacturingAdviceNo: "MA-2026-0106", totalSets: 14, totalReels: 56, totalWeight: 3.95 },
  { manufacturingAdviceNo: "MA-2026-0107", totalSets: 9, totalReels: 36, totalWeight: 2.45 },
  { manufacturingAdviceNo: "MA-2026-0108", totalSets: 18, totalReels: 72, totalWeight: 4.9 },
  { manufacturingAdviceNo: "MA-2026-0109", totalSets: 11, totalReels: 44, totalWeight: 3.05 },
  { manufacturingAdviceNo: "MA-2026-0110", totalSets: 13, totalReels: 52, totalWeight: 3.6 },
  { manufacturingAdviceNo: "MA-2026-0111", totalSets: 16, totalReels: 64, totalWeight: 4.35 },
  { manufacturingAdviceNo: "MA-2026-0112", totalSets: 7, totalReels: 28, totalWeight: 1.9 },
  { manufacturingAdviceNo: "MA-2026-0113", totalSets: 19, totalReels: 76, totalWeight: 5.25 },
  { manufacturingAdviceNo: "MA-2026-0114", totalSets: 10, totalReels: 40, totalWeight: 2.75 },
  { manufacturingAdviceNo: "MA-2026-0115", totalSets: 12, totalReels: 48, totalWeight: 3.3 },
  { manufacturingAdviceNo: "MA-2026-0116", totalSets: 17, totalReels: 68, totalWeight: 4.65 },
  { manufacturingAdviceNo: "MA-2026-0117", totalSets: 9, totalReels: 36, totalWeight: 2.5 },
  { manufacturingAdviceNo: "MA-2026-0118", totalSets: 21, totalReels: 84, totalWeight: 5.9 },
];

export default MOCK_MA_LIST;