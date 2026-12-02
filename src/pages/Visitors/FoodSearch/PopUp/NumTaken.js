import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../../Components/Forms/CreateForm";
import useFetch, { Provider } from "use-http";
import Popupcard from "../../../../UI/cards/Popupcard";
const rowWiseFields = 1;

function NumTaken(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

 
  
  const [defaultValues,setDefaultValues] = useState({})
  
    
  const template = {
    
    fields: [
     
        {
            title: "Number Taken",
            type: "text",
            name: "department",
            contains: "text",
           inpprops:{},
           defaultValue:10,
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

  

  
  return (<>
<Popupcard
title="Status"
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

export default NumTaken;
