import * as FaIcons from 'react-icons/fa'
const HistoryTable = () => {
    return [
      {
        title: 'GSM',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData.gsmRange} </span>}</>
          );
        },
      },{
        title: 'Old Price',
        align: 'center',
        render: rowData => {
          const showStrike = rowData.oldPrice && rowData.oldPrice !== rowData.newPrice;
          return (
            <span style={{ textDecoration: showStrike ? 'line-through' : 'none', color: showStrike ? 'red' : 'black' }}>
              {rowData.oldPrice}
            </span>
          );
        },
      },{
        title: 'New Price',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData.newPrice} </span>}</>
          );
        },
      },{
        title: 'Revised By',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData?.user?.userName} </span>}</>
          );
        },
      },
      {
        title: 'Updated On',
        align: 'center',
        render: rowData => {
          return (
            <> {
              <span>{rowData?.revisedAt ? new Date(rowData?.revisedAt)?.toLocaleString("en-GB", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true // 24-hour format (set true for AM/PM)
              }) : ""} </span>}</>
          );
        },
      },
      
     
      {
        title: 'Remarks',
        align: 'center',
        render: rowData => {
          return <span>{rowData.remarks}</span>;
        },
      }
    ];
  };
  
  
  
  export default HistoryTable;
  
  
  