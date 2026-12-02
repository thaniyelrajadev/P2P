import * as FaIcons from 'react-icons/fa'

export const KycDocumentTable = (showFormHandler) => {

  return [
    
    {
      title: 'File Name',
      align: 'left',
      render: rowData => {
        return <span>{rowData?.fileName}</span>
      },
    },
    {
      title: 'Is Mandatory',
      align: 'center',
      render: rowData => {
        return <span>{rowData.isMandatory}</span>;
      }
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

