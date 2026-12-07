import React, {
  useEffect,
  useMemo,
  useState,
  useCallback,
  useRef,
} from "react";
import {
  Typography,
  Button,
  TextField,
  Paper,
  CircularProgress,
  IconButton,
  MenuItem,
  Menu,
  Badge,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import { GridFilterListIcon } from "@mui/x-data-grid";

import styles from "./ChildProductionAssigning.module.css";
import api from "../../../Api";
import { useFetch } from "use-http";
import NewTable from "../../../Components/NewTable/NewTable";
import { useSelector, useDispatch } from "react-redux";
import { generateToken } from "../../../Components/GenerateToken";
import Spinner from "../../../Components/loader/Spinner";
import { alertActions } from "../../../store/alert-slice";
import { saveAs } from "file-saver";
import LoadMapReportTable from "./LoadMapReportTable";
import LoadMaDetailColumns from "./LoadMaDetailColumns";
import { motion, AnimatePresence } from "framer-motion";
import RefreshIcon from "@mui/icons-material/Refresh";
import PrintIcon from "@mui/icons-material/Print";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import {
  ArrowBackIosNewOutlined,
  ArrowForwardIosSharp,
} from "@mui/icons-material";
import { modalActions } from "../../../store/modal-Slice";
import UnplannedHeaderPopup from "./PopUp/UnplannedHeaderPopup";
import { unitActions } from "../../../store/unit-slice";
import BacklogPopup from "./PopUp/BacklogPopup";
import loadBacklogTable from "./loadBacklogTable";
import AppToast from "../../../Components/AppToast";

// const PLANT_ID = 1;
const WEEK_DAYS_FULL = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const DETAIL_METRICS = [
  // { key: "booked", rollsKey: "bookedRolls", label: "Booked", color: "#0b5c56" },
  { key: "inQc", rollsKey: "inQcRolls", label: "In QC", color: "#1e293b" },
  { key: "prime", rollsKey: "primeRolls", label: "Prime", color: "#166534" },
  { key: "ncp", rollsKey: "ncpRolls", label: "NCP", color: "#5b21b6" },
  { key: "hold", rollsKey: "holdRolls", label: "QC Hold", color: "#9a3412" },
  { key: "nonPrime", rollsKey: null, label: "Non-Prime", color: "#991b1b" },
  { key: "rewind", rollsKey: "rewindRolls", label: "Rewind", color: "#075985" },
];

const EMPTY_STATS = {
  total: 0,
  planned: 0,
  scheduled: 0,
  assigned: 0,
  booked: 0,
  inQc: 0,
  hold: 0,
  prime: 0,
  ncp: 0,
  nonPrime: 0,
  backlog: 0,
  assignedRolls: 0,
  bookedRolls: 0,
  inQcRolls: 0,
  holdRolls: 0,
  primeRolls: 0,
  ncpRolls: 0,
  rewind: 0,
  rewindRolls: 0,
  hasProduction: false,
};

const SUMMARY_SUM_KEYS = [
  "planned",
  "scheduled",
  "assigned",
  "backlog",
  "booked",
  "inQc",
  "hold",
  "prime",
  "ncp",
  "nonPrime",
  "rewind",
  "assignedRolls",
  "bookedRolls",
  "inQcRolls",
  "holdRolls",
  "primeRolls",
  "ncpRolls",
  "rewindRolls",
];

const cx = (...classes) => classes.filter(Boolean).join(" ");

const formatLocalDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDisplayDate = (key) => {
  if (!key) return "";
  const [y, m, d] = String(key).split("-");
  return `${d}/${m}/${y}`;
};

const parseDateKey = (key) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
};

const formatWeight = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const formatRollsWt = (rolls, weight) =>
  `${rolls || 0} / ${formatWeight(weight)}`;

const calcPct = (num, den) => (den > 0 ? (num / den) * 100 : 0);
const formatPct = (v) => `${Number(v || 0).toFixed(1)}%`;

const addDays = (date, days) => {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + days);
  return next;
};

const getWeekStart = (date) =>
  addDays(
    date,
    -new Date(date.getFullYear(), date.getMonth(), date.getDate()).getDay(),
  );

const formatShortDate = (date) =>
  date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

const aggregateStats = (items) => {
  const acc = { total: 0 };
  SUMMARY_SUM_KEYS.forEach((k) => {
    acc[k] = 0;
  });
  items.forEach((d) => {
    acc.total += (d.weight ?? d.total) || 0;
    SUMMARY_SUM_KEYS.forEach((k) => {
      acc[k] += d[k] || 0;
    });
  });
  return acc;
};

const getTodayRange = () => {
  const today = formatLocalDate(new Date());
  return { fromDate: today, toDate: today };
};

// const getLastThreeDaysRange = () => {
//   const today = new Date();
//   const beforeYesterday = new Date();
//   beforeYesterday.setDate(today.getDate() - 2);

//   return {
//     fromDate: formatLocalDate(beforeYesterday),
//     toDate: formatLocalDate(today),
//   };
// };

const fullScreenSliderVariants = {
  initial: {
    x: "100%",
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    x: "100%",
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: [0.7, 0, 0.84, 0],
    },
  },
};

const backdropVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

