import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';


export const SearchPalletTable = (showFormHandler,actions,active,activityId) => {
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
    
    /* {
      title: 'Location Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.locationMaster?.locationName ?? ''}</span>;
      },
    }, */
    {
      title: 'Unit',
      align:'left',
      render: rowData => {
        return <span>{rowData.unitName}</span>;
      },
    },{
      title: 'Location Name',
      align:'left',
      render: rowData => {
        return <> {[0,2].includes(rowData.palTrStatusId) ? (
<span >{rowData.locationMaster?.locationName ?? "N/A"}</span>
        ) : ( <span onClick={showFormHandler(rowData,actions[3])} style={{ color: 'blue',cursor:"pointer" }} >{rowData.locationMaster?.locationName ?? "N/A"}</span>
        )}
        
        </>;
      },
    },
   /*  {
      title: 'Pallet Number',
      align:'left',
      render: rowData => {
        return <> {[2].includes(rowData.palTrStatusId) ? (
<span >{rowData.palletMaster?.palletNumber ?? ''}</span>
        ) : ( <span onClick={showFormHandler(rowData,actions[2])} style={{ color: 'blue',cursor:"pointer" }} >{rowData.palletMaster?.palletNumber ?? ''}</span>
        )}
        
        </>;
      },
    }, */
    {
      title: 'Type',
      align:'left',
      render: rowData => {
        return <span>{rowData.type}</span>;
      },
    },
    {
      title: 'Grade',
      align:'left',
      val:"productMaster.quality",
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
      title: 'Size B',
      align:'center',
      render: rowData => {
        return <span>{rowData.sizeB}</span>;
      },
    },
    {
      title: 'Bndls',
      align: 'center',
      render: rowData => {
        return (
          <span>
            {[1, 2].includes(rowData.palTrStatusId) 
              ? rowData.balanceBundles 
              : rowData.bundlesTaken}
          </span>
        );
      },
    },
    
    {
      title: 'Reams',
      align:'center',
      render: rowData => {
        return (
          <span>
            {[1, 2].includes(rowData.palTrStatusId) 
              ? rowData.balanceReams 
              : rowData.reamsTaken}
          </span>
        );
      },
    },
    
    {
      title: 'Weight',
      align:'center',
      render: rowData => {
        const totalWeight = 
        (parseFloat(rowData.bundlesTaken) * parseFloat(rowData.bundleWeight)) + 
        (parseFloat(rowData.reamsTaken) * parseFloat(rowData.reamWeight));
       return (
          <span>
            {[1, 2].includes(rowData.palTrStatusId) 
              ? rowData.totalWeight 
              : (totalWeight).toFixed(2)}
          </span>
        );
      },
    },
  /*   {
      title: 'Rack Number',
      align:'left',
      render: rowData => {
        return <span>{rowData.rackMaster?.rackNumber ?? ''}</span>;
      },
    }, */
    ...(active==="Yes" ? [
    {
      title: 'Rack Number',
      align:'left',
     // val:"rackMaster.rackNumber",
      render: rowData => {
        return <span>{rowData.rackMaster?.rackNumber ?? ''}</span>;
      },
    }, ...([138].includes(activityId) ? [
    {
      title: 'Rack',
      align:'left',
      render: rowData => {
        return <> {[2].includes(rowData.palTrStatusId) ? (
<span ></span>
        ) : ( <span onClick={showFormHandler(rowData,actions[2])} style={{ color: 'blue',cursor:"pointer" }} ><FaIcons.FaExchangeAlt/> </span>
        )}
        
        </>;
      },
    },]:[]),
    {
      title: 'MFG. Date',
      align:'left',
      render: rowData => {
        return <span>{rowData.mafDate ?? ''}</span>;
      },
    },
    {
      title: 'No of Days',
      align: 'center',
      render: (rowData) => {
        const currentDate = new Date();
        const expecDate = new Date(rowData.mafDate);
        const noOfDays = differenceInDays(currentDate, expecDate);
        return <span style={getRowStyle(rowData)}>{noOfDays}</span>;
      },
    }, ...([138].includes(activityId) ? [
    {
      title: 'Edit',
      align:'center',
      render: rowData => {
        return (
          <>
          <span>
            {[0,2].includes(rowData.palTrStatusId) ? (
              <span ><FaIcons.FaEdit style={{ color: 'grey' }}/></span>
              ) : 
              parseFloat(rowData.rackId) > 0 ?  (
      <span  ><FaIcons.FaEdit style={{ color: 'grey' }} ></FaIcons.FaEdit></span>
    ):  (<FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"edit")}></FaIcons.FaEdit>
    ) }
  </span>
</>
);
},
},
    {
      title: 'Check Out',
      align:'center',
      render: rowData => {
        return (
          <>
          <span>
            { [0,2].includes(rowData.palTrStatusId) ? (
              <span ><FaIcons.FaShoppingCart style={{ color: 'grey' }}/></span>
              ) : parseFloat(rowData.rackId) > 0 ? ( <FaIcons.FaShoppingCart style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaShoppingCart>
     ) :
      (
      <span ><FaIcons.FaShoppingCart style={{ color: 'grey' }}/></span>
    )}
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
              {[0].includes(rowData.palTrStatusId) ? (
                <FaIcons.FaTimesCircle
                style={{ color: 'grey' }}
                />
              ) :
              [1].includes(rowData.palTrStatusId) ? (
                <FaIcons.FaTimesCircle
                  style={{ cursor: 'pointer',color: 'red' }}
                  onClick={showFormHandler(rowData,actions[0])}
                />
              ) : (
                <span  style={{ color: 'grey' }}>Cancelled</span>
              )}
            </span>
          </>
        );
      },
    },]:[]),]:[{
      title: 'Dispatched. Date',
      align:'center',
      render: rowData => {
        return <span>{rowData.checkOutDate ?? ''}</span>;
      },
    },
    {
      title: 'Order Number',
      align:'center',
      render: rowData => {
        return <span>{rowData.orderNumber ?? ''}</span>;
      },
    },])
    ];
  };
  
  export default SearchPalletTable;
  