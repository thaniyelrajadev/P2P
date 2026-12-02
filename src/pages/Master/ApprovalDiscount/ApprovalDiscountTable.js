import { useState } from 'react';
import * as FaIcons from 'react-icons/fa'

export const ApprovalDiscountTable = (showFormHandler) => {
  return [
    {
      title: 'Dealer',
      align: 'left',
      val: "dealers?.dealerDirectCustomer",
      render: rowData => {
        return <span>{rowData?.dealers?.dealerDirectCustomer}</span>;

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
      title: 'Req. Remarks',
      align: 'left',
      render: rowData => {
        return <TooltipWrapper text={rowData?.requestRemarks}/>;

      },
    }, 
    {
      title: 'Target Qty',
      align: 'right',
      render: rowData => {
        return <span>{rowData.targetQty}</span>;
      },
    },
    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        return <span style={{cursor:'pointer',color:"blue"}} onClick={showFormHandler(rowData,"Status")}>{rowData?.status}</span>;
      },
    },
    {
      title: 'Edit',
      align: 'center',
      render: rowData => {
         return <FaIcons.FaEdit onClick={showFormHandler(rowData,"Edit")} style={{cursor:"pointer"}}/>
        }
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

