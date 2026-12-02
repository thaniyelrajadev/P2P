import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';
const rowWiseFields = 4;

function AddCredit(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

 
  
  const [defaultValues,setDefaultValues] = useState({})
  
    
  const template = {
    
    fields: [
       
          {
            title: "Customer Name",
            type: "select",
            name: "creditCustomerName",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "customer1", label: "customer1" },
                { value: "customer2", label: "customer2" },
                              ],
              
          },
          {
            title: "Date",
            type: "date",
            name: "creditDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
                    },
          },
      {
            title: "Amount",
            type: "text",
            name: "creditAmount",
            contains: "text",
           inpprops:{},
          
          },{
            title: "Ref",
            type: "text",
            name: "creditRef",
            contains: "text",
           inpprops:{},
          
          },{
            title: "Remarks",
            type: "textarea",
            name: "creditRemarks",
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
title="Credit Note Entry"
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

export default AddCredit;
