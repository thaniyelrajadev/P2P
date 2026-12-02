// MAOrderTable.jsx  Column definitions with Schedule Production send icon

const ScheduleIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ width: 14, height: 14 }}
  >
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const MAOrderTable = (showFormHandler) => [
  {
    title: "MA Number",
    val: "maNumber",
    align: "left",
    render: (item) => <span>{item.maNumber}</span>,
  },
  {
    title: "CC Date",
    val: "ccDate",
    align: "center",
    render: (item) => <span>{item.ccDate}</span>,
  },
  {
    title: "Product Group",
    val: "productGroup",
    align: "left",
    render: (item) => <span>{item.productGroup}</span>,
  },
  {
    title: "Product Name",
    val: "productName",
    align: "left",
    render: (item) => <span>{item.productName}</span>,
  },
  {
    title: "GSM",
    val: "gsm",
    align: "center",
    render: (item) => <span>{item.gsm}</span>,
  },
  {
    title: "Size A",
    val: "sizeA",
    align: "center",
    render: (item) => <span>{item.sizeA}</span>,
  },
  {
    title: "Size B",
    val: "sizeB",
    align: "center",
    render: (item) => <span>{item.sizeB}</span>,
  },
  {
    title: "Packaging Mode",
    val: "modeOfPacking",
    align: "left",
    render: (item) => <span>{item.modeOfPacking}</span>,
  },
  {
    title: "Qty",
    val: "qty",
    align: "right",
    render: (item) => <span>{item.qty.toLocaleString()}</span>,
  },
  {
    title: "Customer Name",
    val: "customerName",
    align: "left",
    render: (item) => <span>{item.customerName}</span>,
  },
  {
    title: "MA Date",
    val: "maDate",
    align: "center",
    render: (item) => <span>{item.maDate}</span>,
  },
  {
    title: "Schedule",
    val: "",
    align: "center",
    width: "80px",
    render: (item) => (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <button
          title="Send to Schedule Production"
          onClick={(e) => {
            e.stopPropagation();
            showFormHandler(item, "Schedule")();
          }}
          style={{
            display:        "inline-flex",
            alignItems:     "center",
            justifyContent: "center",
            gap:            "5px",
            background:     "#f0fdf4",
            border:         "1px solid #86efac",
            color:          "#15803d",
            borderRadius:   "5px",
            padding:        "4px 10px",
            fontSize:       "0.74rem",
            fontWeight:     600,
            cursor:         "pointer",
            transition:     "all 0.15s",
            whiteSpace:     "nowrap",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background   = "#15803d";
            e.currentTarget.style.color        = "#fff";
            e.currentTarget.style.borderColor  = "#15803d";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background   = "#f0fdf4";
            e.currentTarget.style.color        = "#15803d";
            e.currentTarget.style.borderColor  = "#86efac";
          }}
        >
          <ScheduleIcon />
          
        </button>
      </div>
    ),
  },
];

export default MAOrderTable;
