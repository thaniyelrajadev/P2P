import { useState } from 'react';
import * as FaIcons from 'react-icons/fa'

const userType = localStorage.userType;
export const PublishDiscountTable = (showFormHandler) => {
  return [
    {
      title: "Form No",
      align: "center",
      render: rowData => {
        return <span>{rowData?.formNo}</span>
      }
    },
    ...(userType === "ClientUser" ? [] : [{
      title: 'Dealer',
      align: 'left',
      val: "dealers?.customerName",
      render: rowData => {
        return <span>{rowData?.dealers?.customerName}</span>;
      },
    }]),
    {
      title: 'Customer',
      align: 'left',
      val: "customers?.customerName",
      render: rowData => {
        return <span>{rowData?.customers?.customerName}</span>;
      },
    },
    {
      title: 'Product Category',
      align: 'left',
      render: rowData => {
        return <span>{rowData?.productGroupMaster?.groupName}</span>;
      },
    },
    {
      title: 'Discount Name',
      align: 'left',
      render: rowData => {
        return <span>{rowData.discountName === "Others" ? rowData?.discountName1 : rowData.discountName}</span>;
      },
    },
    {
      title: 'Req. Date',
      align: 'center',
      render: rowData => {
        return <span>{rowData.requestDate ? new Date(rowData.requestDate)?.toLocaleDateString("en-GB") : ""}</span>;
      },
    },
    {
      title: 'App. From Date',
      align: 'center',
      render: rowData => {
        return <span>{rowData.applicableFromDate ? new Date(rowData.applicableFromDate)?.toLocaleDateString("en-GB") : ""}</span>;
      },
    },
    {
      title: 'App. To Date',
      align: 'center',
      render: rowData => {
        return <span>{rowData.applicableToDate ? new Date(rowData.applicableToDate)?.toLocaleDateString("en-GB") : ""}</span>;
      },
    },
    {
      title: 'Reason',
      align: 'left',
      render: rowData => {
        return <TooltipWrapper text={rowData?.reasonForTheDiscount} />;
      },
    },
    //  ...(userType === "ClientUser" ? [] :[
    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        return userType === "ClientUser" ? <span style={rowData?.requestDiscountApprovalStatus?.statusName === "Published" ? { color: "red" } :{color: "green"}}>{rowData?.requestDiscountApprovalStatus?.statusName === "Published" ? "Pending" : rowData?.requestDiscountApprovalStatus?.statusName}</span> :
         <span style={rowData?.requestDiscountApprovalStatus?.statusName === "Approved" ? { color: "green" } : rowData?.requestDiscountApprovalStatus?.statusName === "Partially-Approved" ? { color: "orange", fontWeight: "bold" } : rowData?.requestDiscountApprovalStatus?.statusName === "Rejected" ? { color: "red" } : rowData?.requestDiscountApprovalStatus?.statusName === "Published" ? { color: "black", fontWeight: "bold", textDecoration: "underline" } : { color: "blue" }}>{rowData?.requestDiscountApprovalStatus?.statusName}</span>;

      },
    }
    // ])
    ,
    ...(userType !== "ClientUser" ? [{
      title: 'Publish',
      align: 'center',
      render: rowData => {
        return rowData?.requestDiscountApprovalStatusId === 30 ? <FaIcons.FaGlobe onClick={showFormHandler(rowData, "publish")} style={{ cursor: "pointer" }} /> :  <FaIcons.FaGlobe style={{ color: "grey" }} /> 
      }
    }] : []),
    {
      title: 'View',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaEye onClick={showFormHandler(rowData, "view")} style={{ cursor: "pointer" }} />
      }
    },
  ];
};

const TooltipWrapper = ({ text }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const MAX_LENGTH = 40; // ?? max visible length and tooltip line length

  // Function to split text into chunks of MAX_LENGTH characters
  const splitTextIntoLines = (str, maxLength) => {
    const regex = new RegExp(`.{1,${maxLength}}`, 'g');
    return str.match(regex) || [];
  };

  return (
    <div
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      style={{ position: 'relative', display: 'inline-block' }}
    >
      {/* Preview only 30 characters */}
      <span>{text && text.length > MAX_LENGTH ? `${text.substring(0, MAX_LENGTH)}...` : text}</span>

      {/* Full text tooltip in lines of 30 chars */}
      {showTooltip && text && (
        <div style={tooltipStyle}>
          {splitTextIntoLines(text, MAX_LENGTH).map((line, index) => (
            <div key={index}>{line}</div>
          ))}
        </div>
      )}
    </div>
  );
};

// Tooltip style
const tooltipStyle = {
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  backgroundColor: '#333',
  color: '#fff',
  padding: '5px',
  borderRadius: '4px',
  whiteSpace: 'nowrap',
  zIndex: 1000,
};

export default PublishDiscountTable

