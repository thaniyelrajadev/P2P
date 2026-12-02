import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";

const DeckleRearrangeModal = ({ isOpen, onClose, onSave, deckleStr, loading }) => {
  const [order, setOrder] = useState([]);

  // Parse the deckle string into an array of objects when the modal opens
  useEffect(() => {
    if (isOpen && deckleStr) {
      const items = deckleStr.split("+").map((val, index) => ({
        id: `deckle-${index}-${val.trim()}`,
        value: val.trim()
      }));
      setOrder(items);
    } else {
      setOrder([]);
    }
  }, [isOpen, deckleStr]);

  if (!isOpen) return null;

  const handleDragStart = (e, index) => {
    e.dataTransfer.setData("text/plain", String(index));
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // Necessary to allow dropping
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    const dragIndex = Number(e.dataTransfer.getData("text/plain"));
    if (Number.isNaN(dragIndex) || dragIndex === dropIndex) return;

    setOrder((prev) => {
      const updated = [...prev];
      const [moved] = updated.splice(dragIndex, 1);
      updated.splice(dropIndex, 0, moved);
      return updated;
    });
  };

  const handleSave = () => {
    const newDeckleStr = order.map((item) => item.value).join(" + ");
    onSave(newDeckleStr);
  };

  return createPortal(
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0, fontSize: "16px", color: "#1f2937" }}>Rearrange Deckle Sizes</h3>
          <button onClick={onClose} style={closeBtnStyle} disabled={loading}>
            <FiX size={20} />
          </button>
        </div>

        <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "16px" }}>
          Drag and drop the values below to reorder this row's deckle sizes.
        </p>

        <div style={dropZoneStyle}>
          {order.length === 0 ? (
            <span style={{ color: "#9ca3af", fontSize: "13px" }}>No deckle size data</span>
          ) : (
            order.map((item, index) => (
              <div
                key={item.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, index)}
                style={chipStyle}
              >
                {item.value}
              </div>
            ))
          )}
        </div>

        <div style={footerStyle}>
          <button onClick={onClose} style={cancelBtnStyle} disabled={loading}>
            Cancel
          </button>
          <button onClick={handleSave} style={saveBtnStyle} disabled={loading || order.length === 0}>
            {loading ? "Saving..." : "Save Order"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

// --- Inline Styles for the Modal ---
const overlayStyle = {
  position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center",
  justifyContent: "center", zIndex: 10000
};
const modalStyle = {
  background: "#fff", borderRadius: "8px", width: "380px",
  padding: "20px", boxShadow: "0 10px 25px rgba(0,0,0,0.15)"
};
const headerStyle = {
  display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px"
};
const closeBtnStyle = {
  background: "none", border: "none", cursor: "pointer", color: "#6b7280"
};
const dropZoneStyle = {
  display: "flex", flexWrap: "wrap", gap: "10px", padding: "16px",
  background: "#f9fafb", border: "1px dashed #d1d5db", borderRadius: "6px", minHeight: "60px"
};
const chipStyle = {
  padding: "6px 12px", background: "#eff6ff", color: "#1d4ed8",
  border: "1px solid #bfdbfe", borderRadius: "16px", fontSize: "14px",
  fontWeight: "500", cursor: "grab", userSelect: "none"
};
const footerStyle = {
  display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px"
};
const cancelBtnStyle = {
  padding: "8px 16px", border: "1px solid #d1d5db", background: "#fff",
  borderRadius: "6px", cursor: "pointer", color: "#374151"
};
const saveBtnStyle = {
  padding: "8px 16px", border: "none", background: "#2563eb",
  borderRadius: "6px", cursor: "pointer", color: "#fff", fontWeight: "500"
};

export default DeckleRearrangeModal;