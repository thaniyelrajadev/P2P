import React from "react";
import { useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import "./PopupCardNew.css";

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

function PopupCardNew({ title, children, showBtn = true }) {
  const dispatch = useDispatch();

  const handleClose = () => {
    dispatch(modalActions.hideModalHandler());
  };

  return (
    <div className="pc-backdrop">
      <div className="pc-card">

        {title && (
          <div className="pc-header">
            <div className="pc-header-bar" />
            <span className="pc-title">{title}</span>
            {showBtn && (
              <button className="pc-close" onClick={handleClose} aria-label="Close">
                <CloseIcon />
              </button>
            )}
          </div>
        )}

        <div className="pc-body">
          {children}
        </div>

      </div>
    </div>
  );
}

export default PopupCardNew;
