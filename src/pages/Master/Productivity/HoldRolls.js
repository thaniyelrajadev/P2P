import React, { useState, useEffect } from "react";
import classes from "./JumboCreateAndMapSearch.module.css";
import { useSelector } from "react-redux";
import Barcode from "react-barcode";
import { FaDownload, FaPrint } from "react-icons/fa";
import RollCard from "./RollCard";
import DataTable from "./DataTable";

// ============================================================
// SVG ICONS
// ============================================================

const FiPlus = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const FiX = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const FiFileText = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const FiEye = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const FiEyeOff = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
    <line x1="1" y1="1" x2="23" y2="23"></line>
  </svg>
);

const FiEdit = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const FiTrash2 = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

const FiSearch = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const FiCheckCircle = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const FiLayers = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
    <polyline points="2 17 12 22 22 17"></polyline>
    <polyline points="2 12 12 17 22 12"></polyline>
  </svg>
);

const FiRollCard = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="4" y="3" width="16" height="18" rx="2"></rect>
    <line x1="8" y1="8" x2="16" y2="8"></line>
    <line x1="8" y1="12" x2="16" y2="12"></line>
    <line x1="8" y1="16" x2="12" y2="16"></line>
  </svg>
);

// ============================================================
// ACTIVITY IDS
// ============================================================

const ACTIVITY = {
  MANAGE_ROLL: 224,
  MANAGE_ROLL_QC: 269,
  MANAGE_HOLD_ROLLS: 270,
  MANAGE_ROLL_REWORK: 272,
};

// ============================================================
// STATUS STYLES
// ============================================================

const STATUS_HIGHLIGHT = {
  New: {
    bg: "#fff4e0",
    color: "#e8590c",
    border: "#ffd8a8",
    dot: "#f76707",
    pulse: true,
  },

  Active: {
    bg: "#e7f5ff",
    color: "#1971c2",
    border: "#a5d8ff",
    dot: "#1971c2",
    pulse: false,
  },

  Prime: {
    bg: "#e6fcf5",
    color: "#0ca678",
    border: "#c3fae8",
    dot: "#0ca678",
    pulse: false,
  },

  "Prime OK": {
    bg: "#e6fcf5",
    color: "#0ca678",
    border: "#c3fae8",
    dot: "#0ca678",
    pulse: false,
  },

  NCP: {
    bg: "#fff0f6",
    color: "#c2255c",
    border: "#fcc2d7",
    dot: "#c2255c",
    pulse: true,
  },

  Hold: {
    bg: "#fff9db",
    color: "#e67700",
    border: "#ffec99",
    dot: "#e67700",
    pulse: true,
  },

  Rejected: {
    bg: "#fff5f5",
    color: "#e03131",
    border: "#ffc9c9",
    dot: "#e03131",
    pulse: false,
  },

  "Re-work": {
    bg: "#fff0f6",
    color: "#c2255c",
    border: "#fcc2d7",
    dot: "#c2255c",
    pulse: true,
  },

  "R-work": {
    bg: "#fff0f6",
    color: "#c2255c",
    border: "#fcc2d7",
    dot: "#c2255c",
    pulse: true,
  },
};

const getStatusStyle = (status) => {
  return (
    STATUS_HIGHLIGHT[status] || {
      bg: "#f8f9fa",
      color: "#495057",
      border: "#dee2e6",
      dot: "#868e96",
      pulse: false,
    }
  );
};

// ============================================================
// PRODUCT / GSM TOOLTIP
// ============================================================

const ProductGsmTooltip = ({ products = [] }) => {
  const [open, setOpen] = useState(false);

  if (!products.length) {
    return <span style={{ color: "#868e96" }}>-</span>;
  }

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
      }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "5px 9px",
          borderRadius: "14px",
          background: "#eef6ff",
          color: "#1971c2",
          border: "1px solid #d0e7ff",
          fontSize: "12px",
          fontWeight: 600,
          cursor: "pointer",
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FiPackageIcon />
        </span>

        {products.length} Product{products.length !== 1 ? "s" : ""}
      </div>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 7px)",
            left: "50%",
            transform: "translateX(-50%)",
            width: "310px",
            background: "#ffffff",
            border: "1px solid #dee2e6",
            borderRadius: "8px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
            zIndex: 9999,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 80px",
              gap: "8px",
              padding: "9px 12px",
              background: "#f8f9fa",
              borderBottom: "1px solid #e9ecef",
              fontSize: "11px",
              fontWeight: 700,
              color: "#495057",
            }}
          >
            <span>Product</span>
            <span style={{ textAlign: "right" }}>GSM</span>
          </div>

          <div
            style={{
              maxHeight: "220px",
              overflowY: "auto",
            }}
          >
            {products.map((product, index) => (
              <div
                key={`${product.name}-${product.gsm}-${index}`}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 80px",
                  gap: "8px",
                  alignItems: "center",
                  padding: "9px 12px",
                  borderBottom:
                    index === products.length - 1
                      ? "none"
                      : "1px solid #f1f3f5",
                  fontSize: "12px",
                }}
              >
                <span
                  style={{
                    color: "#343a40",
                    fontWeight: 500,
                    wordBreak: "break-word",
                  }}
                >
                  {product.name}
                </span>

                <span
                  style={{
                    justifySelf: "end",
                    padding: "3px 7px",
                    borderRadius: "10px",
                    background: "#e7f5ff",
                    color: "#1971c2",
                    fontWeight: 700,
                    fontSize: "11px",
                    whiteSpace: "nowrap",
                  }}
                >
                  GSM {product.gsm}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const FiPackageIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16.5 9.4 7.55 4.24"></path>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
    <line x1="12" y1="22.08" x2="12" y2="12"></line>
  </svg>
);

// ============================================================
// MOCK DATA
// ============================================================

const MOCK_HOLD_RECORDS = [
  {
    id: 1,
    rollNo: "202607001",
    maNumber: "MA001",
    gsm: "80",
    currentSet: "1",
    speed: "450",
    theoreticalDraw: "12",
    shift: "A",
    parentRollNo: "20072607A",
    lotNo: "26072002",
    quality: "GLD",
    dCom: "62+65+89+62",
    idOd: "3/100",
    rate: 278.0,
    set: {
      setNo: 1,
      lengthSetPoint: 2800.0,
      weight: 1946.0,
    },
    rewoundWeight: 1946.0,
    trimWeight: 49.0,
    repulpWeight: 0.0,
    totalWeight: 1946.0,
    remarks: "Production test",
    date: "04/07/2026",
    time: "08:00",
    qcStatus: "Hold",
    qcNote: "",
    items: [
      {
        itemCode: "GLD250REL06200000P",
        gsm: 250,
        sizeA: 62.0,
        sizeB: 0.0,
        customerName: "SLV PAPER AND BOARDS",
        purpose: "Fireworks",
        remarks: "",
      },
      {
        itemCode: "GLD250BDL06500800P",
        gsm: 250,
        sizeA: 65.0,
        sizeB: 80.0,
        customerName: "Badruka Exim Pvt.(VJY) Ltd.",
        purpose: "Food",
        remarks: "",
      },
      {
        itemCode: "GLD250REL08900000P",
        gsm: 250,
        sizeA: 89.0,
        sizeB: 0.0,
        customerName: "SUN TRADERS",
        purpose: "Fireworks",
        remarks: "",
      },
    ],
  },
  {
    id: 2,
    rollNo: "202607001",
    maNumber: "MA002",
    gsm: "100",
    currentSet: "2",
    speed: "420",
    theoreticalDraw: "11",
    shift: "A",
    parentRollNo: "20072607A",
    lotNo: "26072003",
    quality: "GLD",
    dCom: "70+95",
    idOd: "3/100",
    rate: 265.0,
    set: {
      setNo: 2,
      lengthSetPoint: 2600.0,
      weight: 1780.0,
    },
    rewoundWeight: 1780.0,
    trimWeight: 40.0,
    repulpWeight: 0.0,
    totalWeight: 1780.0,
    remarks: "testing rework",
    date: "04/07/2026",
    time: "08:15",
    qcStatus: "Re-work",
    qcNote: "Item edge cut off-tolerance, re-check before dispatch.",
    items: [
      {
        itemCode: "GLD100REL07000000P",
        gsm: 100,
        sizeA: 70.0,
        sizeB: 0.0,
        customerName: "SLV PAPER AND BOARDS",
        purpose: "Food",
        remarks: "",
      },
      {
        itemCode: "GLD100REL09500000P",
        gsm: 100,
        sizeA: 95.0,
        sizeB: 0.0,
        customerName: "SUN TRADERS",
        remarks: "",
        purpose: "Fireworks",
      },
    ],
  },
  {
    id: 3,
    rollNo: "202607002",
    maNumber: "MA003",
    gsm: "120",
    currentSet: "3",
    speed: "430",
    theoreticalDraw: "13",
    shift: "B",
    parentRollNo: "20072607B",
    lotNo: "26072004",
    quality: "GLD",
    dCom: "62+65+89",
    idOd: "3/100",
    rate: 270.0,
    set: {
      setNo: 3,
      lengthSetPoint: 2700.0,
      weight: 1890.0,
    },
    rewoundWeight: 1890.0,
    trimWeight: 45.0,
    repulpWeight: 0.0,
    totalWeight: 1890.0,
    remarks: "testing hold",
    date: "04/07/2026",
    time: "09:00",
    qcStatus: "Hold",
    qcNote: "",
    items: [
      {
        itemCode: "GLD120REL06200000P",
        gsm: 120,
        sizeA: 62.0,
        sizeB: 0.0,
        customerName: "SLV PAPER AND BOARDS",
        remarks: "",
      },
      {
        itemCode: "GLD120BDL06500800P",
        gsm: 120,
        sizeA: 65.0,
        sizeB: 80.0,
        customerName: "Badruka Exim Pvt.(VJY) Ltd.",
        remarks: "",
      },
      {
        itemCode: "GLD120REL08900000P",
        gsm: 120,
        sizeA: 89.0,
        sizeB: 0.0,
        customerName: "SUN TRADERS",
        remarks: "",
      },
    ],
  },
  {
    id: 4,
    rollNo: "202607003",
    maNumber: "MA004",
    gsm: "140",
    currentSet: "4",
    speed: "410",
    theoreticalDraw: "10",
    shift: "C",
    parentRollNo: "20072607C",
    lotNo: "26072005",
    quality: "GLD",
    dCom: "62+89",
    idOd: "3/100",
    rate: 280.0,
    set: {
      setNo: 4,
      lengthSetPoint: 2900.0,
      weight: 2010.0,
    },
    rewoundWeight: 2010.0,
    trimWeight: 52.0,
    repulpWeight: 0.0,
    totalWeight: 2010.0,
    remarks: "rework testing",
    date: "04/07/2026",
    time: "09:30",
    qcStatus: "Hold",
    qcNote: "",
    items: [
      {
        itemCode: "GLD140REL06200000P",
        gsm: 140,
        sizeA: 62.0,
        sizeB: 0.0,
        customerName: "SLV PAPER AND BOARDS",
        remarks: "",
      },
      {
        itemCode: "GLD140REL08900000P",
        gsm: 140,
        sizeA: 89.0,
        sizeB: 0.0,
        customerName: "SUN TRADERS",
        remarks: "",
      },
    ],
  },
];

