import * as FaIcons from 'react-icons/fa'

const FileUploadTable = (showFormHandler,disabled=false) => {
  return [
   
  
      {
        title: "Document Name",
        align: 'left',
        render: rowData => {
          return <span>{rowData?.fileName}</span>;
        },
      },
        {
        title: "Remarks",
        align: 'left',
        render: rowData => {
          return <span>{rowData?.remarks}</span>;
        },
      },
      {
        title: "View",
        align: 'center',
        render: rowData => { 
          return  <FaIcons.FaEye style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"view")}></FaIcons.FaEye>
        },
      },
      ...(!disabled ? [{
        title: "Delete",
        align: 'center',
        render: rowData => { 
          return  <FaIcons.FaTrashAlt style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"delete")}></FaIcons.FaTrashAlt>
        },
      }]:[]),
     ];
};



export default FileUploadTable;
