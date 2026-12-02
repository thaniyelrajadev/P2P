import React, { useState, useRef, useEffect, useCallback } from 'react';
import * as BsIcons from 'react-icons/bs'
import { ImCross } from "react-icons/im"
import { FiEdit, FiEdit2, FiTrash2, FiRotateCcw, FiCornerUpLeft } from 'react-icons/fi';
import * as FaIcons from 'react-icons/fa';
import { AiOutlineRollback } from 'react-icons/ai';

const ActionCell = ({ rowData, showFormHandler, activityId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [closeMenu]);

  const handleMenuClick = (action, rowData) => {
    closeMenu();
    const handler = showFormHandler(rowData, action);
    if (typeof handler === "function") {
      handler();
    }
  };

  const isReturnItemEnabled = ["Internal_Returnable Conversion", "External_Returnable Conversion"].includes(rowData?.chellanType) &&
    ["Dispatched", "APPROVAL_PENDING", "PARTIALLY_RECEIVED", "APPROVAL_PENDING"].includes(rowData?.dcStatus);
    const isApproveReturnDisabled =
  ![215, 216,210,211,212,213,214].includes(activityId) ||
  !["APPROVAL_PENDING"].includes(rowData?.dcStatus);
  return (
    <div style={{ position: "relative" }} ref={menuRef}>
      <FaIcons.FaEllipsisV
        style={{ cursor: "pointer", fontSize: "18px" }}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
      />

      {isOpen && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "22px",
            background: "#fff",
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
            borderRadius: "6px",
            padding: "6px 0",
            zIndex: 999,
            minWidth: "160px",
          }}
        >
          <MenuItem
            icon={<FiEdit2 size={14} />}
            label="Edit"
            onClick={() => handleMenuClick("edit", rowData)}
            disabled={rowData?.dcStatus !== "CREATED"}
          />

          <MenuItem
            icon={<FiRotateCcw size={14} />}
            label="Return Item"
            onClick={() => isReturnItemEnabled && handleMenuClick("returnItem", rowData)}
            // disabled={!isReturnItemEnabled}
            disabled={!isReturnItemEnabled || ["CREATED", "Verified", "Approved"].includes(rowData?.dcStatus)}
          />

          <MenuItem
            icon={<FiCornerUpLeft size={14} />}
            label="Approve Return DC"
            onClick={() => handleMenuClick("approveReturnPass", rowData)}
            disabled={isApproveReturnDisabled}
          />

          <MenuItem
            icon={<FiCornerUpLeft size={14} />}
            label="Return DC Edit"
            onClick={() => handleMenuClick("edittransac", rowData)}
            disabled={["CREATED", "Verified", "Approved"].includes(rowData?.dcStatus)}
          />

          {/* {activityId !== 210 && activityId !== 214 && (
            <MenuItem
              icon={<FaIcons.FaTruckLoading size={14} />}
              label="Dispatch"
              onClick={() => handleMenuClick("dipatchEntry", rowData)}
              disabled={["CREATED", "Verified"].includes(rowData?.dcStatus)}
            />)} */}

          <MenuItem
            icon={<FaIcons.FaLayerGroup size={14} />}
            label="View Batch"
            onClick={() => handleMenuClick("viewBatch", rowData)}
            disabled={["CREATED", "Verified", "Approved"].includes(rowData?.dcStatus)}
          />

          <MenuItem
            icon={<FaIcons.FaPrint size={14} />}
            label="Print"
            onClick={() => handleMenuClick("viewChellan", rowData)}
            disabled={["CREATED", "Verified", "Approved"].includes(rowData?.dcStatus)}
          />

      <MenuItem
            icon={<FaIcons.FaEye size={14} />}
            label="View"
            onClick={() => handleMenuClick("preViewChellan", rowData)}
          
          />

        </div>
      )}
    </div>
  );
};

const MenuItem = ({ icon, label, onClick, danger, disabled = false }) => (
  <div
    onClick={(e) => {
      e.stopPropagation();
      if (!disabled) onClick();
    }}
    style={{
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "8px 12px",
      cursor: disabled ? "not-allowed" : "pointer",
      color: danger ? "red" : (disabled ? "#ccc" : "#333"),
      fontSize: "13px",
      opacity: disabled ? 0.6 : 1,
    }}
    onMouseEnter={(e) => {
      if (!disabled) e.currentTarget.style.background = "#f5f5f5";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = "transparent";
    }}
  >
    {icon}
    {label}
  </div>
);

export const DcChellanJoTable = (showFormHandler, activityId) => {
  return [
    {
      title: 'Company Name',
      align: 'center',
      render: rowData => {
        return <span>{rowData.company?.companyName}</span>;
      },
    },
    {
      title: 'Supplier Name',
      align: 'center',
      render: rowData => {
        return <span>{rowData.supplier?.supplierName || rowData?.toCompany?.companyName}</span>;
      },
    },
    {
      title: 'Chellan Date',
      align: 'center',
      render: rowData => {
        return <span>{rowData.chellanDate}</span>;
      },
    },
    {
      title: 'Type',
      align: 'center',
      render: rowData => {
        return <span>{rowData.chellanType}</span>;
      },
    },{
      title: 'Gate Pass',
      align: 'center',
      render: rowData => {
        return <span>{rowData.gatePassNo}</span>;
      },
    },
    {
      title: 'Place Of Supply',
      align: 'center',
      render: rowData => {
        return <span>{rowData.supplyPlace}</span>;
      },
    },
    {
      title: 'E Bill',
      align: 'center',
      render: rowData => {
        return <span>{rowData.eBillNo}</span>;
      },
    },
    {
      title: 'PO JO No',
      align: 'center',
      render: rowData => {
        return <span>{rowData.poJoNo}</span>;
      },
    },
    {
      title: 'Expected Duration',
      align: 'center',
      render: rowData => {
        return <span>{rowData.excpDuration}</span>;
      },
    },
    ...([212, 213].includes(activityId) ? [
      {
        title: 'Status',
        align: 'center',
        render: rowData => {
          return <span onClick={() => {
            const handler = showFormHandler(rowData, "approveGatePass");
            if (typeof handler === "function") handler();
          }} style={{ color: "blue", cursor: "pointer" }}>
            {rowData.dcStatus}
          </span>;
        },
      },
    ] : [
      {
        title: 'Status',
        align: 'center',
        render: rowData => {
          return <span style={{ color: "grey", cursor: "not-allowed" }}>
            {rowData.dcStatus}
          </span>;
        },
      },
    ]),
    {
      title: 'Actions',
      align: 'center',
      render: rowData => {
        return <ActionCell rowData={rowData} showFormHandler={showFormHandler} activityId={activityId} />;
      },
    }
  ];
};

export default DcChellanJoTable;