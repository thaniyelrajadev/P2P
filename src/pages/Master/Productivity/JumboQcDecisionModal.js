// import React from "react";

// const JumboQcDecisionModal = ({ open, data, onClose }) => {
//   if (!open) return null;

//   const getValue = (value) => {
//     return value !== null && value !== undefined && value !== ""
//       ? value
//       : "-";
//   };

//   const fieldStyle = {
//     border: "1px solid #e9ecef",
//     borderRadius: "6px",
//     padding: "10px 12px",
//     background: "#f8f9fa",
//     minHeight: "58px",
//     boxSizing: "border-box",
//   };

//   const labelStyle = {
//     display: "block",
//     marginBottom: "7px",
//     fontSize: "12px",
//     fontWeight: 600,
//     color: "#6c757d",
//   };

//   const valueStyle = {
//     fontSize: "14px",
//     fontWeight: 600,
//     color: "#343a40",
//     wordBreak: "break-word",
//   };

//   const renderField = (label, value) => (
//     <div style={fieldStyle}>
//       <label style={labelStyle}>{label}</label>
//       <div style={valueStyle}>{getValue(value)}</div>
//     </div>
//   );

//   return (
//     <div
//       style={{
//         position: "fixed",
//         inset: 0,
//         background: "rgba(0, 0, 0, 0.45)",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         padding: "15px",
//         zIndex: 10000,
//       }}
//       onClick={onClose}
//     >
//       <div
//         style={{
//           width: "660px",
//           maxWidth: "100%",
//           maxHeight: "90vh",
//           overflowY: "auto",
//           background: "#ffffff",
//           borderRadius: "10px",
//           boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
//         }}
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* HEADER */}
//         <div
//           style={{
//             padding: "16px 20px",
//             borderBottom: "1px solid #e9ecef",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//           }}
//         >
//           <div>
//             <h3 style={{ margin: 0, fontSize: "17px", color: "#212529" }}>
//               QC Details
//             </h3>

//             <div
//               style={{
//                 marginTop: "5px",
//                 fontSize: "12px",
//                 color: "#868e96",
//               }}
//             >
//               Jumbo ID: {getValue(data.jumboId)}
//             </div>
//           </div>

//           <span
//             style={{
//               padding: "5px 11px",
//               background: "#e7f5ff",
//               border: "1px solid #a5d8ff",
//               borderRadius: "15px",
//               color: "#1971c2",
//               fontSize: "12px",
//               fontWeight: 700,
//             }}
//           >
//             View Mode
//           </span>
//         </div>

//         {/* BODY */}
//         <div style={{ padding: "20px" }}>
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
//               gap: "14px",
//             }}
//           >
//             {renderField("QC Status", data.statusName)}
//             {renderField("Defect Type", data.defectType)}
//             {renderField("Average GSM", data.avgGsm)}
//             {renderField("Average Caliper", data.avgCaliper)}
//             {renderField("Brightness", data.brightness)}
//             {renderField("No. of Holes", data.noOfHole)}
//             {renderField("QC Bulk", data.qcBulk)}
//           </div>

//           {/* QC REMARKS */}
//           <div
//             style={{
//               ...fieldStyle,
//               marginTop: "14px",
//               minHeight: "90px",
//             }}
//           >
//             <label style={labelStyle}>QC Remarks</label>
//             <div
//               style={{
//                 ...valueStyle,
//                 fontWeight: 400,
//                 whiteSpace: "pre-wrap",
//               }}
//             >
//               {getValue(data.remarks)}
//             </div>
//           </div>
//         </div>

//         {/* FOOTER */}
//         <div
//           style={{
//             padding: "14px 20px",
//             borderTop: "1px solid #e9ecef",
//             display: "flex",
//             justifyContent: "flex-end",
//           }}
//         >
//           <button
//             type="button"
//             onClick={onClose}
//             style={{
//               padding: "8px 22px",
//               border: "1px solid #ced4da",
//               borderRadius: "6px",
//               background: "#ffffff",
//               color: "#495057",
//               cursor: "pointer",
//               fontSize: "13px",
//               fontWeight: 600,
//             }}
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default JumboQcDecisionModal;

import React from "react";
import { FiX } from "react-icons/fi";

const JumboQcDecisionModal = ({ open, data, onClose }) => {
  if (!open || !data) return null;

  const getValue = (v) => (v !== null && v !== undefined && v !== "" ? v : "-");

  const renderField = (label, value) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <span style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>
        {label}
      </span>
      <span
        style={{
          fontSize: 13,
          color: "#0f172a",
          fontWeight: 600,
          wordBreak: "break-word",
        }}
      >
        {getValue(value)}
      </span>
    </div>
  );

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 15,
        zIndex: 100000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 400,
          maxWidth: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#fff",
          borderRadius: 8,
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 14px",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <div>
            <strong style={{ fontSize: 14 }}>QC Details</strong>
            <div style={{ fontSize: 11, color: "#868e96" }}>
              Jumbo ID: {getValue(data.jumboId)}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            title="Close"
            style={{
              background: "#ff0000",
              border: "none",
              borderRadius: 4,
              width: 26,
              height: 26,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <FiX size={16} color="#fff" stroke="#fff" />
          </button>
        </div>

        {/* BODY */}
        <div
          style={{
            padding: 14,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "10px 14px",
          }}
        >
          {renderField("QC Status", data.statusName)}
          {renderField("Defect Type", data.defectType)}
          {renderField("Average GSM", data.avgGsm)}
          {renderField("Average Caliper", data.avgCaliper)}
          {renderField("Brightness", data.brightness)}
          {renderField("No. of Holes", data.noOfHole)}
          {renderField("QC Bulk", data.qcBulk)}

          <div style={{ gridColumn: "1 / -1" }}>
            <span style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>
              QC Remarks
            </span>
            <div
              style={{
                marginTop: 2,
                fontSize: 13,
                color: "#0f172a",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                background: "#f8f9fa",
                border: "1px solid #e9ecef",
                borderRadius: 6,
                padding: "6px 8px",
                maxHeight: 120,
                overflowY: "auto",
              }}
            >
              {getValue(data.remarks)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JumboQcDecisionModal;
