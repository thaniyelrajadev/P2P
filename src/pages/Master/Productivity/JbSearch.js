import React, { useState, useEffect } from "react";
import classes from "./JumboCreateAndMapSearch.module.css";
import { useSelector } from "react-redux";
import Barcode from "react-barcode";
import { FaDownload, FaPrint } from "react-icons/fa";
import RollCard from "./RollCard";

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
const FiLayers = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
);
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
        set: { setNo: 1, lengthSetPoint: 2800.0, weight: 1946.0 },
        rewoundWeight: 1946.0,
        trimWeight: 49.0,
        repulpWeight: 0.0,
        totalWeight: 1946.0,
        remarks: "Production Booking",
        date: "04/07/2026",
        time: "08:00",
        qcStatus: "Hold",
        qcNote: "",
        items: [
            { itemCode: "GLD250REL06200000P", gsm: 250, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
            { itemCode: "GLD250BDL06500800P", gsm: 250, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
            { itemCode: "GLD250REL08900000P", gsm: 250, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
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
        set: { setNo: 2, lengthSetPoint: 2600.0, weight: 1780.0 },
        rewoundWeight: 1780.0,
        trimWeight: 40.0,
        repulpWeight: 0.0,
        totalWeight: 1780.0,
        remarks: "Production Booking",
        date: "04/07/2026",
        time: "08:15",
        qcStatus: "Re-work",
        qcNote: "Item edge cut off-tolerance, re-check before dispatch.",
        items: [
            { itemCode: "GLD100REL07000000P", gsm: 100, sizeA: 70.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
            { itemCode: "GLD100REL09500000P", gsm: 100, sizeA: 95.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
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
        set: { setNo: 3, lengthSetPoint: 2700.0, weight: 1890.0 },
        rewoundWeight: 1890.0,
        trimWeight: 45.0,
        repulpWeight: 0.0,
        totalWeight: 1890.0,
        remarks: "Production Booking",
        date: "04/07/2026",
        time: "09:00",
        qcStatus: "Hold",
        qcNote: "",
        items: [
            { itemCode: "GLD120REL06200000P", gsm: 120, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
            { itemCode: "GLD120BDL06500800P", gsm: 120, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
            { itemCode: "GLD120REL08900000P", gsm: 120, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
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
        set: { setNo: 4, lengthSetPoint: 2900.0, weight: 2010.0 },
        rewoundWeight: 2010.0,
        trimWeight: 52.0,
        repulpWeight: 0.0,
        totalWeight: 2010.0,
        remarks: "Production Booking",
        date: "04/07/2026",
        time: "09:30",
        qcStatus: "Hold",
        qcNote: "",
        items: [
            { itemCode: "GLD140REL06200000P", gsm: 140, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
            { itemCode: "GLD140REL08900000P", gsm: 140, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
        ],
    },
];

const JbSearch = ({ initialRecords = MOCK_HOLD_RECORDS }) => {
  const activityId = useSelector((state) => state.sideBar.activityId);

  const [data, setData] = useState([
    { rollNo: "202607001", date: "2026-07-04", time: "08:00", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1200, aWeight: 1185, deckleWidth: 100, status: "Active", rejectType: "", remarks: "" },
    { rollNo: "202607002", date: "2026-07-04", time: "08:15", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1250, aWeight: 1220, deckleWidth: 120, status: "Active", rejectType: "", remarks: "" },
    { rollNo: "202607003", date: "2026-07-04", time: "09:00", shift: "A", startTime: "08:00", endTime: "16:00", cWeight: 1180, aWeight: 1160, deckleWidth: 110, status: "Rejected", rejectType: "GSM Variation", remarks: "Defect observed across core edges" },
  ]);

  const [assignedMaRecords, setAssignedMaRecords] = useState([
    {
      id: 1,
      rollNo: "202607001",
      maNumber: "MA001",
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
      set: { setNo: 1, lengthSetPoint: 2800.0, weight: 1946.0, oDia: "", length: "" },
      rewoundWeight: 1946.0,
      trimWeight: 49.0,
      repulpWeight: 0.0,
      totalWeight: 1946.0,
      remarks: "Production Booking",
      items: [
        { itemCode: "GLD250REL06200000P", gsm: 250, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
        { itemCode: "GLD250BDL06500800P", gsm: 250, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
        { itemCode: "GLD250REL08900000P", gsm: 250, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
        { itemCode: "GLD250REL06200000P", gsm: 250, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
      ],
    },
    {
      id: 2,
      rollNo: "202607001",
      maNumber: "MA002",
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
      set: { setNo: 2, lengthSetPoint: 2600.0, weight: 1780.0, oDia: "", length: "" },
      rewoundWeight: 1780.0,
      trimWeight: 40.0,
      repulpWeight: 0.0,
      totalWeight: 1780.0,
      remarks: "Production Booking",
      items: [
        { itemCode: "GLD100REL07000000P", gsm: 100, sizeA: 70.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
        { itemCode: "GLD100REL09500000P", gsm: 100, sizeA: 95.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
      ],
    },
    {
      id: 3,
      rollNo: "202607001",
      maNumber: "MA003",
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
      set: { setNo: 3, lengthSetPoint: 2700.0, weight: 1890.0, oDia: "", length: "" },
      rewoundWeight: 1890.0,
      trimWeight: 45.0,
      repulpWeight: 0.0,
      totalWeight: 1890.0,
      remarks: "Production Booking",
      items: [
        { itemCode: "GLD120REL06200000P", gsm: 120, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
        { itemCode: "GLD120BDL06500800P", gsm: 120, sizeA: 65.0, sizeB: 80.0, customerName: "Badruka Exim Pvt.(VJY) Ltd.", remarks: "" },
        { itemCode: "GLD120REL08900000P", gsm: 120, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
      ],
    },
    {
      id: 4,
      rollNo: "202607001",
      maNumber: "MA004",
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
      set: { setNo: 4, lengthSetPoint: 2900.0, weight: 2010.0, oDia: "", length: "" },
      rewoundWeight: 2010.0,
      trimWeight: 52.0,
      repulpWeight: 0.0,
      totalWeight: 2010.0,
      remarks: "Production Booking",
      items: [
        { itemCode: "GLD140REL06200000P", gsm: 140, sizeA: 62.0, sizeB: 0.0, customerName: "SLV PAPER AND BOARDS", remarks: "" },
        { itemCode: "GLD140REL08900000P", gsm: 140, sizeA: 89.0, sizeB: 0.0, customerName: "SUN TRADERS", remarks: "" },
      ],
    },
  ]);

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

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState("production"); // production | assignMA | rejectMode | barcodeView
  const [selectedRoll, setSelectedRoll] = useState(null);
  const [showMaForm, setShowMaForm] = useState(true);
  const [selectedMaId, setSelectedMaId] = useState(null);
  const [records, setRecords] = useState(initialRecords);
  const [productionFormData, setProductionFormData] = useState(initialProductionForm);
  const [maFormData, setMaFormData] = useState(initialMaForm);
  const [maType, setMaType] = useState("Prime");

  const [rejectType, setRejectType] = useState("");
  const [rejectRemarks, setRejectRemarks] = useState("");

  // Roll No search
  const [searchTerm, setSearchTerm] = useState("");

  const [savedRollInfo, setSavedRollInfo] = useState(null);
  const [activeRecordId, setActiveRecordId] = useState(null);
  const [rollCardData, setRollCardData] = useState(null);
  const [rollCardOpen, setRollCardOpen] = useState(false);
  const [selectedMaRecordId, setSelectedMaRecordId] = useState(null);


  useEffect(() => {
    setIsPanelOpen(false);
    setDrawerMode("production");
    setSelectedRoll(null);
    setSavedRollInfo(null);
    setShowMaForm(true);
    setSelectedMaId(null);
    setRollCardOpen(false);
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
  const handleItemsChange = (updatedItems) => {
    if (!activeRecordId) return;
    setRecords((prev) =>
      prev.map((rec) => (rec.id === activeRecordId ? { ...rec, items: updatedItems } : rec))
    );
    setRollCardData((prev) => (prev ? { ...prev, items: updatedItems } : prev));
  };
  const handleSaveQc = ({ status, qcNote, items }) => {
    if (!activeRecordId) return;

    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === activeRecordId
          ? {
            ...rec,
            qcStatus: status,
            qcNote,
            items: (items || []).map((item) => ({
              ...item,
              status,
              remarks: qcNote,
            })),
          }
          : rec
      )
    );

    setRollCardOpen(false);
    setActiveRecordId(null);
    setRollCardData(null);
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

  const handleViewRollCard = (rec) => {
    setSelectedMaRecordId(rec.id);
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
    });
    setRollCardOpen(true);
  };

  const handleRollCardItemsChange = (updatedItems) => {
    if (!selectedMaRecordId) return;
    setAssignedMaRecords((prev) =>
      prev.map((rec) => (rec.id === selectedMaRecordId ? { ...rec, items: updatedItems } : rec))
    );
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

  const handleProductionSubmit = (e) => {
    e.preventDefault();

    if (selectedRoll) {
      // Editing an existing roll - roll no stays fixed
      setData((prev) =>
        prev.map((item) =>
          item.rollNo === selectedRoll ? { ...item, ...productionFormData, rollNo: selectedRoll } : item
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
        maType,
        ...maFormData,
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

  const filteredData = data.filter((item) =>
    item.rollNo.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div className={classes['jumbo-dashboard']}>

      {/* Master View Layout Table */}
      <div
        className={classes["master-panel"]}
        style={{ display: isPanelOpen ? "none" : "flex" }}
      >
        <div className={classes['panel-header']}>
          <div>
            <h2>
              {Number(activityId) === 224
                ? "Manage Roll"
                : Number(activityId) === 272
                  ? "Manage Roll Rework"
                  : Number(activityId) === 228
                    ? "QC Roll"
                    : ""}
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
            {/* Conditionally showing Add New Log Button only when activityId is 224 */}
            {Number(activityId) === 224 && (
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
                {/* Dynamically added Barcode download/print header column */}
                {Number(activityId) === 224 && <th style={{ width: '1%', whiteSpace: 'nowrap' }}>Barcode Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => {
                const isRejected = item.status === "Rejected";
                const jumboBarcodeString = generateJumboBarcodeValue(item);

                return (
                  <tr
                    key={item.rollNo}
                    onClick={(e) => handleEditProductionClick(e, item)}
                    className={`${selectedRoll === item.rollNo ? classes['row-selected'] : ""} ${isRejected ? classes['row-rejected-style'] : ""}`}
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

                        {/* activityId === 224: Show Edit button only */}
                        {Number(activityId) === 224 && (
                          <button
                            className={classes['btn-action']}
                            title="Edit Production Log"
                            onClick={(e) => handleEditProductionClick(e, item)}
                          >
                            <FiEdit size={13} /> Edit
                          </button>
                        )}

                        {/* activityId === 227: Show Assign MA button only */}
                        {Number(activityId) === 272 && (
                          <button
                            className={classes['btn-action']}
                            title="Assign MA Number"
                            disabled={isRejected}
                            onClick={(e) => handleAssignMaClick(e, item)}
                          >
                            <FiFileText /> Edit MA
                          </button>
                        )}

                        {/* activityId === 228: Show Prime OK and Reject buttons only */}
                        {Number(activityId) === 228 && (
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
                    {Number(activityId) === 224 && (
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} onClick={(e) => e.stopPropagation()}>
                          <div style={{ display: 'none' }}>
                            <Barcode id={`barcode-jumbo-${item.rollNo}`} value={jumboBarcodeString} width={1.2} height={40} fontSize={10} />
                          </div>
                          <div className={classes['barcode-preview-wrapper']}>
                            <Barcode value={item.rollNo} width={1} height={25} fontSize={10} displayValue={false} />
                          </div>
                          <button
                            className={classes['download-btn']}
                            onClick={(e) => downloadJumboBarcode(e, item.rollNo)}
                            title="Download Jumbo Barcode"
                          >
                            <FaDownload />
                          </button>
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
      <div
        className={`${classes["detail-panel"]} ${isPanelOpen ? classes.open : ""}`}
        style={{
          width: isPanelOpen ? "100%" : "40%",
        }}
      >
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
            <div className={classes['ma-split']}>
              {/* Left column: Assigned MA Summary table */}
              <div className={`${classes['ma-table-col']} ${!showMaForm ? classes['expanded'] : ""}`}>
                <h4 className={classes['ma-col-heading']}>Assigned MA Summary</h4>
                <div className={classes['mini-table-wrapper']}>
                  <table className={classes['mini-table']}>
                    <thead>
                      <tr>
                        <th>MA Num</th>
                        {/* <th>Type</th> */}
                        {/* <th>Bal Sets</th> */}
                        <th>GSM</th>
                        <th>Ass Set</th>
                        <th>Speed</th>
                        <th>Draw</th>
                        <th>Shift</th>
                        <th style={{ textAlign: 'center' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentRollMaRecords.length === 0 ? (
                        <tr>
                          <td colSpan="9" className={classes['no-data']}>No MA numbers assigned yet.</td>
                        </tr>
                      ) : (
                        currentRollMaRecords.map((rec) => (
                          <tr
                            key={rec.id}
                            className={selectedMaId === rec.id ? classes['sub-row-editing'] : ""}
                            onClick={() => handleViewRollCard(rec)}
                            style={{ cursor: "pointer" }}
                            title="Click to view Roll Card breakdown"
                          >
                            <td><span className={classes['ma-tag']}>{rec.maNumber}</span></td>
                            {/* <td>
                              <span
                                style={{
                                  background: rec.maType === "Prime" ? "#d3f9d8" : "#fff3bf",
                                  color: "#333",
                                  padding: "2px 8px",
                                  borderRadius: "4px",
                                  fontWeight: 600,
                                }}
                              >
                                {rec.maType}
                              </span>
                            </td> */}
                            {/* <td>{rec.balanceSets}</td> */}
                            <td>{rec.gsm}</td>
                            <td>{rec.currentSet}</td>
                            <td>{rec.speed}</td>
                            <td>{rec.theoreticalDraw}</td>
                            <td><strong>{rec.shift}</strong></td>
                            <td style={{ textAlign: 'center' }}>
                              <div style={{ display: "flex", gap: "6px", justifyContent: "center" }}>
                                <button
                                  type="button"
                                  className={classes['btn-mini-edit']}
                                  title="View Roll Card"
                                  onClick={(e) => { e.stopPropagation(); handleViewRollCard(rec); }}
                                >
                                  <FiLayers />
                                </button>
                                <button
                                  type="button"
                                  className={classes['btn-mini-edit']}
                                  title="Edit this entry"
                                  onClick={(e) => handleEditMaRow(e, rec)}
                                >
                                  <FiEdit size={12} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right column: Add / Edit MA form */}
              {showMaForm && (
                <div className={classes['ma-form-col']}>
                  <form onSubmit={handleMaSubmit} className={classes['ma-inline-form']}>
                    <h5 className={classes['form-status-indicator']}>
                      {selectedMaId ? "Mode: Editing Entry" : "Mode: Adding New Entry"}
                    </h5>
                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        marginBottom: "16px",
                      }}
                    >
                      <button
                        type="button"
                        className={classes["btn-add-ma"]}
                        style={{
                          flex: 1,
                          background: maType === "Prime" ? "#198754" : "#6c757d",
                        }}
                        onClick={() => setMaType("Prime")}
                      >
                        Prime
                      </button>

                      <button
                        type="button"
                        className={classes["btn-add-ma"]}
                        style={{
                          flex: 1,
                          background: maType === "Mix" ? "#3f709bff" : "#6c757d",
                        }}
                        onClick={() => setMaType("Mix")}
                      >
                        Mix
                      </button>
                    </div>
                    <div className={classes["form-group"]}>
                      <label>Scan Roll</label>
                      <input
                        type="text"
                        placeholder="Scan Barcode"
                        value={selectedRoll || ""}
                        readOnly
                      />
                    </div>
                    <div className={classes['form-grid']}>
                      <div className={classes['form-group']}>
                        <label>
                          {maType === "Prime" ? "MA Prime Number" : "MA Mix Number"}
                        </label>
                        <select
                          name="maNumber"
                          value={maFormData.maNumber}
                          onChange={(e) =>
                            setMaFormData({ ...maFormData, maNumber: e.target.value })
                          }
                        >
                          {maType === "Prime" ? (
                            <>
                              <option value="MAP001">MAP001</option>
                              <option value="MAP002">MAP002</option>
                              <option value="MAP003">MAP003</option>
                            </>
                          ) : (
                            <>
                              <option value="MAM001">MAM001</option>
                              <option value="MAM002">MAM002</option>
                              <option value="MAM003">MAM003</option>
                            </>
                          )}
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
                        <label>Assigned Set</label>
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
                    <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
                      <button type="submit" className={classes["btn-add-ma"]}>
                        {selectedMaId ? "Save MA Updates" : "Add MA Entry"}
                      </button>

                      {selectedMaId && (
                        <button
                          type="button"
                          className={classes["btn-cancel-mini"]}
                          onClick={() => {
                            setSelectedMaId(null);
                            setMaFormData(initialMaForm);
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

      <RollCard
        data={rollCardData}
        open={rollCardOpen}
        onClose={() => {
          setRollCardOpen(false);
          setActiveRecordId(null);
          setRollCardData(null);
        }}
        onItemsChange={handleItemsChange}
        qcMode
        onSaveQc={handleSaveQc}
      />
    </div>
  );
};

export default JbSearch;