// ============================================================
// COMPONENT
// ============================================================

const JbSearch = ({ initialRecords = MOCK_HOLD_RECORDS }) => {
  const activityId = useSelector(
    (state) => state.sideBar?.activityId
  );

  const numericActivityId = Number(activityId);

  // ==========================================================
  // ACTIVITY FLAGS
  // ==========================================================

  const isManageScreen =
    numericActivityId === ACTIVITY.MANAGE_ROLL;

  const isManageRollQcScreen =
    numericActivityId === ACTIVITY.MANAGE_ROLL_QC;

  const isHoldRollScreen =
    numericActivityId === ACTIVITY.MANAGE_HOLD_ROLLS;

  const isReworkRollScreen =
    numericActivityId === ACTIVITY.MANAGE_ROLL_REWORK;

  const isStatusScreen =
    isManageRollQcScreen ||
    isHoldRollScreen ||
    isReworkRollScreen;

  // ==========================================================
  // MAIN ROLL DATA
  // ==========================================================

  const [data, setData] = useState([
    {
      rollNo: "202607001",
      date: "2026-07-04",
      time: "08:00",
      shift: "A",
      startTime: "08:00",
      endTime: "16:00",
      cWeight: 1200,
      aWeight: 1185,
      deckleWidth: 100,
      status: "Active",
      rejectType: "",
      remarks: "",
    },
    {
      rollNo: "202607002",
      date: "2026-07-04",
      time: "08:15",
      shift: "A",
      startTime: "08:00",
      endTime: "16:00",
      cWeight: 1250,
      aWeight: 1220,
      deckleWidth: 120,
      status: "Active",
      rejectType: "",
      remarks: "",
    },
    {
      rollNo: "202607003",
      date: "2026-07-04",
      time: "09:00",
      shift: "A",
      startTime: "08:00",
      endTime: "16:00",
      cWeight: 1180,
      aWeight: 1160,
      deckleWidth: 110,
      status: "Rejected",
      rejectType: "GSM Variation",
      remarks: "Defect observed across core edges",
    },
  ]);

  // ==========================================================
  // ASSIGNED MA RECORDS
  // ==========================================================

  const [assignedMaRecords, setAssignedMaRecords] = useState([
    {
      id: 1,
      rollNo: "202607001",
      maNumber: "MA001",
      status: "Hold",
      balanceSets: "5",
      gsm: "80",
      currentSet: "1",
      speed: "450",
      theoreticalDraw: "12",
      shift: "A",
      parentRollNo: "20072607A",
      lotNo: "26072002",
      quality: "GLD",
      dCom: "62+65+89+62",
      idOd: "3/100",
      rate: 278.0,

      childReels: [
        {
          id: "MA001-C01",
          childReelNo: "202607001C01",
          setNo: 1,
          weight: 485,
        },
        {
          id: "MA001-C02",
          childReelNo: "202607001C02",
          setNo: 2,
          weight: 480,
        },
        {
          id: "MA001-C03",
          childReelNo: "202607001C03",
          setNo: 3,
          weight: 492,
        },
        {
          id: "MA001-C04",
          childReelNo: "202607001C04",
          setNo: 4,
          weight: 489,
        },
        {
          id: "MA001-C05",
          childReelNo: "202607001C05",
          setNo: 5,
          weight: 500,
        },
      ],

      set: {
        setNo: 1,
        lengthSetPoint: 2800.0,
        weight: 1946.0,
        oDia: "",
        length: "",
      },

      rewoundWeight: 1946.0,
      trimWeight: 49.0,
      repulpWeight: 0.0,
      totalWeight: 1946.0,
      remarks: "testing hold",

      items: [
        {
          itemCode: "GLD250REL06200000P",
          gsm: 250,
          sizeA: 62.0,
          sizeB: 0.0,
          customerName: "SLV PAPER AND BOARDS",
          remarks: "",
        },
        {
          itemCode: "GLD250BDL06500800P",
          gsm: 250,
          sizeA: 65.0,
          sizeB: 80.0,
          customerName: "Badruka Exim Pvt.(VJY) Ltd.",
          remarks: "",
        },
        {
          itemCode: "GLD250REL08900000P",
          gsm: 250,
          sizeA: 89.0,
          sizeB: 0.0,
          customerName: "SUN TRADERS",
          remarks: "",
        },
      ],
    },

    {
      id: 2,
      rollNo: "202607001",
      maNumber: "MA002",
      status: "Re-work",
      balanceSets: "8",
      gsm: "100",
      currentSet: "2",
      speed: "420",
      theoreticalDraw: "11",
      shift: "A",
      parentRollNo: "20072607A",
      lotNo: "26072003",
      quality: "GLD",
      dCom: "70+95",
      idOd: "3/100",
      rate: 265.0,

      set: {
        setNo: 2,
        lengthSetPoint: 2600.0,
        weight: 1780.0,
        oDia: "",
        length: "",
      },

      rewoundWeight: 1780.0,
      trimWeight: 40.0,
      repulpWeight: 0.0,
      totalWeight: 1780.0,
      remarks: "Production testing",

      items: [
        {
          itemCode: "GLD100REL07000000P",
          gsm: 100,
          sizeA: 70.0,
          sizeB: 0.0,
          customerName: "SLV PAPER AND BOARDS",
          remarks: "",
        },
        {
          itemCode: "GLD100REL09500000P",
          gsm: 100,
          sizeA: 95.0,
          sizeB: 0.0,
          customerName: "SUN TRADERS",
          remarks: "",
        },
      ],
    },

    {
      id: 3,
      rollNo: "202607001",
      maNumber: "MA003",
      status: "Hold",
      balanceSets: "6",
      gsm: "120",
      currentSet: "3",
      speed: "430",
      theoreticalDraw: "13",
      shift: "B",
      parentRollNo: "20072607A",
      lotNo: "26072004",
      quality: "GLD",
      dCom: "62+65+89",
      idOd: "3/100",
      rate: 270.0,

      set: {
        setNo: 3,
        lengthSetPoint: 2700.0,
        weight: 1890.0,
        oDia: "",
        length: "",
      },

      rewoundWeight: 1890.0,
      trimWeight: 45.0,
      repulpWeight: 0.0,
      totalWeight: 1890.0,
      remarks: "testing rework",

      items: [
        {
          itemCode: "GLD120REL06200000P",
          gsm: 120,
          sizeA: 62.0,
          sizeB: 0.0,
          customerName: "SLV PAPER AND BOARDS",
          remarks: "",
        },
        {
          itemCode: "GLD120BDL06500800P",
          gsm: 120,
          sizeA: 65.0,
          sizeB: 80.0,
          customerName: "Badruka Exim Pvt.(VJY) Ltd.",
          remarks: "",
        },
        {
          itemCode: "GLD120REL08900000P",
          gsm: 120,
          sizeA: 89.0,
          sizeB: 0.0,
          customerName: "SUN TRADERS",
          remarks: "",
        },
      ],
    },

    {
      id: 4,
      rollNo: "202607001",
      maNumber: "MA004",
      status: "R-work",
      balanceSets: "10",
      gsm: "140",
      currentSet: "4",
      speed: "410",
      theoreticalDraw: "10",
      shift: "C",
      parentRollNo: "20072607A",
      lotNo: "26072005",
      quality: "GLD",
      dCom: "62+89",
      idOd: "3/100",
      rate: 280.0,

      set: {
        setNo: 4,
        lengthSetPoint: 2900.0,
        weight: 2010.0,
        oDia: "",
        length: "",
      },

      rewoundWeight: 2010.0,
      trimWeight: 52.0,
      repulpWeight: 0.0,
      totalWeight: 2010.0,
      remarks: "Production pending",

      items: [
        {
          itemCode: "GLD140REL06200000P",
          gsm: 140,
          sizeA: 62.0,
          sizeB: 0.0,
          customerName: "SLV PAPER AND BOARDS",
          remarks: "",
        },
        {
          itemCode: "GLD140REL08900000P",
          gsm: 140,
          sizeA: 89.0,
          sizeB: 0.0,
          customerName: "SUN TRADERS",
          remarks: "",
        },
      ],
    },
  ]);

  // ==========================================================
  // FORM DATA
  // ==========================================================

  const [scanValue, setScanValue] = useState("");

  const initialProductionForm = {
    rollNo: "",
    date: new Date().toISOString().split("T")[0],
    shift: "A",
    startTime: "",
    endTime: "",
    cWeight: "",
    aWeight: "",
    deckleWidth: "",
  };

  const initialMaForm = {
    maType: "Prime",
    maNumber: "MAP001",
    balanceSets: "10",
    gsm: "120",
    currentSet: "",
    speed: "",
    theoreticalDraw: "",
    shift: "A",
  };

  // ==========================================================
  // STATE
  // ==========================================================

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("production");
  const [selectedRoll, setSelectedRoll] = useState(null);
  const [showMaForm, setShowMaForm] = useState(true);
  const [selectedMaId, setSelectedMaId] = useState(null);

  const [records, setRecords] = useState(initialRecords);

  const [productionFormData, setProductionFormData] =
    useState(initialProductionForm);

  const [maFormData, setMaFormData] =
    useState(initialMaForm);

  const [maType, setMaType] = useState("Prime");

  const [rejectType, setRejectType] = useState("");
  const [rejectRemarks, setRejectRemarks] = useState("");

  const [searchTerm, setSearchTerm] = useState("");

  const [savedRollInfo, setSavedRollInfo] = useState(null);
  const [activeRecordId, setActiveRecordId] = useState(null);

  const [rollCardData, setRollCardData] = useState(null);
  const [rollCardOpen, setRollCardOpen] = useState(false);

  const [selectedMaRecordId, setSelectedMaRecordId] = useState(null);

  const [selectedChildReelMaId, setSelectedChildReelMaId] =
    useState(null);

  const [childReelOpen, setChildReelOpen] = useState(false);

  const [selectedChildReelMa, setSelectedChildReelMa] =
    useState(null);

  // ==========================================================
  // ACTIVITY CHANGE
  // ==========================================================

  useEffect(() => {
    setIsPanelOpen(false);
    setDrawerMode("production");
    setSelectedRoll(null);
    setSavedRollInfo(null);
    setShowMaForm(true);
    setSelectedMaId(null);
    setRollCardOpen(false);
    setSelectedMaRecordId(null);
    setSelectedChildReelMaId(null);
    setSelectedChildReelMa(null);
    setChildReelOpen(false);
    setSearchTerm("");
  }, [activityId]);

  // ==========================================================
  // ACTIVITY STATUS
  // ==========================================================

  const getActivityStatus = (item) => {
    if (isManageRollQcScreen) {
      return item.status || "New";
    }

    if (isHoldRollScreen) {
      return "Hold";
    }

    if (isReworkRollScreen) {
      return "Re-work";
    }

    return item.status || "New";
  };

  // ==========================================================
  // PRODUCT / GSM DATA FOR ROLL
  // ==========================================================

  const getRollProductInfo = (rollNo) => {
    const recs = assignedMaRecords.filter(
      (rec) => rec.rollNo === rollNo
    );

    const products = [];

    recs.forEach((rec) => {
      (rec.items || []).forEach((item) => {
        const productName =
          item.productName ||
          item.product ||
          item.name ||
          item.customerName ||
          item.itemCode ||
          "-";

        const gsm =
          item.gsm !== undefined &&
          item.gsm !== null &&
          item.gsm !== ""
            ? item.gsm
            : rec.gsm || "-";

        const alreadyExists = products.some(
          (product) =>
            product.name === productName &&
            String(product.gsm) === String(gsm)
        );

        if (!alreadyExists) {
          products.push({
            name: productName,
            gsm,
          });
        }
      });
    });

    return products;
  };

  // ==========================================================
  // INPUT CHANGE
  // ==========================================================

  const handleInputChange = (e, type) => {
    const { name, value } = e.target;

    if (type === "prod") {
      setProductionFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // ==========================================================
  // OPEN ADD FORM
  // ==========================================================

  const handleOpenAddForm = () => {
    setProductionFormData(initialProductionForm);
    setSelectedRoll(null);
    setSavedRollInfo(null);
    setDrawerMode("production");
    setIsPanelOpen(true);
  };

  // ==========================================================
  // EDIT PRODUCTION
  // ==========================================================

  const handleEditProductionClick = (e, item) => {
    if (e) e.stopPropagation();

    setSelectedRoll(item.rollNo);
    setSavedRollInfo(null);

    if (item.status === "Rejected") {
      setRejectType(item.rejectType || "");
      setRejectRemarks(item.remarks || "");
      setDrawerMode("rejectMode");
    } else {
      setProductionFormData({
        rollNo: item.rollNo,
        date: item.date,
        shift: item.shift,
        startTime: item.startTime,
        endTime: item.endTime,
        cWeight: item.cWeight,
        aWeight: item.aWeight,
        deckleWidth: item.deckleWidth,
      });

      setDrawerMode("production");
    }

    setIsPanelOpen(true);
  };

  // ==========================================================
  // VIEW / ASSIGN MA
  // ==========================================================

  const handleAssignMaClick = (e, item) => {
    if (e) e.stopPropagation();

    setSelectedRoll(item.rollNo);

    setMaFormData(initialMaForm);
    setSelectedMaId(null);

    setSelectedChildReelMaId(null);
    setSelectedChildReelMa(null);

    setDrawerMode("assignMA");
    setShowMaForm(false);
    setIsPanelOpen(true);
  };

  // ==========================================================
  // REJECT
  // ==========================================================

  const handleRejectClick = (e, item) => {
    if (e) e.stopPropagation();

    setSelectedRoll(item.rollNo);

    setRejectType(item.rejectType || "GSM Variation");
    setRejectRemarks(item.remarks || "");

    setDrawerMode("rejectMode");
    setIsPanelOpen(true);
  };

  // ==========================================================
  // ROLLCARD ITEMS CHANGE
  // ==========================================================

  const handleItemsChange = (updatedItems) => {
    if (!activeRecordId) return;

    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === activeRecordId
          ? {
              ...rec,
              items: updatedItems,
            }
          : rec
      )
    );

    setRollCardData((prev) =>
      prev
        ? {
            ...prev,
            items: updatedItems,
          }
        : prev
    );
  };

  // ==========================================================
  // SAVE QC
  // ==========================================================

  const handleSaveQc = ({ status, qcNote, items }) => {
    if (!selectedMaRecordId) return;

    setAssignedMaRecords((prev) =>
      prev.map((rec) =>
        rec.id === selectedMaRecordId
          ? {
              ...rec,
              status,
              remarks: qcNote,
              items: (items || []).map((item) => ({
                ...item,
                status,
                remarks: qcNote,
              })),
            }
          : rec
      )
    );

    // Keep the main roll status synchronized for QC screen
    if (isManageRollQcScreen && selectedRoll) {
      setData((prev) =>
        prev.map((row) =>
          row.rollNo === selectedRoll
            ? {
                ...row,
                status,
                remarks: qcNote || "",
              }
            : row
        )
      );
    }

    setRollCardOpen(false);
    setSelectedMaRecordId(null);
    setRollCardData(null);
  };

  // ==========================================================
  // REJECT SUBMIT
  // ==========================================================

  const handleRejectSubmit = (e) => {
    e.preventDefault();

    setData((prev) =>
      prev.map((row) =>
        row.rollNo === selectedRoll
          ? {
              ...row,
              status: "Rejected",
              rejectType,
              remarks: rejectRemarks,
            }
          : row
      )
    );

    setIsPanelOpen(false);
    setSelectedRoll(null);
  };

  // ==========================================================
  // PRIME OK
  // ==========================================================

  const handlePrimeOkClick = (e, item) => {
    e.stopPropagation();

    setData((prev) =>
      prev.map((row) =>
        row.rollNo === item.rollNo
          ? {
              ...row,
              status: "Prime OK",
              rejectType: "",
              remarks: "",
            }
          : row
      )
    );
  };

  // ==========================================================
  // EDIT MA
  // ==========================================================

  const handleEditMaRow = (e, rec) => {
    if (e) e.stopPropagation();

    setSelectedMaId(rec.id);

    setMaFormData({
      maNumber: rec.maNumber,
      balanceSets: rec.balanceSets,
      gsm: rec.gsm,
      currentSet: rec.currentSet,
      speed: rec.speed,
      theoreticalDraw: rec.theoreticalDraw,
      shift: rec.shift,
    });

    setShowMaForm(true);
  };

  // ==========================================================
  // CHILD REEL SETS
  // ==========================================================

  const getChildReelSets = (rec) => {
    if (!Array.isArray(rec?.childReels)) {
      return [];
    }

    return rec.childReels;
  };

  // ==========================================================
  // VIEW CHILD REELS
  // ==========================================================

  const handleViewChildReels = (e, rec) => {
    if (e) e.stopPropagation();

    if (selectedChildReelMaId === rec.id) {
      setSelectedChildReelMaId(null);
      setSelectedChildReelMa(null);
      return;
    }

    setSelectedChildReelMaId(rec.id);
    setSelectedChildReelMa(rec);
  };

  // ==========================================================
  // GET CHILD REELS
  // ==========================================================

  const getChildReels = (rec) => {
    if (!rec) return [];

    if (Array.isArray(rec.childReels)) {
      return rec.childReels;
    }

    return [];
  };

  const getChildReelSetCount = (rec) => {
    return getChildReels(rec).length;
  };

  // ==========================================================
  // VIEW ROLL CARD
  // ==========================================================

  const handleViewRollCard = (rec, e) => {
    if (e) e.stopPropagation();

    setSelectedMaRecordId(rec.id);

    setSelectedChildReelMaId(rec.id);

    setRollCardData({
      parentRollNo: rec.parentRollNo,
      date: new Date().toLocaleDateString("en-GB"),
      time: "",
      shift: rec.shift,
      gsm: rec.gsm,
      dCom: rec.dCom,
      idOd: rec.idOd,
      remarks: rec.remarks,
      maNo: rec.maNumber,
      lotNo: rec.lotNo,
      quality: rec.quality,
      rate: rec.rate,
      set: rec.set,
      rewoundWeight: rec.rewoundWeight,
      trimWeight: rec.trimWeight,
      repulpWeight: rec.repulpWeight,
      totalWeight: rec.totalWeight,
      items: rec.items || [],
      childReels: getChildReelSets(rec),
    });

    setRollCardOpen(true);
  };

  // ==========================================================
  // NEXT ROLL CARD
  // ==========================================================

  const handleNextRollCard = () => {
    if (!currentRollMaRecords.length) return;

    const currentIndex =
      currentRollMaRecords.findIndex(
        (rec) => rec.id === selectedMaRecordId
      );

    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + 1) %
          currentRollMaRecords.length;

    const nextRecord =
      currentRollMaRecords[nextIndex];

    handleViewRollCard(nextRecord);
  };

  // ==========================================================
  // ROLLCARD ITEM UPDATE
  // ==========================================================

  const handleRollCardItemsChange = (updatedItems) => {
    if (!selectedMaRecordId) return;

    setAssignedMaRecords((prev) =>
      prev.map((rec) =>
        rec.id === selectedMaRecordId
          ? {
              ...rec,
              items: updatedItems,
            }
          : rec
      )
    );

    setRollCardData((prev) =>
      prev
        ? {
            ...prev,
            items: updatedItems,
          }
        : prev
    );
  };

  // ==========================================================
  // GENERATE NEXT ROLL NO
  // ==========================================================

  const generateNextRollNo = (dateStr) => {
    const selectedDate = new Date(dateStr);

    const year = selectedDate.getFullYear();

    const month = String(
      selectedDate.getMonth() + 1
    ).padStart(2, "0");

    const prefix = `${year}${month}`;

    const currentMonthRolls = data
      .map((item) => item.rollNo)
      .filter((roll) => roll.startsWith(prefix));

    let nextSequence = 1;

    if (currentMonthRolls.length > 0) {
      const sequences = currentMonthRolls.map((roll) =>
        parseInt(roll.substring(6), 10)
      );

      nextSequence = Math.max(...sequences) + 1;
    }

    const paddedSequence = String(nextSequence).padStart(
      3,
      "0"
    );

    return `${prefix}${paddedSequence}`;
  };

  // ==========================================================
  // PRODUCTION SUBMIT
  // ==========================================================

  const handleProductionSubmit = (e) => {
    e.preventDefault();

    if (selectedRoll) {
      setData((prev) =>
        prev.map((item) =>
          item.rollNo === selectedRoll
            ? {
                ...item,
                ...productionFormData,
                rollNo: selectedRoll,
              }
            : item
        )
      );

      setSavedRollInfo({
        rollNo: selectedRoll,
        qty: productionFormData.aWeight,
      });

      setDrawerMode("barcodeView");
    } else {
      const generatedRollNo =
        productionFormData.rollNo &&
        productionFormData.rollNo.trim() !== ""
          ? productionFormData.rollNo.trim()
          : generateNextRollNo(
              productionFormData.date
            );

      const now = new Date();

      const currentTime = now
        .toTimeString()
        .split(" ")[0]
        .substring(0, 5);

      const newRecord = {
        time: currentTime,
        status: "Active",
        rejectType: "",
        remarks: "",
        ...productionFormData,
        rollNo: generatedRollNo,
      };

      setData((prev) => [
        newRecord,
        ...prev,
      ]);

      setSavedRollInfo({
        rollNo: generatedRollNo,
        qty: productionFormData.aWeight,
      });

      setDrawerMode("barcodeView");
    }
  };

  // ==========================================================
  // MA SUBMIT
  // ==========================================================

  const handleMaSubmit = (e) => {
    e.preventDefault();

    if (selectedMaId) {
      setAssignedMaRecords((prev) =>
        prev.map((rec) =>
          rec.id === selectedMaId
            ? {
                ...rec,
                ...maFormData,
              }
            : rec
        )
      );

      setSelectedMaId(null);
    } else {
      const newMaEntry = {
        id: Date.now(),
        rollNo: selectedRoll,
        maType,
        ...maFormData,
      };

      setAssignedMaRecords((prev) => [
        ...prev,
        newMaEntry,
      ]);
    }

    setMaFormData(initialMaForm);
  };

  // ==========================================================
  // JUMBO BARCODE VALUE
  // ==========================================================

  const generateJumboBarcodeValue = (item) => {
    return `Roll:${item.rollNo}|Dt:${item.date}|Tm:${item.time}|Sf:${item.shift}|ST:${item.startTime}|ET:${item.endTime}|CWt:${item.cWeight}|AWt:${item.aWeight}|Dk:${item.deckleWidth}`;
  };

  // ==========================================================
  // DOWNLOAD BARCODE
  // ==========================================================

  const downloadJumboBarcode = (e, rollNo) => {
    e.stopPropagation();

    const svgElement = document.getElementById(
      `barcode-jumbo-${rollNo}`
    );

    if (!svgElement) return;

    const svgString =
      new XMLSerializer().serializeToString(
        svgElement
      );

    const svgBlob = new Blob(
      [svgString],
      {
        type: "image/svg+xml;charset=utf-8",
      }
    );

    const URLObject =
      window.URL ||
      window.webkitURL ||
      window;

    const blobURL =
      URLObject.createObjectURL(svgBlob);

    const image = new Image();

    image.onload = () => {
      const canvas =
        document.createElement("canvas");

      canvas.width = image.width;
      canvas.height = image.height;

      const context =
        canvas.getContext("2d");

      context.drawImage(
        image,
        0,
        0
      );

      const png =
        canvas.toDataURL("image/png");

      const downloadLink =
        document.createElement("a");

      downloadLink.href = png;

      downloadLink.download =
        `Barcode_Jumbo_Roll_${rollNo}.png`;

      document.body.appendChild(
        downloadLink
      );

      downloadLink.click();

      document.body.removeChild(
        downloadLink
      );
    };

    image.src = blobURL;
  };

  // ==========================================================
  // PRINT BARCODE
  // ==========================================================

  const handlePrintBarcodeSticker = (
    e,
    rollNo,
    qty,
    svgElementId
  ) => {
    if (e) e.stopPropagation();

    const svgElement =
      document.getElementById(
        svgElementId
      );

    if (!svgElement) return;

    const svgString =
      new XMLSerializer().serializeToString(
        svgElement
      );

    const printWindow =
      window.open(
        "",
        "_blank",
        "width=420,height=380"
      );

    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Print Barcode Sticker - ${rollNo}</title>
          <style>
            @page {
              size: auto;
              margin: 4mm;
            }

            body {
              font-family:
                -apple-system,
                BlinkMacSystemFont,
                "Segoe UI",
                Roboto,
                sans-serif;
              margin: 0;
              padding: 12px;
              display: flex;
              align-items: center;
              justify-content: center;
            }

            .sticker {
              border: 1px dashed #333;
              padding: 10px 14px;
              width: 260px;
              text-align: center;
            }

            .sticker .roll-no {
              font-size: 20px;
              font-weight: 700;
              letter-spacing: 1px;
              margin-bottom: 4px;
            }

            .sticker .qty {
              font-size: 13px;
              font-weight: 600;
              color: #333;
              margin-bottom: 8px;
            }

            .sticker svg {
              width: 100%;
              height: auto;
            }
          </style>
        </head>

        <body>
          <div class="sticker">
            <div class="roll-no">
              ${rollNo}
            </div>

            <div class="qty">
              Qty:
              ${
                qty !== undefined &&
                qty !== ""
                  ? qty
                  : "-"
              }
            </div>

            ${svgString}
          </div>

          <script>
            window.onload = function () {
              window.focus();
              window.print();
            };

            window.onafterprint = function () {
              window.close();
            };
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  // ==========================================================
  // CLOSE BARCODE VIEW
  // ==========================================================

  const handleCloseBarcodeView = () => {
    setIsPanelOpen(false);
    setDrawerMode("production");
    setSelectedRoll(null);
    setSavedRollInfo(null);
  };

  // ==========================================================
  // CURRENT MA RECORDS
  // ==========================================================

  const currentRollMaRecords =
    assignedMaRecords.filter(
      (rec) =>
        rec.rollNo === selectedRoll
    );

  // ==========================================================
  // SEARCH
  // ==========================================================

  const filteredData = data.filter((item) =>
    String(item.rollNo)
      .toLowerCase()
      .includes(
        searchTerm
          .trim()
          .toLowerCase()
      )
  );

  // ==========================================================
  // MAIN TABLE COLUMNS
  // ==========================================================

  const productionColumns = [
    {
      key: "rollNo",
      label: "Roll No",
      render: (item) => (
        <span
          className={
            classes["roll-badge"]
          }
        >
          {item.rollNo}
        </span>
      ),
    },

    {
      key: "date",
      label: "Date",
    },

    {
      key: "shift",
      label: "Shift",
      render: (item) => (
        <strong>{item.shift}</strong>
      ),
    },

    {
      key: "startTime",
      label: "Start Time",
    },

    {
      key: "endTime",
      label: "End Time",
    },

    {
      key: "cWeight",
      label: "C.Weight",
    },

    {
      key: "aWeight",
      label: "A.Weight",
    },

    {
      key: "deckleWidth",
      label: "Deckle Width",
    },

    // ========================================================
    // PRODUCT / GSM
    // ONLY FOR 268 / 271 / 272
    // ========================================================

    ...(isStatusScreen
      ? [
          {
            key: "productGsm",
            label: "Product / GSM",

            render: (item) => (
              <div
                onClick={(e) =>
                  e.stopPropagation()
                }
              >
                <ProductGsmTooltip
                  products={getRollProductInfo(
                    item.rollNo
                  )}
                />
              </div>
            ),
          },
        ]
      : []),

    // ========================================================
    // STATUS
    // ========================================================

    {
      key: "status",
      label: "Status",

      render: (item) => {
        const status =
          getActivityStatus(item);

        const style =
          getStatusStyle(status);

        return (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding:
                "5px 10px",
              borderRadius: "14px",
              background:
                style.bg,
              color:
                style.color,
              border:
                `1px solid ${style.border}`,
              fontSize: "12px",
              fontWeight: 700,
              whiteSpace:
                "nowrap",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius:
                  "50%",
                background:
                  style.dot,
                display:
                  "inline-block",
                animation:
                  style.pulse
                    ? "pulse 1.5s infinite"
                    : "none",
              }}
            />

            {status}
          </span>
        );
      },
    },

    // ========================================================
    // ACTIONS
    // ========================================================

    {
      key: "actions",
      label: "Actions",
      width: "1%",
      nowrap: true,

      render: (item) => {
        const isRejected =
          item.status ===
          "Rejected";

        return (
          <div
            className={
              classes[
                "actions-cell-wrapper"
              ]
            }
          >
            {/* =================================================
                224 - MANAGE ROLL
               ================================================= */}

            {isManageScreen && (
              <button
                className={
                  classes[
                    "btn-action"
                  ]
                }
                title="Edit Production Log"
                onClick={(e) =>
                  handleEditProductionClick(
                    e,
                    item
                  )
                }
              >
                <FiEdit size={13} />
                Edit
              </button>
            )}

            {/* =================================================
                268 / 271 / 272
                VIEW MA DETAILS
               ================================================= */}

            {isStatusScreen && (
              <button
                className={
                  classes[
                    "btn-action"
                  ]
                }
                title="View MA Details"
                onClick={(e) =>
                  handleAssignMaClick(
                    e,
                    item
                  )
                }
                style={{
                  padding:
                    "6px 8px",
                  fontSize:
                    "12px",
                  minHeight:
                    "12px",
                  gap: "4px",
                }}
              >
                <FiFileText />
                View
              </button>
            )}

            {/* =================================================
                KEPT FOR EXISTING QC/REJECT FUNCTIONALITY
                IF ACTIVITY 228 IS EVER USED
               ================================================= */}

            {numericActivityId === 228 &&
              (!isRejected ? (
                <>
                  <button
                    className={
                      classes[
                        "btn-action"
                      ]
                    }
                    style={{
                      backgroundColor:
                        "#e6fcf5",
                      color:
                        "#0ca678",
                      borderColor:
                        "#c3fae8",
                    }}
                    title="Mark Status as Prime OK"
                    onClick={(e) =>
                      handlePrimeOkClick(
                        e,
                        item
                      )
                    }
                  >
                    Prime OK
                  </button>

                  <button
                    className={`${classes["btn-action"]} ${classes["btn-reject"]}`}
                    title="Reject Entry Row"
                    onClick={(e) =>
                      handleRejectClick(
                        e,
                        item
                      )
                    }
                  >
                    <FiTrash2 />
                    Reject
                  </button>
                </>
              ) : (
                <button
                  className={
                    classes[
                      "btn-action"
                    ]
                  }
                  style={{
                    backgroundColor:
                      "#e6fcf5",
                    color:
                      "#0ca678",
                    borderColor:
                      "#c3fae8",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedRoll(
                      item.rollNo
                    );
                    handleEditProductionClick(
                      e,
                      item
                    );
                  }}
                >
                  View Defect
                </button>
              ))}
          </div>
        );
      },
    },

    // ========================================================
    // BARCODE ACTIONS ONLY FOR 224
    // ========================================================

    ...(isManageScreen
      ? [
          {
            key: "barcodeActions",
            label: "Barcode Actions",
            width: "1%",
            nowrap: true,

            render: (item) => {
              const jumboBarcodeString =
                generateJumboBarcodeValue(
                  item
                );

              return (
                <div
                  style={{
                    display:
                      "flex",
                    alignItems:
                      "center",
                    gap: "10px",
                  }}
                  onClick={(e) =>
                    e.stopPropagation()
                  }
                >
                  <div
                    style={{
                      display:
                        "none",
                    }}
                  >
                    <Barcode
                      id={`barcode-jumbo-${item.rollNo}`}
                      value={
                        jumboBarcodeString
                      }
                      width={1.2}
                      height={40}
                      fontSize={10}
                    />
                  </div>

                  <div
                    className={
                      classes[
                        "barcode-preview-wrapper"
                      ]
                    }
                  >
                    <Barcode
                      value={
                        item.rollNo
                      }
                      width={1}
                      height={25}
                      fontSize={10}
                      displayValue={
                        false
                      }
                    />
                  </div>

                  <button
                    className={
                      classes[
                        "download-btn"
                      ]
                    }
                    onClick={(e) =>
                      downloadJumboBarcode(
                        e,
                        item.rollNo
                      )
                    }
                    title="Download Jumbo Barcode"
                  >
                    <FaDownload />
                  </button>

                  <button
                    className={
                      classes[
                        "print-btn"
                      ]
                    }
                    onClick={(e) =>
                      handlePrintBarcodeSticker(
                        e,
                        item.rollNo,
                        item.aWeight,
                        `barcode-jumbo-${item.rollNo}`
                      )
                    }
                    title="Print Barcode Sticker"
                  >
                    <FaPrint />
                  </button>
                </div>
              );
            },
          },
        ]
      : []),
  ];

  // ==========================================================
  // ROW CLASS
  // ==========================================================

  const productionRowClassName = (
    item
  ) => {
    const isRejected =
      item.status ===
      "Rejected";

    return `${selectedRoll === item.rollNo ? classes["row-selected"] : ""} ${
      isRejected
        ? classes[
            "row-rejected-style"
          ]
        : ""
    }`;
  };

  // ==========================================================
  // MA COLUMNS
  // ==========================================================

  const maColumns = [
    {
      key: "maNumber",
      label: "MA Num",
      render: (rec) => (
        <span
          className={
            classes["ma-tag"]
          }
        >
          {rec.maNumber}
        </span>
      ),
    },

    {
      key: "gsm",
      label: "GSM",
    },

    {
      key: "currentSet",
      label: "Ass Set",
    },

    {
      key: "speed",
      label: "Speed",
    },

    {
      key: "theoreticalDraw",
      label: "Draw",
    },

    {
      key: "shift",
      label: "Shift",
      render: (rec) => (
        <strong>
          {rec.shift}
        </strong>
      ),
    },

    {
      key: "remarks",
      label: "Remarks",
      render: (rec) =>
        rec.remarks || "-",
    },

    {
      key: "action",
      label: "Action",
      align: "center",

      render: (rec) => (
        <div
          style={{
            display: "flex",
            gap: "6px",
            justifyContent:
              "center",
          }}
        >
          {/* Roll Card */}

          <button
            type="button"
            className={
              classes[
                "btn-mini-edit"
              ]
            }
            title="View Roll Card"
            onClick={(e) =>
              handleViewRollCard(
                rec,
                e
              )
            }
          >
            <FiLayers />
          </button>

          {/* Child Reel */}

          <button
            type="button"
            className={
              classes[
                "btn-mini-edit"
              ]
            }
            title={
              selectedChildReelMaId ===
              rec.id
                ? "Hide Child Reels"
                : "View Child Reels"
            }
            onClick={(e) =>
              handleViewChildReels(
                e,
                rec
              )
            }
          >
            {selectedChildReelMaId ===
            rec.id ? (
              <FiEyeOff />
            ) : (
              <FiRollCard />
            )}
          </button>

          {/* Edit */}

          <button
            type="button"
            className={
              classes[
                "btn-mini-edit"
              ]
            }
            title="Edit this entry"
            onClick={(e) =>
              handleEditMaRow(
                e,
                rec
              )
            }
          >
            <FiEdit size={12} />
          </button>
        </div>
      ),
    },
  ];

  // ==========================================================
  // CHILD REEL COLUMNS
  // ==========================================================

  const childReelColumns = [
    {
      key: "childReelNo",
      label: "Child Reel No",
    },

    {
      key: "setNo",
      label: "Set No",
    },

    {
      key: "weight",
      label: "Weight (kg)",
    },

    {
      key: "childReelAction",
      label: "Action",
      align: "center",
      width: "1%",
      nowrap: true,

      render: () => (
        <div
          style={{
            display:
              "flex",
            gap: "6px",
            justifyContent:
              "center",
          }}
        >
          <button
            type="button"
            className={
              classes[
                "btn-mini-edit"
              ]
            }
            title="View Roll Card"
            onClick={(e) => {
              e.stopPropagation();

              if (
                selectedChildReelMa
              ) {
                handleViewRollCard(
                  selectedChildReelMa,
                  e
                );
              }
            }}
          >
            <FiLayers />
          </button>
        </div>
      ),
    },
  ];

  // ==========================================================
  // MA ROW CLASS
  // ==========================================================

  const maRowClassName = (
    rec
  ) =>
    selectedMaId === rec.id
      ? classes[
          "sub-row-editing"
        ]
      : "";

  // ==========================================================
  // TITLE
  // ==========================================================

  const getScreenTitle = () => {
    if (isManageScreen) {
      return "Manage Roll";
    }

    if (isManageRollQcScreen) {
      return "Manage Roll QC";
    }

    if (isHoldRollScreen) {
      return "Manage Hold Rolls";
    }

    if (isReworkRollScreen) {
      return "Manage Roll Rework";
    }

    return "";
  };

  // ==========================================================
  // RETURN
  // ==========================================================

  return (
    <div
      className={
        classes["jumbo-dashboard"]
      }
    >
      {/* ======================================================
          MASTER VIEW
         ====================================================== */}

      <div
        className={
          classes["master-panel"]
        }
        style={{
          display: isPanelOpen
            ? "none"
            : "flex",
        }}
      >
        <div
          className={
            classes["panel-header"]
          }
        >
          <div>
            <h2>
              {getScreenTitle()}
            </h2>

            <p
              className={
                classes[
                  "subtitle"
                ]
              }
            >
              Total Records:{" "}
              {filteredData.length}
            </p>
          </div>

          <div
            style={{
              display:
                "flex",
              alignItems:
                "center",
              gap: "12px",
            }}
          >
            {/* Search */}

            <div
              className={
                classes[
                  "search-box"
                ]
              }
            >
              <FiSearch />

              <input
                type="text"
                placeholder="Search Roll No..."
                value={
                  searchTerm
                }
                onChange={(e) =>
                  setSearchTerm(
                    e.target.value
                  )
                }
              />
            </div>

            {/* Add New Roll ONLY 224 */}

            {isManageScreen && (
              <button
                className={
                  classes[
                    "btn-primary"
                  ]
                }
                onClick={
                  handleOpenAddForm
                }
              >
                <FiPlus />
                Create New Roll
              </button>
            )}
          </div>
        </div>

        {/* ====================================================
            MAIN ROLL TABLE
           ==================================================== */}

        <DataTable
          columns={
            productionColumns
          }
          data={filteredData}
          rowKey={(item) =>
            item.rollNo
          }
          onRowClick={(
            item,
            e
          ) => {
            if (
              isManageScreen
            ) {
              handleEditProductionClick(
                e,
                item
              );
              return;
            }

            if (
              isStatusScreen
            ) {
              handleAssignMaClick(
                e,
                item
              );
            }
          }}
          rowClassName={
            productionRowClassName
          }
          emptyMessage={`No rolls match "${searchTerm}".`}
        />
      </div>

      {/* ======================================================
          RIGHT SIDE DETAIL PANEL
         ====================================================== */}

      <div
        className={`${classes["detail-panel"]} ${
          isPanelOpen
            ? classes.open
            : ""
        }`}
        style={{
          width: isPanelOpen
            ? "100%"
            : "40%",
        }}
      >
        <div
          className={`${classes["panel-header"]} ${classes["border-bottom"]}`}
        >
          <h3>
            {drawerMode ===
              "production" &&
              (selectedRoll
                ? `Edit Log: ${selectedRoll}`
                : "Create Roll")}

            {drawerMode ===
              "assignMA" &&
              `MA Details: ${selectedRoll}`}

            {drawerMode ===
              "rejectMode" &&
              `Reject Action Config: ${selectedRoll}`}

            {drawerMode ===
              "barcodeView" &&
              `Roll Saved: ${
                savedRollInfo
                  ? savedRollInfo.rollNo
                  : ""
              }`}
          </h3>

          <div
            style={{
              display:
                "flex",
              gap: "8px",
              alignItems:
                "center",
            }}
          >
            {drawerMode ===
              "assignMA" && (
              <button
                type="button"
                className={
                  classes[
                    "btn-toggle-form"
                  ]
                }
                onClick={() =>
                  setShowMaForm(
                    !showMaForm
                  )
                }
              >
                {showMaForm ? (
                  <FiEyeOff />
                ) : (
                  <FiEye />
                )}

                {showMaForm
                  ? "Hide Form"
                  : "Show Form"}
              </button>
            )}

            <button
              className={
                classes[
                  "btn-close"
                ]
              }
              onClick={() =>
                drawerMode ===
                "barcodeView"
                  ? handleCloseBarcodeView()
                  : setIsPanelOpen(
                      false
                    )
              }
            >
              <FiX />
            </button>
          </div>
        </div>

        {/* ====================================================
            PRODUCTION FORM
           ==================================================== */}

        {drawerMode ===
          "production" && (
          <form
            onSubmit={
              handleProductionSubmit
            }
            className={
              classes[
                "production-form"
              ]
            }
          >
            <div
              className={
                classes[
                  "form-grid"
                ]
              }
            >
              <div
                className={
                  classes[
                    "form-group"
                  ]
                }
              >
                <label>
                  Production Date
                </label>

                <input
                  type="date"
                  name="date"
                  value={
                    productionFormData.date
                  }
                  onChange={(e) =>
                    handleInputChange(
                      e,
                      "prod"
                    )
                  }
                  required
                />
              </div>

              <div
                className={
                  classes[
                    "form-group"
                  ]
                }
              >
                <label>
                  Roll No
                </label>

                <input
                  type="text"
                  name="rollNo"
                  value={
                    productionFormData.rollNo
                  }
                  onChange={(e) =>
                    handleInputChange(
                      e,
                      "prod"
                    )
                  }
                  placeholder="Auto-generated if left blank"
                  disabled={
                    !!selectedRoll
                  }
                />
              </div>

              <div
                className={
                  classes[
                    "form-group"
                  ]
                }
              >
                <label>
                  Start Time
                </label>

                <input
                  type="time"
                  name="startTime"
                  value={
                    productionFormData.startTime
                  }
                  onChange={(e) =>
                    handleInputChange(
                      e,
                      "prod"
                    )
                  }
                  required
                />
              </div>

              <div
                className={
                  classes[
                    "form-group"
                  ]
                }
              >
                <label>
                  End Time
                </label>

                <input
                  type="time"
                  name="endTime"
                  value={
                    productionFormData.endTime
                  }
                  onChange={(e) =>
                    handleInputChange(
                      e,
                      "prod"
                    )
                  }
                  required
                />
              </div>

              <div
                className={
                  classes[
                    "form-group"
                  ]
                }
              >
                <label>
                  C.Weight
                </label>

                <input
                  type="number"
                  name="cWeight"
                  value={
                    productionFormData.cWeight
                  }
                  onChange={(e) =>
                    handleInputChange(
                      e,
                      "prod"
                    )
                  }
                  required
                  placeholder="Calculated Weight"
                />
              </div>

              <div
                className={
                  classes[
                    "form-group"
                  ]
                }
              >
                <label>
                  A.Weight
                </label>

                <input
                  type="number"
                  name="aWeight"
                  value={
                    productionFormData.aWeight
                  }
                  onChange={(e) =>
                    handleInputChange(
                      e,
                      "prod"
                    )
                  }
                  required
                  placeholder="Actual Weight"
                />
              </div>

              <div
                className={
                  classes[
                    "form-group"
                  ]
                }
              >
                <label>
                  Deckle
                </label>

                <input
                  type="number"
                  name="deckleWidth"
                  value={
                    productionFormData.deckleWidth
                  }
                  onChange={(e) =>
                    handleInputChange(
                      e,
                      "prod"
                    )
                  }
                  required
                  placeholder="Deckle Width"
                />
              </div>

              <div
                className={
                  classes[
                    "form-group"
                  ]
                }
              >
                <label>
                  Shift
                </label>

                <select
                  name="shift"
                  value={
                    productionFormData.shift
                  }
                  onChange={(e) =>
                    handleInputChange(
                      e,
                      "prod"
                    )
                  }
                >
                  <option value="A">
                    Shift A
                  </option>

                  <option value="B">
                    Shift B
                  </option>

                  <option value="C">
                    Shift C
                  </option>
                </select>
              </div>
            </div>

            <div
              className={
                classes[
                  "form-actions"
                ]
              }
            >
              <button
                type="button"
                className={
                  classes[
                    "btn-secondary"
                  ]
                }
                onClick={() =>
                  setIsPanelOpen(
                    false
                  )
                }
              >
                Cancel
              </button>

              <button
                type="submit"
                className={
                  classes[
                    "btn-save"
                  ]
                }
              >
                {selectedRoll
                  ? "Save Changes"
                  : "Create Record"}
              </button>
            </div>
          </form>
        )}

        {/* ====================================================
            REJECT FORM
           ==================================================== */}

        {drawerMode ===
          "rejectMode" && (
          <form
            onSubmit={
              handleRejectSubmit
            }
            className={
              classes[
                "production-form"
              ]
            }
          >
            <div
              className={
                classes[
                  "form-grid"
                ]
              }
              style={{
                gridTemplateColumns:
                  "1fr",
              }}
            >
              <div
                className={
                  classes[
                    "form-group"
                  ]
                }
              >
                <label
                  style={{
                    color:
                      "#e03131",
                    fontWeight:
                      "bold",
                  }}
                >
                  Reject Type Category Dropdown
                </label>

                <select
                  value={
                    rejectType
                  }
                  onChange={(e) =>
                    setRejectType(
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="GSM Variation">
                    GSM Variation
                  </option>

                  <option value="Wrinkles Defect">
                    Wrinkles Defect
                  </option>

                  <option value="Joint Roll Issue">
                    Joint Roll Issue
                  </option>

                  <option value="Tearing / Moisture Failure">
                    Tearing / Moisture Failure
                  </option>

                  <option value="Other Reasons">
                    Other Reasons
                  </option>
                </select>
              </div>

              <div
                className={
                  classes[
                    "form-group"
                  ]
                }
              >
                <label>
                  Remarks / Notes
                </label>

                <input
                  type="text"
                  value={
                    rejectRemarks
                  }
                  onChange={(e) =>
                    setRejectRemarks(
                      e.target.value
                    )
                  }
                  placeholder="Enter rejection root cause reasoning..."
                  required
                />
              </div>
            </div>

            <div
              className={
                classes[
                  "form-actions"
                ]
              }
              style={{
                justifyContent:
                  "flex-end",
                marginTop:
                  "auto",
              }}
            >
              <div
                style={{
                  display:
                    "flex",
                  gap: "8px",
                }}
              >
                <button
                  type="button"
                  className={
                    classes[
                      "btn-secondary"
                    ]
                  }
                  onClick={() =>
                    setIsPanelOpen(
                      false
                    )
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  style={{
                    backgroundColor:
                      "#e03131",
                    color:
                      "white",
                    border:
                      "none",
                    padding:
                      "10px 16px",
                    borderRadius:
                      "6px",
                    cursor:
                      "pointer",
                    fontWeight:
                      "500",
                  }}
                >
                  Save Reject Info
                </button>
              </div>
            </div>
          </form>
        )}

        {/* ====================================================
            MA DETAILS
           ==================================================== */}

        {drawerMode ===
          "assignMA" && (
          <div
            className={
              classes[
                "ma-container"
              ]
            }
          >
            <div
              className={
                classes[
                  "ma-split"
                ]
              }
            >
              {/* =================================================
                  LEFT - MA SUMMARY
                 ================================================= */}

              <div
                className={`${classes["ma-table-col"]} ${
                  !showMaForm
                    ? classes[
                        "expanded"
                      ]
                    : ""
                }`}
              >
                <h4
                  className={
                    classes[
                      "ma-col-heading"
                    ]
                  }
                >
                  Assigned MA Summary
                </h4>

                <DataTable
                  columns={
                    maColumns
                  }
                  data={
                    currentRollMaRecords
                  }
                  rowKey={(
                    rec
                  ) => rec.id}
                  rowClassName={
                    maRowClassName
                  }
                  emptyMessage="No MA numbers assigned yet."
                  compact
                />

                {/* =================================================
                    CHILD REEL SUMMARY
                   ================================================= */}

                <div
                  style={{
                    marginTop:
                      "18px",
                    width:
                      "100%",
                  }}
                >
                  <h4
                    className={
                      classes[
                        "ma-col-heading"
                      ]
                    }
                  >
                    Child Reel Summary

                    {selectedChildReelMa
                      ? `  ${selectedChildReelMa.maNumber}`
                      : ""}
                  </h4>

                  <DataTable
                    columns={
                      childReelColumns
                    }
                    data={
                      selectedChildReelMa
                        ? getChildReels(
                            selectedChildReelMa
                          )
                        : []
                    }
                    rowKey={(
                      cr
                    ) =>
                      cr.id ||
                      cr.childReelNo
                    }
                    emptyMessage={
                      selectedChildReelMa
                        ? "No child reel sets available for this MA."
                        : "Select the child reel icon in MA Summary to view child reels."
                    }
                    compact
                  />
                </div>
              </div>

              {/* =================================================
                  RIGHT - ADD / EDIT MA
                 ================================================= */}

              {showMaForm && (
                <div
                  className={
                    classes[
                      "ma-form-col"
                    ]
                  }
                >
                  <form
                    onSubmit={
                      handleMaSubmit
                    }
                    className={
                      classes[
                        "ma-inline-form"
                      ]
                    }
                  >
                    <h5
                      className={
                        classes[
                          "form-status-indicator"
                        ]
                      }
                    >
                      {selectedMaId
                        ? "Mode: Editing Entry"
                        : "Mode: Adding New Entry"}
                    </h5>

                    {/* Prime / Mix */}

                    <div
                      style={{
                        display:
                          "flex",
                        gap:
                          "10px",
                        marginBottom:
                          "16px",
                      }}
                    >
                      <button
                        type="button"
                        className={
                          classes[
                            "btn-add-ma"
                          ]
                        }
                        style={{
                          flex:
                            1,
                          background:
                            maType ===
                            "Prime"
                              ? "#198754"
                              : "#6c757d",
                        }}
                        onClick={() =>
                          setMaType(
                            "Prime"
                          )
                        }
                      >
                        Prime
                      </button>

                      <button
                        type="button"
                        className={
                          classes[
                            "btn-add-ma"
                          ]
                        }
                        style={{
                          flex:
                            1,
                          background:
                            maType ===
                            "Mix"
                              ? "#3f709bff"
                              : "#6c757d",
                        }}
                        onClick={() =>
                          setMaType(
                            "Mix"
                          )
                        }
                      >
                        Mix
                      </button>
                    </div>

                    {/* MA FORM */}

                    <div
                      className={
                        classes[
                          "form-grid"
                        ]
                      }
                    >
                      <div
                        className={
                          classes[
                            "form-group"
                          ]
                        }
                      >
                        <label>
                          {maType ===
                          "Prime"
                            ? "MA Prime Number"
                            : "MA Mix Number"}
                        </label>

                        <select
                          name="maNumber"
                          value={
                            maFormData.maNumber
                          }
                          onChange={(
                            e
                          ) =>
                            setMaFormData(
                              {
                                ...maFormData,
                                maNumber:
                                  e
                                    .target
                                    .value,
                              }
                            )
                          }
                        >
                          {maType ===
                          "Prime" ? (
                            <>
                              <option value="MAP001">
                                MAP001
                              </option>

                              <option value="MAP002">
                                MAP002
                              </option>

                              <option value="MAP003">
                                MAP003
                              </option>
                            </>
                          ) : (
                            <>
                              <option value="MAM001">
                                MAM001
                              </option>

                              <option value="MAM002">
                                MAM002
                              </option>

                              <option value="MAM003">
                                MAM003
                              </option>
                            </>
                          )}
                        </select>
                      </div>

                      <div
                        className={
                          classes[
                            "form-group"
                          ]
                        }
                      >
                        <label>
                          Balance Sets
                        </label>

                        <input
                          type="text"
                          name="balanceSets"
                          value={
                            maFormData.balanceSets
                          }
                          disabled
                        />
                      </div>

                      <div
                        className={
                          classes[
                            "form-group"
                          ]
                        }
                      >
                        <label>
                          GSM
                        </label>

                        <input
                          type="text"
                          name="gsm"
                          value={
                            maFormData.gsm
                          }
                          disabled
                        />
                      </div>

                      <div
                        className={
                          classes[
                            "form-group"
                          ]
                        }
                      >
                        <label>
                          Assigned Set
                        </label>

                        <input
                          type="text"
                          name="currentSet"
                          value={
                            maFormData.currentSet
                          }
                          onChange={(
                            e
                          ) =>
                            setMaFormData(
                              {
                                ...maFormData,
                                currentSet:
                                  e
                                    .target
                                    .value,
                              }
                            )
                          }
                          required
                        />
                      </div>

                      <div
                        className={
                          classes[
                            "form-group"
                          ]
                        }
                      >
                        <label>
                          Speed
                        </label>

                        <input
                          type="text"
                          name="speed"
                          value={
                            maFormData.speed
                          }
                          disabled
                        />
                      </div>

                      <div
                        className={
                          classes[
                            "form-group"
                          ]
                        }
                      >
                        <label>
                          Theoretical Draw
                        </label>

                        <input
                          type="text"
                          name="theoreticalDraw"
                          value={
                            maFormData.theoreticalDraw
                          }
                          disabled
                        />
                      </div>

                      <div
                        className={`${classes["form-group"]} ${classes["full-width"]}`}
                      >
                        <label>
                          Shift
                        </label>

                        <select
                          name="shift"
                          value={
                            maFormData.shift
                          }
                          onChange={(
                            e
                          ) =>
                            setMaFormData(
                              {
                                ...maFormData,
                                shift:
                                  e
                                    .target
                                    .value,
                              }
                            )
                          }
                        >
                          <option value="A">
                            Shift A
                          </option>

                          <option value="B">
                            Shift B
                          </option>

                          <option value="C">
                            Shift C
                          </option>
                        </select>
                      </div>
                    </div>

                    <div
                      style={{
                        display:
                          "flex",
                        gap:
                          "8px",
                        marginTop:
                          "10px",
                        flexWrap:
                          "wrap",
                      }}
                    >
                      <button
                        type="submit"
                        className={
                          classes[
                            "btn-add-ma"
                          ]
                        }
                      >
                        {selectedMaId
                          ? "Save MA Updates"
                          : "Add MA Entry"}
                      </button>

                      {selectedMaId && (
                        <button
                          type="button"
                          className={
                            classes[
                              "btn-cancel-mini"
                            ]
                          }
                          onClick={() => {
                            setSelectedMaId(
                              null
                            );

                            setMaFormData(
                              initialMaForm
                            );
                          }}
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================
            BARCODE VIEW
           ==================================================== */}

        {drawerMode ===
          "barcodeView" &&
          savedRollInfo && (
            <div
              className={
                classes[
                  "barcode-view"
                ]
              }
            >
              <div
                className={
                  classes[
                    "barcode-success"
                  ]
                }
              >
                <FiCheckCircle />

                <p>
                  Roll{" "}
                  <strong>
                    {
                      savedRollInfo.rollNo
                    }
                  </strong>{" "}
                  saved successfully.
                </p>
              </div>

              <div
                className={
                  classes[
                    "sticker-preview"
                  ]
                }
              >
                <div
                  className={
                    classes[
                      "sticker-roll-no"
                    ]
                  }
                >
                  {
                    savedRollInfo.rollNo
                  }
                </div>

                <div
                  className={
                    classes[
                      "sticker-qty"
                    ]
                  }
                >
                  Qty:{" "}
                  {savedRollInfo.qty ||
                    "-"}
                </div>

                <div
                  className={
                    classes[
                      "sticker-barcode"
                    ]
                  }
                >
                  <Barcode
                    id={`barcode-print-${savedRollInfo.rollNo}`}
                    value={
                      savedRollInfo.rollNo
                    }
                    width={1.4}
                    height={55}
                    fontSize={12}
                  />
                </div>
              </div>

              <div
                className={
                  classes[
                    "form-actions"
                  ]
                }
              >
                <button
                  type="button"
                  className={
                    classes[
                      "btn-secondary"
                    ]
                  }
                  onClick={
                    handleCloseBarcodeView
                  }
                >
                  Close
                </button>

                <button
                  type="button"
                  className={
                    classes[
                      "btn-save"
                    ]
                  }
                  onClick={(e) =>
                    handlePrintBarcodeSticker(
                      e,
                      savedRollInfo.rollNo,
                      savedRollInfo.qty,
                      `barcode-print-${savedRollInfo.rollNo}`
                    )
                  }
                >
                  <FaPrint />
                  Print Barcode
                </button>
              </div>
            </div>
          )}
      </div>

      {/* ======================================================
          ROLL CARD
         ====================================================== */}

      <RollCard
        data={rollCardData}
        open={rollCardOpen}
        onClose={() => {
          setRollCardOpen(false);
          setActiveRecordId(null);
          setRollCardData(null);
          setSelectedMaRecordId(null);
        }}
        onItemsChange={
          handleRollCardItemsChange
        }
        onNextRollCard={
          currentRollMaRecords.length >
          1
            ? handleNextRollCard
            : null
        }
        qcMode
        onSaveQc={
          handleSaveQc
        }
      />

      {/* ======================================================
          CHILD REEL MODAL
         ====================================================== */}

      {childReelOpen &&
        selectedChildReelMa && (
          <div
            style={{
              position:
                "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background:
                "rgba(0,0,0,0.4)",
              display:
                "flex",
              alignItems:
                "center",
              justifyContent:
                "center",
              zIndex: 1000,
            }}
            onClick={() => {
              setChildReelOpen(
                false
              );

              setSelectedChildReelMa(
                null
              );
            }}
          >
            <div
              style={{
                background:
                  "#fff",
                borderRadius:
                  "10px",
                padding:
                  "20px",
                width:
                  "600px",
                maxWidth:
                  "90%",
                maxHeight:
                  "80vh",
                overflowY:
                  "auto",
              }}
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              <div
                style={{
                  display:
                    "flex",
                  justifyContent:
                    "space-between",
                  alignItems:
                    "center",
                  marginBottom:
                    "16px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                  }}
                >
                  Child Reels -{" "}
                  {
                    selectedChildReelMa.maNumber
                  }{" "}
                  (Roll:{" "}
                  {
                    selectedChildReelMa.rollNo
                  }
                  )
                </h3>

                <button
                  className={
                    classes[
                      "btn-close"
                    ]
                  }
                  onClick={() => {
                    setChildReelOpen(
                      false
                    );

                    setSelectedChildReelMa(
                      null
                    );
                  }}
                >
                  <FiX />
                </button>
              </div>

              <DataTable
                columns={[
                  {
                    key: "childReelNo",
                    label:
                      "Child Reel No",
                  },

                  {
                    key: "setNo",
                    label:
                      "Set No",
                  },

                  {
                    key: "weight",
                    label:
                      "Weight (kg)",
                  },
                ]}
                data={getChildReels(
                  selectedChildReelMa
                )}
                rowKey={(cr) =>
                  cr.id ||
                  cr.childReelNo
                }
                emptyMessage="No child reels available for this MA."
                compact
              />
            </div>
          </div>
        )}
    </div>
  );
};

export default JbSearch;