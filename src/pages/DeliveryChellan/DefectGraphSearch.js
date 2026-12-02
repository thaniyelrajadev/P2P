import React, { useCallback, useEffect, useState } from "react";
import {
  api,
  classes,
  useFetch,
} from "../../Components/CommonImports/CommonImports";
import Spinner from "../../Components/Spinner";
import Select from "react-select";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  LineController,
  BarController,
} from "chart.js";


import { Chart } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarController,
  LineController,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  ChartDataLabels
);

const theme = {
  bg: "#0b1220",
  card: "#111a2e",
  primary: "#22d3ee",
  bar: "#6366f1",
  text: "#e5e7eb",
  grid: "rgba(255,255,255,0.08)",
};

const selectStyles = {
  control: (base) => ({
    ...base,
    background: theme.card,
    borderColor: theme.grid,
    minHeight: 34,
    boxShadow: "none",
    borderRadius: 8,
    color: theme.text,
    ":hover": { borderColor: theme.primary },
  }),
  singleValue: (base) => ({
    ...base,
    color: theme.text,
  }),
  menu: (base) => ({
    ...base,
    background: theme.card,
  }),
  option: (base, state) => ({
    ...base,
    background: state.isFocused ? theme.primary : theme.card,
    color: state.isFocused ? "#000" : theme.text,
    cursor: "pointer",
  }),
  placeholder: (base) => ({
    ...base,
    color: "#9ca3af",
  }),
};


