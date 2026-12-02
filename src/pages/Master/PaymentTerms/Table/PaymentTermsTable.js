import * as FaIcons from 'react-icons/fa'

export const PaymentTermsTable = (showFormHandler) => {
  return [
    {
      title: 'Payment Terms',
      align:'left',
      render: rowData => {
        return <span>{rowData?.paymentTermsName}</span>;
      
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


export default PaymentTermsTable

