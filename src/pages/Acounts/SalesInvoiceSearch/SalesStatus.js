import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm"
import api, { downloadLink } from "../../../Api";
import useFetch, { Provider } from "use-http";
import Popupcard from "../../../UI/cards/Popupcard";

const rowWiseFields = 1;

function SalesStatus(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

  const [data, setData] = useState([]);
  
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
          { value: "notPaid", label: "Not Paid" },
          { value: "partly Paid", label: "In Progress" },
          { value: "Close", label: "Close" }
        ]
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
    title="Status">
          <CreateForm
            template={template}
            rowwise={rowWiseFields}
            validate={validate}
           
            onSubmit={onSubmit}
            
            onCancel={props.onCancel}
            defaultValues={props.selectedItem}
           
            buttonName="Save"

          ></CreateForm>
      </Popupcard>
  );
}

export default SalesStatus;
