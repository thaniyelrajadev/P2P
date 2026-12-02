import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import useFetch, { Provider } from "use-http";
import Popupcard from "../../../UI/cards/Popupcard";
const rowWiseFields = 1;

function AddMasters(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

 
  
  const [defaultValues,setDefaultValues] = useState({})
  
    
  const template = {
    
    fields: [
     
        {
            title: "Department Name",
            type: "text",
            name: "department",
            contains: "text",
           inpprops:{},
          
          },
          {
            title: "Department Head",
            type: "text",
            name: "department",
            contains: "text",
           inpprops:{},
          
          },
          {
            title: "Email Id",
            type: "text",
            name: "department",
            contains: "text",
           inpprops:{},
          
          },
          {
            title: "Mobile No",
            type: "text",
            name: "department",
            contains: "text",
           inpprops:{},
          
          },
         /* {
            title: "secondary contact",
            type: "select",
            name: "department",
            contains: "text",
           inpprops:{},
          
          }, */
        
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
title="Add Masters"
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

export default AddMasters;
