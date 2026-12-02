import * as FaIcons from 'react-icons/fa'

export const KycDocumentTable = (showFormHandler) => {

  return [
    {
      title: 'Order Type',
      align: 'left',
      render: rowData => {
        return <span>{rowData.orderType}</span>;
      }
    },
    {
      title: 'Document Name',
      align: 'left',
      render: rowData => {
        return <span>{rowData?.documentName}</span>
      },
    },
    {
      title: 'Sub Type',
      align: 'left',
      render: rowData => {
        return <span>{rowData?.subType}</span>
      },
    },
     {
      title: 'IsMandatory',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.isMandatory}</span>
      },
    },
    {
      title: 'Edit',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
      },
    },
  ];
};


export default KycDocumentTable

