import React, { useState } from "react";
import classes from "./Stepper.module.css";

const Stepper = ({ steps, showStepper = true }) => {

  const [step, setStep] = useState(1);

  const progress =
    steps.length > 1 ? ((step - 1) / (steps.length - 1)) * 100 : 0;

  const renderContent = () => steps[step - 1]?.render?.() || null;

  const handleStepClick = (targetStep) => {
    if (targetStep < 1 || targetStep > steps.length) return;
    setStep(targetStep);
  };

  return (
    <div className={classes.wizardContainer}>
      
      {showStepper && steps.length > 0 && (
        <div className={classes.stepper}>

          <div className={classes.stepLineTrack} />

          <div
            className={classes.stepLineOverlay}
            style={{ width: `${progress}%` }}
          />

          {steps.map((s, i) => {
            const stepNumber = i + 1;

            return (
              <div
                key={i}
                className={classes.stepItem}
                onClick={() => handleStepClick(stepNumber)}
              >
                <div
                  className={`${classes.stepIcon} ${
                    step === stepNumber ? classes.activeIcon : ""
                  }`}
                >
                  {s.icon}
                </div>

                <div
                  className={`${classes.stepLabel} ${
                    step === stepNumber ? classes.activeLabel : ""
                  }`}
                >
                  {s.title}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className={classes.wizardCard}>
        <div className={classes.greenHeader}>
          <div className={classes.headerTitle}>
            {steps[step - 1]?.title}
          </div>
        </div>

        <div className={classes.stepContent}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Stepper;