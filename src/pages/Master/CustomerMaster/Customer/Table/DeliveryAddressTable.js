import { FaEdit, FaIcons, FaTrash } from "react-icons/fa";

export const DeliveryAddressTable = (showFormHandler) => {
  return [
    
    {
      title: 'Delivery Address',
      align:'left',
      render: rowData => {
        return <span>{rowData?.deliveryAddress}</span>;
      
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


export default DeliveryAddressTable

