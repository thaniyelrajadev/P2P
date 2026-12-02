// Different background color for each Set
export const setColors = [
  "#E3F2FD", // Blue
  "#E8F5E9", // Green
  "#FFF8E1", // Yellow
  "#F3E5F5", // Purple
  "#FFEBEE", // Red
  "#E0F7FA", // Cyan
  "#FBE9E7", // Orange
  "#ECEFF1", // Grey
];

/**
 * Get color for set card
 */
export const getSetColor = (setNo) => {
  return setColors[(setNo - 1) % setColors.length];
};

/**
 * Group rows by Set Number
 *
 * Result:
 * {
 *   1: [...],
 *   2: [...],
 *   3: [...]
 * }
 */
export const groupBySet = (rows) => {
  return rows.reduce((acc, row) => {
    if (!acc[row.setNo]) {
      acc[row.setNo] = [];
    }

    acc[row.setNo].push(row);

    return acc;
  }, {});
};

/**
 * Filter data for selected MA Number
 */
export const getMAData = (data, maNo) => {
  return data.filter((item) => item.maNo === maNo);
};
/**
 * Get Header Details
 */
export const getMAHeader = (rows) => {
  if (!rows || !rows.length) return null;

  const totalSets = [
    ...new Set(rows.map((row) => row.setNo))
  ].length;

  // Get deckle directly from the data
  const deckleSize = rows[0].deckle || "";

  // Get Size A and Size B directly from the data
  const sizeA = rows[0].sizeA || "";
  const sizeB = rows[0].sizeB || "";

  // Total reel length of all reels in this MA
  const reelLength = rows.reduce(
    (total, row) =>
      total + Number(row.reelLength || 0),
    0
  );

  return {
    maNo: rows[0].maNo,

    productGroup: rows[0].productGroup,

    product: rows[0].product,

    gsm: rows[0].gsm,

    totalSets,

    deckleSize,

    sizeA,

    sizeB,

    reelLength,

    oldestCCDate: getOldestCCDate(rows),

    totalWeight: getTotalMAWeight(rows),
  };
};
/**
 * Get unique set numbers
 *
 * Output:
 * [1, 2, 3, 4, 5]
 */
export const getSetNumbers = (rows) => {
  return [
    ...new Set(rows.map((x) => x.setNo))
  ].sort((a, b) => a - b);
};

/**
 * Count selected reels
 */
export const getSelectedReelCount = (
  rows,
  selectedSets
) => {
  return rows.filter((item) =>
    selectedSets.includes(
      `${item.maNo}_${item.setNo}`
    )
  ).length;
};

/**
 * Toggle one set
 */
export const toggleSet = (
  selectedSets,
  maNo,
  setNo
) => {
  const key = `${maNo}_${setNo}`;

  if (selectedSets.includes(key)) {
    return selectedSets.filter(
      (item) => item !== key
    );
  }

  return [...selectedSets, key];
};

/**
 * Select / Unselect All Sets
 */
export const toggleAllSets = (
  selectedSets,
  maNo,
  setNumbers
) => {
  const keys = setNumbers.map(
    (setNo) => `${maNo}_${setNo}`
  );

  const allSelected = keys.every((key) =>
    selectedSets.includes(key)
  );

  if (allSelected) {
    return selectedSets.filter(
      (item) => !keys.includes(item)
    );
  }

  return [
    ...selectedSets.filter(
      (item) => !keys.includes(item)
    ),
    ...keys,
  ];
};

/**
 * Check whether Set is selected
 */
export const isSetSelected = (
  selectedSets,
  maNo,
  setNo
) => {
  return selectedSets.includes(
    `${maNo}_${setNo}`
  );
};

/**
 * Get selected rows only
 */
export const getSelectedRows = (
  rows,
  selectedSets
) => {
  return rows.filter((item) =>
    selectedSets.includes(
      `${item.maNo}_${item.setNo}`
    )
  );
};

/**
 * Group rows by MA Number
 */
export const groupByMA = (rows) => {
  return rows.reduce((acc, row) => {
    if (!acc[row.maNo]) {
      acc[row.maNo] = [];
    }

    acc[row.maNo].push(row);

    return acc;
  }, {});
};

/**
 * Get oldest CC Date
 */
export const getOldestCCDate = (rows) => {
  return rows.reduce((oldest, row) => {
    if (!oldest) return row.ccDate;

    return new Date(row.ccDate) < new Date(oldest)
      ? row.ccDate
      : oldest;
  }, null);
};

/**
 * Get total MA weight
 *
 * Calculates one complete set weight and
 * multiplies it by the number of sets.
 */
export const getTotalMAWeight = (rows) => {
  if (!rows.length) return 0;

  const firstSetNo = rows[0].setNo;

  const oneSetWeight = rows
    .filter((row) => row.setNo === firstSetNo)
    .reduce(
      (total, row) =>
        total + Number(row.reelWeight || 0),
      0
    );

  const totalSets = [
    ...new Set(rows.map((row) => row.setNo))
  ].length;

  return Number(
    (oneSetWeight * totalSets).toFixed(2)
  );
};
/**
 * Derive MA-level status from per-set scheduling state.
 * setStatus is keyed like "MA001_1" -> "Scheduled" (reuses the same
 * `${maNo}_${setNo}` key format as selectedSets elsewhere in this file).
 */
export const getMAStatus = (maNo, setNumbers, setStatus) => {
  const scheduledCount = setNumbers.filter(
    (setNo) => setStatus[`${maNo}_${setNo}`] === "Scheduled"
  ).length;

  if (scheduledCount === 0) return "Unplanned";
  if (scheduledCount === setNumbers.length) return "Scheduled";
  return "Partially Scheduled";
};