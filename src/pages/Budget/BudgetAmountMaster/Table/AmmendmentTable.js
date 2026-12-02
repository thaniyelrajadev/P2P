import React, { useState } from 'react';
import * as FaIcons from 'react-icons/fa'

const roleId =localStorage.getItem("roleId")
export const AmmendmentTable = (showFormHandler,edit=false,status="") => {
  
    return [
        {
            title: 'Amd. Date',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.dateOfAmmendment}</span>;
            }
        },
        {
            title: 'Updated By',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.user?.personName}</span>;
            }
        },
        {
          title: 'Existing Amt.',
          align: 'right',
          render: rowData => {
              return <span>{rowData?.amount?rowData?.amount?.toLocaleString("en-IN"):0}</span>;
          }
      },
      {
          title: 'Revised Budget Amt.',
          align: 'right',
          render: rowData => {
              return <span>{rowData?.newAmount?rowData?.newAmount?.toLocaleString("en-IN"):0}</span>;
          }
      },
        {
            title: 'Reason',
            align: 'left',
            render: rowData =><TooltipWrapper text={rowData?.reason}/>
        },
        ...((["1","5","10"].includes(roleId) && edit && status!="Closed")? [{
            title: 'Edit',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
            },
        },]:[])
    ];
};

const TooltipWrapper = ({ text }) => {
    const [showTooltip, setShowTooltip] = useState(false);
  
    // Function to split text into chunks of 75 characters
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
        <span>{text && text.length > 20 ? `${text.substring(0, 20)}...` : text}</span>
        {showTooltip && (
          <div style={tooltipStyle}>
            {splitTextIntoLines(text, text.length).map((line, index) => (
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
    bottom: '100%', // Position above the text
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#333',
    color: '#fff',
    padding: '5px',
    borderRadius: '4px',
    whiteSpace: 'nowrap',
    zIndex: 1000,
  };
  

export default AmmendmentTable

