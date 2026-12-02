import { useState } from 'react';
import * as FaIcons from 'react-icons/fa'
import ApprovalMenu from './ApprovalMenu';

export const ApprovalDiscountTable = (showFormHandler) => {
  return [
    {
      title: "Form No",
      align: "center",
      render: rowData => {
        return <span>{rowData?.formNo}</span>
      }
    },
    {
      title: 'Dealer',
      align: 'left',
      val: "dealers?.customerName",
      render: rowData => {
        return <span>{rowData?.dealers?.customerName}</span>;
      },
    },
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
        return <span>{rowData.createdOn ? new Date(rowData.createdOn).toLocaleString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }) : ""}</span>;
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
    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        return (
          rowData?.requestDiscountApprovalStatusId == 10 
          ? (rowData?.approvedBy ? <span>Re-Requested</span> : <span>{rowData?.  requestDiscountApprovalStatus?.statusName}</span>)
          : rowData?.requestDiscountApprovalStatusId == 20 
          ? <span>{rowData?.requestDiscountApprovalStatus?.statusName}</span>
          : rowData?.requestDiscountApprovalStatusId == 30 
          ? (rowData?.publishedBy ? <span>Re-Approved</span> : <span>{rowData?.  requestDiscountApprovalStatus?.statusName}</span>) 
          : rowData?.requestDiscountApprovalStatusId == 40 
          ? <span style={{color:"red"}}>{rowData?.requestDiscountApprovalStatus?.statusName}</span>
          : rowData?.requestDiscountApprovalStatusId == 50 
          ? (rowData?.acknowledgedBy ? <span>Re-Published</span> : <span>{rowData?.requestDiscountApprovalStatus?.statusName}</span>) 
          : <span>{rowData?.requestDiscountApprovalStatus?.statusName}</span>
      ) 
        // <span style={rowData?.requestDiscountApprovalStatus?.statusName === "Approved" ? { color: "green" } : rowData?.requestDiscountApprovalStatus?.statusName === "Rejected" ? { color: "red" } : { color: "blue" }}>{rowData?.requestDiscountApprovalStatus?.statusName}</span>;

      },
    },
    // {
    //   title: 'Edit',
    //   align: 'center',
    //   render: rowData => {
    //     return <FaIcons.FaEdit onClick={showFormHandler(rowData, "Edit")} style={{ cursor: "pointer" }} />
    //   }
    // },
    // {
    //   title: 'Create New Req.',
    //   align: 'center',
    //   render: rowData => {
    //     return <FaIcons.FaRegPaperPlane onClick={showFormHandler(rowData, "Edit")} style={{ cursor: "pointer" }} />
    //   }
    // },
    // {
    //   title: "History",
    //   align: "center",
    //   render: rowData => {
    //     return <FaIcons.FaHistory style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "History")} />
    //   }
    // }
    {
      title: 'Action',
      align: 'center',
      render: rowData => (
        <div style={{ height: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ApprovalMenu rowData={rowData} showFormHandler={showFormHandler} />
        </div>
      ),
    }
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

export default ApprovalDiscountTable

