import React, { useEffect, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import JsBarcode from "jsbarcode";

// ---------- things you may want to change ----------
export const COMPANY_NAME = "SRIPATHI PAPER BOARD";
export const UNITS = { size: "CM", weight: "MT", diameter: "CM" }; // set to "" if the value already carries its unit
export const SHOW_QR = true; // QR code on Ream / Bundle / Pallet stickers

export const SIZE_A4 = { w: 210, h: 297 }; // Reel Final, Pallet (portrait)
export const SIZE_A6_LANDSCAPE = { w: 148, h: 105 }; // Ream, Bundle (landscape)
export const SIZE_REEL = { w: 100, h: 120 }; // Reel (portrait)
// ---------------------------------------------------

export const clean = (v) =>
  v === undefined || v === null || String(v).trim() === "" ? "-" : String(v).trim();

export const num = (v) => {
  if (v === undefined || v === null || v === "") return "-";
  const n = Number(v);
  return Number.isNaN(n) ? String(v) : n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
};

export const withUnit = (v, unit) => {
  const n = num(v);
  return n === "-" || !unit ? n : `${n} ${unit}`;
};

// absolute url so the logo also loads inside the print frame
export const absoluteUrl = (src) => (src ? new URL(src, window.location.href).href : null);

export const QC_OPTIONS = [
  { key: "prime", label: "Prime" },
  { key: "mix", label: "Mix" },
  { key: "stock", label: "Stock lot" },
];

const normalizeQc = (v) => {
  const s = String(v ?? "").toLowerCase().replace(/[^a-z]+/g, " ").trim();
  if (s.startsWith("prime")) return "prime";
  if (s.startsWith("mix")) return "mix";
  if (s.startsWith("stock")) return "stock";
  return "";
};

/* ---------- style factory (inline styles on purpose: they travel with outerHTML into the print frame) ---------- */

const mm = (n) => `${n}mm`;
const pt = (n) => `${n}pt`;

export const createStyles = (c) => {
  const LINE = `${c.line}mm solid #000`;
  const FRAME = `${c.frame}mm solid #000`;

  return {
    LINE,
    sticker: {
      width: mm(c.pageW),
      height: mm(c.pageH - 1), // 1 mm shorter than the page so the browser never adds a blank 2nd page
      padding: mm(c.pad),
      background: "#fff",
      color: "#000",
      fontFamily: "Arial, Helvetica, sans-serif",
      boxSizing: "border-box",
      overflow: "hidden",
    },
    frame: {
      height: "100%",
      border: FRAME,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
    },
    header: {
      display: "flex",
      alignItems: "center",
      gap: mm(c.headGap),
      padding: `${mm(c.headPadV)} ${mm(c.headPadH)}`,
      borderBottom: FRAME,
    },
    logo: { height: mm(c.logoH), maxWidth: mm(c.logoMaxW), objectFit: "contain", display: "block" },
    company: {
      flex: 1,
      minWidth: 0,
      fontSize: pt(c.companyPt),
      fontWeight: 800,
      letterSpacing: mm(c.companyLs),
      lineHeight: 1,
      whiteSpace: "nowrap", // company name stays in one row
    },
    titleBar: {
      background: "#000",
      color: "#fff",
      textAlign: "center",
      fontSize: pt(c.titlePt),
      fontWeight: 800,
      letterSpacing: mm(c.titleLs),
      padding: `${mm(c.titlePadV)} 0`,
    },

    body: { flex: 1, minHeight: 0, display: "flex" },
    grid: {
      flex: 1,
      minWidth: 0,
      minHeight: 0,
      display: "grid",
      gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
      gridAutoRows: "minmax(0, 1fr)",
    },
    cell: {
      padding: `${mm(c.cellPadV)} ${mm(c.cellPadH)}`,
      borderBottom: LINE,
      boxSizing: "border-box",
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
    label: { fontSize: pt(c.labelPt), fontWeight: 600, lineHeight: 1.1, marginBottom: mm(c.labelGap) },
    value: { fontSize: pt(c.valuePt), fontWeight: 800, lineHeight: 1.1, wordBreak: "break-word" },
    valueBig: { fontSize: pt(c.bigPt), lineHeight: 1.05 },

    qcRow: { display: "flex", alignItems: "center", gap: mm(c.qcGap) },
    qcItem: { display: "flex", alignItems: "center", gap: mm(c.qcItemGap), fontSize: pt(c.qcPt), fontWeight: 700 },
    box: {
      width: mm(c.box),
      height: mm(c.box),
      border: `${mm(c.boxBorder)} solid #000`,
      boxSizing: "border-box",
      background: "#fff",
      display: "block",
    },
    boxOn: { background: "#000" },

    // QR column on the right (landscape stickers)
    qrPanel: {
      width: mm(c.qrPanel),
      flexShrink: 0,
      borderLeft: LINE,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    // footer row (portrait stickers)
    bottom: {
      display: "flex",
      alignItems: "center",
      gap: mm(c.bottomGap),
      padding: `${mm(c.bottomPadV)} ${mm(c.bottomPadH)}`,
    },
    qr: { width: mm(c.qr), height: mm(c.qr), display: "block", flexShrink: 0 },
    barcodeWrap: { flex: 1, minWidth: 0 },
    barcode: { width: "100%", height: mm(c.barcodeH), display: "block" },
  };
};

/* A4 portrait  -> Reel Final */
const A4_CFG = {
  pageW: SIZE_A4.w, pageH: SIZE_A4.h, pad: 6, frame: 1, line: 0.5,
  headGap: 6, headPadV: 5, headPadH: 7, logoH: 26, logoMaxW: 48, companyPt: 30, companyLs: 0.6,
  titlePt: 16, titleLs: 1, titlePadV: 2.5,
  cellPadV: 3, cellPadH: 6, labelPt: 10, labelGap: 1.5, valuePt: 22, bigPt: 34,
  qcPt: 18, qcGap: 12, qcItemGap: 3, box: 11, boxBorder: 0.8,
  bottomPadV: 6, bottomPadH: 8, bottomGap: 8, qr: 48, qrPanel: 0, barcodeH: 28,
};
export const A4 = createStyles(A4_CFG);

/* A4 portrait, larger type -> Pallet */
export const A4_PALLET = createStyles({
  ...A4_CFG,
  labelPt: 12, valuePt: 26, bigPt: 40, qcPt: 20, box: 12, qr: 62,
});

/* A6 landscape -> Ream, Bundle */
export const A6L = createStyles({
  pageW: SIZE_A6_LANDSCAPE.w, pageH: SIZE_A6_LANDSCAPE.h, pad: 3, frame: 0.6, line: 0.4,
  headGap: 3, headPadV: 2, headPadH: 3.5, logoH: 13, logoMaxW: 26, companyPt: 16, companyLs: 0.3,
  titlePt: 9, titleLs: 0.6, titlePadV: 1,
  cellPadV: 1.2, cellPadH: 3, labelPt: 6.5, labelGap: 0.5, valuePt: 12, bigPt: 15,
  qcPt: 10, qcGap: 6, qcItemGap: 1.8, box: 5, boxBorder: 0.5,
  bottomPadV: 0, bottomPadH: 0, bottomGap: 0, qr: 32, qrPanel: 38, barcodeH: 12,
});

/* 100mm x 120mm portrait -> Reel */
export const REEL = createStyles({
  pageW: SIZE_REEL.w, pageH: SIZE_REEL.h, pad: 3, frame: 0.5, line: 0.3,
  headGap: 3, headPadV: 2.5, headPadH: 3.5, logoH: 10, logoMaxW: 20, companyPt: 13, companyLs: 0.3,
  titlePt: 8, titleLs: 0.5, titlePadV: 1.2,
  cellPadV: 1.3, cellPadH: 2.5, labelPt: 5.5, labelGap: 0.6, valuePt: 9, bigPt: 14,
  qcPt: 8, qcGap: 5, qcItemGap: 1.3, box: 4.5, boxBorder: 0.4,
  bottomPadV: 2.5, bottomPadH: 3.5, bottomGap: 3.5, qr: 22, qrPanel: 0, barcodeH: 12,
});

/* ---------- building blocks ---------- */

export const Cell = ({
  label,
  value,
  big = false,
  span = false,
  divider = false,
  last = false, // last row of a grid that has nothing below it (no double border)
  s = A4,
  children,
}) => (
  <div
    style={{
      ...s.cell,
      ...(span ? { gridColumn: "1 / -1" } : null),
      ...(divider ? { borderRight: s.LINE } : null),
      ...(last ? { borderBottom: "none" } : null),
    }}
  >
    <div style={s.label}>{label}</div>
    {children ?? <div style={{ ...s.value, ...(big ? s.valueBig : null) }}>{value}</div>}
  </div>
);

// Square check-boxes: the selected QC type is filled black
export const QcType = ({ value, s = A4 }) => {
  const active = normalizeQc(value);
  return (
    <div style={s.qcRow}>
      {QC_OPTIONS.map((o) => (
        <div key={o.key} style={s.qcItem}>
          <span style={{ ...s.box, ...(active === o.key ? s.boxOn : null) }} />
          {o.label}
        </div>
      ))}
    </div>
  );
};

// Code128 barcode drawn straight into an <svg>
export const Barcode = ({ value, s = A4 }) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.innerHTML = "";
    if (!value) return;
    try {
      JsBarcode(el, value, {
        format: "CODE128",
        width: 3,
        height: 60,
        displayValue: true,
        fontSize: 22,
        textMargin: 3,
        margin: 0,
        background: "#ffffff",
        lineColor: "#000000",
      });
    } catch (err) {
      console.error("Barcode error:", err);
    }
  }, [value]);
  return <svg ref={ref} style={s.barcode} />;
};

// Logo + company name (one row) + title bar
export const StickerHeader = ({ logoUrl, title, s = A4 }) => (
  <>
    <div style={s.header}>
      {logoUrl && <img src={logoUrl} alt="" style={s.logo} />}
      <div style={s.company}>{COMPANY_NAME}</div>
    </div>
    <div style={s.titleBar}>{title}</div>
  </>
);

// Portrait footer: QR + barcode (barcode omitted -> QR centred)
export const StickerFooter = ({ qrValue, barcodeValue, s = A4 }) => (
  <div style={{ ...s.bottom, ...(barcodeValue ? null : { justifyContent: "center" }) }}>
    <QRCodeSVG value={qrValue} size={256} level="M" marginSize={0} style={s.qr} />
    {barcodeValue ? (
      <div style={s.barcodeWrap}>
        <Barcode value={barcodeValue} s={s} />
      </div>
    ) : null}
  </div>
);

// Landscape right-hand QR column
export const QrPanel = ({ qrValue, s = A6L }) =>
  SHOW_QR ? (
    <div style={s.qrPanel}>
      <QRCodeSVG value={qrValue} size={256} level="M" marginSize={0} style={s.qr} />
    </div>
  ) : null;