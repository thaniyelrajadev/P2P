import React from "react";
import classes from "./CommonStepper.module.css";

const CommonStepper = ({ steps, currentStep, onStepClick }) => {

  const progress = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className={classes.stepper}>
      
      <div className={classes.track} />
      <div
        className={classes.progress}
        style={{ width: `${progress}%` }}
      />

      {steps.map((step, index) => {
        const stepNumber = index + 1;

        return (
          <div
            key={index}
            className={classes.stepItem}
            onClick={() => onStepClick(stepNumber)}
          >
            <div
              className={`${classes.icon} ${
                currentStep === stepNumber ? classes.activeIcon : ""
              }`}
            >
              {step.icon}
            </div>

            <div
              className={`${classes.label} ${
                currentStep === stepNumber ? classes.activeLabel : ""
              }`}
            >
              {step.title}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CommonStepper;