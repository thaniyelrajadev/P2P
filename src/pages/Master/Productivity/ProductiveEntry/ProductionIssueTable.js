// ProductionIssueColumns.jsx  Column definitions with Add / Edit action icon
import React from "react";
import { ALL_FIELDS } from "./ProductionissueData";

const ADDABLE_FIELDS = ALL_FIELDS.filter((f) => f.addable);

const PlusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ width: 13, height: 13 }}
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const EditIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ width: 13, height: 13 }}
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
  </svg>
);

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ width: 11, height: 11 }}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);


const ProductionIssueTable = (openAddPopup, gsColor = "#2563eb") => {
  const fieldCols = ALL_FIELDS.map((field) => ({
    title: field.label,
    val: field.key,
    align: field.bold ? "left" : "left",
    width: "150px",
    render: (item) => {
      const value = item[field.key];
      if (!value) return <span></span>;
      return (
        <span style={field.bold ? { color: gsColor, fontWeight: 700 } : {}}>
          {value}
        </span>
      );
    },
  }));

  const actionCol = {
    title: "Action",
    val: "",
    align: "center",
    width: "120px",
    render: (item) => {
      const allFilled = ADDABLE_FIELDS.every((f) => item[f.key]);

      if (allFilled) {
        return (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              title="Edit Details"
              onClick={(e) => {
                e.stopPropagation();
                openAddPopup(item);
              }}
              style={{
                display:        "inline-flex",
                alignItems:     "center",
                justifyContent: "center",
                gap:            "5px",
                background:     "#f0fdf4",
                border:         "1px solid #86efac",
                color:          "#15803d",
                borderRadius:   "5px",
                padding:        "4px 10px",
                fontSize:       "0.74rem",
                fontWeight:     600,
                cursor:         "pointer",
                transition:     "all 0.15s",
                whiteSpace:     "nowrap",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background  = "#15803d";
                e.currentTarget.style.color       = "#fff";
                e.currentTarget.style.borderColor = "#15803d";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background  = "#f0fdf4";
                e.currentTarget.style.color       = "#15803d";
                e.currentTarget.style.borderColor = "#86efac";
              }}
            >
              <CheckIcon />
              <EditIcon />
              
            </button>
          </div>
        );
      }

      return (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            title="Add Details"
            onClick={(e) => {
              e.stopPropagation();
              openAddPopup(item);
            }}
            style={{
              display:        "inline-flex",
              alignItems:     "center",
              justifyContent: "center",
              gap:            "5px",
              background:     "#eff6ff",
              border:         `1px solid ${gsColor}`,
              color:          gsColor,
              borderRadius:   "5px",
              padding:        "4px 10px",
              fontSize:       "0.74rem",
              fontWeight:     600,
              cursor:         "pointer",
              transition:     "all 0.15s",
              whiteSpace:     "nowrap",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background  = gsColor;
              e.currentTarget.style.color       = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background  = "#eff6ff";
              e.currentTarget.style.color       = gsColor;
            }}
          >
            <PlusIcon />
            
          </button>
        </div>
      );
    },
  };

  return [...fieldCols, actionCol];
};

export default ProductionIssueTable;
