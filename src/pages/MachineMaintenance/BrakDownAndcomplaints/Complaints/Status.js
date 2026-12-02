import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../../Components/Forms/CreateForm";
import useFetch, { Provider } from "use-http";
import Popupcard from "../../../../UI/cards/Popupcard";
const rowWiseFields = 1;

function Status(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

 
  
  const [defaultValues,setDefaultValues] = useState({})
  
    
  const template = {
  
    fields: [
     
      {
        title: "Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
            { value: "", label: "select" },
            { value: "Open", label: "Open" },
            { value: "In Progress", label: "In Progress" },
            { value: "Closed", label: "Closed" },
                     ],
      },
      {
        title: "Describtion",
        type: "textarea",
        name: "describtion",
        contains: "textarea",
        validationProps: "Delivery Address is required",
        inpprops: {
          md:6
        },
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

  

  
  return (<><Popupcard   title = 'Status'>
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

export default Status;
