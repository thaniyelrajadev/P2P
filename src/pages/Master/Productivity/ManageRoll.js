import React, { useState, useEffect } from "react";
import classes from "./Manageroll.module.css";
import { useSelector } from "react-redux";
import Barcode from "react-barcode"; // Imported for barcode generation
import { FaDownload, FaPrint } from "react-icons/fa"; // Imported for download/print icons

// SVG Icons
const FiPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
const FiX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const FiFileText = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
);
const FiEye = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
);
const FiEyeOff = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
);
const FiEdit = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
);
const FiTrash2 = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
);
const FiSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);
const FiCheckCircle = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);
const FiFilter = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
);
const ManageRoll = () => {
  const activityId = useSelector((state) => state.sideBar.activityId);

  // Updated initial records: renamed to cWeight / aWeight, added deckleWidth
  const [data, setData] = useState([
    { rollNo: "202607001", date: "2026-07-04", time: "08:00", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1200, aWeight: 1185, deckleWidth: 100, status: "Active", rejectType: "", remarks: "", mixLengths: [] },
    { rollNo: "202607002", date: "2026-07-04", time: "08:15", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1250, aWeight: 1220, deckleWidth: 120, status: "Active", rejectType: "", remarks: "", mixLengths: [] },
    { rollNo: "202607003", date: "2026-07-04", time: "09:00", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1180, aWeight: 1160, deckleWidth: 110, status: "Rejected", rejectType: "GSM Variation", remarks: "Defect observed across core edges", mixLengths: [] },
  ]);

  const [assignedMaRecords, setAssignedMaRecords] = useState([
    { id: 1, rollNo: "202607001", maNumber: "MA001", balanceSets: "5", gsm: "80", currentSet: "1", speed: "450", theoreticalDraw: "12", shift: "A" }
  ]);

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
    maNumber: "MA001",
    balanceSets: "10",
    gsm: "120",
    currentSet: "",
    speed: "",
    theoreticalDraw: "",
    shift: "A",
  };

  // ==== Mix Lengths (Create Roll) - initial state ====
  const initialMixLengthForm = {
    startLength: "",
    endLength: "",
    remarks: "",
  };

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("production"); // production | assignMA | rejectMode | barcodeView
  const [selectedRoll, setSelectedRoll] = useState(null);
  const [showMaForm, setShowMaForm] = useState(true);
  const [selectedMaId, setSelectedMaId] = useState(null);

  const [productionFormData, setProductionFormData] = useState(initialProductionForm);
  const [maFormData, setMaFormData] = useState(initialMaForm);
  const [showFilterPopup, setShowFilterPopup] = useState(false);
  const [rejectType, setRejectType] = useState("");
  const [rejectRemarks, setRejectRemarks] = useState("");

  // Roll No search
  const [searchTerm, setSearchTerm] = useState("");

  // Filters used on the Manage Roll (S5) screen
  const [filterShift, setFilterShift] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterDateFrom, setFilterDateFrom] = useState("");
  const [filterDateTo, setFilterDateTo] = useState("");

  // "Manage Roll" is now treated as the fallback screen: any activityId that
  // isn't Create Roll (224), Assign MA (227), or QC Roll (228) is Manage Roll.
  // This avoids depending on guessing the exact numeric id for the Manage menu.
  const isCreateRollScreen = Number(activityId) === 224;
  const isAssignMaScreen = Number(activityId) === 227;
  const isQcRollScreen = Number(activityId) === 228;
  const isManageRollScreen = !isCreateRollScreen && !isAssignMaScreen && !isQcRollScreen;

  // Holds info of the roll that was just created/updated, used by the barcode/print view
  const [savedRollInfo, setSavedRollInfo] = useState(null);

  // ==== Mix Lengths (Create Roll) - state ====
  const [mixLengthFormData, setMixLengthFormData] = useState(initialMixLengthForm);
  const [mixLengthsList, setMixLengthsList] = useState([]);
  const [editingMixLengthId, setEditingMixLengthId] = useState(null);

  useEffect(() => {
    setIsPanelOpen(false);
    setDrawerMode("production");
    setSelectedRoll(null);
    setSavedRollInfo(null);
    setShowMaForm(true);
    setSelectedMaId(null);
    setSearchTerm("");
    setFilterShift("All");
    setFilterStatus("All");
    setFilterDateFrom("");
    setFilterDateTo("");
    setShowFilterPopup(false);
    setMixLengthsList([]);
    setMixLengthFormData(initialMixLengthForm);
    setEditingMixLengthId(null);
  }, [activityId]);

  const handleInputChange = (e, type) => {
    const { name, value } = e.target;
    if (type === "prod") {
      setProductionFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleOpenAddForm = () => {
    setProductionFormData(initialProductionForm);
    setSelectedRoll(null);
    setSavedRollInfo(null);
    setDrawerMode("production");
    setMixLengthsList([]);
    setMixLengthFormData(initialMixLengthForm);
    setEditingMixLengthId(null);
    setIsPanelOpen(true);
  };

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
      // Load previously saved mix lengths (if any) for this roll into edit mode
      setMixLengthsList(item.mixLengths || []);
      setMixLengthFormData(initialMixLengthForm);
      setEditingMixLengthId(null);
      setDrawerMode("production");
    }
    setIsPanelOpen(true);
  };

  const handleAssignMaClick = (e, item) => {
    e.stopPropagation();
    if (item.status === "Rejected") return;

    setSelectedRoll(item.rollNo);
    setMaFormData(initialMaForm);
    setSelectedMaId(null);
    setDrawerMode("assignMA");
    setShowMaForm(true);
    setIsPanelOpen(true);
  };

  const handleRejectClick = (e, item) => {
    e.stopPropagation();
    setSelectedRoll(item.rollNo);
    setRejectType(item.rejectType || "GSM Variation");
    setRejectRemarks(item.remarks || "");
    setDrawerMode("rejectMode");
    setIsPanelOpen(true);
  };

  const handleRejectSubmit = (e) => {
    e.preventDefault();
    setData((prev) =>
      prev.map((row) =>
        row.rollNo === selectedRoll
          ? { ...row, status: "Rejected", rejectType: rejectType, remarks: rejectRemarks }
          : row
      )
    );
    setIsPanelOpen(false);
    setSelectedRoll(null);
  };

  const handlePrimeOkClick = (e, item) => {
    e.stopPropagation();
    setData((prev) =>
      prev.map((row) =>
        row.rollNo === item.rollNo
          ? { ...row, status: "Prime OK", rejectType: "", remarks: "" }
          : row
      )
    );
  };

  const handleEditMaRow = (rec) => {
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

  const generateNextRollNo = (dateStr) => {
    const selectedDate = new Date(dateStr);
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
    const prefix = `${year}${month}`;

    const currentMonthRolls = data
      .map((item) => item.rollNo)
      .filter((roll) => roll.startsWith(prefix));

    let nextSequence = 1;
    if (currentMonthRolls.length > 0) {
      const sequences = currentMonthRolls.map((roll) => parseInt(roll.substring(6), 10));
      nextSequence = Math.max(...sequences) + 1;
    }
    const paddedSequence = String(nextSequence).padStart(3, "0");
    return `${prefix}${paddedSequence}`;
  };

  // ==== Mix Lengths (Create Roll) - handlers ====
  const handleMixLengthInputChange = (e) => {
    const { name, value } = e.target;
    setMixLengthFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddMixLength = () => {
    const { startLength, endLength, remarks } = mixLengthFormData;
    if (startLength === "" || endLength === "") return;

    const start = Number(startLength);
    const end = Number(endLength);
    const length = end - start;

    if (editingMixLengthId) {
      // Update existing entry
      setMixLengthsList((prev) =>
        prev.map((row) =>
          row.id === editingMixLengthId
            ? { ...row, startLength: start, endLength: end, length: length, remarks: remarks || "" }
            : row
        )
      );
      setEditingMixLengthId(null);
    } else {
      // Add new entry
      const newEntry = {
        id: Date.now(),
        startLength: start,
        endLength: end,
        length: length,
        remarks: remarks || "",
      };
      setMixLengthsList((prev) => [...prev, newEntry]);
    }

    setMixLengthFormData(initialMixLengthForm);
  };

  const handleEditMixLengthRow = (row) => {
    setMixLengthFormData({
      startLength: row.startLength,
      endLength: row.endLength,
      remarks: row.remarks,
    });
    setEditingMixLengthId(row.id);
  };

  const handleCancelEditMixLength = () => {
    setEditingMixLengthId(null);
    setMixLengthFormData(initialMixLengthForm);
  };

  const handleDeleteMixLength = (id) => {
    setMixLengthsList((prev) => prev.filter((row) => row.id !== id));
    if (editingMixLengthId === id) {
      setEditingMixLengthId(null);
      setMixLengthFormData(initialMixLengthForm);
    }
  };

  const handleProductionSubmit = (e) => {
    e.preventDefault();

    if (selectedRoll) {
      // Editing an existing roll - roll no stays fixed
      setData((prev) =>
        prev.map((item) =>
          item.rollNo === selectedRoll ? { ...item, ...productionFormData, rollNo: selectedRoll, mixLengths: mixLengthsList } : item
        )
      );
      setSavedRollInfo({ rollNo: selectedRoll, qty: productionFormData.aWeight });
      setDrawerMode("barcodeView");
    } else {
      // Creating a new roll - use manually entered Roll No if provided, else auto-generate
      const generatedRollNo =
        productionFormData.rollNo && productionFormData.rollNo.trim() !== ""
          ? productionFormData.rollNo.trim()
          : generateNextRollNo(productionFormData.date);

      const now = new Date();
      const currentTime = now.toTimeString().split(" ")[0].substring(0, 5);

      const newRecord = {
        time: currentTime,
        status: "Active",
        rejectType: "",
        remarks: "",
        ...productionFormData,
        rollNo: generatedRollNo,
        mixLengths: mixLengthsList,
      };

      setData((prev) => [newRecord, ...prev]);
      setSavedRollInfo({ rollNo: generatedRollNo, qty: productionFormData.aWeight });
      setDrawerMode("barcodeView");
    }
  };

  const handleMaSubmit = (e) => {
    e.preventDefault();
    if (selectedMaId) {
      setAssignedMaRecords((prev) => prev.map((rec) => rec.id === selectedMaId ? { ...rec, ...maFormData } : rec));
      setSelectedMaId(null);
    } else {
      const newMaEntry = {
        id: Date.now(),
        rollNo: selectedRoll,
        ...maFormData
      };
      setAssignedMaRecords((prev) => [...prev, newMaEntry]);
    }
    setMaFormData(initialMaForm);
  };

  // Payload string generator for Main Jumbo Table matching BookChildReel architecture
  const generateJumboBarcodeValue = (item) => {
    return `Roll:${item.rollNo}|Dt:${item.date}|Tm:${item.time}|Sf:${item.shift}|ST:${item.startTime}|ET:${item.endTime}|CWt:${item.cWeight}|AWt:${item.aWeight}|Dk:${item.deckleWidth}`;
  };

  // Base canvas converter function to save barcode graphics locally
  const downloadJumboBarcode = (e, rollNo) => {
    e.stopPropagation();
    const svgElement = document.getElementById(`barcode-jumbo-${rollNo}`);
    if (!svgElement) return;

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const URL = window.URL || window.webkitURL || window;
    const blobURL = URL.createObjectURL(svgBlob);

    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0);

      const png = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = png;
      downloadLink.download = `Barcode_Jumbo_Roll_${rollNo}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };
    image.src = blobURL;
  };

  // Sticker-format print: line 1 = Roll No, line 2 = Qty, then the barcode, printed as-is
  const handlePrintBarcodeSticker = (e, rollNo, qty, svgElementId) => {
    if (e) e.stopPropagation();
    const svgElement = document.getElementById(svgElementId);
    if (!svgElement) return;

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const printWindow = window.open("", "_blank", "width=420,height=380");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Print Barcode Sticker - ${rollNo}</title>
          <style>
            @page { size: auto; margin: 4mm; }
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin: 0; padding: 12px; display:flex; align-items:center; justify-content:center; }
            .sticker { border: 1px dashed #333; padding: 10px 14px; width: 260px; text-align: center; }
            .sticker .roll-no { font-size: 20px; font-weight: 700; letter-spacing: 1px; margin-bottom: 4px; }
            .sticker .qty { font-size: 13px; font-weight: 600; color: #333; margin-bottom: 8px; }
            .sticker svg { width: 100%; height: auto; }
          </style>
        </head>
        <body>
          <div class="sticker">
            <div class="roll-no">${rollNo}</div>
            <div class="qty">Qty: ${qty !== undefined && qty !== "" ? qty : "-"}</div>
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

  const handleCloseBarcodeView = () => {
    setIsPanelOpen(false);
    setDrawerMode("production");
    setSelectedRoll(null);
    setSavedRollInfo(null);
  };

  const currentRollMaRecords = assignedMaRecords.filter(rec => rec.rollNo === selectedRoll);

  const filteredData = data.filter((item) => {
    const matchesSearch = item.rollNo.toLowerCase().includes(searchTerm.trim().toLowerCase());
    const matchesShift = filterShift === "All" || item.shift === filterShift;
    const matchesStatus = filterStatus === "All" || item.status === filterStatus;
    const matchesDateFrom = !filterDateFrom || item.date >= filterDateFrom;
    const matchesDateTo = !filterDateTo || item.date <= filterDateTo;
    return matchesSearch && matchesShift && matchesStatus && matchesDateFrom && matchesDateTo;
  });

  return (
    <div className={classes['jumbo-dashboard']}>

      {/* Master View Layout Table */}
      <div className={`${classes['master-panel']} ${isPanelOpen ? classes['panel-split'] : classes['panel-full']}`}>
        <div className={classes['panel-header']}>
          <div>
            <h2>
              {isCreateRollScreen
                ? "Create Roll"
                : isAssignMaScreen
                  ? "Assign MA To Roll"
                  : isQcRollScreen
                    ? "QC Roll"
                    : "View Roll"}
            </h2>
            <p className={classes.subtitle}>Total Records: {filteredData.length}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Roll No search box */}
            <div className={classes['search-box']}>
              <FiSearch />
              <input
                type="text"
                placeholder="Search Roll No..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Manage Roll screen: filter icon toggles a mini popup with the filter fields */}
            {isManageRollScreen && (
              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  className={classes['btn-action']}
                  title="Filters"
                  onClick={() => setShowFilterPopup((prev) => !prev)}
                  style={{
                    height: '38px',
                    borderColor: (filterShift !== "All" || filterStatus !== "All" || filterDateFrom || filterDateTo) ? '#0d6efd' : undefined,
                    color: (filterShift !== "All" || filterStatus !== "All" || filterDateFrom || filterDateTo) ? '#0d6efd' : undefined,
                  }}
                >
                  <FiFilter /> Filters
                </button>

                {showFilterPopup && (
                  <>
                    <div
                      style={{ position: 'fixed', inset: 0, zIndex: 19 }}
                      onClick={() => setShowFilterPopup(false)}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: 'calc(100% + 8px)',
                        right: 0,
                        background: '#fff',
                        border: '1px solid #e9ecef',
                        borderRadius: '8px',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                        padding: '16px',
                        width: '280px',
                        zIndex: 20,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                      }}
                    >
                      <div className={classes['form-group']}>
                        <label>Shift</label>
                        <select value={filterShift} onChange={(e) => setFilterShift(e.target.value)}>
                          <option value="All">All Shifts</option>
                          <option value="A">Shift A</option>
                          <option value="B">Shift B</option>
                          <option value="C">Shift C</option>
                        </select>
                      </div>
                      <div className={classes['form-group']}>
                        <label>Status</label>
                        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                          <option value="All">All Statuses</option>
                          <option value="Active">Active</option>
                          <option value="Prime OK">Prime OK</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>
                      <div className={classes['form-group']}>
                        <label>Date From</label>
                        <input type="date" value={filterDateFrom} onChange={(e) => setFilterDateFrom(e.target.value)} />
                      </div>
                      <div className={classes['form-group']}>
                        <label>Date To</label>
                        <input type="date" value={filterDateTo} onChange={(e) => setFilterDateTo(e.target.value)} />
                      </div>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '4px' }}>
                        <button
                          type="button"
                          className={classes['btn-secondary']}
                          onClick={() => { setFilterShift("All"); setFilterStatus("All"); setFilterDateFrom(""); setFilterDateTo(""); }}
                        >
                          Clear
                        </button>
                        <button
                          type="button"
                          className={classes['btn-save']}
                          onClick={() => setShowFilterPopup(false)}
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Conditionally showing Add New Log Button only on the Create Roll screen */}
            {isCreateRollScreen && (
              <button className={classes['btn-primary']} onClick={handleOpenAddForm}>
                <FiPlus /> Create New Roll
              </button>
            )}
          </div>
        </div>

        <div className={classes['table-responsive']}>
          <table className={classes['production-table']}>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Date</th>
                <th>Time</th>
                <th>Shift</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>C.Weight</th>
                <th>A.Weight</th>
                <th>Deckle Width</th>
                {/* <th>Status</th> */}
                <th style={{ width: '1%', whiteSpace: 'nowrap' }}>Actions</th>
                {/* Dynamically added Barcode download/print header column - shown on Create Roll and Manage Roll screens */}
                {(isCreateRollScreen || isManageRollScreen) && <th style={{ width: '1%', whiteSpace: 'nowrap' }}>Barcode Print</th>}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => {
                const isRejected = item.status === "Rejected";
                const jumboBarcodeString = generateJumboBarcodeValue(item);

                return (
                  <tr
                    key={item.rollNo}
                    onClick={(e) => { if (!isManageRollScreen) handleEditProductionClick(e, item); }}
                    className={`${selectedRoll === item.rollNo ? classes['row-selected'] : ""} ${isRejected ? classes['row-rejected-style'] : ""} ${isManageRollScreen ? classes['row-view-only'] : ""}`}
                  >
                    <td><span className={classes['roll-badge']}>{item.rollNo}</span></td>
                    <td>{item.date}</td>
                    <td>{item.time}</td>
                    <td><strong>{item.shift}</strong></td>
                    <td>{item.startTime}</td>
                    <td>{item.endTime}</td>
                    <td>{item.cWeight}</td>
                    <td>{item.aWeight}</td>
                    <td>{item.deckleWidth}</td>
                    {/* <td>
                      <span className={`${classes['status-tag']} ${isRejected ? classes['status-rejected'] : classes['status-active']}`}>
                        {item.status}
                      </span>
                    </td> */}
                    <td>
                      <div className={classes['actions-cell-wrapper']}>

                        {/* Create Roll screen: Show Edit button, opens the same inline drawer */}
                        {isCreateRollScreen && (
                          <button
                            className={classes['btn-action']}
                            title="Edit Production Log"
                            onClick={(e) => handleEditProductionClick(e, item)}
                          >
                            <FiEdit size={13} /> Edit
                          </button>
                        )}

                        {/* Manage Roll screen: Show Edit button only (no Create New Roll here) - opens the same drawer in edit mode */}
                        {isManageRollScreen && (
                          <button
                            className={classes['btn-action']}
                            title="Edit Production Log"
                            onClick={(e) => handleEditProductionClick(e, item)}
                          >
                            <FiEdit size={13} /> Edit
                          </button>
                        )}

                        {/* Assign MA screen: Show Assign MA button only */}
                        {isAssignMaScreen && (
                          <button
                            className={classes['btn-action']}
                            title="Assign MA Number"
                            disabled={isRejected}
                            onClick={(e) => handleAssignMaClick(e, item)}
                          >
                            <FiFileText /> Assign MA
                          </button>
                        )}

                        {/* QC Roll screen: Show Prime OK and Reject buttons only */}
                        {isQcRollScreen && (
                          !isRejected ? (
                            <>
                              <button
                                className={`${classes['btn-action']}`}
                                style={{ backgroundColor: '#e6fcf5', color: '#0ca678', borderColor: '#c3fae8' }}
                                title="Mark Status as Prime OK"
                                onClick={(e) => handlePrimeOkClick(e, item)}
                              >
                                Prime OK
                              </button>
                              <button
                                className={`${classes['btn-action']} ${classes['btn-reject']}`}
                                title="Reject Entry Row"
                                onClick={(e) => handleRejectClick(e, item)}
                              >
                                <FiTrash2 /> Reject
                              </button>
                            </>
                          ) : (
                            <button
                              className={`${classes['btn-action']}`}
                              style={{ backgroundColor: '#e6fcf5', color: '#0ca678', borderColor: '#c3fae8' }}
                              onClick={(e) => { e.stopPropagation(); setSelectedRoll(item.rollNo); handleEditProductionClick(e, item); }}
                            >
                              View Defect
                            </button>
                          )
                        )}
                      </div>
                    </td>
                    {/* Embedded barcode logic mapped exactly matching the design token structures from BookChildReel component */}
                    {(isCreateRollScreen || isManageRollScreen) && (
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} onClick={(e) => e.stopPropagation()}>
                          <div style={{ display: 'none' }}>
                            <Barcode id={`barcode-jumbo-${item.rollNo}`} value={jumboBarcodeString} width={1.2} height={40} fontSize={10} />
                          </div>
                          {/* <div className={classes['barcode-preview-wrapper']}>
                            <Barcode value={item.rollNo} width={1} height={25} fontSize={10} displayValue={false} />
                          </div> */}
                          {/* <button
                            className={classes['download-btn']}
                            onClick={(e) => downloadJumboBarcode(e, item.rollNo)}
                            title="Download Jumbo Barcode"
                          >
                            <FaDownload />
                          </button> */}
                          <button
                            className={classes['print-btn']}
                            onClick={(e) => handlePrintBarcodeSticker(e, item.rollNo, item.aWeight, `barcode-jumbo-${item.rollNo}`)}
                            title="Print Barcode Sticker"
                          >
                            <FaPrint />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="12" className={classes['no-data']}>No rolls match "{searchTerm}".</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Side Drawer Panel */}
      <div className={`${classes['detail-panel']} ${isPanelOpen ? classes.open : ""}`}>
        <div className={`${classes['panel-header']} ${classes['border-bottom']}`}>
          <h3>
            {drawerMode === "production" && (selectedRoll ? `Edit Log: ${selectedRoll}` : "Create Roll")}
            {drawerMode === "assignMA" && `Assign MA Numbers to: ${selectedRoll}`}
            {drawerMode === "rejectMode" && `Reject Action Config: ${selectedRoll}`}
            {drawerMode === "barcodeView" && `Roll Saved: ${savedRollInfo ? savedRollInfo.rollNo : ""}`}
          </h3>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {drawerMode === "assignMA" && (
              <button
                type="button"
                className={classes['btn-toggle-form']}
                onClick={() => setShowMaForm(!showMaForm)}
              >
                {showMaForm ? <FiEyeOff /> : <FiEye />} {showMaForm ? "Hide Form" : "Show Form"}
              </button>
            )}
            <button
              className={classes['btn-close']}
              onClick={() => (drawerMode === "barcodeView" ? handleCloseBarcodeView() : setIsPanelOpen(false))}
            >
              <FiX />
            </button>
          </div>
        </div>

        {/* Dynamic Context Form Selection Rendering */}
        {drawerMode === "production" && (
          <form onSubmit={handleProductionSubmit} className={classes['production-form']}>
            <div className={classes['form-grid']}>
              <div className={classes['form-group']}>
                <label>Production Date</label>
                <input type="date" name="date" value={productionFormData.date} onChange={(e) => handleInputChange(e, 'prod')} required />
              </div>
              <div className={classes['form-group']}>
                <label>Roll No</label>
                <input
                  type="text"
                  name="rollNo"
                  value={productionFormData.rollNo}
                  onChange={(e) => handleInputChange(e, 'prod')}
                  placeholder="Auto-generated if left blank"
                  disabled={!!selectedRoll}
                />
              </div>
              <div className={classes['form-group']}>
                <label>Start Time</label>
                <input type="time" name="startTime" value={productionFormData.startTime} onChange={(e) => handleInputChange(e, 'prod')} required />
              </div>
              <div className={classes['form-group']}>
                <label>End Time</label>
                <input type="time" name="endTime" value={productionFormData.endTime} onChange={(e) => handleInputChange(e, 'prod')} required />
              </div>
              <div className={classes['form-group']}>
                <label>C.Weight</label>
                <input type="number" name="cWeight" value={productionFormData.cWeight} onChange={(e) => handleInputChange(e, 'prod')} required placeholder="Calculated Weight" />
              </div>
              <div className={classes['form-group']}>
                <label>A.Weight</label>
                <input type="number" name="aWeight" value={productionFormData.aWeight} onChange={(e) => handleInputChange(e, 'prod')} required placeholder="Actual Weight" />
              </div>
              <div className={classes['form-group']}>
                <label>Deckle Width</label>
                <input type="number" name="deckleWidth" value={productionFormData.deckleWidth} onChange={(e) => handleInputChange(e, 'prod')} required placeholder="Deckle Width" />
              </div>
              <div className={classes['form-group']}>
                <label>Shift</label>
                <select name="shift" value={productionFormData.shift} onChange={(e) => handleInputChange(e, 'prod')}>
                  <option value="A">Shift A</option>
                  <option value="B">Shift B</option>
                  <option value="C">Shift C</option>
                </select>
              </div>
            </div>

            

            <div className={classes['form-actions']}>
              <button type="button" className={classes['btn-secondary']} onClick={() => setIsPanelOpen(false)}>Cancel</button>
              <button type="submit" className={classes['btn-save']}>{selectedRoll ? "Save Changes" : "Create Record"}</button>
            </div>
          </form>
        )}

        {drawerMode === "rejectMode" && (
          <form onSubmit={handleRejectSubmit} className={classes['production-form']}>
            <div className={classes['form-grid']} style={{ gridTemplateColumns: '1fr' }}>
              <div className={classes['form-group']}>
                <label style={{ color: '#e03131', fontWeight: 'bold' }}>Reject Type Category Dropdown</label>
                <select value={rejectType} onChange={(e) => setRejectType(e.target.value)} required>
                  <option value="GSM Variation">GSM Variation</option>
                  <option value="Wrinkles Defect">Wrinkles Defect</option>
                  <option value="Joint Roll Issue">Joint Roll Issue</option>
                  <option value="Tearing / Moisture Failure">Tearing / Moisture Failure</option>
                  <option value="Other Reasons">Other Reasons</option>
                </select>
              </div>
              <div className={classes['form-group']}>
                <label>Remarks / Notes</label>
                <input
                  type="text"
                  value={rejectRemarks}
                  onChange={(e) => setRejectRemarks(e.target.value)}
                  placeholder="Enter rejection root cause reasoning..."
                  required
                />
              </div>
            </div>

            <div className={classes['form-actions']} style={{ justifyContent: 'flex-end', marginTop: 'auto' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" className={classes['btn-secondary']} onClick={() => setIsPanelOpen(false)}>Cancel</button>
                <button type="submit" style={{ backgroundColor: '#e03131', color: 'white', border: 'none', padding: '10px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}>
                  Save Reject Info
                </button>
              </div>
            </div>
          </form>
        )}

        {drawerMode === "assignMA" && (
          <div className={classes['ma-container']}>
            {showMaForm && (
              <form onSubmit={handleMaSubmit} className={classes['ma-inline-form']}>
                <h5 className={classes['form-status-indicator']}>
                  {selectedMaId ? "Mode: Editing Entry" : "Mode: Adding New Entry"}
                </h5>
                <div className={classes['form-grid']}>
                  <div className={classes['form-group']}>
                    <label>MA Number</label>
                    <select name="maNumber" value={maFormData.maNumber} onChange={(e) => setMaFormData({ ...maFormData, maNumber: e.target.value })}>
                      <option value="MA001">MA001</option>
                      <option value="MA002">MA002</option>
                      <option value="MA003">MA003</option>
                    </select>
                  </div>
                  <div className={classes['form-group']}>
                    <label>Balance Sets</label>
                    <input type="text" name="balanceSets" value={maFormData.balanceSets} disabled />
                  </div>
                  <div className={classes['form-group']}>
                    <label>GSM</label>
                    <input type="text" name="gsm" value={maFormData.gsm} disabled />
                  </div>
                  <div className={classes['form-group']}>
                    <label>Current Set</label>
                    <input type="text" name="currentSet" value={maFormData.currentSet} onChange={(e) => setMaFormData({ ...maFormData, currentSet: e.target.value })} required />
                  </div>
                  <div className={classes['form-group']}>
                    <label>Speed</label>
                    <input type="text" name="speed" value={maFormData.speed} onChange={(e) => setMaFormData({ ...maFormData, speed: e.target.value })} required />
                  </div>
                  <div className={classes['form-group']}>
                    <label>Theoretical Draw</label>
                    <input type="text" name="theoreticalDraw" value={maFormData.theoreticalDraw} onChange={(e) => setMaFormData({ ...maFormData, theoreticalDraw: e.target.value })} required />
                  </div>
                  <div className={`${classes['form-group']} ${classes['full-width']}`}>
                    <label>Shift</label>
                    <select name="shift" value={maFormData.shift} onChange={(e) => setMaFormData({ ...maFormData, shift: e.target.value })}>
                      <option value="A">Shift A</option>
                      <option value="B">Shift B</option>
                      <option value="C">Shift C</option>
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                  <button type="submit" className={classes['btn-add-ma']}>
                    {selectedMaId ? "Save MA Updates" : "Add MA Entry"}
                  </button>
                  {selectedMaId && (
                    <button
                      type="button"
                      className={classes['btn-cancel-mini']}
                      onClick={() => { setSelectedMaId(null); setMaFormData(initialMaForm); }}
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>
            )}

            {/* Downside Table Section */}
            <div className={`${classes['ma-table-section']} ${!showMaForm ? classes['expanded'] : ""}`}>
              <h4>Assigned MA Summary</h4>
              <div className={classes['mini-table-wrapper']}>
                <table className={classes['mini-table']}>
                  <thead>
                    <tr>
                      <th>MA Num</th>
                      <th>Bal Sets</th>
                      <th>GSM</th>
                      <th>Cur Set</th>
                      <th>Speed</th>
                      <th>Draw</th>
                      <th>Shift</th>
                      <th style={{ textAlign: 'center' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentRollMaRecords.length === 0 ? (
                      <tr>
                        <td colSpan="8" className={classes['no-data']}>No MA numbers assigned yet.</td>
                      </tr>
                    ) : (
                      currentRollMaRecords.map((rec) => (
                        <tr key={rec.id} className={selectedMaId === rec.id ? classes['sub-row-editing'] : ""}>
                          <td><span className={classes['ma-tag']}>{rec.maNumber}</span></td>
                          <td>{rec.balanceSets}</td>
                          <td>{rec.gsm}</td>
                          <td>{rec.currentSet}</td>
                          <td>{rec.speed}</td>
                          <td>{rec.theoreticalDraw}</td>
                          <td><strong>{rec.shift}</strong></td>
                          <td style={{ textAlign: 'center' }}>
                            <button
                              type="button"
                              className={classes['btn-mini-edit']}
                              title="Edit this entry"
                              onClick={() => handleEditMaRow(rec)}
                            >
                              <FiEdit size={12} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Barcode / Print view shown right after a roll is created or updated */}
        {drawerMode === "barcodeView" && savedRollInfo && (
          <div className={classes['barcode-view']}>
            <div className={classes['barcode-success']}>
              <FiCheckCircle />
              <p>Roll <strong>{savedRollInfo.rollNo}</strong> saved successfully.</p>
            </div>

            <div className={classes['sticker-preview']}>
              <div className={classes['sticker-roll-no']}>{savedRollInfo.rollNo}</div>
              <div className={classes['sticker-qty']}>Qty: {savedRollInfo.qty || "-"}</div>
              <div className={classes['sticker-barcode']}>
                <Barcode
                  id={`barcode-print-${savedRollInfo.rollNo}`}
                  value={savedRollInfo.rollNo}
                  width={1.4}
                  height={55}
                  fontSize={12}
                />
              </div>
            </div>

            <div className={classes['form-actions']}>
              <button type="button" className={classes['btn-secondary']} onClick={handleCloseBarcodeView}>Close</button>
              <button
                type="button"
                className={classes['btn-save']}
                onClick={(e) => handlePrintBarcodeSticker(e, savedRollInfo.rollNo, savedRollInfo.qty, `barcode-print-${savedRollInfo.rollNo}`)}
              >
                <FaPrint /> Print Barcode
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageRoll;