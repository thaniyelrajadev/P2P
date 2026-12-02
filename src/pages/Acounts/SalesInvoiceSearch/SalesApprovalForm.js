import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm"
import api, { downloadLink } from "../../../Api";
import useFetch, { Provider } from "use-http";
import Popupcard from "../../../UI/cards/Popupcard";
import SalesApprovalTable from "./Table/SalesApprovalTable"
import Table from "../../../Components/tables/Table";
import { sampleData } from "../Invoice/Table/sampleData";
import PopupSimpleCard from "../../../UI/cards/PopupSimpleCard";

const rowWiseFields = 4;

function SalesApprovalForm(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

  const [data, setData] = useState(sampleData);
  
  const [defaultValues,setDefaultValues] = useState({})
  
  const template = {
    fields: [
        {
            title: "Status",
            type: "select",
            name: "invoiceStatus",
            contains: "Select",
            options: [
                { value: "", label: "Select" },
              { value: "approved", label: "Approved" },
              { value: "rejected", label: "Rejected" },
              
            ]
          },
        {
            title: 'Remarks',
            type: 'textarea',
            name: 'approvalRemarks',
            contains: 'textarea',
            validationProps: "Please Enter Approval Remarks",
            inpprops:{
              md:3,
              maxLength:512
            }
            },
    
     
     
    ],
  };
  


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log("values", watchValues[0])


  

  }
 

  function onSubmit(values) {
    console.log(values)
    setData([values,...data])
    
    
    
   
  }

  
  useEffect(() => {
    
    console.log("propselece",{...props.selectedItem})
  }, []);
  
  return (
    <Popupcard
    title="Approval">
          <CreateForm
            template={template}
            rowwise={rowWiseFields}
            validate={validate}
           
            onSubmit={onSubmit}
            
            onCancel={props.onCancel}
            
           
            buttonName="Save"

          ></CreateForm>
         <PopupSimpleCard>  
  <Table cols={SalesApprovalTable()} 
data={data}  striped
     rows={10} />
</PopupSimpleCard>


      </Popupcard>
  );
}

export default SalesApprovalForm;
