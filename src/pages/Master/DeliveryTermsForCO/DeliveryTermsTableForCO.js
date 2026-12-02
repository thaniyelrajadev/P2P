import * as FaIcons from 'react-icons/fa'

export const DeliveryTermsTableForCO = (showFormHandler) => {
  return [
    {
      title: 'Order Type',
      align:'left',
      render: rowData => {
        return <span>{rowData?.orderType}</span>;
      },
    },
    {
      title: 'Delivery Terms',
      align:'left',
      render: rowData => {
        return <span>{rowData?.deliveryTerms}</span>;
      },
    },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
        },
      }
  ];
};


export default DeliveryTermsTableForCO

