import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'

// This is the table constant/settings which needed to render table elements

export const ApprovalTable = (showFormHandler,actions,columnsToShow) => {
  const columns = [
    {
      title: 'Region',
      align:'left',
      render: rowData => {
        return <span>{rowData.regionName}</span>;
      
      },
    },
    {
      title: 'PM 1',
      align:'center',
      
    render: (rowData) => {
      const showStatus = columnsToShow.includes('PM 1');
        return  <div style={{display:"flex",justifyContent:"space-around"}}> 
         {showStatus && (<div title="Status">
        <div> {["approved"].includes(`${rowData.approveStatus}`) ?
            <span onClick={showFormHandler(rowData,actions[0],"PM 1")}> <FaIcons.FaCheckCircle style={{ cursor: "pointer",color: "green" }} ></FaIcons.FaCheckCircle> 
            </span>:
             <span onClick={showFormHandler(rowData,actions[0],"PM 1")}><FaIcons.FaTimesCircle style={{ cursor: "pointer",color: "rgb(221, 104, 104)" }} >
              </FaIcons.FaTimesCircle></span>}
            </div>         </div> )}
      <div title="Price">
      <FaIcons.FaPrint style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1],"PM 1",)}></FaIcons.FaPrint>
         </div>
         <div title="Revised Price">
      <FaIcons.FaCalendar style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2],"PM 1",)}></FaIcons.FaCalendar>
         </div>
      
       </div> 
       
          
        
      },
    },
    {
      title: 'PM 2',
      align:'center',
      
    render: (rowData) => {
      const showStatus = columnsToShow.includes('PM 2');
        return  <div style={{display:"flex",justifyContent:"space-around"}}> 
       {showStatus && ( <div title="Status">
        <div> {["approved"].includes(`${rowData.approveStatus}`) ?
            <span onClick={showFormHandler(rowData,actions[0],"PM 2")}> <FaIcons.FaCheckCircle style={{ cursor: "pointer",color: "green" }} ></FaIcons.FaCheckCircle> 
            </span>:
             <span onClick={showFormHandler(rowData,actions[0],"PM 2")}><FaIcons.FaTimesCircle style={{ cursor: "pointer",color: "rgb(221, 104, 104)" }} >
              </FaIcons.FaTimesCircle></span>}
            </div>         </div> )}
      <div title="Price">
      <FaIcons.FaPrint style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1],"PM 2")}></FaIcons.FaPrint>
         </div>
         <div title="Revised Price">
      <FaIcons.FaCalendar style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2],"PM 1",)}></FaIcons.FaCalendar>
         </div>
       </div> 
          
        
      },
    },
    {
      title: 'PM 3',
      align:'center',
      
    render: (rowData) => {
      const showStatus = columnsToShow.includes('PM 3');
        return  <div style={{display:"flex",justifyContent:"space-around"}}> 
       {showStatus && ( <div title="Status">
        <div> {["approved"].includes(`${rowData.approveStatus}`) ?
            <span onClick={showFormHandler(rowData,actions[0],"PM 3")}> <FaIcons.FaCheckCircle style={{ cursor: "pointer",color: "green" }} ></FaIcons.FaCheckCircle> 
            </span>:
             <span onClick={showFormHandler(rowData,actions[0],"PM 3")}><FaIcons.FaTimesCircle style={{ cursor: "pointer",color: "rgb(221, 104, 104)" }} >
              </FaIcons.FaTimesCircle></span>}
            </div>         </div> )}
      <div title="Price">
      <FaIcons.FaPrint style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1],"PM 3")}></FaIcons.FaPrint>
         </div>
         <div title="Revised Price">
      <FaIcons.FaCalendar style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2],"PM 1",)}></FaIcons.FaCalendar>
         </div>
       </div> 
          
        
      },
    },
    {
      title: 'PM 4',
      align:'center',
      
    render: (rowData) => {
      const showStatus = columnsToShow.includes('PM 4');
        return  <div style={{display:"flex",justifyContent:"space-around"}}> 
        {showStatus && (<div title="Status">
        <div> {["approved"].includes(`${rowData.approveStatus}`) ?
            <span onClick={showFormHandler(rowData,actions[0],"PM 4")}> <FaIcons.FaCheckCircle style={{ cursor: "pointer",color: "green" }} ></FaIcons.FaCheckCircle> 
            </span>:
             <span onClick={showFormHandler(rowData,actions[0],"PM 4")}><FaIcons.FaTimesCircle style={{ cursor: "pointer",color: "rgb(221, 104, 104)" }} >
              </FaIcons.FaTimesCircle></span>}
            </div>         </div> )}
      <div title="Price">
      <FaIcons.FaPrint style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1],"PM 4")}></FaIcons.FaPrint>
         </div>
         <div title="Revised Price">
      <FaIcons.FaCalendar style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2],"PM 1",)}></FaIcons.FaCalendar>
         </div>
       </div> 
          
        
      },
    },
    {
      title: 'PM 5',
      align:'center',
      render: (rowData) => {
        const showStatus = columnsToShow.includes('PM 5');
        return  <div style={{display:"flex",justifyContent:"space-around"}}> 
       {showStatus && ( <div title="Status">
        <div> {["approved"].includes(`${rowData.approveStatus}`) ?
            <span onClick={showFormHandler(rowData,actions[0],"PM 5")}> <FaIcons.FaCheckCircle style={{ cursor: "pointer",color: "green" }} ></FaIcons.FaCheckCircle> 
            </span>:
             <span onClick={showFormHandler(rowData,actions[0],"PM 5")}><FaIcons.FaTimesCircle style={{ cursor: "pointer",color: "rgb(221, 104, 104)" }}>
              </FaIcons.FaTimesCircle></span>}
            </div>         </div> )}
      <div title="Price">
      <FaIcons.FaPrint style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1],"PM 5")}></FaIcons.FaPrint>
         </div>
         <div title="Revised Price">
      <FaIcons.FaCalendar style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2],"PM 1",)}></FaIcons.FaCalendar>
         </div>
       </div> 
          
        
      },
    },
    
   

      /*    {
            title: 'Discount',
            align:'center',
    
              render: rowData => {
                return <FaIcons.FaPercentage style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[0],"PM 1")}></FaIcons.FaPercentage>
              },      },

              {
                title: 'Approval',
                align:'center',
        
                  render: rowData => {
                    return <FaIcons.FaCheckCircle style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaCheckCircle>
                  },      }, */
      
  ];
  //const filteredColumns = columns.filter((column) => columnsToShow.includes(column.title));

  return columns;
};


export default ApprovalTable

