import * as FaIcons from 'react-icons/fa'

export const DelTermsTable = (showFormHandler) => {
  return [
    {
      title: 'Delivery Terms',
      align:'left',
      render: rowData => {
        return <span>{rowData?.deliveryTermsName}</span>;
      
      },
    },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
        },
      },
     /*  {
        title: 'Delete',
        align: 'center',
        render: rowData => {
          return (
            <FaIcons.FaTrash
             
              style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"delete")}
            />
          );
        },
      } */
  ];
};


export default DelTermsTable