const DcChellanJoSearch = () => {
  const { post, get, response } = useFetch({ data: [] });

  const [data, setData] = useState([]);
  const [waiting, setWaiting] = useState(false);

  /* ===== CURRENT MONTH / YEAR ===== */
  const today = new Date();
  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();

  /* ===== FILTER STATE ===== */
  const [month, setMonth] = useState(currentMonth);
  const [year, setYear] = useState(currentYear);
  const [segments, setSegments] = useState([
    { value: 0, label: "All" },
    { value: 1, label: "Defence" },
    { value: 2, label: "Energy" },
    { value: 3, label: "Aerospace" },
    { value: 4, label: "Locomotive" },
    { value: 5, label: "Others" },
  ]);
  const [segmentId, setSegmentId] = useState("");
  const [customers, setCustomers] = useState([
    { value: "", label: "All Customer" },
  ]);
  const [products, setProducts] = useState([
    { value: "", label: "All Products" },
  ]);

  const [customerId, setCustomerId] = useState("");
  const [productId, setProductId] = useState("");
  const [showValues, setShowValues] = useState(true);

  /* ===== DATE HELPERS ===== */
  const getMonthStartEnd = (year, month) => {
    const fromDate = new Date(year, month - 1, 1);
    const toDate = new Date(year, month, 0);

    return {
      fromDate: fromDate.toISOString().slice(0, 10),
      toDate: toDate.toISOString().slice(0, 10),
    };
  };


  const loadAllCustomers = useCallback(async () => {
    const res = await get(api + "/customer/loadOptions");
    if (Array.isArray(res)) {
      setCustomers([{ value: "", label: "All Customer" }, ...res]);
    }
  }, [get]);

  const loadCustomersBySegment = async (segId) => {
    if (!segId) {
      loadAllCustomers();
      return;
    }

    const res = await post(api + "/customer/loadcustomerBySegment", {
      segmentId: segId,
    });

   

    if (Array.isArray(res)) {
      setCustomers([{ value: "", label: "All Customer" }, ...res]);
    }
  };

  /* ===== LOAD ALL PRODUCTS ===== */
  const loadAllProducts = useCallback(async () => {
    const res = await get(api + "/product/loadOptions");
    if (Array.isArray(res)) {
      setProducts([{ value: "", label: "All Products" }, ...res]);
    }
  }, [get]);

  /* ===== LOAD PRODUCTS BY CUSTOMER ===== */
  const loadProductsByCustomer = async (custId) => {
    if (!custId) {
      loadAllProducts();
      return;
    }

    const loadedprods = await post(
      api + "/product/loadProductsByCustomer",
      { id: custId }
    );

    if (Array.isArray(loadedprods)) {
      setProducts([{ value: "", label: "All Products" }, ...loadedprods]);
    }
  };
 /* ===== INITIAL LOAD ===== */
 useEffect(() => {
  loadAllCustomers();
  loadAllProducts();
}, [loadAllCustomers, loadAllProducts]);

/* ===== SEGMENT CHANGE EFFECT ===== */
useEffect(() => {
  loadCustomersBySegment(segmentId);
  setCustomerId("");
  setProductId("");
  setProducts([{ value: "", label: "All Products" }]);
}, [segmentId]);

/* ===== CUSTOMER CHANGE EFFECT ===== */
useEffect(() => {
  loadProductsByCustomer(customerId);
  setProductId("");
}, [customerId]);


  /* ===== SEARCH HANDLER ===== */
  const handleSearch = async () => {
    setWaiting(true);

    const { fromDate, toDate } = getMonthStartEnd(year, month);

    const payload = {
      fromDate,
      toDate,
    };

    if (customerId) payload.customerId = customerId;
    if (productId) payload.productId = productId;

    const result = await post(
      api + "/order/defectwiserejectionGraph",
      payload
    );

    if (response.ok) {
      setData(result || []);
    }

    setWaiting(false);
  };

  /* ===== INITIAL GRAPH LOAD ===== */
  useEffect(() => {
    handleSearch();
  }, []);

  /* ===== CHART DATA ===== */
  const labels = data.map((d) => d.defectName);
  const rejectQty = data.map((d) => d.totalRejectQty);

  const total = rejectQty.reduce((a, b) => a + b, 0);
  let cumulative = 0;

  const cumulativePercent = rejectQty.map((qty) => {
    cumulative += qty;
    return total === 0 ? 0 : ((cumulative / total) * 100).toFixed(2);
  });
/* 
  const chartData = {
    labels,
    datasets: [
      {
        type: "bar",
        label: "Rejection Qty",
        data: rejectQty,
        backgroundColor: "#4e79a7",
        yAxisID: "y",
      },
      {
        type: "line",
        label: "Cumulative %",
        data: cumulativePercent,
        borderColor: "#f28e2b",
        backgroundColor: "#f28e2b",
        yAxisID: "y1",
        tension: 0.3,
        pointRadius: 3,
      },
    ],
  };



  const options = {
    responsive: true,
    interaction: {
      mode: "index",
      intersect: false,
    },
    plugins: {
      legend: { position: "top" },
  
      title: {
        display: true,
        text: `Defect Wise Rejection Qty (${month}/${year})`,
      },
  
      
      tooltip: {
        enabled: !showValues, // ?? tooltip ONLY when eye is OFF
        callbacks: {
          label: (ctx) => {
            if (ctx.dataset.type === "line") {
              return `Cumulative : ${ctx.raw}%`;
            }
            return `Rejection Qty : ${ctx.raw}`;
          },
        },
      },
  
      
      datalabels: {
        display: showValues, // ?? show only when eye is ON
        anchor: "end",
        align: "top",
        offset: 4,
        color: "#000",
        font: {
          size: 11,
          weight: "bold",
        },
        formatter: (value, ctx) => {
          if (ctx.dataset.type === "line") {
            return `${value}%`;
          }
          return value;
        },
      },
    },
  
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Rejection Qty",
        },
      },
      y1: {
        beginAtZero: true,
        max: 100,
        position: "right",
        grid: { drawOnChartArea: false },
        title: {
          display: true,
          text: "Cumulative %",
        },
      },
    },
  }; */
  

  const chartData = {
    labels,
    datasets: [
      {
        type: "bar",
        label: "Rejection Qty",
        data: rejectQty,
        backgroundColor: theme.bar,
        borderRadius: 6,
        barThickness: 22,
        yAxisID: "y",
      },
      {
        type: "line",
        label: "Cumulative %",
        data: cumulativePercent,
        borderColor: theme.primary,
        backgroundColor: theme.primary,
        tension: 0.35,
        pointRadius: 3,
        yAxisID: "y1",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: theme.text, font: { size: 11 } } },
      title: {
        display: true,
        text: `Defect Wise Rejection Qty (${month}/${year})`,
        color: theme.text,
        font: { size: 13 },
      },
      datalabels: {
        display: showValues,
        color: theme.text,
        font: { size: 10 },
        formatter: (v, ctx) => ctx.dataset.type === "line" ? `${v}%` : v,
      },
    },
    scales: {
      x: { ticks: { color: theme.text }, grid: { display: false } },
      y: { ticks: { color: theme.text }, grid: { color: theme.grid } },
      y1: {
        beginAtZero: true,
        max: 100,
        position: "right",
        ticks: { color: theme.text, callback: v => `${v}%` },
        grid: { drawOnChartArea: false },
      },
    },
  };

  /* ===== UI ===== */
  return (
    <div className={classes.container} style={{ background: theme.bg, minHeight: "100vh", padding: 20 }}>
      {waiting && <Spinner />}

      {/* <div className="card shadow-sm mb-3">
        <div className="card-body py-3">
          <div className="row gx-3 align-items-end">
            <div className="col-md-1">
              <label className="form-label mb-1">Month</label>
              <select
                className="form-select form-select-sm"
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
              >
                {[
                  "January","February","March","April","May","June",
                  "July","August","September","October","November","December",
                ].map((m, i) => (
                  <option key={i} value={i + 1}>{m}</option>
                ))}
              </select>
            </div>

            <div className="col-md-1">
              <label className="form-label mb-1">Year</label>
              <select
                className="form-select form-select-sm"
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
              >
                {[currentYear - 2, currentYear - 1, currentYear, currentYear + 1]
                  .map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label mb-1">Segment</label>
              <Select
                options={segments}
                value={segments.find(c => c.value === segmentId) || null}
                onChange={(selected) =>
                  setSegmentId(selected?.value || "")
                }
                isClearable
                isSearchable
              />
            </div>

            <div className="col-md-3">
              <label className="form-label mb-1">Customer</label>
              <Select
                options={customers}
                value={customers.find(c => c.value === customerId) || null}
                onChange={(selected) =>
                  setCustomerId(selected?.value || "")
                }
                isClearable
                isSearchable
              />
            </div>

            <div className="col-md-3">
              <label className="form-label mb-1">Product</label>
              <Select
                options={products}
                value={products.find(p => p.value === productId) || null}
                onChange={(selected) =>
                  setProductId(selected?.value || "")
                }
                isClearable
                isSearchable
              />
            </div>

            <div className="col-md-2 text-end mt-2">
              <button
                className="btn btn-primary btn-sm px-4"
                onClick={handleSearch}
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div> */}

<div
  className="mb-3"
  style={{
    background: theme.card,
    borderRadius: 14,
    padding: 16,
    boxShadow: "0 6px 20px rgba(0,0,0,.35)",
  }}
>
  <div className="row gx-3 align-items-end">

    {/* Month */}
    <div className="col-md-1">
      <label className="form-label text-light small">Month</label>
      <select
        className="form-select form-select-sm"
        value={month}
        onChange={(e) => setMonth(Number(e.target.value))}
        style={{ background: theme.card, color: theme.text, borderColor: theme.grid }}
      >
        {[
          "January","February","March","April","May","June",
          "July","August","September","October","November","December",
        ].map((m, i) => (
          <option key={i} value={i + 1}>{m}</option>
        ))}
      </select>
    </div>

    {/* Year */}
    <div className="col-md-1">
      <label className="form-label text-light small">Year</label>
      <select
        className="form-select form-select-sm"
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
        style={{ background: theme.card, color: theme.text, borderColor: theme.grid }}
      >
        {[currentYear - 2, currentYear - 1, currentYear, currentYear + 1]
          .map(y => <option key={y}>{y}</option>)}
      </select>
    </div>

    {/* Segment */}
    <div className="col-md-2">
      <label className="form-label text-light small">Segment</label>
      <Select
        styles={selectStyles}
        options={segments}
        value={segments.find(s => s.value === segmentId)}
        onChange={e => setSegmentId(e?.value || "")}
        isClearable
      />
    </div>

    {/* Customer */}
    <div className="col-md-3">
      <label className="form-label text-light small">Customer</label>
      <Select
        styles={selectStyles}
        options={customers}
        value={customers.find(c => c.value === customerId)}
        onChange={e => setCustomerId(e?.value || "")}
        isClearable
      />
    </div>

    {/* Product */}
    <div className="col-md-3">
      <label className="form-label text-light small">Product</label>
      <Select
        styles={selectStyles}
        options={products}
        value={products.find(p => p.value === productId)}
        onChange={e => setProductId(e?.value || "")}
        isClearable
      />
    </div>

    {/* Search */}
    <div className="col-md-2 text-end">
      <button
        onClick={handleSearch}
        style={{
          width: "100%",
          height: 34,
          borderRadius: 8,
          border: "none",
          background: theme.primary,
          color: "#000",
          fontWeight: 600,
          boxShadow: "0 0 12px rgba(34,211,238,.6)",
        }}
      >
         Search
      </button>
    </div>

  </div>
</div>

      {!waiting && (
          <div style={{ position: "relative" }}>
            {/* Toggle icon */}
            <div
  onClick={() => setShowValues(v => !v)}
  title={showValues ? "Hide values" : "Show values"}
  style={{
    position: "absolute",
    top: 8,
    right: 10,
    zIndex: 1000,
    cursor: "pointer",
    background: "#fff",
    borderRadius: "50%",
    width: 34,
    height: 34,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
    transition: "all 0.2s ease",
  }}
>
  {showValues ? (
    /*  EYE OPEN */
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 5C7 5 3 9 2 12c1 3 5 7 10 7s9-4 10-7c-1-3-5-7-10-7Z"
        stroke="#1976d2"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="3"
        stroke="#1976d2"
        strokeWidth="2"
      />
    </svg>
  ) : (
    /*  EYE CLOSED */
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 3l18 18"
        stroke="#9e9e9e"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 5C7 5 3 9 2 12c.5 1.5 2 3.5 4.5 5.2M12 19c5 0 9-4 10-7-.5-1.5-2-3.5-4.5-5.2"
        stroke="#9e9e9e"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )}
</div>

<div style={{ marginTop: 14, background: theme.card, borderRadius: 14, padding: 14, height: 340 }}>
        <Chart type="bar" data={chartData} options={options} />
      </div>
      </div>
        )}

    </div>
  );
};

export default DcChellanJoSearch;
