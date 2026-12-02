import React from "react";
import Barcode from "react-barcode";
import { FiCheckCircle } from "react-icons/fi";
import { FaPrint } from "react-icons/fa";
import classes from "./jumbo.module.css";

const BarcodeView = ({
  savedRollInfo,
  setIsPanelOpen,
  setDrawerMode,
  handlePrintRollSticker,
}) => {
  return (
    <div className={classes["barcode-view"]}>
      <div className={classes["barcode-success"]}>
        <FiCheckCircle />
        <p>
          Roll <strong>{savedRollInfo.rollNo}</strong> saved successfully.
        </p>
      </div>

      <div className={classes["sticker-preview"]}>
        <div className={classes["sticker-roll-no"]}>{savedRollInfo.rollNo}</div>
        <div className={classes["sticker-qty"]}>
          Qty: {savedRollInfo.qty || "-"}
        </div>
        <div className={classes["sticker-barcode"]}>
          <Barcode
            id={`barcode-print-${savedRollInfo.rollNo}`}
            value={savedRollInfo.rollNo}
            width={1.4}
            height={55}
            fontSize={12}
          />
        </div>
      </div>

      <div className={classes["form-actions"]}>
        <button
          type="button"
          className={classes["btn-secondary"]}
          onClick={() => {
            setIsPanelOpen(false);
            setDrawerMode("production");
          }}
        >
          Close
        </button>
        <button
          type="button"
          className={classes["btn-save"]}
          onClick={(e) => handlePrintRollSticker(e, savedRollInfo)}
        >
          <FaPrint /> Print Barcode
        </button>
      </div>
    </div>
  );
};

export default BarcodeView;