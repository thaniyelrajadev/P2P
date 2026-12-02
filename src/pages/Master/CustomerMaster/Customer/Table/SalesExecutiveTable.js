import { FaEdit, FaIcons, FaTrash } from "react-icons/fa";

export const SalesExecutiveTable = (showFormHandler,showDelete) => {
  return [
    {
      title: 'Product Category',
      align:'left',
      render: rowData => {
        return <span>{rowData?.productGroupMaster?.groupName}</span>;
      
      },
    },
    {
      title: 'User Name',
      align:'left',
      render: rowData => {
        return <span>{rowData?.user?.userName}</span>;
      
      },
    },
    // {
    //   title: 'Edit',
    //   align:'center',
    //   render: rowData => {
    //     return <FaEdit onClick={showFormHandler(rowData,"Edit")} style={{cursor:"pointer"}}/>;
    //   },
    // },
    ...(showDelete ? [{
      title: 'Delete',
      align:'center',
      render: rowData => {
        return <FaTrash onClick={showFormHandler(rowData,"Delete")} style={{cursor:"pointer",color:"red"}}/>;
      },
    }]:[]),
  ];
};


export default SalesExecutiveTable