const ChildProductionAssigning = () => {
  const activityTittle = useSelector((state) => state.sideBar.activityTittle);
  const selectedUnit = useSelector((state) => state.unitProps.selectedUnit);
  const dispatch = useDispatch();

  const [viewUnitId, setViewUnitId] = useState(null);
  const [userUnits, setUserUnits] = useState([]);
  const [unitMenuAnchor, setUnitMenuAnchor] = useState(null);
  const plantId = viewUnitId || selectedUnit?.unitId;
  const { post, response } = useFetch(api);

  useEffect(() => {
    const loadUserUnits = async () => {
      try {
        const res = await post("/users/getUserUnits", {
          userId: Number(localStorage.getItem("userId")),
        });
        setUserUnits(response.ok && Array.isArray(res) ? res : []);
      } catch (err) {
        setUserUnits([]);
      }
    };
    loadUserUnits();
  }, [post, response]);

  const [activeTab, setActiveTab] = useState(0);
  const [waiting, setWaiting] = useState(false);

  const [statusOptions, setStatusOptions] = useState([]);
  const [prodOptions, setProdOptions] = useState([]);
  const [currentFilters, setCurrentFilters] = useState({});

  const [groupedRows, setGroupedRows] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [newPlanDate, setNewPlanDate] = useState("");

  const [selectedGroup, setSelectedGroup] = useState(null);
  const [drillDownMAs, setDrillDownMAs] = useState([]);
  const [drillLoading, setDrillLoading] = useState(false);
  const [selectedMaRows, setSelectedMaRows] = useState([]);
  const [maPlanDate, setMaPlanDate] = useState("");

  const [viewMode, setViewMode] = useState("week"); // "week" | "month" | "year"
  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [calendarYear, setCalendarYear] = useState(() =>
    new Date().getFullYear(),
  );
  const [dailyWeights, setDailyWeights] = useState([]);
  const [calendarLoading, setCalendarLoading] = useState(false);
  const [calendarStatus, setCalendarStatus] = useState("");
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const isFilterOpen = Boolean(filterAnchorEl);

  const [backlogRows, setBacklogRows] = useState([]);
  const [backlogLoading, setBacklogLoading] = useState(false);

  const [dailyCapacity, setDailyCapacity] = useState(0);

  const isDrawerEditable = Number(selectedGroup?.maStatusId) === 51;

  const handleFilterOpen = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const handleSelectStatus = (statusValue) => {
    setCalendarStatus(statusValue);
    handleFilterClose();
  };

  const monthYear = calendarMonth.getFullYear();
  const monthIndex = calendarMonth.getMonth();
  const monthTitle = calendarMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const yearTitle = String(calendarYear);

  const monthStart = formatLocalDate(new Date(monthYear, monthIndex, 1));
  const monthEnd = formatLocalDate(new Date(monthYear, monthIndex + 1, 0));

  const yearStart = formatLocalDate(new Date(calendarYear, 0, 1));
  const yearEnd = formatLocalDate(new Date(calendarYear, 11, 31));

  const weekEndDate = useMemo(() => addDays(weekStart, 6), [weekStart]);
  const weekTitle = `${formatShortDate(weekStart)} - ${formatShortDate(
    weekEndDate,
  )}, ${weekEndDate.getFullYear()}`;

  const rangeStart =
    viewMode === "week"
      ? formatLocalDate(weekStart)
      : viewMode === "month"
        ? monthStart
        : yearStart;
  const rangeEnd =
    viewMode === "week"
      ? formatLocalDate(weekEndDate)
      : viewMode === "month"
        ? monthEnd
        : yearEnd;

  const periodTitle =
    viewMode === "week"
      ? weekTitle
      : viewMode === "month"
        ? monthTitle
        : yearTitle;
  const periodWord =
    viewMode === "week" ? "week" : viewMode === "month" ? "month" : "year";

  const AlertHandler = useCallback(
    (alertContent, alertType) => {
      dispatch(
        alertActions.showAlertHandler({
          showAlert: true,
          alertMessage: alertContent,
          alertVariant: alertType,
        }),
      );
    },
    [dispatch],
  );

  const getRowKey = (row) =>
    JSON.stringify([
      row.plantId,
      row.productionDate,
      row.product,
      row.gsm,
      row.maStatusId,
    ]);

  const weightReqId = useRef(0);
  const fetchMonthlyWeight = useCallback(async () => {
    if (!plantId) return;
    const reqId = ++weightReqId.current;
    setCalendarLoading(true);
    try {
      const payload = {
        fromDate: rangeStart,
        toDate: rangeEnd,
        plantId: Number(plantId),
        maStatusId: calendarStatus ? Number(calendarStatus) : null,
        random: generateToken(),
      };
      const res = await post(
        "/machineOrder/monthlyProductionWeightSummary",
        payload,
      );
      if (reqId !== weightReqId.current) return;

      const list = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res?.result)
            ? res.result
            : [];
      setDailyWeights(list);
    } catch (err) {
      console.error("Failed to load monthly production weight:", err);
      if (reqId === weightReqId.current) setDailyWeights([]);
    } finally {
      if (reqId === weightReqId.current) setCalendarLoading(false);
    }
  }, [rangeStart, rangeEnd, plantId, calendarStatus, post]);

  useEffect(() => {
    if (plantId) {
      fetchMonthlyWeight();
    }
  }, [plantId, fetchMonthlyWeight]);

  const handleRefreshCalendar = useCallback(async () => {
    weightReqId.current += 1;
    setCalendarStatus("");

    const now = new Date();
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const currentWeekStart = getWeekStart(now);
    setCalendarMonth(currentMonthStart);
    setWeekStart(currentWeekStart);
    setCalendarYear(now.getFullYear());

    setSelectedGroup(null);
    setDrillDownMAs([]);
    setSelectedMaRows([]);
    setSelectedRows([]);
    setMaPlanDate("");
    setNewPlanDate("");

    const curYear = currentMonthStart.getFullYear();
    const curMonthIdx = currentMonthStart.getMonth();
    let startStr;
    let endStr;
    if (viewMode === "week") {
      startStr = formatLocalDate(currentWeekStart);
      endStr = formatLocalDate(addDays(currentWeekStart, 6));
    } else if (viewMode === "month") {
      startStr = formatLocalDate(new Date(curYear, curMonthIdx, 1));
      endStr = formatLocalDate(new Date(curYear, curMonthIdx + 1, 0));
    } else {
      startStr = formatLocalDate(new Date(curYear, 0, 1));
      endStr = formatLocalDate(new Date(curYear, 11, 31));
    }

    setCalendarLoading(true);
    try {
      const payload = {
        fromDate: startStr,
        toDate: endStr,
        plantId: Number(plantId),
        maStatusId: null,
        random: generateToken(),
      };
      const res = await post(
        "/machineOrder/monthlyProductionWeightSummary",
        payload,
      );
      setDailyWeights(Array.isArray(res) ? res : []);
    } catch (err) {
      console.error("Failed to reset monthly production weight:", err);
      setDailyWeights([]);
    } finally {
      setCalendarLoading(false);
    }
  }, [plantId, post, viewMode]);

  const dailyWeightMap = useMemo(() => {
    const map = {};
    dailyWeights.forEach((item) => {
      if (item.productionDate) {
        map[item.productionDate] = {
          total: Number(item?.totalWeightMt || 0),
          planned: Number(item?.plannedWeightMt || 0),
          scheduled: Number(item?.scheduledWeightMt || 0),
          assigned: Number(item?.assignedWeightMt || 0),
          booked: Number(item?.bookedWeightMt || 0),
          inQc: Number(item?.inQcWeightMt || 0),
          hold: Number(item?.inQcHoldWeightMt || 0),
          prime: Number(item?.qcCompletedPrimeWeightMt || 0),
          ncp: Number(item?.qcCompletedNcpWeightMt || 0),
          nonPrime: Number(item?.nonPrimeWeightMt || 0),
          backlog: Number(item?.backlogWeightMt || 0),
          assignedRolls: Number(item?.assignedRolls || 0),
          bookedRolls: Number(item?.bookedRolls || 0),
          inQcRolls: Number(item?.inQcRolls || 0),
          holdRolls: Number(item?.inQcHoldRolls || 0),
          primeRolls: Number(item?.qcCompletedPrimeRolls || 0),
          ncpRolls: Number(item?.qcCompletedNcpRolls || 0),
          rewind: Number(item?.rewindWeightMt || 0),
          rewindRolls: Number(item?.rewindRolls || 0),
          hasProduction: [
            item?.totalWeightMt,
            item?.plannedWeightMt,
            item?.scheduledWeightMt,
            item?.assignedWeightMt,
            item?.bookedWeightMt,
            item?.inQcWeightMt,
            item?.qcCompletedPrimeWeightMt,
            item?.qcCompletedNcpWeightMt,
            item?.nonPrimeWeightMt,
            item?.rewindWeightMt,
            item?.assignedRolls,
            item?.bookedRolls,
          ].some((v) => Number(v || 0) > 0),
        };
      }
    });
    return map;
  }, [dailyWeights]);

  useEffect(() => {
    const fetchOptions = async () => {
      if (!plantId) return;
      try {
        const statusRes = await post("/statusMaster/loadOptionsActive", {
          statusType: "MachineOrderMySQL",
          statusSubTypeList: ["orderOpt"],
          random: generateToken(),
        });
        const productRes = await post("/machineOrder/optionsproducts", {
          plantId: String(plantId),
        });

        setStatusOptions(
          Array.isArray(statusRes)
            ? [...statusRes, { value: "", label: "ALL" }]
            : [{ value: "", label: "ALL" }],
        );
        setProdOptions(
          Array.isArray(productRes)
            ? [{ value: "", label: "All" }, ...productRes]
            : [{ value: "", label: "All" }],
        );
      } catch (err) {
        console.error("Failed to load options:", err);
      }
    };
    fetchOptions();
  }, [plantId, post]);

  const fetchBacklogReport = useCallback(
    async (customFilters = {}) => {
      setBacklogLoading(true);
      try {
        const payload = {
          plantId: Number(plantId),
          fromDate: customFilters.fromDate || null,
          toDate: customFilters.toDate || null,
          product: customFilters.product || null,
          gsm: customFilters.gsm || null,
          random: generateToken(),
        };
        const res = await post("/machineOrder/backlogDetails", {
          date:
            customFilters.toDate ||
            customFilters.fromDate ||
            formatLocalDate(new Date()),
          plantId: Number(plantId),
          random: generateToken(),
        });
        setBacklogRows(Array.isArray(res) ? res : []);
      } catch (err) {
        console.error("Failed to fetch backlog:", err);
        setBacklogRows([]);
        AlertHandler("Failed to load backlog.", "danger");
      } finally {
        setBacklogLoading(false);
      }
    },
    [plantId, post, AlertHandler],
  );

  const fetchGroupedReport = useCallback(
    async (customFilters = {}) => {
      setWaiting(true);
      try {
        const payload = {
          plantId: Number(plantId),
          maStatusId: calendarStatus ? Number(calendarStatus) : null,
          random: generateToken(),
          ...customFilters,
        };

        const res = await post("/machineOrder/listAllReportGrouped", payload);

        setGroupedRows(Array.isArray(res) ? res : []);
        fetchBacklogReport(customFilters);
        setSelectedRows([]);
        setSelectedGroup(null);
        setDrillDownMAs([]);
        setSelectedMaRows([]);
      } catch (err) {
        console.error("Failed to fetch grouped plans:", err);
        setGroupedRows([]);
        AlertHandler("Failed to load production plans.", "danger");
      } finally {
        setWaiting(false);
      }
    },
    [plantId, calendarStatus, post, AlertHandler, fetchBacklogReport],
  );

  const handleSaveUnplannedHeader = async (savedData) => {
    AlertHandler(
      "Selected product and gsm allocated for unplanned successfully!",
      "success",
    );
    dispatch(modalActions.hideModalHandler());
    await fetchMonthlyWeight();
  };

  const handleShowUnplannedPopup = (e, item) => {
    e.stopPropagation();
    dispatch(
      modalActions.showModalHandler({
        selectedData: {
          productionDate: item.dateKey,
          plantId: Number(plantId),
        },
        modalWidth: "50%",
        modalLeft: "25%",
        selectedForm: (
          <UnplannedHeaderPopup
            selectedDate={item.dateKey}
            plantId={plantId}
            onCancel={() => dispatch(modalActions.hideModalHandler())}
            saveDetails={handleSaveUnplannedHeader}
            unplannedQuantity={item?.unplanned}
          />
        ),
        showModal: true,
      }),
    );
  };

  const handleShowBacklogPopup = (e, item) => {
    e.stopPropagation();
    if (item.dateKey > formatLocalDate(new Date())) return;
    dispatch(
      modalActions.showModalHandler({
        selectedData: {
          productionDate: item.dateKey,
          plantId: Number(plantId),
        },
        modalWidth: "75%",
        modalLeft: "12%",
        selectedForm: (
          <BacklogPopup
            selectedDate={item.dateKey}
            plantId={plantId}
            onCancel={() => dispatch(modalActions.hideModalHandler())}
          />
        ),
        showModal: true,
      }),
    );
  };

  const handleNavigateToPlans = () => {
    setActiveTab(1);
    const range = getTodayRange();
    setCurrentFilters(range);
    fetchGroupedReport(range);
  };

  const handleNavigateToCalendar = () => {
    setActiveTab(0);
  };

  const handleDateCardClick = async (item) => {
    if (!item || !item.inResponse) return;
    const clickedDate = item.dateKey;
    const singleDateFilter = {
      fromDate: clickedDate,
      toDate: clickedDate,
      maStatusId: calendarStatus ? Number(calendarStatus) : null,
    };
    setCurrentFilters(singleDateFilter);
    await fetchGroupedReport(singleDateFilter);
    setActiveTab(1);
  };

  const handleRangeCardClick = async (card) => {
    if (!card || !card.hasData) return;
    const rangeFilter = {
      fromDate: card.from,
      toDate: card.to,
      maStatusId: calendarStatus ? Number(calendarStatus) : null,
    };
    setCurrentFilters(rangeFilter);
    await fetchGroupedReport(rangeFilter);
    setActiveTab(1);
  };

  const handleGroupRowClick = async (row) => {
    setSelectedGroup(row);
    setSelectedMaRows([]);
    setMaPlanDate("");
    setDrillLoading(true);

    try {
      const payload = {
        plantId: row.plantId || Number(plantId),
        fromDate: row.productionDate,
        toDate: row.productionDate,
        product: row.product,
        gsm: row.gsm,
        maStatusId: Number(row?.maStatusId),
        type: row.rowType === "Backlog" ? "Backlog" : null,
        random: generateToken(),
      };

      const res = await post("/machineOrder/listAllInitMa", payload);
      setDrillDownMAs(Array.isArray(res) ? res : []);
    } catch (err) {
      console.error("Failed to load MA orders:", err);
      setDrillDownMAs([]);
      AlertHandler("Failed to load detailed MA orders.", "danger");
    } finally {
      setDrillLoading(false);
    }
  };

  const handleToggleMaSelect = (maRow) => {
    if (!isDrawerEditable) {
      AlertHandler(
        "Can't change plan date for a scheduled item. Remove MAs from the scheduled lot in Manage Schedule.",
        "warning",
      );
      return;
    }

    setSelectedMaRows((prev) => {
      const exists = prev.some(
        (m) => m.manufacturingAdviceNo === maRow.manufacturingAdviceNo,
      );
      if (exists) {
        return prev.filter(
          (m) => m.manufacturingAdviceNo !== maRow.manufacturingAdviceNo,
        );
      }
      return [...prev, maRow];
    });
  };

  const handleSelectAllMAs = () => {
    if (!isDrawerEditable || drillDownMAs.length === 0) return;

    setSelectedMaRows((prev) => {
      const allSelected = drillDownMAs.every((row) =>
        prev.some((m) => m.manufacturingAdviceNo === row.manufacturingAdviceNo),
      );
      return allSelected ? [] : [...drillDownMAs];
    });
  };

  const handleUpdateMaPlanDate = async () => {
    if (!isDrawerEditable) return;
    if (selectedMaRows.length === 0) {
      AlertHandler("Please select at least one MA.", "danger");
      return;
    }
    if (!maPlanDate) {
      AlertHandler("Please pick a new production date.", "danger");
      return;
    }

    setWaiting(true);
    try {
      const payload = {
        productionDate: maPlanDate,
        maNos: selectedMaRows.map((m) => m.manufacturingAdviceNo),
      };

      const result = await post("/machineOrder/updateProductionDate", payload);

      if (!response.ok) {
        AlertHandler(
          typeof result === "string" ? result : "Failed to update MA date.",
          "danger",
        );
        return;
      }

      AlertHandler(
        typeof result === "string"
          ? result
          : "Production date updated successfully.",
        "success",
      );
      setSelectedGroup(null);
      setSelectedMaRows([]);
      setMaPlanDate("");

      await fetchGroupedReport(currentFilters);
      await fetchMonthlyWeight();
    } catch (err) {
      console.error("Error updating MA plan:", err);
      AlertHandler("Failed to update MA plan.", "danger");
    } finally {
      setWaiting(false);
    }
  };

  const handleToggleSelect = (row) => {
    const isBacklogRow = row.rowType === "Backlog";
    const hasBacklogSelected = selectedRows.some(
      (r) => r.rowType === "Backlog",
    );
    const hasPlanSelected = selectedRows.some((r) => r.rowType !== "Backlog");
    if (isBacklogRow && hasPlanSelected) {
      AppToast.warn(
        "Plan rows are selected. Clear them to select backlog rows.",
      );
      return;
    }
    if (!isBacklogRow && hasBacklogSelected) {
      AppToast.warn(
        "Backlog rows are selected. Clear them to select plan rows.",
      );
      return;
    }
    // if (isBacklogRow && hasPlanSelected) {
    //   AlertHandler(
    //     "Plan rows are selected. Clear them to select backlog rows.",
    //     "danger",
    //   );
    //   return;
    // }
    // if (!isBacklogRow && hasBacklogSelected) {
    //   AlertHandler(
    //     "Backlog rows are selected. Clear them to select plan rows.",
    //     "danger",
    //   );
    //   return;
    // }
    if (!isBacklogRow && Number(row.maStatusId) !== 51) {
      AlertHandler(
        "Can't change plan date for a scheduled item. Remove MAs from the scheduled lot in manage schedule",
        "warning",
      );
      return;
    }
    const rowKey = getRowKey(row);
    setSelectedRows((prev) => {
      const exists = prev.some((r) => getRowKey(r) === rowKey);
      if (exists) {
        return prev.filter((r) => getRowKey(r) !== rowKey);
      }
      return [...prev, row];
    });
  };

  const handleSelectAll = () => {
    // if (selectedRows.some((r) => r.rowType === "Backlog")) {
    //   AlertHandler(
    //     "Backlog rows are selected. Clear them to select plan rows.",
    //     "danger",
    //   );
    //   return;
    // }
    if (selectedRows.some((r) => r.rowType === "Backlog")) {
      AppToast.warn(
        "Backlog rows are selected. Clear them to select plan rows.",
      );
      return;
    }
    const selectableRows = groupedRows.filter(
      (row) => Number(row.maStatusId) === 51,
    );

    if (selectableRows.length === 0) return;

    setSelectedRows((prev) => {
      const allSelectableChosen = selectableRows.every((row) =>
        prev.some((r) => getRowKey(r) === getRowKey(row)),
      );

      if (allSelectableChosen) {
        return prev.filter(
          (r) => !selectableRows.some((row) => getRowKey(row) === getRowKey(r)),
        );
      }

      const map = {};
      prev.forEach((r) => {
        map[getRowKey(r)] = r;
      });
      selectableRows.forEach((r) => {
        map[getRowKey(r)] = r;
      });

      return Object.values(map);
    });
  };

  const handleSelectAllSmart = () => {
    if (targetSelectRows.length === 0) return;
    if (allTargetSelected) {
      setSelectedRows([]);
      return;
    }
    setSelectedRows([...targetSelectRows]);
  };

  const handleUpdatePlan = async () => {
    if (selectedRows.length === 0) {
      AlertHandler("Please select at least one production group.", "danger");
      return;
    }
    if (!newPlanDate) {
      AlertHandler("Please select the new production date.", "danger");
      return;
    }

    if (selectedRows[0]?.rowType === "Backlog") {
      setWaiting(true);
      try {
        const result = await post("/machineOrder/updateBacklogPlanDate", {
          newDate: newPlanDate,
          plantId: Number(plantId),
          groups: selectedRows.map((r) => ({
            prodDate: r.productionDate,
            product: r.product,
            gsm: r.gsm,
          })),
        });

        if (!response.ok) {
          AppToast.error(
            typeof result === "string"
              ? result
              : "Failed to update backlog plan date.",
          );
          return;
        }

        AppToast.success(
          typeof result === "string"
            ? result
            : "Backlog plan date updated successfully.",
        );

        // if (!response.ok) {
        //   AlertHandler(
        //     typeof result === "string"
        //       ? result
        //       : "Failed to update backlog plan date.",
        //     "danger",
        //   );
        //   return;
        // }

        // AlertHandler(
        //   typeof result === "string"
        //     ? result
        //     : "Backlog plan date updated successfully.",
        //   "success",
        // );
        setSelectedRows([]);
        setNewPlanDate("");
        await fetchBacklogReport(currentFilters);
      } catch (err) {
        console.error("Error updating backlog plan date:", err);
        AppToast.error("Failed to update backlog plan date.");
        // AlertHandler("Failed to update backlog plan date.", "danger");
      } finally {
        setWaiting(false);
      }
      return;
    }

    // if (selectedRows[0]?.rowType === "Backlog") {
    //   setWaiting(true);
    //   try {
    //     const result = await post("/machineOrder/updateBacklogPlanDate", {
    //       newDate: newPlanDate,
    //       plantId: Number(plantId),
    //       groups: selectedRows.map((r) => ({
    //         prodDate: r.productionDate,
    //         product: r.product,
    //         gsm: r.gsm,
    //       })),
    //     });

    //     if (!response.ok) {
    //       AlertHandler(
    //         typeof result === "string"
    //           ? result
    //           : "Failed to update backlog plan date.",
    //         "danger",
    //       );
    //       return;
    //     }

    //     AlertHandler(
    //       typeof result === "string"
    //         ? result
    //         : "Backlog plan date updated successfully.",
    //       "success",
    //     );
    //     setSelectedRows([]);
    //     setNewPlanDate("");
    //     await fetchBacklogReport(currentFilters);
    //   } catch (err) {
    //     console.error("Error updating backlog plan date:", err);
    //     AlertHandler("Failed to update backlog plan date.", "danger");
    //   } finally {
    //     setWaiting(false);
    //   }
    //   return;
    // }

    const selectedGroupsPayload = selectedRows.map((row) => ({
      plantId: row.plantId,
      productionDate: row.productionDate,
      product: row.product,
      gsm: row.gsm,
    }));

    setWaiting(true);
    try {
      const payload = {
        productionDate: newPlanDate,
        selectedGroups: selectedGroupsPayload,
      };

      const result = await post("/machineOrder/updateProductionDate", payload);

      if (!response.ok) {
        const errorMsg =
          typeof result === "string"
            ? result
            : "Failed to update production date.";
        AlertHandler(errorMsg, "danger");
        return;
      }

      AlertHandler("Production plan updated successfully.", "success");
      setSelectedRows([]);
      setNewPlanDate("");

      await fetchGroupedReport(currentFilters);
      await fetchMonthlyWeight();
    } catch (err) {
      console.error("Error updating plan:", err);
      AlertHandler("Failed to update production plan.", "danger");
    } finally {
      setWaiting(false);
    }
  };

  const handleExportExcel = async () => {
    const payload = {
      ...currentFilters,
      plantId: Number(plantId),
      random: generateToken(),
    };

    try {
      const returnObject = await post(
        "/machineOrder/createPlanGroupReportExcel",
        payload,
      );

      if (response.ok && returnObject) {
        const blob = await response.blob();
        const now = new Date();
        const pad = (v) => String(v).padStart(2, "0");
        const fileName = `Plan_Report_${pad(now.getDate())}-${pad(
          now.getMonth() + 1,
        )}-${now.getFullYear()}.xlsx`;

        saveAs(blob, fileName);
      } else {
        AlertHandler("Failed to export Excel report.", "danger");
      }
    } catch (err) {
      console.error("Excel export error:", err);
      AlertHandler("Failed to export Excel report.", "danger");
    }
  };

  const template = {
    fields: [
      {
        title: "From Plan Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: { format: "dd/mm/yy" },
      },
      {
        title: "To Plan Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: { format: "dd/mm/yy" },
      },
      {
        title: "Product",
        type: "select",
        name: "product",
        contains: "select",
        options: prodOptions,
      },
      {
        title: "GSM",
        type: "text",
        name: "gsm",
        contains: "text",
      },
      // {
      //   title: "Status",
      //   type: "select",
      //   name: "maStatusId",
      //   contains: "select",
      //   options: statusOptions,
      // },
    ],
  };

  const onSearchSubmit = async (values) => {
    const cleanValues = {
      ...values,
      maStatusId: values.maStatusId ? Number(values.maStatusId) : null,
    };
    setCurrentFilters(cleanValues);
    await fetchGroupedReport(cleanValues);
  };

  const validateSearch = (values) => {
    const errors = {};
    if (values.fromDate && values.toDate && values.fromDate > values.toDate) {
      errors.toDate = "To Date should be greater than From Date";
    }
    return errors;
  };

  const fetchUnitCapacity = useCallback(
    async (id) => {
      try {
        const res = await post("/unitmaster/getUnitDetails", {
          unitId: Number(id),
        });
        if (res && res.capacity !== undefined) {
          setDailyCapacity(Number(res.capacity));
        } else {
          setDailyCapacity(0);
        }
      } catch (err) {
        console.error("Failed to load unit capacity:", err);
        setDailyCapacity(0);
      }
    },
    [post],
  );

  useEffect(() => {
    if (plantId) {
      fetchUnitCapacity(plantId);
    }
  }, [plantId, fetchUnitCapacity]);

  const buildDayCell = useCallback(
    (date) => {
      const dateKey = formatLocalDate(date);
      const stats = dailyWeightMap[dateKey];
      const s = stats || EMPTY_STATS;
      const unplanned = Math.max(0, dailyCapacity - s.planned);

      return {
        day: date.getDate(),
        weekday: date.getDay(),
        dateKey,
        inResponse: Boolean(stats?.hasProduction),
        weight: s.total,
        planned: s.planned,
        scheduled: s.scheduled,
        unplanned,
        assigned: s.assigned,
        booked: s.booked,
        inQc: s.inQc,
        hold: s.hold,
        prime: s.prime,
        ncp: s.ncp,
        nonPrime: s.nonPrime,
        backlog: s.backlog,
        assignedRolls: s.assignedRolls,
        bookedRolls: s.bookedRolls,
        inQcRolls: s.inQcRolls,
        holdRolls: s.holdRolls,
        primeRolls: s.primeRolls,
        ncpRolls: s.ncpRolls,
        rewind: s.rewind,
        rewindRolls: s.rewindRolls,
      };
    },
    [dailyWeightMap, dailyCapacity],
  );

  const calendarDays = useMemo(() => {
    const firstDay = new Date(monthYear, monthIndex, 1);
    const totalDays = new Date(monthYear, monthIndex + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstDay.getDay(); i += 1) {
      cells.push(null);
    }

    for (let day = 1; day <= totalDays; day += 1) {
      cells.push(buildDayCell(new Date(monthYear, monthIndex, day)));
    }

    while (cells.length % 7 !== 0) {
      cells.push(null);
    }

    return cells;
  }, [monthYear, monthIndex, buildDayCell]);

  const weekDays = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => buildDayCell(addDays(weekStart, i))),
    [weekStart, buildDayCell],
  );

  const weekSummary = useMemo(() => aggregateStats(weekDays), [weekDays]);

  const todayKey = formatLocalDate(new Date());

  const isTodayPlan =
    currentFilters.fromDate === todayKey &&
    currentFilters.toDate === todayKey &&
    !currentFilters.product &&
    !currentFilters.gsm;

  const monthWeeks = useMemo(() => {
    const rows = [];
    for (let i = 0; i < calendarDays.length; i += 7) {
      rows.push(calendarDays.slice(i, i + 7));
    }
    return rows;
  }, [calendarDays]);

  const monthWeekCards = useMemo(
    () =>
      monthWeeks
        .map((week, index) => {
          const days = week.filter(Boolean);
          const dataDays = days.filter((d) => d.inResponse);
          const first = days[0];
          const last = days[days.length - 1];
          return {
            key: `${monthYear}-${monthIndex}-w${index}`,
            index,
            title: `Week ${index + 1}`,
            subtitle: `${formatShortDate(parseDateKey(first.dateKey))}  ${formatShortDate(
              parseDateKey(last.dateKey),
            )}`,
            from: first.dateKey,
            to: last.dateKey,
            stats: aggregateStats(dataDays),
            hasData: dataDays.length > 0,
            isCurrent: days.some((d) => d.dateKey === todayKey),
            currentLabel: "This week",
          };
        })
        .filter((card) => card.hasData),
    [monthWeeks, monthYear, monthIndex, todayKey],
  );

  const monthSummary = useMemo(
    () => aggregateStats(calendarDays.filter((d) => d && d.inResponse)),
    [calendarDays],
  );

  // Year view:

  const yearMonthCards = useMemo(() => {
    const buckets = Array.from({ length: 12 }, () => []);
    Object.entries(dailyWeightMap).forEach(([key, stats]) => {
      const [y, m] = key.split("-").map(Number);
      if (y === calendarYear && m >= 1 && m <= 12 && stats.hasProduction) {
        buckets[m - 1].push(stats);
      }
    });

    const now = new Date();
    return buckets
      .map((items, m) => ({
        key: `${calendarYear}-m${m}`,
        index: m,
        title: new Date(calendarYear, m, 1).toLocaleDateString("en-US", {
          month: "long",
        }),
        subtitle: String(calendarYear),
        from: formatLocalDate(new Date(calendarYear, m, 1)),
        to: formatLocalDate(new Date(calendarYear, m + 1, 0)),
        stats: aggregateStats(items),
        hasData: items.length > 0,
        isCurrent: now.getFullYear() === calendarYear && now.getMonth() === m,
        currentLabel: "This month",
      }))
      .filter((card) => card.hasData);
  }, [dailyWeightMap, calendarYear]);

  const yearSummary = useMemo(
    () =>
      aggregateStats(
        Object.entries(dailyWeightMap)
          .filter(([key]) => Number(key.split("-")[0]) === calendarYear)
          .map(([, stats]) => stats),
      ),
    [dailyWeightMap, calendarYear],
  );

  // Calendar View

  const handleViewModeChange = (mode) => {
    if (mode === viewMode) return;
    const now = new Date();

    let anchor;
    if (viewMode === "week") {
      const nowKey = formatLocalDate(now);
      const todayInWeek =
        nowKey >= formatLocalDate(weekStart) &&
        nowKey <= formatLocalDate(addDays(weekStart, 6));
      anchor = todayInWeek ? now : addDays(weekStart, 3);
    } else if (viewMode === "month") {
      const isCurrentMonth =
        monthYear === now.getFullYear() && monthIndex === now.getMonth();
      anchor = isCurrentMonth ? now : new Date(monthYear, monthIndex, 1);
    } else {
      anchor =
        calendarYear === now.getFullYear() ? now : new Date(calendarYear, 0, 1);
    }

    if (mode === "month") {
      setCalendarMonth(new Date(anchor.getFullYear(), anchor.getMonth(), 1));
    } else if (mode === "week") {
      setWeekStart(getWeekStart(anchor));
    } else {
      setCalendarYear(anchor.getFullYear());
    }
    setViewMode(mode);
  };

  const handlePrev = () => {
    if (viewMode === "week") {
      setWeekStart((prev) => addDays(prev, -7));
    } else if (viewMode === "month") {
      setCalendarMonth(
        (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
      );
    } else {
      setCalendarYear((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (viewMode === "week") {
      setWeekStart((prev) => addDays(prev, 7));
    } else if (viewMode === "month") {
      setCalendarMonth(
        (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
      );
    } else {
      setCalendarYear((prev) => prev + 1);
    }
  };

  const handleGoToday = () => {
    const now = new Date();
    setWeekStart(getWeekStart(now));
    setCalendarMonth(new Date(now.getFullYear(), now.getMonth(), 1));
    setCalendarYear(now.getFullYear());
  };

  const handlePrint = () => {
    window.print();
  };

  const renderDayCard = (item) => {
    const hasWeight = item.inResponse;
    const isToday = item.dateKey === todayKey;
    const [, month, day] = item.dateKey.split("-");

    return (
      <div
        key={item.dateKey}
        className={cx(
          styles.dayCard,
          styles[`dayTone${item.weekday}`],
          isToday && styles.dayCardToday,
        )}
      >
        <div className={styles.dayCardHeader}>
          <span className={styles.dayCardName}>
            {WEEK_DAYS_FULL[item.weekday]}
          </span>
          <span className={styles.dayCardDate}>
            {day}/{month}
          </span>
          {isToday && <span className={styles.dayCardBadge}>Today</span>}
        </div>

        <div className={styles.dayCardBody}>
          {hasWeight ? (
            <>
              <div className={styles.dayCardRows}>
                <div className={cx(styles.statRow, styles.statPlan)}>
                  <span>PLAN</span>
                  <strong>
                    {formatWeight(item.planned)} <small>MT</small>
                  </strong>
                </div>

                <button
                  type="button"
                  className={cx(
                    styles.statRow,
                    styles.statUnplanBtn,
                    item.unplanned <= 0
                      ? styles.statUnplanDone
                      : styles.statUnplanOpen,
                  )}
                  onClick={(e) => handleShowUnplannedPopup(e, item)}
                  title="Click to create unplanned header"
                >
                  <span className={styles.statUnplanLabel}>
                    NOPLAN
                    {item.unplanned > 0 && (
                      <span className={styles.statUnplanPlus}>+</span>
                    )}
                  </span>
                  <strong>
                    {formatWeight(item.unplanned)} <small>MT</small>
                  </strong>
                </button>

                <div className={cx(styles.statRow, styles.statAsgd)}>
                  <span>ASSIGNED</span>
                  <strong>
                    {formatRollsWt(item.assignedRolls, item.assigned)}
                  </strong>
                </div>
              </div>

              <ul className={styles.detailList}>
                {DETAIL_METRICS.map((metric) => {
                  const value = item[metric.key] || 0;
                  const rolls = metric.rollsKey
                    ? item[metric.rollsKey] || 0
                    : null;
                  const isZero = value <= 0 && !rolls;
                  return (
                    <li
                      key={metric.key}
                      style={{ "--tone": metric.color }}
                      className={cx(
                        styles.detailItem,
                        isZero && styles.detailItemMuted,
                      )}
                    >
                      <span className={styles.detailLabel}>
                        <i className={styles.detailDot} />
                        {metric.label}
                      </span>
                      <strong>
                        {rolls !== null
                          ? formatRollsWt(rolls, value)
                          : formatWeight(value)}
                      </strong>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p className={styles.dayCardEmpty}>No production planned</p>
          )}
        </div>

        <div className={styles.dayCardActions}>
          <button
            type="button"
            className={cx(styles.cardBtn, styles.cardBtnPrimary)}
            onClick={() => handleDateCardClick(item)}
            disabled={!item.inResponse}
            title="View production plans for this date"
          >
            View plans
          </button>
          <button
            type="button"
            className={cx(styles.cardBtn, styles.cardBtnGhost)}
            onClick={(e) => handleShowBacklogPopup(e, item)}
            disabled={item.dateKey > todayKey}
            title={
              item.dateKey > todayKey
                ? "Backlog not available for future dates"
                : "View backlog for this date"
            }
          >
            Backlog
            {item.backlog > 0 && (
              <span className={styles.cardBtnCount}>
                {formatWeight(item.backlog)}
              </span>
            )}
          </button>
        </div>
      </div>
    );
  };

  const renderPeriodCard = (card) => {
    const s = card.stats;

    return (
      <div
        key={card.key}
        className={cx(
          styles.dayCard,
          styles[`dayTone${card.index % 7}`],
          card.isCurrent && styles.dayCardToday,
        )}
      >
        <div className={styles.dayCardHeader}>
          <span className={styles.dayCardName}>{card.title}</span>
          <span className={styles.dayCardDate}>{card.subtitle}</span>
          {card.isCurrent && (
            <span className={styles.dayCardBadge}>{card.currentLabel}</span>
          )}
        </div>

        <div className={styles.dayCardBody}>
          <div className={styles.dayCardRows}>
            <div className={cx(styles.statRow, styles.statPlan)}>
              <span>PLAN</span>
              <strong>
                {formatWeight(s.planned)} <small>MT</small>
              </strong>
            </div>

            <div className={cx(styles.statRow, styles.statPlan)}>
              <span>TOTAL</span>
              <strong>
                {formatWeight(s.total)} <small>MT</small>
              </strong>
            </div>

            <div className={cx(styles.statRow, styles.statAsgd)}>
              <span>ASSIGNED</span>
              <strong>{formatRollsWt(s.assignedRolls, s.assigned)}</strong>
            </div>
          </div>

          <ul className={styles.detailList}>
            {DETAIL_METRICS.map((metric) => {
              const value = s[metric.key] || 0;
              const rolls = metric.rollsKey ? s[metric.rollsKey] || 0 : null;
              const isZero = value <= 0 && !rolls;
              return (
                <li
                  key={metric.key}
                  style={{ "--tone": metric.color }}
                  className={cx(
                    styles.detailItem,
                    isZero && styles.detailItemMuted,
                  )}
                >
                  <span className={styles.detailLabel}>
                    <i className={styles.detailDot} />
                    {metric.label}
                  </span>
                  <strong>
                    {rolls !== null
                      ? formatRollsWt(rolls, value)
                      : formatWeight(value)}
                  </strong>
                </li>
              );
            })}
            <li
              style={{ "--tone": "#b91c1c" }}
              className={cx(
                styles.detailItem,
                (s.backlog || 0) <= 0 && styles.detailItemMuted,
              )}
            >
              <span className={styles.detailLabel}>
                <i className={styles.detailDot} />
                Backlog
              </span>
              <strong>{formatWeight(s.backlog)}</strong>
            </li>
          </ul>
        </div>

        <div className={styles.dayCardActions}>
          <button
            type="button"
            className={cx(styles.cardBtn, styles.cardBtnPrimary)}
            onClick={() => handleRangeCardClick(card)}
            title={`View production plans for ${card.title}`}
          >
            View plans
          </button>
        </div>
      </div>
    );
  };

  const renderSummaryCard = (s, title, subTitle) => {
    // Assigned % = Assigned / Total production
    const assignedPct = calcPct(s.assigned, s.total);
    // Prime summary = Prime + NCP (weight and rolls)
    const primeTotalWt = s.prime + s.ncp;
    const primeTotalRolls = s.primeRolls + s.ncpRolls;
    // Prime % = (NCP + Prime) / Assigned
    const primePct = calcPct(primeTotalWt, s.assigned);

    return (
      <div className={cx(styles.dayCard, styles.summaryCardWeek)}>
        <div className={styles.summaryWeekTitle}>{title}</div>
        <div className={styles.summaryWeekTotalRow}>
          <div className={styles.summaryWeekTotal}>
            {formatWeight(s.assigned)}
            <small> MT</small>
          </div>
          <em className={styles.summaryWeekPct}>{formatPct(assignedPct)}</em>
        </div>
        <div className={styles.summaryWeekSub}>{subTitle}</div>

        <ul className={styles.summaryWeekList}>
          <li>
            <span>Planned</span>
            <strong>{formatWeight(s.planned)}</strong>
          </li>

          <li>
            <span>Assigned</span>
            <strong>{formatWeight(s.assigned)}</strong>
          </li>

          <li>
            <span>Backlog</span>
            <strong>{formatWeight(s.backlog)}</strong>
          </li>

          <li>
            <span>Prime</span>
            <strong className={styles.summaryWeekValue}>
              {formatRollsWt(primeTotalRolls, primeTotalWt)}
              <em className={styles.summaryWeekPct}>{formatPct(primePct)}</em>
            </strong>
          </li>

          <li>
            <span>Non Prime</span>
            <strong>{formatWeight(s.nonPrime)}</strong>
          </li>

          <li>
            <span>To Rewind</span>
            <strong>{formatWeight(s.rewind)}</strong>
          </li>
        </ul>
      </div>
    );
  };

  const mergedRows = useMemo(
    () => [
      ...groupedRows.map((r) => ({ ...r, rowType: "Plan" })),
      ...backlogRows.map((b) => ({
        rowType: "Backlog",
        plantId: Number(plantId),
        productionDate: b.prodDate,
        product: b.product,
        gsm: b.gsm,
        noOfSets: b.totalSets,
        weightMt: b.backlogWeight,
        maStatusId: 60,
        consigneeName: b.consigneeName,
        ccMinDate: b.ccMinDate,
        ccMaxDate: b.ccMaxDate,
        ccAvgDate: b.ccAvgDate,
        scheduledDate: b.backlogPlanDate,
      })),
    ],
    [groupedRows, backlogRows, plantId],
  );

  const selectablePlanRows = groupedRows.filter(
    (r) => Number(r.maStatusId) === 51,
  );
  const allPlanRowsSelected =
    selectablePlanRows.length > 0 &&
    selectablePlanRows.every((row) =>
      selectedRows.some((r) => getRowKey(r) === getRowKey(row)),
    );
  const backlogSelectRows = mergedRows.filter((r) => r.rowType === "Backlog");
  const targetSelectRows = selectedRows.some((r) => r.rowType === "Backlog")
    ? backlogSelectRows
    : selectedRows.length > 0
      ? selectablePlanRows
      : selectablePlanRows.length > 0
        ? selectablePlanRows
        : backlogSelectRows;
  const allTargetSelected =
    targetSelectRows.length > 0 &&
    targetSelectRows.every((row) =>
      selectedRows.some((r) => getRowKey(r) === getRowKey(row)),
    );
  const allMaRowsSelected =
    drillDownMAs.length > 0 &&
    drillDownMAs.every((row) =>
      selectedMaRows.some(
        (m) => m.manufacturingAdviceNo === row.manufacturingAdviceNo,
      ),
    );

  const closeSlider = () => {
    setSelectedGroup(null);
    setDrillDownMAs([]);
    setSelectedMaRows([]);
  };

  console.log("selected unit", selectedUnit);

  return (
    <div className={styles.container}>
      {waiting && <Spinner />}

      {/* Section - 1 */}
      {activeTab === 0 && (
        <Paper className={styles.calendarCard} elevation={0}>
          <div className={styles.viewHeader}>
            {/* Left: tab switcher */}
            <div className={styles.tabSwitcher}>
              <div className={cx(styles.tabPill, styles.tabPillActive)}>
                Daily Weight Calendar
              </div>

              <ArrowForwardIosSharp className={styles.tabArrow} />

              <div
                onClick={handleNavigateToPlans}
                className={cx(
                  styles.jumpingTab,
                  styles.tabPill,
                  styles.tabPillIdle,
                )}
                title="Click to switch to Production Plans"
              >
                Production Plans
              </div>
            </div>

            {/* Unit capacity */}
            <div className={styles.capacityBadge}>
              <span
                className={styles.capacityLabel}
                style={{ cursor: "pointer", textDecoration: "underline" }}
                onClick={(e) => setUnitMenuAnchor(e.currentTarget)}
                title="Click to change unit"
              >
                {userUnits.find((u) => String(u.unitId) === String(plantId))
                  ?.unitName || "Unit"}{" "}
                {"\u25BE"}
              </span>
              <span className={styles.capacityLabel}>Capacity</span>
              <Menu
                anchorEl={unitMenuAnchor}
                open={Boolean(unitMenuAnchor)}
                onClose={() => setUnitMenuAnchor(null)}
              >
                {userUnits.map((u) => (
                  <MenuItem
                    key={u.unitId}
                    selected={String(u.unitId) === String(plantId)}
                    onClick={() => {
                      if (String(u.unitId) !== String(plantId)) {
                        setViewUnitId(u.unitId);
                        setDailyWeights([]);
                        setDailyCapacity(0);
                      }
                      setUnitMenuAnchor(null);
                    }}
                  >
                    {u.unitName}
                  </MenuItem>
                ))}
              </Menu>
              <strong className={styles.capacityValue}>
                {dailyCapacity} MT
              </strong>
            </div>

            {/* Center: previous / title / next */}
            <div className={styles.periodNav}>
              <IconButton
                size="small"
                onClick={handlePrev}
                className={styles.iconBtn}
                title={`Previous ${periodWord}`}
                aria-label={`Previous ${periodWord}`}
              >
                <ChevronLeftIcon fontSize="small" color="blue" />
              </IconButton>

              <div className={styles.periodTitle}>{periodTitle}</div>

              <IconButton
                size="small"
                onClick={handleNext}
                className={styles.iconBtn}
                title={`Next ${periodWord}`}
                aria-label={`Next ${periodWord}`}
              >
                <ChevronRightIcon fontSize="small" color="blue" />
              </IconButton>
            </div>

            {/* Right: view toggle + calendar controls */}
            <div className={styles.headerControls}>
              <div
                className={styles.viewToggle}
                role="group"
                aria-label="Calendar view"
              >
                <button
                  type="button"
                  className={cx(
                    styles.viewToggleBtn,
                    viewMode === "week" && styles.viewToggleBtnActive,
                  )}
                  onClick={() => handleViewModeChange("week")}
                  aria-pressed={viewMode === "week"}
                >
                  Week
                </button>
                <button
                  type="button"
                  className={cx(
                    styles.viewToggleBtn,
                    viewMode === "month" && styles.viewToggleBtnActive,
                  )}
                  onClick={() => handleViewModeChange("month")}
                  aria-pressed={viewMode === "month"}
                >
                  Month
                </button>
                <button
                  type="button"
                  className={cx(
                    styles.viewToggleBtn,
                    viewMode === "year" && styles.viewToggleBtnActive,
                  )}
                  onClick={() => handleViewModeChange("year")}
                  aria-pressed={viewMode === "year"}
                >
                  Year
                </button>
              </div>

              {/* Today button */}
              <IconButton
                size="small"
                title="Go to Today"
                onClick={handleGoToday}
                className={cx(styles.iconBtn, styles.iconBtnToday)}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="3"
                    y="4"
                    width="18"
                    height="17"
                    rx="3"
                    stroke="#0284c7"
                    strokeWidth="2"
                  />
                  <line
                    x1="3"
                    y1="9"
                    x2="21"
                    y2="9"
                    stroke="#0284c7"
                    strokeWidth="2"
                  />
                  <line
                    x1="8"
                    y1="2"
                    x2="8"
                    y2="5"
                    stroke="#0284c7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="16"
                    y1="2"
                    x2="16"
                    y2="5"
                    stroke="#0284c7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <text
                    x="12"
                    y="17"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    fill="#0284c7"
                    fontFamily="sans-serif"
                  >
                    {new Date().getDate()}
                  </text>
                </svg>
              </IconButton>

              {/* Filter */}
              <IconButton
                size="small"
                onClick={handleFilterOpen}
                className={cx(
                  styles.iconBtn,
                  Boolean(calendarStatus) && styles.iconBtnActive,
                )}
              >
                <Badge
                  color="secondary"
                  variant="dot"
                  invisible={!calendarStatus}
                  className={styles.dotBadge}
                >
                  <GridFilterListIcon fontSize="small" />
                </Badge>
              </IconButton>

              <Menu
                anchorEl={filterAnchorEl}
                open={isFilterOpen}
                onClose={handleFilterClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
              >
                <MenuItem
                  selected={calendarStatus === ""}
                  onClick={() => handleSelectStatus("")}
                >
                  <strong>ALL</strong> &nbsp;(Planned & Scheduled)
                </MenuItem>
                <MenuItem
                  selected={calendarStatus === "51"}
                  onClick={() => handleSelectStatus("51")}
                >
                  Planned
                </MenuItem>
                <MenuItem
                  selected={calendarStatus === "52"}
                  onClick={() => handleSelectStatus("52")}
                >
                  Scheduled
                </MenuItem>
              </Menu>

              <IconButton
                size="small"
                title="Print"
                aria-label="Print"
                onClick={handlePrint}
                className={cx(styles.iconBtn, styles.iconBtnPrint)}
              >
                <PrintIcon fontSize="small" />
              </IconButton>

              <IconButton
                size="small"
                onClick={handleRefreshCalendar}
                disabled={calendarLoading}
                className={cx(styles.iconBtn, styles.iconBtnRefresh)}
              >
                <RefreshIcon
                  fontSize="small"
                  className={cx(
                    styles.refreshIcon,
                    calendarLoading && styles.refreshIconSpin,
                  )}
                />
              </IconButton>
            </div>
          </div>

          {/* Week view: 7 day cards + week summary */}
          {viewMode === "week" && (
            <div className={styles.weekGrid}>
              {weekDays.map((item) => renderDayCard(item))}

              {renderSummaryCard(weekSummary, "Week summary", "Total assigned")}
            </div>
          )}

          {/* Month view: week cards (only weeks with data) + month summary */}
          {viewMode === "month" && (
            <div className={styles.weekGrid}>
              {monthWeekCards.map((card) => renderPeriodCard(card))}

              {monthWeekCards.length > 0 &&
                renderSummaryCard(
                  monthSummary,
                  "Month summary",
                  "Total assigned",
                )}

              {monthWeekCards.length === 0 && !calendarLoading && (
                <div className={styles.calendarEmptyState}>
                  No production data for this month
                </div>
              )}
            </div>
          )}

          {/* Year view: month cards (only months with data) + year summary */}
          {viewMode === "year" && (
            <div className={styles.weekGrid}>
              {yearMonthCards.map((card) => renderPeriodCard(card))}

              {yearMonthCards.length > 0 &&
                renderSummaryCard(
                  yearSummary,
                  "Year summary",
                  "Total assigned",
                )}

              {yearMonthCards.length === 0 && !calendarLoading && (
                <div className={styles.calendarEmptyState}>
                  No production data for this year
                </div>
              )}
            </div>
          )}

          {calendarLoading && (
            <div className={styles.calendarLoading}>
              <CircularProgress size={18} />
              <span>
                {viewMode === "week"
                  ? "Loading weekly weights..."
                  : viewMode === "month"
                    ? "Loading monthly weights..."
                    : "Loading yearly weights..."}
              </span>
            </div>
          )}
        </Paper>
      )}

      {/* Section - 2 */}
      {activeTab === 1 && (
        <Paper className={styles.calendarCard} elevation={0}>
          <div className={styles.viewHeader}>
            {/* Left: tab switcher */}
            <div className={styles.tabSwitcher}>
              <div
                onClick={handleNavigateToCalendar}
                className={cx(
                  styles.jumpingTab,
                  styles.tabPill,
                  styles.tabPillIdle,
                )}
                title="Click to switch to Daily Weight Calendar"
              >
                Daily Weight Calendar
              </div>

              <ArrowBackIosNewOutlined className={styles.tabArrow} />

              <div className={cx(styles.tabPill, styles.tabPillActive)}>
                Production Plans
              </div>
            </div>

            {/* Center: date range subtitle */}
            <div className={styles.plansSubtitle}>
              {currentFilters.fromDate && currentFilters.toDate
                ? currentFilters.fromDate === currentFilters.toDate
                  ? `Plans for ${formatDisplayDate(currentFilters.fromDate)}`
                  : `Plans from ${formatDisplayDate(currentFilters.fromDate)} to ${formatDisplayDate(currentFilters.toDate)}`
                : "Production plans"}
            </div>

            {/* Right: toolbar */}
            <div className={styles.plansToolbar}>
              <TextField
                type="date"
                label="Schedule Date"
                size="small"
                value={newPlanDate}
                onChange={(e) => setNewPlanDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                className={styles.planDateField}
              />

              <Button
                variant="contained"
                size="small"
                onClick={handleUpdatePlan}
                disabled={waiting || selectedRows.length === 0 || !newPlanDate}
                className={cx(styles.toolbarBtn, styles.toolbarBtnPrimary)}
                startIcon={
                  <Badge
                    badgeContent={selectedRows.length}
                    color="error"
                    invisible={selectedRows.length === 0}
                    className={styles.countBadge}
                  >
                    <EventAvailableIcon fontSize="small" />
                  </Badge>
                }
              >
                Update
              </Button>

              <Button
                variant="outlined"
                size="small"
                onClick={handleSelectAllSmart}
                disabled={waiting || targetSelectRows.length === 0}
                className={cx(styles.toolbarBtn, styles.toolbarBtnOutline)}
                startIcon={
                  allTargetSelected ? (
                    <CheckBoxIcon fontSize="small" />
                  ) : (
                    <CheckBoxOutlineBlankIcon fontSize="small" />
                  )
                }
              >
                {allTargetSelected ? "Deselect All" : "Select All"}
              </Button>

              <Button
                variant="outlined"
                size="small"
                onClick={() => setSelectedRows([])}
                disabled={waiting || selectedRows.length === 0}
                className={cx(
                  styles.toolbarBtn,
                  styles.toolbarBtnOutline,
                  selectedRows.length > 0
                    ? styles.toolbarBtnDanger
                    : styles.toolbarBtnMuted,
                )}
                startIcon={<ClearAllIcon fontSize="small" />}
              >
                Clear
              </Button>
            </div>
          </div>

          {/* Table */}
          <div className={styles.planTable}>
            <NewTable
              title={isTodayPlan ? "Today's plan" : "Production Plans"}
              customTitle={true}
              compactSNo
              cols={LoadMapReportTable(
                selectedRows,
                handleToggleSelect,
                handleGroupRowClick,
                selectedGroup ? getRowKey(selectedGroup) : null,
              )}
              data={mergedRows}
              rowStyle={(r) =>
                r.rowType === "Backlog"
                  ? { backgroundColor: "rgba(220, 38, 38, 0.1)" }
                  : undefined
              }
              striped
              rows={20}
              showPlusCircle={false}
              template={template}
              validate={validateSearch}
              onSubmit={onSearchSubmit}
              buttonName="Search"
              showExcelIcon={true}
              handleExcelIcon={handleExportExcel}
            />
          </div>

          {/* Backlog table */}
          {/* <div className={styles.planTable} style={{ marginTop: 16 }}>
            {backlogLoading ? (
              <div className={styles.sliderLoading}>
                <CircularProgress size={24} />
                <span className={styles.sliderLoadingText}>
                  Loading backlog...
                </span>
              </div>
            ) : (
              <NewTable
                title="Backlogs"
                customTitle={true}
                cols={loadBacklogTable()}
                data={backlogRows}
                striped
                rows={10}
                showPlusCircle={false}
                showExcelIcon={false}
              />
            )}
          </div> */}

          {/* Full screen slider */}
          <AnimatePresence>
            {Boolean(selectedGroup) && (
              <div className={styles.sliderRoot}>
                {/* Backdrop */}
                <motion.div
                  variants={backdropVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  onClick={closeSlider}
                  className={styles.sliderBackdrop}
                />

                {/* Slide-in container */}
                <motion.div
                  variants={fullScreenSliderVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className={styles.sliderPanel}
                >
                  {/* Header bar */}
                  <div
                    className={styles.sliderHeader}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "4px 12px",
                      minHeight: 0,
                    }}
                  >
                    {/* <IconButton
                      size="small"
                      title="Back"
                      onClick={closeSlider}
                      className={styles.iconBtn}
                    >
                      <ArrowBackIosNewOutlined fontSize="small" />
                    </IconButton> */}

                    <Typography
                      variant="subtitle1"
                      className={styles.sliderTitle}
                      style={{ margin: 0, fontWeight: 700 }}
                    >
                      MA Order Breakdown
                    </Typography>

                    <Typography
                      variant="body2"
                      color="textSecondary"
                      className={styles.sliderSubtitle}
                      style={{ margin: 0, flex: 1 }}
                    >
                      {selectedGroup?.product} | {selectedGroup?.gsm} GSM | Plan
                      Date: {formatDisplayDate(selectedGroup?.productionDate)}
                    </Typography>

                    <IconButton
                      size="small"
                      title="Close"
                      onClick={closeSlider}
                      style={{
                        color: "#ffffff",
                        backgroundColor: "#d32f2f",
                        borderRadius: 999,
                        padding: 4,
                      }}
                    >
                      <CloseIcon style={{ fontSize: 22 }} />
                    </IconButton>
                  </div>
                  {/* <div className={styles.sliderHeader}>
                    <div>
                      <Typography variant="h5" className={styles.sliderTitle}>
                        MA Order Breakdown
                      </Typography>
                      <Typography
                        variant="body2"
                        color="textSecondary"
                        className={styles.sliderSubtitle}
                      >
                        {selectedGroup?.product} | {selectedGroup?.gsm} GSM |
                        Plan Date: {selectedGroup?.productionDate}
                      </Typography>
                    </div>

                    <div className={styles.sliderActions}>
                      <TextField
                        type="date"
                        label="Schedule Date"
                        size="small"
                        disabled={!isDrawerEditable}
                        value={maPlanDate}
                        onChange={(e) => setMaPlanDate(e.target.value)}
                        InputLabelProps={{ shrink: true }}
                        className={cx(
                          styles.sliderDateField,
                          !isDrawerEditable && styles.sliderDateFieldDisabled,
                        )}
                      />

                      <Button
                        variant="contained"
                        size="small"
                        onClick={handleUpdateMaPlanDate}
                        disabled={
                          !isDrawerEditable ||
                          waiting ||
                          selectedMaRows.length === 0 ||
                          !maPlanDate
                        }
                        className={cx(
                          styles.sliderBtn,
                          styles.toolbarBtnPrimary,
                        )}
                        startIcon={
                          <Badge
                            badgeContent={selectedMaRows.length}
                            color="error"
                            invisible={selectedMaRows.length === 0}
                            className={styles.countBadge}
                          >
                            <EventAvailableIcon fontSize="small" />
                          </Badge>
                        }
                      >
                        Update
                      </Button>

                      <Button
                        variant="outlined"
                        size="small"
                        onClick={handleSelectAllMAs}
                        disabled={
                          !isDrawerEditable || drillDownMAs.length === 0
                        }
                        className={cx(
                          styles.sliderBtn,
                          styles.toolbarBtnOutline,
                        )}
                        startIcon={
                          allMaRowsSelected ? (
                            <CheckBoxIcon fontSize="small" color="blue" />
                          ) : (
                            <CheckBoxOutlineBlankIcon
                              fontSize="small"
                              color="blue"
                            />
                          )
                        }
                      >
                        {allMaRowsSelected ? "Deselect" : "Select"}
                      </Button>

                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => setSelectedMaRows([])}
                        disabled={
                          !isDrawerEditable || selectedMaRows.length === 0
                        }
                        className={cx(
                          styles.sliderBtn,
                          styles.toolbarBtnOutline,
                          selectedMaRows.length > 0
                            ? styles.toolbarBtnDanger
                            : styles.toolbarBtnMuted,
                        )}
                        startIcon={<ClearAllIcon fontSize="small" />}
                      >
                        Clear
                      </Button>

                      <IconButton
                        size="small"
                        title="Close Breakdown"
                        onClick={closeSlider}
                        className={cx(styles.iconBtn, styles.sliderCloseBtn)}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </div>
                  </div> */}

                  {/* Table body */}
                  <div className={styles.sliderBody}>
                    {drillLoading ? (
                      <div className={styles.sliderLoading}>
                        <CircularProgress size={28} />
                        <span className={styles.sliderLoadingText}>
                          Loading MA orders...
                        </span>
                      </div>
                    ) : drillDownMAs.length === 0 ? (
                      <Typography
                        variant="body1"
                        color="textSecondary"
                        className={styles.sliderEmpty}
                      >
                        No MA orders found for this group.
                      </Typography>
                    ) : (
                      <div className={styles.hideDrillTableTitle}>
                        <NewTable
                          cols={LoadMaDetailColumns(
                            selectedMaRows,
                            handleToggleMaSelect,
                            handleSelectAllMAs,
                            drillDownMAs,
                            isDrawerEditable,
                          )}
                          data={drillDownMAs}
                          compactSNo
                          striped
                          rows={15}
                          showPlusCircle={false}
                          showExcelIcon={false}
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </Paper>
      )}
    </div>
  );
};

export default ChildProductionAssigning;
