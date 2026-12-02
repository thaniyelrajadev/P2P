import React from "react";
import classes from "./ApprovalLoader.module.css";
import * as FaIcons from "react-icons/fa";

const ApprovalLoader = ({ show = false, text = "Processing Approval..." }) => {
  if (!show) return null;

  return (
    <div className={classes.overlay}>
      <div className={classes.loaderBox}>

        <div className={classes.iconWrapper}>
          <FaIcons.FaCheckCircle className={classes.icon} />
        </div>

        <div className={classes.spinner}></div>

        <p className={classes.text}>{text}</p>

      </div>
    </div>
  );
};

export default ApprovalLoader;