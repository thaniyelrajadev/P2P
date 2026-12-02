import React, { forwardRef, useEffect, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import JsBarcode from "jsbarcode";

// ---------- things you may want to change ----------
const COMPANY_NAME = "SRIPATHI PAPER BOARD";

// Keep this as "mm" when the stored deckle value is in millimetres.
// Change to "cm" if your JumboRoll.deckleWidth is actually stored in cm.
const DECKLE_UNIT = "cm";

// Sticker / paper size
const PAGE_W = "105mm";
const PAGE_H = "148mm";

// Printed 1 mm shorter than the page so the browser never spills
// onto a blank second page.
const STICKER_H = "147mm";
// ---------------------------------------------------

const clean = (v) =>
  v === undefined ||
  v === null ||
  String(v).trim() === ""
    ? "-"
    : String(v).trim();

const num = (v) => {
  if (v === undefined || v === null || v === "") {
    return "-";
  }

  const n = Number(v);

  if (Number.isNaN(n)) {
    return String(v);
  }

  return n.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });
};

/* ---------- styles ---------- */

const LINE = "0.4mm solid #000";

const S = {
  sticker: {
    width: PAGE_W,
    height: STICKER_H,
    padding: 0,
    background: "#fff",
    color: "#000",
    fontFamily: "Arial, Helvetica, sans-serif",
    boxSizing: "border-box",
    overflow: "hidden",
  },

  frame: {
    width: "100%",
    height: "100%",
    border: "0.6mm solid #000",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "3mm",
    padding: "2.5mm 3.5mm",
    borderBottom: "0.6mm solid #000",
    flex: "0 0 auto",
  },

  logo: {
    height: "14mm",
    maxWidth: "26mm",
    objectFit: "contain",
    display: "block",
  },

  company: {
    flex: 1,
    minWidth: 0,
    fontSize: "15pt",
    fontWeight: 800,
    letterSpacing: "0.3mm",
    lineHeight: 1,
    whiteSpace: "nowrap",
  },

  grid: {
    flex: 1,
    minHeight: 0,
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gridTemplateRows: "repeat(5, minmax(0, 1fr))",
  },

  cell: {
    padding: "1.8mm 3mm 2mm",
    borderBottom: LINE,
    boxSizing: "border-box",
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },

  label: {
    fontSize: "7pt",
    fontWeight: 600,
    lineHeight: 1.1,
    marginBottom: "0.8mm",
  },

  value: {
    fontSize: "13pt",
    fontWeight: 800,
    lineHeight: 1.15,
    wordBreak: "break-word",
  },

  valueBig: {
    fontSize: "21pt",
    lineHeight: 1.05,
  },

  bottom: {
    flex: "0 0 auto",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "4mm",
    padding: "3.5mm 3.5mm",
  },

  qr: {
    width: "33mm",
    height: "33mm",
    display: "block",
    flex: "0 0 auto",
  },

  barcodeWrap: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    alignItems: "center",
  },

  barcode: {
    width: "100%",
    height: "18mm",
    display: "block",
  },
};

/* ---------- reusable cell ---------- */

const Cell = ({
  label,
  value,
  big = false,
  span = false,
  divider = false,
}) => (
  <div
    style={{
      ...S.cell,
      ...(span ? { gridColumn: "1 / -1" } : null),
      ...(divider ? { borderRight: LINE } : null),
    }}
  >
    <div style={S.label}>{label}</div>

    <div
      style={{
        ...S.value,
        ...(big ? S.valueBig : null),
      }}
    >
      {value}
    </div>
  </div>
);

/* ---------- Code128 barcode ---------- */

const Barcode = ({ value }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) {
      return;
    }

    try {
      JsBarcode(ref.current, value, {
        format: "CODE128",
        width: 2,
        height: 60,
        displayValue: true,
        fontSize: 16,
        textMargin: 2,
        margin: 0,
        background: "#ffffff",
        lineColor: "#000000",
      });
    } catch (err) {
      console.error("Barcode error:", err);
    }
  }, [value]);

  return <svg ref={ref} style={S.barcode} />;
};

/* ---------- Roll Sticker ---------- */

