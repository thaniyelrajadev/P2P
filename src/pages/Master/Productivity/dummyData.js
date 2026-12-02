const createSet = (
  maNo,
  setNo,
  productGroup,
  product,
  gsm,
  rowsPerSet,
  startId,
  ccDates
) => {
  // Reel template
  const template = [
    {
      sizeA: 96.5,
      sizeB: 91.5,
      grain: "GLW",
      reelWeight: 19.3,
      reelLength: 1000,
      orderNumber: "0446",
    },
    {
      sizeA: 80,
      sizeB: 78.5,
      grain: "BDL",
      reelWeight: 17.9,
      reelLength: 1025,
      orderNumber: "0458",
    },
    {
      sizeA: 91.5,
      sizeB: 78.5,
      grain: "BDL",
      reelWeight: 17.9,
      reelLength: 1085,
      orderNumber: "0458",
    },
    {
      sizeA: 58.5,
      sizeB: 58.5,
      grain: "GSW",
      reelWeight: 19.3,
      reelLength: 1156,
      orderNumber: "0446",
    },
  ];

  // Get only the reels required for this set
  const activeRows = template.slice(0, rowsPerSet);

  // Example:
  // 2 reels -> 75+62
  // 3 reels -> 75+62+72
  //
  // Use your actual deckle sizes here.
  const deckleProfiles = {
    2: "75+62",
    3: "75+62+72",
    4: "75+62+72+58.5",
  };

  const dynamicDeckle =
    deckleProfiles[rowsPerSet] ||
    activeRows.map((row) => row.sizeA).join("+");
  return activeRows.map((row, index) => ({
    id: startId + index,
    childReel: `${maNo}-S${setNo}-R${index + 1}`, // NEW
    maNo,
    setNo,
    productGroup,
    product,
    gsm,
    ccDate: ccDates[index],
    deckle: dynamicDeckle,
    reelLength: row.reelLength,
    sizeA: row.sizeA,
    sizeB: row.sizeB,
    grain: row.grain,
    reelWeight: row.reelWeight,
    orderNumber: row.orderNumber,
  }));
};

const dummyData = [
  // =========================================================
  // MA001 - Set 1
  // =========================================================
  ...createSet(
    "MA001",
    1,
    "DUPLEX BOARD",
    "NANOLUXE",
    300,
    2,
    1,
    ["2026-06-06", "2026-06-10"]
  ),

  // =========================================================
  // MA001 - Set 2
  // =========================================================
  ...createSet(
    "MA001",
    2,
    "DUPLEX BOARD",
    "NANO DELUX",
    300,
    2,
    7,
    ["2026-06-06", "2026-06-10"]
  ),

  // =========================================================
  // MA002 - Set 1
  // =========================================================
  ...createSet(
    "MA002",
    1,
    "DUPLEX BOARD",
    "DELUX NANO ",
    300,
    3,
    31,
    ["2026-01-01", "2026-01-05", "2026-01-08"]
  ),

  // =========================================================
  // MA002 - Set 2
  // =========================================================
  ...createSet(
    "MA002",
    2,
    "DUPLEX BOARD",
    "NANO DUPLEX BOARD",
    300,
    3,
    35,
    ["2026-01-01", "2026-01-05", "2026-01-08"]
  ),

  // =========================================================
  // MA002 - Set 3
  // =========================================================
  ...createSet(
    "MA002",
    3,
    "DUPLEX BOARD",
    "NANO DELUX",
    300,
    3,
    39,
    ["2026-01-01", "2026-01-05", "2026-01-08"]
  ),
];

export default dummyData;