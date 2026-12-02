import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm"
import api, { downloadLink } from "../../../Api";
import useFetch, { Provider } from "use-http";
import Popupcard from "../../../UI/cards/Popupcard";

const rowWiseFields = 1;

function Status(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

  const [data, setData] = useState([]);
  
  const [defaultValues,setDefaultValues] = useState({})
  
  
  const template = {
    
    fields: [
          {
        title: "Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
            { value: "", label: "Select" },
                   { value: "Cancel", label: "Cancel" }
        ]
      },
      {
        title: " Remarks",
        type: "textarea",
        name: "closingRemarks",
        contains: "textarea",
        validationProps: "value is required",
        inpprops: {
          md:12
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
  //  console.log("values",values)
    
    
    
   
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

export default Status;
