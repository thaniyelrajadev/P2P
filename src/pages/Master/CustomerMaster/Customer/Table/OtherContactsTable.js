import { FaEdit, FaIcons, FaTrash } from "react-icons/fa";

export const OtherContactsTable = (showFormHandler) => {
  return [
    
    {
      title: 'Contact Person',
      align:'left',
      render: rowData => {
        return <span>{rowData?.contactPerson}</span>;
      
      },
    }, {
      title: 'Designation',
      align:'left',
      render: rowData => {
        return <span>{rowData?.designation}</span>;
      },
    }, {
      title: 'Email',
      align:'left',
      render: rowData => {
        return <span>{rowData?.email}</span>;
      },
    },
    {
      title: 'Mobile No',
      align:'left',
      render: rowData => {
        return <span>{rowData?.mobileNo}</span>;
      },
    },{
      title: 'Status',
      align:'center',
      render: rowData => {
        return <span>{rowData?.status}</span>;
      },
    },
    {
      title: 'Edit',
      align:'center',
      render: rowData => {
        return <FaEdit onClick={showFormHandler(rowData,"Edit")} style={{cursor:"pointer"}}/>;
      },
    },
    {
      title: 'Delete',
      align:'center',
      render: rowData => {
        return <FaTrash onClick={showFormHandler(rowData,"Delete")} style={{cursor:"pointer",color:"red"}}/>;
      },
    },
  ];
};


export default OtherContactsTable

