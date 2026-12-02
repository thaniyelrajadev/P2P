import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm"
import api, { downloadLink } from "../../../Api";
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';
import UploadTable from "./Table/UploadTable";
import Table from "../../../Components/tables/Table";
import PopupSimpleCard from "../../../UI/cards/PopupSimpleCard";

const rowWiseFields = 3;

function InvoiceUpload(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

  const [data, setData] = useState([
    {
      "docName": "Document 1",
      "date": "2024-04-01"
    },
    {
      "docName": "Document 2",
      "date": "2024-04-02"
    }
  ]
  );
  
  const [defaultValues,setDefaultValues] = useState({})
  
  const handleDownload = async (documentName) => {
    
    window.open(`${downloadLink}VJPUploads/${documentName}`,'_blank', 'noreferrer')
    //const result = await get(`${api}/poQuotes/download/${documentName}`);

    // if (response.ok) {
    //   const contentDisposition = response.headers.get('content-disposition');
    //   const filename = contentDisposition
    //     ? contentDisposition.split('filename=')[1]
    //     : 'file.txt'; // Default file name if not provided in the response

    //   saveAs(result, filename);
    // }
  };

  

  const loadInitialOptions1 = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
   const loadedQuotes = await post(api + "/docsUpload/getDocsById",{id:props.selectedItem.invoiceId,docType:"invoice",rand:Math.random()});
   console.log(loadedQuotes)
   if(loadedQuotes.length>0){
    setQuotes([...loadedQuotes]);
   } else{
    setQuotes([])
   }
   
    // console.log({...props.selectedItem})
  }, [get, response]);

  useEffect(() => {
    loadInitialOptions1();
  }, []); // componentDidMount

  const handleEdit = (rowData,action)=>()=>{
    if(action=="download"){
    handleDownload(rowData.generatedFileName)
  }else{
    props.deleteUpload(rowData)
  }
  }


  
  const [quotes, setQuotes] = useState([]);
  const [suppliers, setSuppliers] = useState([{}]);


  const actions = ["Add","statusUpdate","payment","upload","approval","po"];
  const showFormHandler = (item, action) => () => {

  }

  
  const template = {
    
    fields: [
      {
        title: "Upload Document",
        type: "Document",
        name: "file",
        contains: "Document",
        inpprops: {
            md:4,
          },
      },
      {
        title: " Remarks",
        type: "textarea",
        name: "remarks",
        contains: "textarea",
        validationProps: "value is required",
        inpprops: {
          md:4
        },
      },
      {
        type: "hidden",
        name: "id",
        value : props.selectedItem.invoiceId
      },
      {
        type: "hidden",
        name: "typeId",
        value : "invoice"
      },
    ],
  };
 


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log("values", watchValues[0])


  

  }
 

  function onSubmit(values) {
    props.saveDetails(values);
    
    
    
   
  }

  
  useEffect(() => {
    
    console.log("propselece",{...props.selectedItem})
  }, []);
  
  return (
    <Popupcard
    title="Upload">
          <CreateForm
            template={template}
            rowwise={rowWiseFields}
            validate={validate}
           
            onSubmit={onSubmit}
            
            onCancel={props.onCancel}
            defaultValues={props.selectedItem}
           
            buttonName="Save"

          ></CreateForm>

           
<PopupSimpleCard>        <Table cols={UploadTable(handleEdit, actions)} 
          data={quotes}   striped
                  rows={10} /></PopupSimpleCard>
      </Popupcard>
  );
}

export default InvoiceUpload;
