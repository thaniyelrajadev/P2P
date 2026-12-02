import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Chart } from "react-chartjs-2";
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

import { api, classes, useFetch } from "../../Components/CommonImports/CommonImports";
import Spinner from "../../Components/Spinner";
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


const getFyStartDate = (date = new Date()) => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const fyYear = month >= 4 ? year : year - 1;
  return `${fyYear}-04-01`;
};

const generateFyMonths = (fyStart) => {
  const start = new Date(fyStart);
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date(start.getFullYear(), start.getMonth() + i, 1);
    return {
      index: d.getMonth() + 1,
      label: d.toLocaleString("en-US", { month: "short", year: "2-digit" }),
    };
  });
};

const safeNumber = (val) => {
  const num = Number(val);
  return Number.isFinite(num) ? num : 0;
};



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
const MonthWiseScrapChart = () => {
  const { post, get, response } = useFetch({ data: [] });

  const [data, setData] = useState([]);
  const [productId, setProductId] = useState("");
  const [processId, setProcessId] = useState("");
  const [products, setProducts] = useState([]);
  const [processes, setProcesses] = useState([]);
  const [loading, setLoading] = useState(false);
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
  const [customerId, setCustomerId] = useState("");
  const [showValues, setShowValues] = useState(true);

  const isProcessSelected = Boolean(processId);

  const FY_FROM_DATE = useMemo(() => getFyStartDate(), []);
  const MONTHS = useMemo(() => generateFyMonths(FY_FROM_DATE), [FY_FROM_DATE]);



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


  /* ===== LOAD PRODUCTS + PROCESSES ===== */
  const loadProductsAndProcesses = useCallback(async () => {
    try {

      const resProcesses = await post(api + "/process/loadOptionsByProcType", {
        processTypeList: ["FQ", "MQ"]
      });
      if (Array.isArray(resProcesses)) {
        setProcesses([{ value: "", label: "All Processes" }, ...resProcesses]);
      }

    } catch (err) {
      console.error("Failed to load products or processes", err);
    }
  }, [get, post]);

  useEffect(() => {
    loadProductsAndProcesses();
  }, [loadProductsAndProcesses]);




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


  /* ===== LOAD ALL PRODUCTS ===== */
  const loadAllProducts = useCallback(async () => {
    const res = await get(api + "/product/loadOptions");
    if (Array.isArray(res)) {
      setProducts([{ value: "", label: "All Products" }, ...res]);
    }
  }, [get]);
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

  /* ===== LOAD DEFAULT DATA ON MOUNT ===== */
  // useEffect(() => {
  //   const loadDefaultData = async () => {
  //     setLoading(true);
  //     try {
  //       const payload = { productId }; // default product
  //       const res = await post(api + "/order/monthWiseScrapPercentFy", payload);
  //       console.log("res", res)
  //       if (response.ok) setData(Array.isArray(res) ? res : []);
  //       else setData([]);
  //     } catch (err) {
  //       console.error(err);
  //       setData([]);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   loadDefaultData();
  // }, []); // <-- empty dependency: run only once

  /* ===== SEARCH BUTTON ===== */
  const handleSearch = async () => {
    setLoading(true);
    try {
      const payload = {};
      if (productId) payload.productId = productId;
      if (processId) payload.processId = processId;

      console.log(" payload ====>", payload)

      const res = await post(api + "/order/monthWiseScrapPercentFy", payload);

      console.log("data =====>", res)
      if (response.ok) setData(Array.isArray(res) ? res : []);
      else setData([]);
    } catch (err) {
      console.error("Error fetching chart data:", err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  /* ===== DATA SPLIT ===== */
  const prevFy = useMemo(() => data.filter(d => d?.fyType === "PREVIOUS"), [data]);
  const currFy = useMemo(() => data.filter(d => d?.fyType === "CURRENT"), [data]);

  /* ===== CALCULATE SCRAP PERCENT ===== */
  const calculateFyScrapPercent = (fyData = [], isCurrent = false) => {
    if (!fyData.length) return null;

    // Only for current FY and process selected: take last month
    if (isCurrent && isProcessSelected) {
      const last = fyData[fyData.length - 1];
      return last?.scrapPercent != null ? safeNumber(last.scrapPercent) : null;
    }

    // Otherwise take average
    const values = fyData.map(d => safeNumber(d?.scrapPercent)).filter(v => v > 0);
    if (!values.length) return null;
    return values.reduce((a, b) => a + b, 0) / values.length;
  };

  const prevFyPercent = calculateFyScrapPercent(prevFy, false);
  const currFyPercent = calculateFyScrapPercent(currFy, true);

  const monthlyLine = useMemo(() => [
    null,
    null,
    ...MONTHS.map(m => {
      const found = currFy.find(d => Number(d?.monthIndex) === Number(m.index));
      return found?.scrapPercent != null ? safeNumber(found.scrapPercent) : null;
    }),
  ], [MONTHS, currFy]);

 /*  const chartData = {
    labels: ["Prev FY", "Curr FY", ...MONTHS.map(m => m.label)],
    datasets: [
      {
        type: "bar",
        label: "Previous FY %",
        data: [prevFyPercent, null, ...Array(12).fill(null)],
        backgroundColor: "#4e79a7",
      },
      {
        type: "bar",
        label: "Current FY %",
        data: [null, currFyPercent, ...Array(12).fill(null)],
        backgroundColor: "#a0cbe8",
      },
      {
        type: "line",
        label: "Current FY Monthly %",
        data: monthlyLine,
        borderColor: "#f28e2b",
        backgroundColor: "#f28e2b",
        tension: 0.4,
        pointRadius: 4,
      },
    ],
  }; */

  const chartData = {
    labels: ["Prev FY", "Curr FY", ...MONTHS.map(m => m.label)],
    datasets: [
      {
        type: "bar",
        label: "Previous FY %",
        data: [prevFyPercent, null, ...Array(12).fill(null)],
        backgroundColor: theme.bar,
        borderRadius: 6,
        barThickness: 20,
      },
      {
        type: "bar",
        label: "Current FY %",
        data: [null, currFyPercent, ...Array(12).fill(null)],
        backgroundColor: "#38bdf8",
        borderRadius: 6,
        barThickness: 20,
      },
      {
        type: "line",
        label: "Monthly %",
        data: monthlyLine,
        borderColor: theme.primary,
        backgroundColor: theme.primary,
        tension: 0.35,
        pointRadius: 3,
      },
    ],
  };
  
 /*  const options = {
    responsive: true,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { position: "top" },

      tooltip: {
        enabled: !showValues, //  tooltip only when values are OFF
        callbacks: {
          label: (ctx) =>
            ctx.raw !== null
              ? `${ctx.dataset.label} : ${ctx.raw.toFixed(2)}%`
              : "",
        },
      },

      datalabels: {
        display: showValues,
        formatter: (value) =>
          value !== null ? `${value.toFixed(2)}%` : "",
        color: "#000",
        anchor: "end",
        align: "top",
        font: { size: 10, weight: "bold" },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: { display: true, text: "Scrap %" },
      },
    },
  };
 */

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: theme.text } },
  
      tooltip: { enabled: !showValues },
  
      datalabels: {
        display: showValues,
        color: theme.text,
        font: { size: 10 },
        formatter: v => v !== null ? `${v.toFixed(2)}%` : "",
      },
    },
  
    scales: {
      x: {
        ticks: { color: theme.text },
        grid: { display: false },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: theme.text,
          callback: v => `${v}%`,
        },
        grid: { color: theme.grid },
      },
    },
  };
  
  return (
    <div className={classes.container} style={{ background: theme.bg, minHeight: "100vh", padding: 20 }}>
      {loading && <Spinner />}

      {/* ===== FILTER CARD ===== */}
      {/* <div className="card shadow-sm mb-3">
        <div className="card-body py-3">
          <div className="row gx-3 align-items-end">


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
                onChange={selected => setProductId(selected?.value || "")}
                placeholder="Search product..."
                isClearable
                isSearchable
                classNamePrefix="react-select"
              />
            </div>

            
            <div className="col-md-3">
              <label className="form-label mb-1">Process</label>
              <Select
                options={processes}
                value={processes.find(p => p.value === processId) || null}
                onChange={selected => setProcessId(selected?.value || "")}
                placeholder="Search process..."
                isClearable
                isSearchable
                classNamePrefix="react-select"
              />
            </div>

            
            <div className="col-md-1 text-end mt-1">
              <button
                className="btn btn-primary btn-sm px-6"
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

    {/* Process */}
    <div className="col-md-3">
      <label className="form-label text-light small">Process</label>
      <Select
        styles={selectStyles}
        options={processes}
        value={processes.find(p => p.value === processId)}
        onChange={e => setProcessId(e?.value || "")}
        isClearable
      />
    </div>

    {/* Search */}
    <div className="col-md-1">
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

        {/* Toggle icon */}
        {!loading && (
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

            {/* <Chart type="bar" data={chartData} options={options} /> */}
            <div
  style={{
    marginTop: 14,
    background: theme.card,
    borderRadius: 14,
    padding: 14,
    height: 360,
  }}
>
  <Chart type="bar" data={chartData} options={options} />
</div>

          </div>
        )}


      
    </div>
  );
};

export default MonthWiseScrapChart;