const RollSticker = forwardRef(({ data, logoSrc }, ref) => {
  /*
   * These values are read from the dynamic row passed from JumboSearch.
   *
   * Expected data:
   * {
   *   company,
   *   parentRollNo,
   *   lotNo,
   *   date,
   *   quality,
   *   gsm,
   *   rate
   * }
   */

  const company = clean(data?.company || COMPANY_NAME);

  const rollNo = clean(
    data?.parentRollNo ||
      data?.jumboNumber ||
      data?.rollNo
  );

  const lotNo = clean(
    data?.lotNo ||
      data?.batchNo
  );

  const date = clean(
    data?.date ||
      data?.jumboDate
  );

  const product = clean(
    data?.quality ||
      data?.product
  );

  const gsm = num(data?.gsm);

  const actualWeight = num(
    data?.actWeightMt
  );
  
  const calWeight = num(
    data?.calWeight
  );

  const deckleNum = num(
    data?.rate ??
      data?.deckleWidth
  );

  const deckle =
    deckleNum === "-"
      ? "-"
      : `${deckleNum} ${DECKLE_UNIT}`.trim();

  /*
   * QR content for this particular roll.
   *
   * Example:
   * ROLL:1-202609-0012|
   * LOT:BATCH-10025|
   * DATE:2026-09-28|
   * PRODUCT:Kraft Liner|
   * GSM:250|
   * DECKLE:117
   */
  const qrValue = [
    `ROLL:${rollNo}`,
    `LOT:${lotNo}`,
    `DATE:${date}`,
    `PRODUCT:${product}`,
    `GSM:${gsm}`,
    `DECKLE:${deckleNum}`,
  ].join("|");

  /*
   * Make the logo URL absolute so it also works
   * when outerHTML is copied into the print iframe.
   */
  let logoUrl = null;

  if (logoSrc) {
    try {
      logoUrl = new URL(
        logoSrc,
        window.location.href
      ).href;
    } catch (error) {
      console.error("Unable to resolve logo URL:", error);
      logoUrl = logoSrc;
    }
  }

  return (
    <div
      ref={ref}
      style={S.sticker}
    >
      <div style={S.frame}>

        {/* HEADER */}
        <div style={S.header}>
          {logoUrl && (
            <img
              src={logoUrl}
              alt=""
              style={S.logo}
            />
          )}

          <div style={S.company}>
            {company}
          </div>
        </div>

        {/* DETAILS */}
        <div style={S.grid}>

          <Cell
            label="Roll No."
            value={rollNo}
            big
            span
          />

          <Cell
            label="Lot No."
            value={lotNo}
            divider
          />

          <Cell
            label="Date of production"
            value={date}
          />

          <Cell
            label="Product"
            value={product}
            span
          />

          <Cell
            label="GSM"
            value={gsm}
            divider
          />

          <Cell
            label="Deckle width"
            value={deckle}
          />
          <Cell
  label="Actual Weight"
  value={actualWeight === "-" ? "-" : `${actualWeight} MT`}
  divider
/>

<Cell
  label="Calculated Weight"
  value={calWeight === "-" ? "-" : `${calWeight} MT`}
/>

        </div>

        {/* QR + BARCODE */}
        <div style={S.bottom}>

          <QRCodeSVG
            value={qrValue}
            size={256}
            level="M"
            marginSize={0}
            style={S.qr}
          />

          <div style={S.barcodeWrap}>
            <Barcode value={rollNo} />
          </div>

        </div>

      </div>
    </div>
  );
});

RollSticker.displayName = "RollSticker";

export default RollSticker;

/* ---------- Printing ---------- */

const PRINT_CSS = `
  @page {
    size: ${PAGE_W} ${PAGE_H};
    margin: 0;
  }

  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  html,
  body {
    margin: 0;
    padding: 0;
    width: ${PAGE_W};
    height: ${PAGE_H};
    overflow: hidden;
    background: #fff;
  }
`;

/*
 * Prints the exact RollSticker DOM node.
 *
 * Usage:
 *
 * const html = rollStickerRef.current;
 * printRollSticker(html);
 */
export const printRollSticker = (node) => {
  if (!node) {
    console.error("RollSticker print node is not available.");
    return;
  }

  const html =
    `<!doctype html>` +
    `<html>` +
    `<head>` +
    `<meta charset="utf-8" />` +
    `<title>Roll Sticker</title>` +
    `<style>${PRINT_CSS}</style>` +
    `</head>` +
    `<body>` +
    `${node.outerHTML}` +
    `</body>` +
    `</html>`;

  const blob = new Blob(
    [html],
    {
      type: "text/html",
    }
  );

  const url = URL.createObjectURL(blob);

  const iframe = document.createElement("iframe");

  iframe.setAttribute(
    "aria-hidden",
    "true"
  );

  iframe.style.cssText =
    "position:fixed;" +
    "right:0;" +
    "bottom:0;" +
    "width:0;" +
    "height:0;" +
    "border:0;" +
    "visibility:hidden;";

  document.body.appendChild(iframe);

  let cleaned = false;

  const cleanup = () => {
    if (cleaned) {
      return;
    }

    cleaned = true;

    if (iframe.parentNode) {
      iframe.parentNode.removeChild(iframe);
    }

    URL.revokeObjectURL(url);
  };

  iframe.onload = () => {
    const win = iframe.contentWindow;
    const doc = win.document;

    if (!win || !doc) {
      cleanup();
      return;
    }

    /*
     * Wait for all images, especially the company logo,
     * before opening the print dialog.
     */
    const pendingImages = Array.from(
      doc.images
    ).map((img) => {
      if (img.complete) {
        return Promise.resolve();
      }

      return new Promise((resolve) => {
        img.onload = resolve;
        img.onerror = resolve;
      });
    });

    Promise.all(pendingImages).then(() => {
      win.onafterprint = cleanup;

      win.focus();

      win.print();

      /*
       * Fallback because some browsers do not fire
       * onafterprint consistently.
       */
      setTimeout(cleanup, 60000);
    });
  };

  iframe.src = url;
};