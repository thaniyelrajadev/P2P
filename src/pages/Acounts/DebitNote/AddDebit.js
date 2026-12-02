import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';
const rowWiseFields = 4;

function AddDebit(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

 
  
  const [defaultValues,setDefaultValues] = useState({})
  
    
  const template = {
    
    fields: [
       
          {
            title: "Supplier Name",
            type: "select",
            name: "debitSupplierName",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "supplier1", label: "supplier1" },
                { value: "supplier2", label: "supplier2" },
                              ],
              
          },
          {
            title: "Date",
            type: "date",
            name: "debitDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
                    },
          },
      {
            title: "Amount",
            type: "text",
            name: "debitAmount",
            contains: "text",
           inpprops:{},
          
          },{
            title: "Ref",
            type: "text",
            name: "debitRef",
            contains: "text",
           inpprops:{},
          
          },{
            title: "Remarks",
            type: "textarea",
            name: "debitRemarks",
            contains: "textarea",
              inpprops: {
              md:4
            },
          }
    ],
  };


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log("values", watchValues[0])


  

  }
 

  function onSubmit(values) {
    props.saveDetails(values);
    
    
    
   
  }

  

  
  return (<>
<Popupcard
title="Debit Note Entry"
>
          <CreateForm
            template={template}
            rowwise={rowWiseFields}
            validate={validate}
           
            onSubmit={onSubmit}
            
            onCancel={props.onCancel}
          
           
            buttonName="Save"

          ></CreateForm>
</Popupcard>
        
</>
    
  );
}

export default AddDebit;
