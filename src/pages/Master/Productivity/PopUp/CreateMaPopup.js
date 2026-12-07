import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import api from "../../../../Api";
import { useFetch } from "use-http";
import styles from "./createMaPopup.module.css";
import {
  FaArrowLeft,
  FaChevronDown,
  FaClone,
  FaExclamationTriangle,
  FaEye,
  FaRegCopy,
  FaTimesCircle,
  FaTrash,
} from "react-icons/fa";

const extractProducts = (res) => {
  let list = [];
  if (Array.isArray(res)) list = res;
  else if (Array.isArray(res?.data)) list = res.data;
  else if (Array.isArray(res?.result)) list = res.result;
  else if (Array.isArray(res?.products)) list = res.products;
  else if (Array.isArray(res?.items)) list = res.items;
  else if (Array.isArray(res?.list)) list = res.list;
  else if (res && typeof res === "object") list = [res];

  // empty object / null remove
  return list.filter((x) => x && Object.keys(x).length > 0);
};

const norm = (s) =>
  String(s ?? "")
    .trim()
    .toLowerCase();
const toStrings = (res) => {
  const l = Array.isArray(res) ? res : (res?.data ?? res?.result ?? []);
  return l
    .map((x) =>
      x && typeof x === "object"
        ? (x.product ?? x.gsm ?? x.name ?? x.value ?? "")
        : x,
    )
    .map((x) => String(x ?? "").trim())
    .filter(Boolean);
};

const findAlloc = (list, p, g) =>
  list.find(
    (w) =>
      norm(w.product) === norm(p) &&
      (norm(w.gsm) === norm(g) || Number(w.gsm) === Number(g)),
  );

// const normalizeChildRows = (list) => {
//   if (!Array.isArray(list)) return [];
//   return list.map((r) => ({
//     productName: r.productName ?? r.product ?? r.itemName ?? "",
//     gsm: r.gsm ?? "",
//     sizeA: r.sizeA ?? r.size_a ?? "",
//     sizeB: r.sizeB ?? r.size_b ?? "",
//     weight: r.weight ?? r.weightMt ?? r.weightKg ?? r.wt ?? "",
//     noOfSets: r.noOfSets ?? r.sets ?? "",
//   }));
// };

const FIELDS = [
  // { name: "planDate", label: "Plan Date", kind: "date" },
  // { name: "manufacturingAdviceNo", label: "MA Number", kind: "ma" },
  { name: "product", label: "Product", kind: "readonly" },
  { name: "gsm", label: "GSM", kind: "readonly" },
  // { name: "quality", label: "Quality", kind: "readonly" },
  { name: "weightMt", label: "Weight (MT)", kind: "readonly" },
  // {},
  { name: "noOfSets", label: "No. of Sets", kind: "readonly" },
  // { name: "sizeA", label: "Size A", kind: "readonly" },
  // { name: "sizeB", label: "Size B", kind: "readonly" },
  { name: "grain", label: "Grain", kind: "readonly" },
  { name: "deckle", label: "Deckle", kind: "readonly" },
  { name: "combinationDetail", label: "Combination", kind: "readonly" },
  // { name: "length", label: "Length", kind: "readonly" },
  // { name: "itemCode", label: "Item Code", kind: "readonly" },
  // { name: "destination", label: "Destination", kind: "readonly" },
  // { name: "consigneeName", label: "Consignee Name", kind: "readonly" },
  // { name: "ccMinDate", label: "CC Min Date", kind: "readonly" },
  { name: "ccDate", label: "CC Date", kind: "date" },
];

// const CHILD_COLUMNS = [
//   { key: "productName", label: "Product Name", align: "left" },
//   { key: "gsm", label: "GSM", align: "center" },
//   { key: "sizeA", label: "Size A", align: "center" },
//   { key: "sizeB", label: "Size B", align: "center" },
//   { key: "weight", label: "Wt", align: "right" },
//   { key: "noOfSets", label: "No. of Sets", align: "right" },
// ];

// const sizeKey = (a, b) => `${Number(a) || 0}_${Number(b) || 0}`;

const parseCombination = (text) =>
  String(text || "")
    .split("+")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((raw, i) => {
      let sizeA = 0,
        sizeB = 0,
        rows = 1;
      const clean = raw.replace(/[()]/g, "").trim();
      const [left, right] = clean.split("/");
      if (right !== undefined) {
        const b = right.trim();
        sizeB = b.toUpperCase() === "R" ? 0 : parseFloat(b);
      }
      const l = left.trim().toUpperCase();
      if (l.includes("X")) {
        const [a, x] = l.split("X");
        sizeA = parseFloat(a);
        if (x) rows = parseInt(x, 10);
      } else {
        sizeA = parseFloat(l);
      }
      return {
        raw,
        cutNo: i + 1,
        sizeA: isNaN(sizeA) ? 0 : sizeA,
        sizeB: isNaN(sizeB) ? 0 : sizeB,
        rows: rows > 0 ? rows : 1,
      };
    });

// const emptyRow = () => ({
//   orderNumber: "",
//   gsm: "",
//   sizeA: "",
//   sizeB: "",
//   weightMt: "",
// });

// const MAX_TOTAL = 285;
// const MIN_TOTAL = 275;
const MAX_X = 5;
const PART_RE =
  /^\(\s*(\d+(\.\d+)?)\s*X\s*(\d+)\s*\)(\s*\/\s*(\d+(\.\d+)?|R))?$/i;

const r2 = (n) => Number(Number(n).toFixed(2));
const partWidth = (a, n) => r2(n > 1 ? a * n + 2 : a);

const combinationTotal = (text) =>
  parseCombination(text).reduce((s, p) => s + partWidth(p.sizeA, p.rows), 0);

const DEFAULT_LIMITS = { minT: 275, maxT: 285, minC: 175, maxC: 185 };

const getLimits = (text) => {
  const parts = parseCombination(text);
  if (!parts.length) return DEFAULT_LIMITS;
  const widths = parts.map((p) => partWidth(p.sizeA, p.rows));
  const multi = parts
    .filter((p) => p.rows > 1)
    .map((p) => partWidth(p.sizeA, p.rows));
  const total = r2(widths.reduce((s, w) => s + w, 0));
  return {
    minT: Math.min(DEFAULT_LIMITS.minT, total),
    maxT: Math.max(DEFAULT_LIMITS.maxT, total),
    minC: multi.length
      ? Math.min(DEFAULT_LIMITS.minC, ...multi)
      : DEFAULT_LIMITS.minC,
    maxC: Math.max(DEFAULT_LIMITS.maxC, ...widths),
  };
};

const TOL_MAX = 3;
const NONE = { err: "", warn: "" };
const tol = (dev, errMsg, warnMsg) =>
  dev > TOL_MAX
    ? { err: errMsg, warn: "" }
    : dev > 0
      ? { err: "", warn: warnMsg }
      : NONE;

const cutCheck = (w, multi, lim) => {
  if (w > lim.maxC)
    return tol(
      r2(w - lim.maxC),
      `Cut width ${w} exceeds ${lim.maxC}`,
      `Cut width ${w} is above ${lim.maxC}`,
    );
  if (multi && w < lim.minC)
    return tol(
      r2(lim.minC - w),
      `Cut width ${w} is below ${lim.minC}`,
      `Cut width ${w} is below ${lim.minC}`,
    );
  return NONE;
};

const totalCheck = (total, lim, checkLow = true) => {
  if (total > lim.maxT)
    return tol(
      r2(total - lim.maxT),
      `Total width ${total} exceeds ${lim.maxT}`,
      `Total width ${total} is above ${lim.maxT}`,
    );
  if (checkLow && total < lim.minT)
    return tol(
      r2(lim.minT - total),
      `Total width ${total} is below ${lim.minT}`,
      `Total width ${total} is below ${lim.minT}`,
    );
  return NONE;
};

const cutError = (w, multi, lim) => cutCheck(w, multi, lim).err;

const validateCombination = (text, lim = DEFAULT_LIMITS) => {
  const t = String(text || "").trim();
  if (!t) return "Combination is required";
  const parts = t.split("+").map((s) => s.trim());
  for (let i = 0; i < parts.length; i++) {
    const m = parts[i].match(PART_RE);
    if (!m) return `Part ${i + 1}: wrong format. Example: (84.5X1)/67`;
    const x = parseInt(m[3], 10);
    if (x < 1 || x > MAX_X) return `Part ${i + 1}: X must be 1 to ${MAX_X}`;
    const e = cutError(partWidth(parseFloat(m[1]), x), x > 1, lim);
    if (e) return `Part ${i + 1}: ${e}`;
  }
  const total = r2(combinationTotal(t));
  return totalCheck(total, lim).err;
};

const combinationWarning = (text, lim = DEFAULT_LIMITS) => {
  const t = String(text || "").trim();
  if (!t) return "";
  const parts = t.split("+").map((s) => s.trim());
  for (let i = 0; i < parts.length; i++) {
    const m = parts[i].match(PART_RE);
    if (!m) return "";
    const x = parseInt(m[3], 10);
    const w = cutCheck(partWidth(parseFloat(m[1]), x), x > 1, lim).warn;
    if (w) return `Part ${i + 1}: ${w}`;
  }
  return totalCheck(r2(combinationTotal(t)), lim).warn;
};

const fmt = (n) => String(Number(n));

const reelParts = (reels) => {
  const sorted = [...reels].sort((a, b) => Number(a.cutNo) - Number(b.cutNo));
  const groups = [];
  sorted.forEach((r) => {
    const last = groups[groups.length - 1];
    if (last && last.cutNo === r.cutNo) last.rows.push(r);
    else groups.push({ cutNo: r.cutNo, rows: [r] });
  });
  const parts = [];
  groups.forEach((g) => {
    const a = Number(g.rows[0].sizeA);
    const b = Number(g.rows[0].sizeB) || 0;
    const same = g.rows.every(
      (r) => Number(r.sizeA) === a && (Number(r.sizeB) || 0) === b,
    );
    if (same) parts.push({ a, b, n: g.rows.length });
    else
      g.rows.forEach((r) =>
        parts.push({ a: Number(r.sizeA), b: Number(r.sizeB) || 0, n: 1 }),
      );
  });
  return parts;
};

