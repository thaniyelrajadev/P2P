import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const SearchReelTable = (showFormHandler,actions,active,activityId) => {
  const getRowStyle = (rowData) => {
    const noOfDays = differenceInDays(new Date(), new Date(rowData.mafDate));
    let backgroundColor = '';
    if (noOfDays <= 15) {
      backgroundColor = 'green';
    } else {
      backgroundColor = 'red';
    }
    return {
      backgroundColor: backgroundColor,
      padding: "5px",
      display: "block",
      color: "white"
    };
  };
  
  
  return [
    {
      title: 'Unit',
      align:'center',
      render: rowData => {
        return <span>{rowData.unitName}</span>;
      },
    },
    {
      title: 'Reel Number',
      align:'center',
      render: rowData => {
        return <span>{rowData.reelNumber}</span>;
      },
    },
    {
      title: 'Type',
      align:'left',
      render: rowData => {
        return <span>{rowData.type}</span>;
      },
    },
    {
      title: 'Zone',
      align:'left',
      render: rowData => {
        return <> {[2].includes(rowData.reelStatusId) ? (
<span >{rowData.zoneMaster?.zoneName ?? "N/A"}</span>
        ) : ( <span onClick={showFormHandler(rowData,actions[3])} style={{ color: 'blue',cursor:"pointer" }} >{rowData.zoneMaster?.zoneName ?? "N/A"}</span>
        )}
        
        </>;
      },
    },
    /* {
      title: 'Zone',
      align:'left',
      render: rowData => {
        return <span>{rowData.zoneMaster?.zoneName ?? "N/A"}</span>;
      },
    }, */
    {
      title: 'Grade',
      align:'center',
      render: rowData => {
        return <span>{rowData.productMaster?.quality ?? ''}</span>;
      },
    },
    {
      title: 'GSM',
      align:'center',
      render: rowData => {
        return <span>{rowData.gsm}</span>;
      },
    },
    {
      title: 'Size A',
      align:'center',
      render: rowData => {
        return <span>{rowData.sizeA}</span>;
      },
    },
   
    
    {
      title: 'Weight',
      align:'center',
      render: rowData => {
        return <span>{rowData.weight}</span>;
      },
    },
    {
      title: 'Mfg.Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.mafDate}</span>;
      },
    },...(active==="Yes" ? [
    {
      title: 'No of Days',
      align: 'center',
      render: (rowData) => {
        const currentDate = new Date();
        const expecDate = new Date(rowData.mafDate);
        const noOfDays = differenceInDays(currentDate, expecDate);
        return <span style={getRowStyle(rowData)}>{noOfDays}</span>;
      },
    }, ...([140].includes(activityId) ? [
    {
      title: 'Edit',
      align:'center',
      render: rowData => {
        return (
          <>
          <span>
            {[0,2].includes(rowData.reelStatusId)  ?  (
      <span  ><FaIcons.FaEdit style={{ color: 'grey' }}></FaIcons.FaEdit></span>
    ):  (<FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
    ) }
  </span>
</>
);
},
},{
      title: 'Check Out',
      align:'center',
      render: rowData => {
        return (
          <>
           <span>
            {[0,2].includes(rowData.reelStatusId)  ?  (
      <span  ><FaIcons.FaShoppingCart style={{ color: 'grey' }}></FaIcons.FaShoppingCart></span>
    ):  (<FaIcons.FaShoppingCart style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"CheckOut")}></FaIcons.FaShoppingCart>
    ) }
  </span>



     
</>
);
},
},
    {
      title: 'Cancel',
      align:'center',
      render: rowData => {
        return (
          <>
            <span>
              {[0].includes(rowData.reelStatusId) ? (
                <span  style={{ color: 'grey' }}>Processed</span>
              ) : [1].includes(rowData.reelStatusId) ? (
                <FaIcons.FaTimesCircle
                  style={{ cursor: 'pointer',color: 'red' }}
                  onClick={showFormHandler(rowData,actions[2])}
                />
              ) : [2].includes(rowData.reelStatusId) ? (
                <span  style={{ color: 'grey' }}>Cancelled</span>
              ):""}
            </span>
          </>
        );
      },
    },]:[]),]:[ {
      title: 'Check Out Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.checkOutDate}</span>;
      },
    }, {
      title: 'Order Number',
      align:'center',
      render: rowData => {
        return <span>{rowData.orderNumber}</span>;
      },
    }])
       
    ];
  };
  
  export default SearchReelTable;
  