import { FaEdit, FaIcons, FaTrash } from "react-icons/fa";

export const PriceListTable = (showFormHandler,showDelete) => {
  return [
    {
      title: 'Product Category',
      align:'left',
      render: rowData => {
        return <span>{rowData?.productGroupMaster?.groupName}</span>;
      
      },
    },
    {
      title: 'Region Price List',
      align:'left',
      render: rowData => {
        return <span>{rowData?.regionName}</span>;
      
      },
    },
    ...(showDelete ? [{
      title: 'Delete',
      align:'center',
      render: rowData => {
        return <FaTrash onClick={showFormHandler(rowData,"Delete")} style={{cursor:"pointer",color:"red"}}/>;
      },
    }]:[]),
  ];
};


export default PriceListTable

