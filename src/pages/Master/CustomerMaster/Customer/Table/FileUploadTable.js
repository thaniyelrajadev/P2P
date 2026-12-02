import * as FaIcons from 'react-icons/fa'

const FileUploadTable = (showFormHandler, disabled = false, handleFileSelect) => {
  return [


    {
      title: "Document Name",
      align: 'left',
      render: rowData => {
        return <span>{rowData?.fileName}</span>;
      },
    },
    ...(!disabled ? [{
      title: "Is Mandatory",
      align: 'center',
      render: rowData => {
        return <span>{rowData?.isMandatory}</span>;
      },
    }]:[]),
    ...(!disabled ? [{
      title: "Upload",
      align: 'center',
      render: rowData => {
        return (
          <div>
            {/* Hidden file input */}
            <input
              type="file"
              style={{ display: "none" }}
              id={`file-input-${rowData.kycDocId}`}
              onChange={(e) => handleFileSelect(e, rowData)}
            />

            {/* Upload icon */}
            <FaIcons.FaUpload
              style={{ cursor: "pointer" }}
              onClick={() => document.getElementById(`file-input-${rowData.kycDocId}`).click()}
            />
          </div>
        );
      },
    }]:[]),
    {
      title: "View",
      align: 'center',
      render: rowData => {
        return rowData?.generatedFileName ? <FaIcons.FaEye style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "view")}></FaIcons.FaEye> : "N/A"
      },
    },
    ...(!disabled ? [{
      title: "Delete",
      align: 'center',
      render: rowData => {
        return rowData?.generatedFileName ? <FaIcons.FaTrashAlt style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "delete")}></FaIcons.FaTrashAlt> : "N/A"
      },
    }] : []),
  ];
};



export default FileUploadTable;

// import * as FaIcons from 'react-icons/fa'

// const FileUploadTable = (showFormHandler,disabled=false) => {
//   return [
   
  
//       {
//         title: "Document Name",
//         align: 'left',
//         render: rowData => {
//           return <span>{rowData?.fileName}</span>;
//         },
//       },
//         {
//         title: "Remarks",
//         align: 'left',
//         render: rowData => {
//           return <span>{rowData?.remarks}</span>;
//         },
//       },
//       {
//         title: "View",
//         align: 'center',
//         render: rowData => { 
//           return  <FaIcons.FaEye style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"view")}></FaIcons.FaEye>
//         },
//       },
//       ...(!disabled ? [{
//         title: "Delete",
//         align: 'center',
//         render: rowData => { 
//           return  <FaIcons.FaTrashAlt style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"delete")}></FaIcons.FaTrashAlt>
//         },
//       }]:[]),
//      ];
// };



// export default FileUploadTable;
