import * as FaIcons from 'react-icons/fa'

export const CustomerLoginTable = (showFormHandler,actions) => {
  return [
    
    {
      title: 'User Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.userName}</span>;
      
      },
    }, {
      title: 'Client Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.customer?.customerName}</span>;
      },
    }, 
    {
      title: 'Netique Code',
      align:'left',
      render: rowData => {
        return <span>{rowData?.netiqeCode || "N/A"}</span>;
      },
    },
    {
      title: 'Edit',
      align:'center',
      render: rowData => {
        return <FaIcons.FaEdit onClick={showFormHandler(rowData,"Edit")} style={{cursor:"pointer"}}/>;
      },
    },
  ];
};


export default CustomerLoginTable