const buildCombination = (reels) =>
  reelParts(reels)
    .map((p) => `(${fmt(p.a)}X${p.n})/${p.b === 0 ? "R" : fmt(p.b)}`)
    .join(" + ");

const buildDeckleFromReels = (reels) =>
  reelParts(reels)
    .map((p) => fmt(partWidth(p.a, p.n)))
    .join("+");

const buildDeckleFromCombination = (text) =>
  parseCombination(text)
    .map((p) => fmt(partWidth(p.sizeA, p.rows)))
    .join("+");

const getCutError = (rows, i) => {
  const cur = rows[i].cutNo;
  if (cur === "") return "";
  const c = Number(cur);
  if (i === 0) return c === 1 ? "" : "First Cut No must be 1";
  if (rows[i - 1].cutNo === "") return "";
  const prev = Number(rows[i - 1].cutNo);
  return c === prev || c === prev + 1
    ? ""
    : `Cut No must be ${prev} or ${prev + 1}`;
};

function CreateMaPopup(props) {
  const { post, response } = useFetch({});
  const [maDetails, setMaDetails] = useState(props?.selectedItem || {});
  const [maError, setMaError] = useState("");
  const [weightLoaded, setWeightLoaded] = useState(false);

  // const [childRows, setChildRows] = useState([]);
  // const [hasCache, setHasCache] = useState(false);
  // const [lookupStatus, setLookupStatus] = useState("idle");

  const [maListModalOpen, setMaListModalOpen] = useState(false);
  const [availableMaList, setAvailableMaList] = useState([]);

  const oldSetsRef = useRef(0);
  const limitsRef = useRef(DEFAULT_LIMITS);
  const oldMaNoRef = useRef("");
  const debounceTimerRef = useRef(null);
  const weightPerSetRef = useRef(0);
  const cloneWeightRef = useRef(0);

  const [productOptions, setProductOptions] = useState([]);
  const [gsmOptions, setGsmOptions] = useState([]);
  const [selProduct, setSelProduct] = useState(props.mixRow ? "Mix" : "");
  const [selGsm, setSelGsm] = useState("");
  const [weightList, setWeightList] = useState([]);
  const [targetWeight, setTargetWeight] = useState("");
  const [allocatedWeight, setAllocatedWeight] = useState(0);
  const [allocError, setAllocError] = useState("");
  const mixRow = props.mixRow;
  const [isMix, setIsMix] = useState(!!mixRow);
  // const isMix = false;

  const handleModeChange = async (mix) => {
    if (mix === isMix) return;
    setIsMix(mix);
    oldMaNoRef.current = "";
    limitsRef.current = DEFAULT_LIMITS;
    setChildReels([]);
    setMaError("");
    setGenError("");
    setAllocError("");
    setAllocatedWeight(0);
    setTargetWeight("");
    setSelProduct(mix ? "Mix" : "");
    setSelGsm("");
    setWeightList([]);
    setWeightLoaded(false);
    setAvailableMaList([]);
    setPrefLength(2800);
    setMaDetails({ product: mix ? "Mix" : "" });
    try {
      const g = mix
        ? await post(api + "/product-catalog/gsm-options", { type: "Mix" })
        : await post(api + "/machineOrder/options/gsms/all", {
            plantId: Number(props?.plantId || 1),
            product: "",
          });
      setGsmOptions(toStrings(g));
    } catch (err) {
      console.error("API Error:", err);
      setGsmOptions([]);
    }
  };

  useEffect(() => {
    setMaDetails((p) => ({ ...p, product: selProduct, gsm: selGsm }));
  }, [selProduct, selGsm]);

  // product + gsm match -> target weight
  useEffect(() => {
    if (isMix) return;
    if (!selProduct || !selGsm || !weightLoaded) {
      setAllocatedWeight(0);
      setTargetWeight("");
      setAllocError("");
      return;
    }
    const m = findAlloc(weightList, selProduct, selGsm);
    if (m) {
      setAllocatedWeight(Number(m.weight));
      // setTargetWeight(String(m.weight));
      setAllocError("");
    } else {
      setAllocatedWeight(0);
      setTargetWeight("");
      setAllocError("Selected combo is not allocated");
    }
  }, [selProduct, selGsm, weightList, weightLoaded, isMix]);

  const [prefLength, setPrefLength] = useState(2800);
  const [roundMode, setRoundMode] = useState(null);
  useEffect(() => {
    setRoundMode(null);
  }, [targetWeight, prefLength, maDetails?.combinationDetail, selGsm]);

  // const [moRows, setMoRows] = useState([]);
  // const [generated, setGenerated] = useState([]);
  const [genError, setGenError] = useState("");
  const [typeOpen, setTypeOpen] = useState(false);

  // const addMoRow = () => {
  //   setMoRows((p) => [...p, emptyRow()]);
  //   setGenerated([]);
  // };
  // const removeMoRow = (i) => {
  //   setMoRows((p) => p.filter((_, idx) => idx !== i));
  //   setGenerated([]);
  // };
  // const updateMoRow = (i, key, val) => {
  //   setMoRows((p) => p.map((r, idx) => (idx === i ? { ...r, [key]: val } : r)));
  //   setGenerated([]);
  // };

  // const handleGenerate = () => {
  //   setGenError("");
  //   const parts = parseCombination(maDetails?.combinationDetail);
  //   const sets = Number(maDetails?.noOfSets) || 0;

  //   if (!parts.length)
  //     return setGenError("Combination is empty. Select an MA first.");
  //   if (sets < 1) return setGenError("No. of Sets is invalid.");

  //   const rows = moRows.filter((r) => r.sizeA !== "" && Number(r.weightMt) > 0);
  //   if (!rows.length) return setGenError("Add at least one child reel row.");

  //   // bucket rows by sizeA_sizeB
  //   const buckets = {};
  //   rows.forEach((r) => {
  //     const k = sizeKey(r.sizeA, r.sizeB);
  //     (buckets[k] = buckets[k] || []).push(r);
  //   });

  //   const out = [];
  //   const missing = new Set();

  //   for (let set = 1; set <= sets; set++) {
  //     const used = {};
  //     parts.forEach((p) => {
  //       const k = sizeKey(p.sizeA, p.sizeB);
  //       const avail = buckets[k] || [];
  //       const already = used[k] || 0;

  //       for (let i = 0; i < p.rows; i++) {
  //         const row = avail[already + i];
  //         if (!row) {
  //           missing.add(p.raw);
  //           break;
  //         }
  //         out.push({
  //           setNo: `SET-${set}`,
  //           cutNo: p.cutNo,
  //           part: p.raw,
  //           sizeA: Number(row.sizeA),
  //           sizeB: Number(row.sizeB) || 0,
  //           gsm: row.gsm,
  //           orderNumber: row.orderNumber,
  //           weightMt: Number((Number(row.weightMt) / sets).toFixed(3)),
  //         });
  //       }
  //       used[k] = Math.min(already + p.rows, avail.length);
  //     });
  //   }

  //   if (missing.size) {
  //     setGenError(`No matching row (Size A/B) for: ${[...missing].join(", ")}`);
  //   }
  //   setGenerated(out);
  // };

  const [childReels, setChildReels] = useState([]);

  const handleGenerate = () => {
    if (!isMix && !oldMaNoRef.current) {
      setGenError("Please clone data first (select Plan Date and clone an MA)");
      return;
    }
    // if (needsRound) {
    //   setGenError("Round the sets using Ceil or Floor");
    //   return;
    // }
    setGenError("");
    const err = validateCombination(
      maDetails?.combinationDetail,
      limitsRef.current,
    );
    if (err) {
      setChildReels([]);
      return setGenError(err);
    }
    const parts = parseCombination(maDetails?.combinationDetail);
    const out = [];
    parts.forEach((p) => {
      for (let i = 0; i < p.rows; i++) {
        out.push({
          cutNo: p.cutNo,
          gsm: maDetails?.gsm ?? "",
          // X1 -> auto fill, X2+ -> user enters
          sizeA: p.sizeA,
          sizeB: p.sizeB,
          // sizeA: p.rows === 1 ? p.sizeA : "",
          // sizeB: p.rows === 1 ? p.sizeB : "",
          modeOfPacking: maDetails?.modeOfPacking ?? "",
        });
      }
    });
    setChildReels(out);
  };

  const handleAddChild = () => {
    if (!isMix && !oldMaNoRef.current) {
      setGenError("Please clone data first (select Plan Date and clone an MA)");
      return;
    }
    setGenError("");
    setChildReels((prev) => [
      ...prev,
      {
        cutNo: "",
        gsm: maDetails?.gsm ?? "",
        sizeA: "",
        sizeB: "",
        modeOfPacking: maDetails?.modeOfPacking ?? "",
      },
    ]);
    setMaDetails((prev) => ({ ...prev, combinationDetail: "", deckle: "" }));
  };

  const handleDeleteLastChild = () => {
    const next = childReels.slice(0, -1);
    setChildReels(next);
    setGenError("");
    if (!next.length) {
      setMaDetails((prev) => ({ ...prev, combinationDetail: "", deckle: "" }));
      return;
    }
    const allFilled = next.every((r) => r.cutNo !== "" && r.sizeA !== "");
    const cutsOk = next.every((_, i) => !getCutError(next, i));
    if (allFilled && cutsOk) {
      setMaDetails((prev) => ({
        ...prev,
        combinationDetail: buildCombination(next),
        deckle: buildDeckleFromReels(next),
      }));
    }
  };

  const handleReelChange = (idx, key, val) => {
    const next = childReels.map((r, i) =>
      i === idx ? { ...r, [key]: val } : r,
    );
    setChildReels(next);

    // const allFilled = next.every((r) => r.sizeA !== "" && r.sizeB !== "");
    const allFilled = next.every((r) => r.cutNo !== "" && r.sizeA !== "");
    const cutsOk = next.every((_, i) => !getCutError(next, i));
    if (allFilled && cutsOk) {
      setMaDetails((prev) => ({
        ...prev,
        combinationDetail: buildCombination(next),
        deckle: buildDeckleFromReels(next),
      }));
    }
  };

  const comboError = maDetails?.combinationDetail
    ? validateCombination(maDetails.combinationDetail, limitsRef.current)
    : "";
  const comboWarn =
    maDetails?.combinationDetail && !comboError
      ? combinationWarning(maDetails.combinationDetail, limitsRef.current)
      : "";

  const handleComboChange = (e) => {
    const v = e.target.value;
    const valid = !validateCombination(v, limitsRef.current);
    setMaDetails((prev) => ({
      ...prev,
      combinationDetail: v,
      ...(valid ? { deckle: buildDeckleFromCombination(v) } : {}),
    }));
    setChildReels([]);
    setGenError("");
  };

  const STANDARD_LENGTH = 2800;
  const LEN_DELTA = 200;
  const MIN_LEN = STANDARD_LENGTH - LEN_DELTA;
  const MAX_LEN = STANDARD_LENGTH + LEN_DELTA;
  const lenError =
    prefLength === "" || prefLength === null
      ? "Preferred Length is required"
      : Number(prefLength) < MIN_LEN || Number(prefLength) > MAX_LEN
        ? `Preferred Length must be ${MIN_LEN} to ${MAX_LEN}`
        : "";
  const sizeASumOf = (combo) => combinationTotal(combo);
  const setWeightMt = (len, combo, gsm) =>
    (Number(len) * (sizeASumOf(combo) / 100) * Number(gsm)) / 1e6;

  const calcLength = (weightMt, gsm, width) => {
    const kg = Number(weightMt) * 1000;
    const g = Number(gsm);
    const w = Number(width) / 100;
    if (!kg || !g || !w) return 0;
    return (kg * 1000) / (w * g);
  };

  // const loadChildReels = async (maNo) => {
  //   try {
  //     const res = await post(api + `/machineOrder/childReelsByMaNo`, {
  //       manufacturingAdviceNo: maNo,
  //     });
  //     const list = response.ok && Array.isArray(res) ? res : [];
  //     if (oldMaNoRef.current !== maNo) return;
  //     setTemplateSet(list[0] || null);
  //   } catch (err) {
  //     console.error("Failed to load child reels:", err);
  //     setTemplateSet(null);
  //   }
  // };

  const fetchMaDetails = async (maNo) => {
    if (!maNo || maNo.trim() === "") {
      weightPerSetRef.current = 0;
      setChildReels([]);
      // setChildRows([]);
      // setLookupStatus("idle");
      setMaDetails((prev) => ({
        ...prev,
        manufacturingAdviceNo: "",
        product: "",
        gsm: "",
        quality: "",
        itemCode: "",
        sizeA: "",
        sizeB: "",
        length: "",
        bf: "",
        weightMt: "",
        noOfSets: "",
        destination: "",
        consigneeName: "",
        ccMinDate: "",
      }));
      return;
    }

    // setLookupStatus("loading");

    try {
      const res = await post(api + `/machineOrder/getByMaNo`, {
        manufacturingAdviceNo: maNo.trim(),
      });

      const products = response.ok ? extractProducts(res) : [];

      if (products.length > 0) {
        const firstProduct = products[0];
        const otherProducts = products.slice(1);

        const totalWeight = products.reduce(
          (s, p) => s + Number(p.weightMt || 0),
          0,
        );
        const initialSets = products.reduce(
          (s, p) => s + Number(p.noOfSets || 0),
          0,
        );

        weightPerSetRef.current =
          initialSets > 0 && totalWeight > 0 ? totalWeight / initialSets : 0;
        oldSetsRef.current = initialSets;
        oldMaNoRef.current = maNo.trim();
        limitsRef.current = getLimits(firstProduct.combinationDetail);
        // const clonedTotal = combinationTotal(firstProduct.combinationDetail);
        // minWidthRef.current =
        //   clonedTotal > 0 ? Math.min(MIN_TOTAL, clonedTotal) : MIN_TOTAL;

        // setChildRows(normalizeChildRows(otherProducts));
        // setLookupStatus("done");
        // firstWeightRef.current = Number(firstProduct.weightMt || 0);
        // const calc = calcLength(
        //   firstWeightRef.current,
        //   firstProduct.gsm,
        //   firstProduct.sizeA,
        // );
        // setPrefLength(calc ? calc.toFixed(2) : "");
        // cloneWeightRef.current = totalWeight;
        setPrefLength(STANDARD_LENGTH);
        // loadChildReels(maNo.trim());
        // setMaDetails((prev) => ({
        //   ...mapMaItem(firstProduct),
        //   planDate: prev.planDate,
        //   manufacturingAdviceNo: maNo,
        //   // weightMt: Number(totalWeight.toFixed(3)),
        //   // noOfSets: initialSets,
        // }));
        setMaDetails((prev) => ({
          ...mapMaItem(firstProduct),
          planDate: prev.planDate,
          manufacturingAdviceNo: maNo,
          product: selProduct,
          gsm: selGsm,
        }));

        // setMaDetails({
        //   ...firstProduct,
        //   manufacturingAdviceNo: maNo,
        //   weightMt: Number(totalWeight.toFixed(3)),
        //   noOfSets: initialSets,
        // });
      } else {
        weightPerSetRef.current = 0;
        oldSetsRef.current = 0;
        oldMaNoRef.current = "";
        // setTemplateSet(null);
        // setChildRows([]);
        // setLookupStatus("idle");
        setMaDetails((prev) => ({ ...prev, manufacturingAdviceNo: maNo }));
      }
    } catch (err) {
      console.error("Failed to fetch MA details:", err);
      // setTemplateSet(null);
      weightPerSetRef.current = 0;
      // setChildRows([]);
      // setLookupStatus("idle");
      setMaDetails((prev) => ({ ...prev, manufacturingAdviceNo: maNo }));
    }
  };

  // const handleWeightChange = (e) => {
  //   const newWeight = e.target.value;
  //   const weightNum = Number(newWeight);

  //   let calculatedSets = "";
  //   if (weightPerSetRef.current > 0 && weightNum > 0) {
  //     calculatedSets = Math.round(weightNum / weightPerSetRef.current);
  //   }

  //   setMaDetails((prev) => ({
  //     ...prev,
  //     weightMt: newWeight,
  //     noOfSets: calculatedSets > 0 ? calculatedSets : "",
  //   }));
  // };

  // const handlePrefLengthChange = (e) => {
  //   const v = e.target.value;
  //   setPrefLength(v);
  //   const sets = Math.round(Number(v) / STANDARD_LENGTH);
  //   setMaDetails((prev) => ({
  //     ...prev,
  //     noOfSets: sets > 0 ? sets : "",
  //     weightMt:
  //       sets > 0 ? Number((weightPerSetRef.current * sets).toFixed(3)) : "",
  //   }));
  // };

  const handlePrefLengthChange = (e) => setPrefLength(e.target.value);

  const dateCacheRef = useRef({}); // { "2026-11-18": [...list] }

  const mapMaItem = (item) => ({
    ...item,
    manufacturingAdviceNo: item.manufacturingAdviceNo || item.maNumber || "",
    product: item.product ?? item.productName ?? "",
    grain: item.grain ?? item.Grain ?? "",
    deckle: item.deckle ?? item.Deckle ?? "",
    combinationDetail:
      item.combinationDetail ??
      item.combination ??
      item["Combination Detail"] ??
      "",
  });

  const clearMaFields = () =>
    setMaDetails((prev) => ({
      planDate: prev.planDate,
    }));

  const handleList = (list, selectedDate) => {
    setAvailableMaList(list);
    // if (list.length === 0) clearMaFields();
    setMaListModalOpen(true);
  };

  // const handleList = (list, selectedDate) => {
  //   setAvailableMaList(list);
  //   if (list.length === 1) {
  //     setMaDetails((prev) => ({
  //       ...prev,
  //       ...mapMaItem(list[0]),
  //       planDate: selectedDate,
  //     }));
  //     setMaListModalOpen(false);
  //     fetchMaDetails(mapMaItem(list[0]).manufacturingAdviceNo);
  //   } else {
  //     if (list.length === 0) clearMaFields();
  //     setMaListModalOpen(true);
  //   }
  // };

  const handleSelectMaRow = (item) => {
    setMaDetails((prev) => ({
      ...prev,
      ...mapMaItem(item),
      planDate: prev.planDate,
      product: selProduct,
      gsm: selGsm,
    }));
    setMaListModalOpen(false);
    fetchMaDetails(mapMaItem(item).manufacturingAdviceNo);
  };

  const resetClone = () => {
    setChildReels([]);
    setGenError("");
    setMaError("");
    oldMaNoRef.current = "";
    setPrefLength(STANDARD_LENGTH);
    setMaDetails((prev) => ({
      planDate: prev.planDate,
      product: prev.product,
      gsm: prev.gsm,
    }));
  };

  const plantIdNum = () => Number(props?.plantId || 1);
  const listKey = (d, p, g) => `${d}|${norm(p)}|${norm(g)}`;

  // un original payload inga podu (plantId mattum guess)
  const optPayload = () => ({ plantId: plantIdNum() });

  useEffect(() => {
    (async () => {
      try {
        if (props.mixRow) {
          const m = await post(api + "/product-catalog/gsm-options", {
            type: "Mix",
          });
          setGsmOptions(toStrings(m));
          return;
        }
        const [p, g] = await Promise.all([
          post(api + "/machineOrder/options/products/all", {
            ...optPayload(),
            product: "",
          }),
          post(api + "/machineOrder/options/gsms/all", {
            ...optPayload(),
            product: "",
          }),
        ]);
        setProductOptions(toStrings(p));
        setGsmOptions(toStrings(g));
      } catch (err) {
        console.error("API Error:", err);
      }
    })();
  }, []);

  const loadMaList = async (d, p, g, wl) => {
    if (!d || !p || !g) return;
    if (!findAlloc(wl, p, g)) return; // not allocated: list vendaam, error effect-la varum
    const key = listKey(d, p, g);
    if (dateCacheRef.current[key]) return handleList(dateCacheRef.current[key]);
    try {
      const res = await post(api + "/machineOrder/getByMaDetailsByProdDate", {
        planDate: d,
        plantId: plantIdNum(),
        product: p,
        gsm: g,
      });
      const list = response.ok ? extractProducts(res) : [];
      if (list.length) dateCacheRef.current[key] = list;
      handleList(list);
    } catch (err) {
      console.error("API Error:", err);
    }
  };

  const handleDateChange = async (e) => {
    const d = e.target.value;
    resetClone();
    setMaDetails((prev) => ({ ...prev, planDate: d }));
    setWeightList([]);
    setWeightLoaded(false);
    setAvailableMaList([]);
    if (!d) return;
    let wl = [];
    try {
      const w = await post(api + "/unplannedProductionPlan/getWeight", {
        plantId: plantIdNum(),
        productionDate: d,
      });
      wl = response.ok && Array.isArray(w) ? w : [];
    } catch (err) {
      console.error("API Error:", err);
    }
    setWeightList(wl);
    setWeightLoaded(true);
    loadMaList(d, selProduct, selGsm, wl);
  };

  const handleProductChange = async (e) => {
    const v = e.target.value;
    if (!isMix) resetClone();
    setSelProduct(v);
    setSelGsm("");
    setAvailableMaList([]);
    try {
      const g = await post(api + "/machineOrder/options/gsms/all", {
        ...optPayload(),
        product: v,
      });
      setGsmOptions(response.ok ? toStrings(g) : []);
    } catch (err) {
      console.error("API Error:", err);
    }
  };

  const handleGsmChange = (e) => {
    const v = e.target.value;
    if (!isMix) resetClone();
    setSelGsm(v);
    setAvailableMaList([]);
    if (weightLoaded)
      loadMaList(maDetails?.planDate, selProduct, v, weightList);
  };

  const reopenList = () => {
    const c =
      dateCacheRef.current[listKey(maDetails?.planDate, selProduct, selGsm)];
    if (c) {
      setAvailableMaList(c);
      setMaListModalOpen(true);
    }
  };

  // const handleSelectMaRow = (item) => {
  //   setMaDetails((prev) => ({ ...prev, ...mapMaItem(item) }));
  //   setMaListModalOpen(false);
  // };

  // const handleDateChange = async (e) => {
  //   const selectedDate = e.target.value;

  //   setMaDetails((prev) => ({ ...prev, planDate: selectedDate }));
  //   if (!selectedDate) return;

  //   try {
  //     const res = await post(api + `/machineOrder/getByMaDetailsByProdDate`, {
  //       planDate: selectedDate,
  //       plantId: Number(props?.plantId || 1),
  //     });

  //     const list = response.ok ? extractProducts(res) : [];

  //     if (list.length > 1) {
  //       setAvailableMaList(list);
  //       setMaListModalOpen(true);
  //     } else if (list.length === 1) {
  //       const selectedItem = list[0];
  //       setMaDetails((prev) => ({
  //         ...prev,
  //         ...selectedItem,
  //         manufacturingAdviceNo:
  //           selectedItem.manufacturingAdviceNo || selectedItem.maNumber || "",
  //       }));
  //     } else {
  //       setMaListModalOpen(false);
  //       setAvailableMaList([]);
  //     }
  //   } catch (err) {
  //     console.error("API Error:", err);
  //   }
  // };

  const handleMaNoChange = (e) => {
    const value = e.target.value;

    setMaError("");
    // setTemplateSet(null);
    // setRollCardOpen(false);
    oldMaNoRef.current = "";
    weightPerSetRef.current = 0;
    // setChildRows([]);
    // setLookupStatus("idle");
    setChildReels([]);
    setMaDetails({
      manufacturingAdviceNo: value,
      product: "",
      gsm: "",
      quality: "",
      itemCode: "",
      sizeA: "",
      sizeB: "",
      length: "",
      bf: "",
      weightMt: "",
      noOfSets: "",
      destination: "",
      consigneeName: "",
      ccMinDate: "",
    });

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      fetchMaDetails(value);
    }, 800);
  };

  // const weightReadOnly = !(
  //   maDetails?.weightMt ||
  //   (maDetails?.gsm && maDetails?.product)
  // );

  const handleSubmit = () => {
    if (!isMix && !maDetails?.manufacturingAdviceNo?.toString().trim()) {
      setMaError("MA Number is Required");
      return;
    }
    if (!isMix && !oldMaNoRef.current) {
      setMaError("Enter a valid existing MA number");
      return;
    }
    if (!selProduct || !selGsm) return setMaError("Select Product and GSM");
    if (!isMix && !allocatedWeight)
      return setMaError("Selected combo is not allocated");
    if (weightError) return setMaError(weightError);
    if (!(target > 0)) return setMaError("Weight is required");
    // if (Math.abs(target - allocatedWeight) > 0.0005)
    //   return setMaError(`Prime needs allocated weight (${allocatedWeight} MT)`);
    if (derivedLenError) return setMaError(derivedLenError);
    if (needsRound) return setMaError("Round the sets using Ceil or Floor");
    // const newSets = Number(maDetails.noOfSets);
    const newSets = sets;
    if (!newSets || newSets < 1) {
      setMaError("No. of Sets is invalid");
      return;
    }
    if (comboError) {
      setMaError(comboError);
      return;
    }
    if (lenError) {
      setMaError(lenError);
      return;
    }
    if (!childReels.length) {
      setMaError("Add child reels or click Generate");
      return;
    }
    if (childReels.some((r) => r.cutNo === "")) {
      setMaError("Enter Cut No for all child reels");
      return;
    }
    if (childReels.some((_, i) => getCutError(childReels, i))) {
      setMaError("Cut No must be in order (1, 1, 2, 3)");
      return;
    }
    if (childReels.some((r) => r.sizeA === "")) {
      setMaError("Enter Size A for all child reels");
      return;
    }
    if (widthError) {
      setMaError(widthError);
      return;
    }
    // if (childReels.some((r) => r.sizeA === "" || r.sizeB === "")) {
    //   setMaError("Enter Size A and Size B for all child reels");
    //   return;
    // }
    // if (childReels.some((r) => rowTotal(r) > MAX_WIDTH)) {
    //   setMaError(`Size A + Size B should not exceed ${MAX_WIDTH}`);
    //   return;
    // }
    setMaError("");
    handleCreatePrime();
    // setTypeOpen(true);
    // props.saveDetails({
    //   oldMaNo: oldMaNoRef.current,
    //   noOfSets: newSets,
    //   weightMt: Number(derivedWeight.toFixed(3)),
    //   combinationDetail: maDetails.combinationDetail,
    //   deckle: maDetails.deckle,
    //   ccDate: maDetails.ccDate || null,
    //   reels: [...childReels]
    //     .sort((a, b) => Number(a.cutNo) - Number(b.cutNo))
    //     .map((r) => ({
    //       cutNo: Number(r.cutNo),
    //       sizeA: Number(r.sizeA),
    //       sizeB: Number(r.sizeB) || 0,
    //     })),
    // });
  };

  const handleMixSave = () => {
    const max = Number(mixRow.calWeight);
    const err =
      (!selGsm && "Select GSM") ||
      (!(target > 0) && "Weight is invalid") ||
      (max > 0 && target > max + 0.0005 && `Weight cannot exceed ${max} MT`) ||
      (needsRound && "Round the sets using Ceil or Floor") ||
      derivedLenError ||
      (!maDetails.combinationDetail && "Combination is required") ||
      comboError ||
      (!childReels.length && "Add child reels or click Generate") ||
      (childReels.some((r) => r.cutNo === "" || r.sizeA === "") &&
        "Enter Cut No and Size A") ||
      (childReels.some((_, i) => getCutError(childReels, i)) &&
        "Cut No must be in order") ||
      widthError;
    if (err) return setMaError(err);
    setMaError("");
    props.onMixSave({
      gsm: String(selGsm),
      noOfSets: sets,
      weightMt: target,
      combinationDetail: maDetails.combinationDetail,
      deckle: maDetails.deckle,
      reels: [...childReels]
        .sort((a, b) => Number(a.cutNo) - Number(b.cutNo))
        .map((r) => ({
          cutNo: Number(r.cutNo),
          sizeA: Number(r.sizeA),
          sizeB: Number(r.sizeB) || 0,
        })),
    });
  };

  const handleCreatePrime = () => {
    setTypeOpen(false);
    props.saveDetails({
      oldMaNo: oldMaNoRef.current,
      product: selProduct,
      gsm: selGsm,
      // planDate: maDetails.planDate,
      planDate: maDetails.planDate,
      maType: isMix ? "Mix" : "Prime",
      product: isMix ? "Mix" : selProduct,
      noOfSets: sets,
      weightMt: Number(target.toFixed(3)),
      combinationDetail: maDetails.combinationDetail,
      deckle: maDetails.deckle,
      ccDate: maDetails.ccDate || null,
      reels: [...childReels]
        .sort((a, b) => Number(a.cutNo) - Number(b.cutNo))
        .map((r) => ({
          cutNo: Number(r.cutNo),
          sizeA: Number(r.sizeA),
          sizeB: Number(r.sizeB) || 0,
        })),
    });
  };

  const handleCreateMix = () => {
    setTypeOpen(false);
    // if (!oldMaNoRef.current)
    //   return setMaError("Enter a valid existing MA number");
    // if (!selProduct || !selGsm) return setMaError("Select Product and GSM");
    // if (!(target > 0)) return setMaError("Target weight is required");
    if (!selProduct || !selGsm) return setMaError("Select Product and GSM");
    if (!(target > 0)) return setMaError("Weight is required");
    if (weightError) return setMaError(weightError);
    if (!maDetails.combinationDetail)
      return setMaError("Combination is required");
    if (derivedLenError) return setMaError(derivedLenError);
    if (comboError) return setMaError(comboError);
    if (lenError) return setMaError(lenError);
    if (needsRound) return setMaError("Round the sets using Ceil or Floor");
    if (!sets) return setMaError("No. of Sets is invalid");
    setMaError("");
    props.saveMix({
      productGroup: maDetails.productGroup ?? null,
      product: selProduct || null,
      gsm: String(selGsm ?? ""),
      deckle: maDetails.deckle ?? null,
      deckleCombination: maDetails.combinationDetail ?? null,
      sizeA: maDetails.sizeA ? Number(maDetails.sizeA) : null,
      sizeB: maDetails.sizeB ? Number(maDetails.sizeB) : null,
      totalSets: sets,
      weightMt: Number(derivedWeight.toFixed(3)),
    });
  };

  // const handleSubmit = () => {
  //   if (!maDetails?.manufacturingAdviceNo?.toString().trim()) {
  //     setMaError("MA Number is Required");
  //     return;
  //   }
  //   props.saveDetails({ ...maDetails });
  // };

  // const setsCount = Number(maDetails?.noOfSets) || 0;
  // const setWeight = Number(templateSet?.totalWeight) || 0;
  // const reelRows =
  //   templateSet && setsCount > 0
  //     ? Array.from({ length: setsCount }, (_, i) => ({ idx: i, setNo: i + 1 }))
  //     : [];

  // useEffect(() => {
  //   if (cardIndex >= setsCount) setCardIndex(0);
  // }, [setsCount]);

  // useEffect(() => {
  //   if (!menu) return;
  //   const close = (e) => {
  //     if (menuRef.current && !menuRef.current.contains(e.target)) setMenu(null);
  //   };
  //   const closeAll = () => setMenu(null);
  //   document.addEventListener("click", close, true);
  //   window.addEventListener("scroll", closeAll, true);
  //   window.addEventListener("resize", closeAll);
  //   return () => {
  //     document.removeEventListener("click", close, true);
  //     window.removeEventListener("scroll", closeAll, true);
  //     window.removeEventListener("resize", closeAll);
  //   };
  // }, [menu]);

  // const openMenu = (e, idx) => {
  //   e.stopPropagation();
  //   const rect = e.currentTarget.getBoundingClientRect();
  //   setMenu((prev) =>
  //     prev && prev.idx === idx
  //       ? null
  //       : { idx, top: rect.bottom + 6, left: Math.max(8, rect.right - 150) },
  //   );
  // };

  // const buildCard = (idx) => ({
  //   itemMapId: idx + 1,
  //   parentRollNo: "-",
  //   date: "",
  //   time: "",
  //   shift: "",
  //   gsm: templateSet?.gsm,
  //   dCom: templateSet?.dCom || "-",
  //   idOd: templateSet?.idOd || "-",
  //   remarks: "",
  //   maNo: "New MA",
  //   lotNo: "-",
  //   quality: templateSet?.quality || "-",
  //   rate: templateSet?.deckle,
  //   fromLength: "-",
  //   toLength: "-",
  //   set: { setNo: idx + 1, lengthSetPoint: 0, weight: setWeight },
  //   rewoundWeight: 0,
  //   trimWeight: 0,
  //   repulpWeight: 0,
  //   totalWeight: setWeight,
  //   items: templateSet?.items || [],
  //   childReels: [],
  //   defects: [],
  // });

  // const goPrev = () => setCardIndex((i) => (i <= 0 ? setsCount - 1 : i - 1));
  // const goNext = () => setCardIndex((i) => (i + 1) % setsCount);

  // const totalChildWeight = childRows.reduce(
  //   (sum, r) => sum + (Number(r.weight) || 0),
  //   0,
  // );

  // const emptyMessage =
  //   lookupStatus === "loading"
  //     ? "Loading"
  //     : lookupStatus === "done"
  //       ? "No other products for this MA."
  //       : "Enter an MA number to load products.";

  const renderField = (field) => {
    let value = getValue(field);

    // if (field.kind === "date") {
    //   return (
    //     <div className={styles.field} key={field.name}>
    //       <label className={styles.label}>
    //         {field.label}
    //         <span className={styles.req}>*</span>
    //       </label>
    //       <input
    //         className={`${styles.input} ${maError ? styles.inputError : ""}`}
    //         type="date"
    //         value={value}
    //         onChange={handleDateChange}
    //         autoFocus
    //       />
    //       {maError && <span className={styles.errMsg}>{maError}</span>}
    //     </div>
    //   );
    // }

    // if (field.kind === "ma") {
    //   return (
    //     <div className={styles.field} key={field.name}>
    //       <label className={styles.label}>
    //         {field.label}
    //         <span className={styles.req}>*</span>
    //       </label>
    //       <input
    //         className={`${styles.input} ${maError ? styles.inputError : ""}`}
    //         type="text"
    //         value={value}
    //         onChange={handleMaNoChange}
    //         placeholder="Enter MA number"
    //         autoFocus
    //       />
    //       {maError && <span className={styles.errMsg}>{maError}</span>}
    //     </div>
    //   );
    // }

    // if (field.kind === "weight") {
    //   return (
    //     <div className={styles.field} key={field.name}>
    //       <label className={styles.label}>{field.label}</label>
    //       <input
    //         className={styles.input}
    //         type="text"
    //         value={value}
    //         onChange={handleWeightChange}
    //         readOnly={weightReadOnly}
    //       />
    //     </div>
    //   );
    // }

    if (field.kind === "date") {
      return (
        <div className={styles.field} key={field.name}>
          <label className={styles.label}>{field.label}</label>
          <input
            className={styles.input}
            type="date"
            value={maDetails?.ccDate ?? ""}
            onChange={(e) =>
              setMaDetails((p) => ({ ...p, ccDate: e.target.value }))
            }
          />
        </div>
      );
    }

    if (isMix && field.name === "product") {
      return (
        <div className={styles.field} key={field.name}>
          <label className={styles.label}>{field.label}</label>
          <input
            className={styles.input}
            type="text"
            value="Mix Product"
            readOnly
          />
        </div>
      );
    }

    if (field.name === "product" || field.name === "gsm") {
      const isP = field.name === "product";
      return (
        <div className={styles.field} key={field.name}>
          <label className={styles.label}>{field.label}</label>
          <select
            className={styles.input}
            value={isP ? selProduct : selGsm}
            onChange={isP ? handleProductChange : handleGsmChange}
            disabled={isP ? false : !selProduct}
          >
            {/* <option value="">Select {field.label}</option> */}
            <option value="">
              {isMix && !isP ? "Select" : `Select ${field.label}`}
            </option>
            {(isP ? productOptions : gsmOptions).map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      );
    }
    if (mixRow && field.name === "weightMt") {
      return (
        <div className={styles.field} key={field.name}>
          <label className={styles.label}>{field.label}</label>
          <input
            className={styles.input}
            value={target ? target.toFixed(3) : ""}
            readOnly
          />
        </div>
      );
    }
    if (field.name === "weightMt") {
      return (
        <div className={styles.field} key={field.name}>
          <label className={styles.label}>{field.label}</label>
          <input
            className={`${styles.input} ${allocError ? styles.inputError : ""}`}
            type="number"
            value={targetWeight}
            onChange={(e) => setTargetWeight(e.target.value)}
            placeholder={allocatedWeight ? `Max ${allocatedWeight}` : ""}
            disabled={!selProduct || !selGsm}
          />
          {/* {allocError && <span className={styles.errMsg}>{allocError}</span>} */}
          {(allocError || weightError) && (
            <span className={styles.errMsg}>{allocError || weightError}</span>
          )}
        </div>
      );
    }

    // if (field.name === "product" || field.name === "gsm") {
    //   return (
    //     <div className={styles.field} key={field.name}>
    //       <label className={styles.label}>{field.label}</label>
    //       <select className={styles.input} value={value} disabled>
    //         <option value={value}>{value || `Select ${field.label}`}</option>
    //       </select>
    //     </div>
    //   );
    // }

    // if (field.name === "weightMt") {
    //   value = derivedWeight ? derivedWeight.toFixed(2) : "";
    // }
    // if (field.name === "noOfSets") {
    //   value = sets || "";
    // }

    if (field.name === "noOfSets") {
      const btn = (label, mode, ok) => (
        <button
          type="button"
          disabled={!ok}
          title={ok ? label : `${label} not allowed for ${rawFixed}`}
          onClick={() => setRoundMode(roundMode === mode ? null : mode)}
          style={{
            padding: "4px 8px",
            borderRadius: 6,
            border: "1px solid #1976d2",
            background: roundMode === mode ? "#1976d2" : "#fff",
            color: roundMode === mode ? "#fff" : "#1976d2",
            opacity: ok ? 1 : 0.4,
            cursor: ok ? "pointer" : "not-allowed",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {label}
        </button>
      );
      return (
        <div className={styles.field} key={field.name}>
          <label className={styles.label}>{field.label}</label>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <input
              className={styles.input}
              type="text"
              value={sets || ""}
              readOnly
            />
            {!whole && rawSets > 0 && (
              <>
                {(!mixRow || canCeil) && btn("Ceil", "ceil", canCeil)}
                {(!mixRow || canFloor) && btn("Floor", "floor", canFloor)}
                {mixRow && !canCeil && !canFloor && (
                  <span className={styles.errMsg}>
                    No set option within 2600-3000 m
                    {lengthSuggestion ? `. Try length ${lengthSuggestion}` : ""}
                  </span>
                )}
              </>
            )}
          </div>
        </div>
      );
    }

    if (field.name === "combinationDetail") {
      return (
        <div className={styles.field} key={field.name}>
          <label className={styles.label}>{field.label}</label>
          <input
            className={`${styles.input} ${comboError ? styles.inputError : ""}`}
            type="text"
            value={value}
            onChange={handleComboChange}
          />
          {mixRow && (
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 8,
                marginTop: 4,
                fontSize: 12,
                color: "#64748b",
                width: "100%",
                maxWidth: "100%",
                minWidth: 0,
                boxSizing: "border-box",
              }}
            >
              <span
                style={{
                  flex: "1 1 0",
                  minWidth: 0,
                  overflowWrap: "anywhere",
                  wordBreak: "break-word",
                }}
              >
                Example: <code>(92X1)/63+(92X1)/63+(92X1)/63</code>
              </span>
              {!value && (
                <button
                  type="button"
                  onClick={() => {
                    const ex = "(92X1)/63+(92X1)/63+(92X1)/63";
                    setMaDetails((prev) => ({
                      ...prev,
                      combinationDetail: ex,
                      deckle: buildDeckleFromCombination(ex),
                    }));
                    setChildReels([]);
                    setGenError("");
                  }}
                  title="Copy example"
                  aria-label="Copy example"
                  style={{
                    flexShrink: 0,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    background: "transparent",
                    color: "#1976d2",
                    border: "1px solid #1976d2",
                    borderRadius: 6,
                    padding: "2px 8px",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <FaRegCopy color="blue" />
                </button>
              )}
            </div>
          )}
          {comboError && <span className={styles.errMsg}>{comboError}</span>}
          {!comboError && comboWarn && (
            <span style={{ color: "#c58a00", fontSize: 12, fontWeight: 600 }}>
              {comboWarn}
            </span>
          )}
        </div>
      );
    }

    return (
      <div className={styles.field} key={field.name}>
        <label className={styles.label}>{field.label}</label>
        <input className={styles.input} type="text" value={value} readOnly />
      </div>
    );
  };

  const getValue = (field) => {
    const keys = field.keys || [field.name];
    for (const k of keys) {
      if (maDetails?.[k] !== undefined && maDetails?.[k] !== null) {
        return maDetails[k];
      }
    }
    return "";
  };

  // const rowTotal = (r) => (Number(r.sizeA) || 0) + (Number(r.sizeB) || 0);
  const totalSizeA = childReels.reduce((s, r) => s + (Number(r.sizeA) || 0), 0);
  const allSizeAFilled =
    childReels.length > 0 && childReels.every((r) => r.sizeA !== "");
  // const filledReels = childReels.filter(
  //   (r) => r.cutNo !== "" && r.sizeA !== "",
  // );
  // const reelsTotal = r2(
  //   reelParts(filledReels).reduce((s, p) => s + partWidth(p.a, p.n), 0),
  // );
  // const allComplete =
  //   childReels.length > 0 &&
  //   childReels.every((r) => r.cutNo !== "" && r.sizeA !== "");
  // const widthError =
  //   reelsTotal > MAX_TOTAL
  //     ? `Total width ${reelsTotal} exceeds ${MAX_TOTAL}`
  //     : allComplete && reelsTotal < minWidthRef.current
  //       ? `Total width ${reelsTotal} is below ${minWidthRef.current}`
  //       : "";
  const filled = childReels.filter((r) => r.cutNo !== "" && r.sizeA !== "");
  const lim = limitsRef.current;
  const cutGroups = {};
  filled.forEach(
    (r) => (cutGroups[r.cutNo] = [...(cutGroups[r.cutNo] || []), r]),
  );
  let widthError = "";
  let widthWarn = "";
  let reelsTotal = 0;
  Object.values(cutGroups).forEach((g) => {
    if (widthError) return;
    if (g.some((r) => Number(r.sizeA) !== Number(g[0].sizeA))) {
      widthError = `Cut ${g[0].cutNo}: same Cut No must have same Size A`;
      return;
    }
    const w = r2(
      g.length > 1
        ? g.reduce((s, r) => s + Number(r.sizeA), 0) + 2
        : Number(g[0].sizeA),
    );
    reelsTotal += w;
    const cc = cutCheck(w, g.length > 1, lim);
    if (cc.err) widthError = `Cut ${g[0].cutNo}: ${cc.err}`;
    else if (cc.warn && !widthWarn) widthWarn = `Cut ${g[0].cutNo}: ${cc.warn}`;
  });
  reelsTotal = r2(reelsTotal);
  const allComplete =
    childReels.length > 0 &&
    childReels.every((r) => r.cutNo !== "" && r.sizeA !== "");
  if (!widthError) {
    const tc = totalCheck(reelsTotal, lim, allComplete);
    if (tc.err) widthError = tc.err;
    else if (tc.warn && !widthWarn) widthWarn = tc.warn;
  }
  // const reelWeight = (r) =>
  //   allSizeAFilled && totalSizeA > 0
  //     ? ((Number(maDetails?.weightMt) || 0) * (Number(r.sizeA) || 0)) /
  //       totalSizeA
  //     : 0;
  // const totalLength = Number(prefLength) || 0;
  // const reelWeight = (r) =>
  //   (totalLength * ((Number(r.sizeA) || 0) / 100) * (Number(r.gsm) || 0)) / 1e6;
  // const reelSets = (r) =>
  //   allSizeAFilled && totalSizeA > 0
  //     ? ((Number(maDetails?.noOfSets) || 0) * (Number(r.sizeA) || 0)) /
  //       totalSizeA
  //     : 0;
  // const totalReelWeight = childReels.reduce((s, r) => s + reelWeight(r), 0);

  const mixLen = mixRow
    ? Number(mixRow.lengthTo) - Number(mixRow.lengthFrom)
    : 0;
  const target = mixRow
    ? Number(
        (
          (mixLen * Number(mixRow.deckleWidth) * (Number(selGsm) || 0)) /
          1e8
        ).toFixed(3),
      )
    : Number(targetWeight) || 0;
  const MIN_WEIGHT = 0.001;
  const weightError =
    targetWeight === ""
      ? ""
      : target < MIN_WEIGHT
        ? `Weight must be at least ${MIN_WEIGHT} MT`
        : allocatedWeight && target > allocatedWeight
          ? `Weight cannot exceed allocated ${allocatedWeight} MT`
          : "";
  const widthM = sizeASumOf(maDetails?.combinationDetail) / 100;
  const gsmNum = Number(selGsm);

  const setWt =
    !comboError && !lenError && gsmNum > 0
      ? setWeightMt(prefLength, maDetails?.combinationDetail, gsmNum)
      : 0;
  // const sets =
  //   setWt > 0 && target > 0 ? Math.max(1, Math.round(target / setWt)) : 0;
  const rawSets = mixRow
    ? mixLen / STANDARD_LENGTH
    : setWt > 0 && target > 0
      ? target / setWt
      : 0;
  const rawFixed = Number(rawSets.toFixed(2));
  const whole = rawFixed === Math.round(rawFixed);
  const frac = rawFixed - Math.floor(rawFixed);
  const inRange = (n) =>
    n >= 1 && mixLen / n >= MIN_LEN && mixLen / n <= MAX_LEN;
  const canCeil = mixRow
    ? !whole && inRange(Math.ceil(rawFixed))
    : rawSets > 0 && !whole && frac > 0.4;
  const canFloor = mixRow
    ? !whole && inRange(Math.floor(rawFixed))
    : rawSets > 0 && !whole && frac < 0.5 && Math.floor(rawFixed) >= 1;
  const needsRound = rawSets > 0 && !whole && !roundMode;
  const sets =
    rawSets <= 0
      ? 0
      : whole
        ? Math.round(rawFixed)
        : roundMode === "ceil"
          ? Math.ceil(rawFixed)
          : roundMode === "floor"
            ? Math.floor(rawFixed)
            : rawFixed;
  const derivedSetLength = mixRow
    ? sets > 0
      ? mixLen / sets
      : 0
    : sets > 0 && widthM > 0 && gsmNum > 0
      ? (target * 1e6) / (sets * widthM * gsmNum)
      : 0;
  const derivedLenError =
    derivedSetLength &&
    (derivedSetLength < MIN_LEN || derivedSetLength > MAX_LEN)
      ? `Derived length ${derivedSetLength.toFixed(2)} is outside ${MIN_LEN} to ${MAX_LEN}`
      : "";
  const derivedWeight = target;
  const lengthSuggestion = (() => {
    if (!mixRow || mixLen <= 0 || whole || canCeil || canFloor) return "";
    const base = Math.max(1, Math.floor(mixLen / STANDARD_LENGTH));
    const opts = [];
    for (let n = Math.max(1, base - 1); n <= base + 2; n++) {
      const lo = n * MIN_LEN;
      const hi = n * MAX_LEN;
      const L = mixLen < lo ? lo : mixLen > hi ? hi : mixLen;
      opts.push({ n, L, d: Math.abs(L - mixLen) });
    }
    opts.sort((a, b) => a.d - b.d);
    return opts
      .slice(0, 2)
      .sort((a, b) => a.L - b.L)
      .map((o) => `${o.L} m (${o.n} sets)`)
      .join(" or ");
  })();
  const reelWeight = (r) =>
    allSizeAFilled && totalSizeA > 0
      ? (target * (Number(r.sizeA) || 0)) / totalSizeA
      : 0;
  const reelSetWeight = (r) => (sets > 0 ? reelWeight(r) / sets : 0);

  return (
    <div className={styles.slider}>
      {/* Header */}
      <div className={styles.head}>
        <div className={styles.headLeft}>
          <button
            type="button"
            className={styles.back}
            onClick={props.onCancel}
            aria-label="Back"
          >
            <FaArrowLeft />
          </button>
          <div className={styles.title}>
            {mixRow ? "Create Mix MA" : "Create Manual MA"}
          </div>
          <div
            style={{
              position: "relative",
              display: mixRow ? "none" : "inline-flex",
              marginLeft: 16,
              padding: 3,
              borderRadius: 999,
              border: "1.5px solid #1976d2",
              background: "#f1f6fd",
            }}
          >
            <span
              style={{
                position: "absolute",
                top: 3,
                bottom: 3,
                left: 3,
                width: "calc(50% - 3px)",
                borderRadius: 999,
                background: "#1976d2",
                boxShadow: "0 2px 6px rgba(25,118,210,0.35)",
                transform: isMix ? "translateX(100%)" : "translateX(0)",
                transition: "transform 0.25s ease",
              }}
            />
            {[
              ["Prime", false],
              ["Mix", true],
            ].map(([label, mix]) => (
              <button
                key={label}
                type="button"
                onClick={() => handleModeChange(mix)}
                style={{
                  position: "relative",
                  zIndex: 1,
                  minWidth: 70,
                  padding: "4px 16px",
                  border: "none",
                  background: "transparent",
                  fontWeight: 600,
                  cursor: "pointer",
                  color: isMix === mix ? "#fff" : "#1976d2",
                  transition: "color 0.25s ease",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.headRight}>
          <div className={styles.headDate}>
            <label className={styles.headDateLabel}>STANDARD (m)</label>
            <input
              className={styles.dateInput}
              value={STANDARD_LENGTH}
              readOnly
              style={{ width: 80 }}
            />
          </div>

          <div className={styles.headDate} style={{ position: "relative" }}>
            <label className={styles.headDateLabel}>PREFERRED (m)</label>
            <input
              className={`${styles.dateInput} ${lenError ? styles.inputError : ""}`}
              type="number"
              value={prefLength}
              onChange={handlePrefLengthChange}
              disabled={!isMix && !oldMaNoRef.current}
              style={{ width: 90 }}
            />
            {lenError && <span className={styles.headErr}>{lenError}</span>}
          </div>

          <div
            className={styles.headDate}
            style={{ display: isMix ? "none" : undefined }}
          >
            <label className={styles.headDateLabel}>
              PLAN DATE<span className={styles.req}>*</span>
            </label>
            <input
              className={styles.dateInput}
              type="date"
              value={maDetails?.planDate ?? ""}
              onChange={handleDateChange}
              autoFocus
            />
            {maDetails?.planDate && availableMaList.length > 0 && (
              <button
                type="button"
                className={styles.linkBtn}
                onClick={reopenList}
              >
                <FaEye style={{ fontSize: 14 }} /> List
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className={styles.body}>
        {/* <div className={styles.dateCard}>
          <div className={styles.dateInfo}>
            <div className={styles.dateTitle}>
              Plan Date<span className={styles.req}>*</span>
            </div>
            <div className={styles.dateHint}>
              Select a date to load the MA from unplanned allocation
            </div>
          </div>
          <div className={styles.dateActions}>
            <input
              className={`${styles.dateInput} ${maError ? styles.inputError : ""}`}
              type="date"
              value={maDetails?.planDate ?? ""}
              onChange={handleDateChange}
              autoFocus
            />
            {maDetails?.planDate && (
              <button
                type="button"
                className={styles.linkBtn}
                onClick={reopenList}
              >
                View MA list
              </button>
            )}
          </div>
          {maError && <span className={styles.errMsg}>{maError}</span>}
        </div> */}
        <div className={styles.sectionTitle}>MA Details</div>
        {maError && <span className={styles.errMsg}>{maError}</span>}
        <div className={styles.grid}>
          {FIELDS.filter(
            (f) => !isMix || !["grain", "ccDate"].includes(f.name),
          ).map((f) =>
            renderField(
              isMix && f.name === "gsm"
                ? { ...f, label: "Choose average GSM to calculate weight" }
                : f,
            ),
          )}

          {/* <div className={styles.field}>
            <label className={styles.label}>Standard Length (m)</label>
            <input className={styles.input} value={STANDARD_LENGTH} readOnly />
          </div> */}

          <div className={styles.field}>
            <label className={styles.label}>Derived Length (m)</label>
            <input
              className={styles.input}
              readOnly
              value={derivedSetLength ? derivedSetLength.toFixed(2) : ""}
            />
          </div>

          {/* <div className={styles.field}>
            <label className={styles.label}>Preferred Length (m)</label>
            <input
              className={styles.input}
              type="number"
              value={prefLength}
              onChange={handlePrefLengthChange}
              disabled={!oldMaNoRef.current}
            />
          </div> */}
        </div>
        {/* Child table - always visible with headers */}
        {/* <div className={styles.childWrap}>
          <div className={styles.sectionTitle}>
            Child Details
            {childRows.length > 0 && (
              <span className={styles.childMeta}>
                <span className={styles.chip}>{childRows.length} items</span>
                <span className={styles.chip}>
                  Total Wt: {Number(totalChildWeight.toFixed(3))}
                </span>
              </span>
            )}
          </div>

          <div className={styles.tableBox}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {CHILD_COLUMNS.map((c) => (
                    <th key={c.key} style={{ textAlign: c.align }}>
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {childRows.length === 0 ? (
                  <tr>
                    <td colSpan={CHILD_COLUMNS.length}>
                      <div className={styles.empty}>{emptyMessage}</div>
                    </td>
                  </tr>
                ) : (
                  childRows.map((row, idx) => (
                    <tr key={idx}>
                      {CHILD_COLUMNS.map((c) => (
                        <td key={c.key} style={{ textAlign: c.align }}>
                          {row[c.key]}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div> */}
        {/* Child Reels */}
        {/* Child Reels - input rows */}
        {/* <div className={styles.childWrap}>
          <div className={styles.sectionTitle}>
            Child Reels
            <button type="button" className={styles.linkBtn} onClick={addMoRow}>
              + Add Child Reel
            </button>
          </div>
          <div className={styles.tableBox}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ textAlign: "center" }}>S. No</th>
                  <th style={{ textAlign: "center" }}>Order No</th>
                  <th style={{ textAlign: "center" }}>GSM</th>
                  <th style={{ textAlign: "center" }}>Size A</th>
                  <th style={{ textAlign: "center" }}>Size B</th>
                  <th style={{ textAlign: "center" }}>Weight (MT)</th>
                  <th style={{ textAlign: "center" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {moRows.length === 0 ? (
                  <tr>
                    <td colSpan={7}>
                      <div className={styles.empty}>
                        No child reels added. Click + Add Child Reel.
                      </div>
                    </td>
                  </tr>
                ) : (
                  moRows.map((r, i) => (
                    <tr key={i}>
                      <td style={{ textAlign: "center" }}>{i + 1}</td>
                      <td>
                        <input
                          className={styles.input}
                          type="text"
                          value={r.orderNumber}
                          onChange={(e) =>
                            updateMoRow(i, "orderNumber", e.target.value)
                          }
                        />
                      </td>
                      {["gsm", "sizeA", "sizeB", "weightMt"].map((k) => (
                        <td key={k}>
                          <input
                            className={styles.input}
                            type="number"
                            value={r[k]}
                            onChange={(e) => updateMoRow(i, k, e.target.value)}
                          />
                        </td>
                      ))}
                      <td style={{ textAlign: "center" }}>
                        <button
                          type="button"
                          onClick={() => removeMoRow(i)}
                          aria-label="Remove row"
                          style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                          }}
                        >
                          <FaTimesCircle color="red" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div style={{ margin: "12px 0" }}>
            <button
              type="button"
              className={`${styles.btn} ${styles.save}`}
              onClick={handleGenerate}
            >
              Generate
            </button>
            {genError && (
              <span className={styles.errMsg} style={{ marginLeft: 12 }}>
                {genError}
              </span>
            )}
          </div>
        </div> */}

        {/* Generated preview */}
        {/* <div className={styles.childWrap}>
          <div className={styles.sectionTitle}>
            Generated Child Reels
            {generated.length > 0 && (
              <span className={styles.childMeta}>
                <span className={styles.chip}>{generated.length} reels</span>
              </span>
            )}
          </div>
          <div className={styles.tableBox}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Set</th>
                  <th>Cut</th>
                  <th>Combination Part</th>
                  <th>Size A</th>
                  <th>Size B</th>
                  <th>GSM</th>
                  <th>Weight</th>
                  <th>Order No</th>
                </tr>
              </thead>
              <tbody>
                {generated.length === 0 ? (
                  <tr>
                    <td colSpan={8}>
                      <div className={styles.empty}>
                        Click Generate to see child reels.
                      </div>
                    </td>
                  </tr>
                ) : (
                  generated.map((g, i) => (
                    <tr key={i}>
                      <td>{g.setNo}</td>
                      <td>{g.cutNo}</td>
                      <td>{g.part}</td>
                      <td>{g.sizeA}</td>
                      <td>{g.sizeB}</td>
                      <td>{g.gsm}</td>
                      <td>{g.weightMt}</td>
                      <td>{g.orderNumber}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div> */}

        <div style={{ width: "100%" }} className={styles.childWrap}>
          <div className={styles.sectionTitle}>
            <span>Child Reels</span>
            {childReels.length > 0 && (
              <span className={styles.childMeta}>
                <span className={styles.chip}>{childReels.length} reels</span>
                <span className={styles.chip}>Sets: {sets}</span>
                <span className={styles.chip}>Total Sets: {sets}</span>
              </span>
            )}
            <div
              style={{ display: "flex", gap: 10, marginLeft: "auto", order: 2 }}
            >
              {["+ Add Child Reel|add", "Generate|gen"].map((s) => {
                const [label, k] = s.split("|");
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={k === "add" ? handleAddChild : handleGenerate}
                    style={{
                      background: "transparent",
                      color: "#1976d2",
                      border: "1.5px solid #1976d2",
                      borderRadius: 999,
                      padding: "4px 8px",
                      fontWeight: 600,
                      cursor: "pointer",
                      boxShadow: "0 4px 10px rgba(25,118,210,0.25)",
                      textTransform: "none",
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          {mixRow &&
            widthM > 0 &&
            r2(widthM * 100) !== Number(mixRow.deckleWidth) && (
              <span style={{ color: "#c58a00", fontSize: 12, fontWeight: 600 }}>
                Your deckle width is {Number(mixRow.deckleWidth)} given in
                weight details, but this combination gives {r2(widthM * 100)}{" "}
                (difference{" "}
                {r2(Math.abs(widthM * 100 - Number(mixRow.deckleWidth)))})
              </span>
            )}
          {genError && <span className={styles.errMsg}>{genError}</span>}
          {widthError && <span className={styles.errMsg}>{widthError}</span>}
          {!widthError && widthWarn && (
            <span style={{ color: "#c58a00", fontSize: 12, fontWeight: 600 }}>
              {widthWarn}
            </span>
          )}
          <div className={styles.tableBox}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ textAlign: "center" }}>Cut No</th>
                  <th style={{ textAlign: "center" }}>GSM</th>
                  <th style={{ textAlign: "center" }}>Size A</th>
                  <th style={{ textAlign: "center" }}>Size B</th>
                  <th style={{ textAlign: "center" }}>Weight (MT)</th>
                  <th style={{ textAlign: "center" }}>No. of Sets</th>
                  <th style={{ textAlign: "center" }}>Mode of Packing</th>
                  <th style={{ textAlign: "center" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {childReels.length === 0 ? (
                  <tr>
                    <td colSpan={6}>
                      <div className={styles.empty}>
                        Click Generate to see child reels.
                      </div>
                    </td>
                  </tr>
                ) : (
                  childReels.map((r, i) => {
                    // const over = rowTotal(r) > MAX_WIDTH;
                    return (
                      <tr key={i}>
                        <td>
                          <input
                            className={`${styles.input} ${getCutError(childReels, i) ? styles.inputError : ""}`}
                            type="number"
                            value={r.cutNo}
                            onChange={(e) =>
                              handleReelChange(i, "cutNo", e.target.value)
                            }
                          />
                          {getCutError(childReels, i) && (
                            <span className={styles.errMsg}>
                              {getCutError(childReels, i)}
                            </span>
                          )}
                        </td>
                        <td style={{ textAlign: "center" }}>{r.gsm}</td>
                        <td>
                          <input
                            className={`${styles.input} ${widthError ? styles.inputError : ""}`}
                            type="number"
                            value={r.sizeA}
                            onChange={(e) =>
                              handleReelChange(i, "sizeA", e.target.value)
                            }
                          />
                        </td>
                        <td>
                          <input
                            // className={`${styles.input} ${over ? styles.inputError : ""}`}
                            className={styles.input}
                            type="number"
                            value={r.sizeB}
                            onChange={(e) =>
                              handleReelChange(i, "sizeB", e.target.value)
                            }
                          />
                          {/* 
                          {over && (
                            <span className={styles.errMsg}>
                              Deckle width exceeds ({MAX_WIDTH}cm)
                            </span>
                          )} */}
                        </td>
                        <td style={{ textAlign: "center" }}>
                          {reelWeight(r).toFixed(3)}
                        </td>
                        <td style={{ textAlign: "center" }}>{sets}</td>
                        <td style={{ textAlign: "center" }}>
                          {r.modeOfPacking}
                        </td>
                        <td style={{ textAlign: "center" }}>
                          {i === childReels.length - 1 && (
                            <button
                              type="button"
                              onClick={handleDeleteLastChild}
                              title="Delete last reel"
                              aria-label="Delete last reel"
                              style={{
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                              }}
                            >
                              <FaTrash color="red" />
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
                {childReels.length > 0 && (
                  <tr style={{ fontWeight: 700 }}>
                    <td colSpan={4} style={{ textAlign: "right" }}>
                      Total
                    </td>

                    <td style={{ textAlign: "center" }}>
                      {derivedWeight.toFixed(3)}
                    </td>
                    <td style={{ textAlign: "center" }}>{sets}</td>
                    <td></td>
                    <td></td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.foot}>
        <button
          type="button"
          className={`${styles.btn} ${styles.cancel}`}
          onClick={props.onCancel}
        >
          Cancel
        </button>
        <div style={{ position: "relative" }}>
          <button
            type="button"
            className={`${styles.btn} ${styles.save}`}
            // onClick={isMix ? handleCreateMix : handleSubmit}
            onClick={() => (mixRow ? handleMixSave() : handleSubmit())}
          >
            {mixRow ? "Save & Next" : "Save"}
            {/* <FaChevronDown style={{ fontSize: 12, marginLeft: 4 }} /> */}
          </button>
          {typeOpen && (
            <div
              style={{
                position: "absolute",
                bottom: "100%",
                right: 0,
                marginBottom: 6,
                background: "#fff",
                border: "1px solid #e0e0e0",
                borderRadius: 8,
                boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
                minWidth: 150,
                overflow: "hidden",
                zIndex: 10,
              }}
            >
              {[
                [
                  "Save as Prime",
                  () => {
                    setTypeOpen(false);
                    handleSubmit();
                  },
                ],
                ["Save as Mix", handleCreateMix],
              ].map(([label, fn]) => (
                <button
                  key={label}
                  type="button"
                  onClick={fn}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "8px 12px",
                    background: "none",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* {menu &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: "fixed",
              top: menu.top,
              left: menu.left,
              zIndex: 9999,
              background: "#fff",
              border: "1px solid #e0e0e0",
              borderRadius: 8,
              boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
              minWidth: 150,
              overflow: "hidden",
            }}
          >
            <button
              type="button"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                width: "100%",
                padding: "8px 12px",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
              onClick={() => {
                setCardIndex(menu.idx);
                setRollCardOpen(true);
                setMenu(null);
              }}
            >
              Roll Card
            </button>
          </div>,
          document.body,
        )} */}

      {/* {typeOpen &&
        createPortal(
          <div className={styles.overlay} onClick={() => setTypeOpen(false)}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHead}>
                <div className={styles.modalTitle}>Save as</div>
                <button
                  type="button"
                  className={styles.modalClose}
                  onClick={() => setTypeOpen(false)}
                  aria-label="Close"
                >
                  <FaTimesCircle />
                </button>
              </div>
              <div
                className={styles.modalBody}
                style={{ display: "flex", gap: 12, justifyContent: "center" }}
              >
                <button
                  type="button"
                  className={`${styles.btn} ${styles.save}`}
                  onClick={handleCreatePrime}
                >
                  Save as Prime
                </button>
                <button
                  type="button"
                  className={`${styles.btn} ${styles.save}`}
                  onClick={handleCreateMix}
                >
                  Save as Mix
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )} */}

      {maListModalOpen &&
        createPortal(
          <div
            className={styles.overlay}
            onClick={() => setMaListModalOpen(false)}
          >
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHead}>
                <div className={styles.modalTitle}>
                  {availableMaList.length === 0
                    ? "No Unplan Allocation"
                    : "Please select the 'MA' option you want to clone"}
                </div>
                <button
                  type="button"
                  className={styles.modalClose}
                  onClick={() => setMaListModalOpen(false)}
                  aria-label="Close"
                >
                  <FaTimesCircle />
                </button>
              </div>

              <div className={styles.modalBody}>
                {availableMaList.length === 0 ? (
                  <div className={styles.emptyBox}>
                    <div className={styles.emptyIcon}>
                      <FaExclamationTriangle />
                    </div>
                    <p>
                      Selected plan date not have any unplan allocation, please
                      allocate unplan production with your needed product and
                      gsm
                    </p>
                  </div>
                ) : (
                  <table className={styles.mTable}>
                    <thead>
                      <tr>
                        <th>MA No</th>
                        <th>Product</th>
                        <th>GSM</th>
                        <th>Deckle</th>
                        <th>Combination</th>
                        <th style={{ textAlign: "center" }}>Clone</th>
                      </tr>
                    </thead>
                    <tbody>
                      {availableMaList.map((row, idx) => (
                        <tr key={idx}>
                          <td>{row.manufacturingAdviceNo || row.maNumber}</td>
                          <td>{row.product ?? row.productName}</td>
                          <td>{row.gsm}</td>
                          <td>{row.deckle}</td>
                          <td>{row.combinationDetail}</td>
                          <td style={{ textAlign: "center" }}>
                            <button
                              type="button"
                              className={styles.selectBtn}
                              onClick={() => handleSelectMaRow(row)}
                            >
                              <FaClone />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              <div className={styles.modalFoot}>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={() => setMaListModalOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}

      {/* {rollCardOpen && templateSet && (
        <RollCard
          data={buildCard(cardIndex)}
          open={rollCardOpen}
          onClose={() => setRollCardOpen(false)}
          onItemsChange={() => {}}
          onPrevRollCard={setsCount > 1 ? goPrev : null}
          onNextRollCard={setsCount > 1 ? goNext : null}
          qcMode={false}
          readOnly={true}
          onSaveQc={() => {}}
        />
      )} */}
    </div>
  );
}

export default CreateMaPopup;
