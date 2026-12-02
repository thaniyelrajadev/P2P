import React, { useEffect, useState } from "react";
import classes from "./ApprovalSuccessTick.module.css";

const ApprovalSuccessTick = ({
  show = false,
  message = "Approval Successful",
  seconds = 2,
  type = "success", // "success" or "error"
  onComplete
}) => {
  const [count, setCount] = useState(seconds);

  useEffect(() => {
    if (!show) return;

    setCount(seconds);

    const interval = setInterval(() => {
      setCount(prev => prev - 1);
    }, 1000);

    const timer = setTimeout(() => {
      if (onComplete) {
        onComplete();
      }
    }, seconds * 1000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [show, seconds, onComplete]);

  if (!show) return null;

  const isError = type === "error";

  return (
    <div className={classes.overlay}>
      <div className={classes.box}>
        <div className={classes.successAnimation}>
          {isError ? (
            <svg className={classes.errorMark} viewBox="0 0 52 52">
              <circle
                className={classes.errorCircleSvg}
                cx="26"
                cy="26"
                r="25"
                fill="none"
              />
              <line
                className={classes.errorLine}
                x1="16"
                y1="16"
                x2="36"
                y2="36"
              />
              <line
                className={classes.errorLine}
                x1="36"
                y1="16"
                x2="16"
                y2="36"
              />
            </svg>
          ) : (
            <svg className={classes.checkmark} viewBox="0 0 52 52">
              <circle
                className={classes.checkmarkCircle}
                cx="26"
                cy="26"
                r="25"
                fill="none"
              />
              <path
                className={classes.checkmarkCheck}
                fill="none"
                d="M14 27 L22 35 L38 18"
              />
            </svg>
          )}
        </div>

        <p className={isError ? classes.errorText : classes.text}>
          {message}
        </p>

        {/* Show counter only if redirect/callback exists */}
        {onComplete && (
          <p className={classes.counter}>
            Redirecting in {count}s...
          </p>
        )}
      </div>
    </div>
  );
};

export default ApprovalSuccessTick;