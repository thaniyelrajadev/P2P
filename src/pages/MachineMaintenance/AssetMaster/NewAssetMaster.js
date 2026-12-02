import React, { useState, useEffect,useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Maintenance.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, {downloadLink} from '../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';


const rowWiseFields = 4;

function NewAssetMaster(props) {
 
  
  const { get, post, response, loading, error } = useFetch({ data: [] });
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData,modalWidth,modalLeft] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
    state.modalProps.modalWidth,
    state.modalProps.modalLeft,
  ]);

  const dispatch = useDispatch();
  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };
  
 
  const template = {
    fields: [
     
        {
            title: "Asset Type",
            type: "select",
            name: "category",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "Machine", label: "Machine" },
                { value: "Equipment", label: "Equipment" },
                { value: "Gauges", label: "Gauges" },
                { value: "Instruments", label: "Instruments" },
                { value: "others", label: "others" },
              ],
          },
          {
            title: "Name",
            type: "text",
            name: "status",
            contains: "text",
            inpprops: {
              minlength: 1,
              maxlength: 80,
              
            },
            
          },
      {
        title: "Asset Code",
        type: "text",
        name: "status",
        contains: "text",
        inpprops: {
          minlength: 1,
          maxlength: 80,
          
        },
        
      },
      {
        title: "Location",
        type: "text",
        name: "status",
        contains: "text",
        inpprops: {
          minlength: 1,
          maxlength: 80,
          
        },
        
      },
      {
        title: "Sub Location",
        type: "text",
        name: "status",
        contains: "text",
        inpprops: {
          minlength: 1,
          maxlength: 80,
          
        },
        
      },
  {
    title: "Asset Schedule Category",
    type: "text",
    name: "status",
    contains: "text",
    inpprops: {
      minlength: 1,
      maxlength: 80,
      
    },
    
  },
  {
    title: "Asset Schedule Sub Category",
    type: "text",
    name: "status",
    contains: "text",
    inpprops: {
      minlength: 1,
      maxlength: 80,
      
    },
    
  },

  {
    title: "Is Child Part",
    type: "select",
    name: "category",
    contains: "Select",
    options: [
        { value: "", label: "select" },
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No" },
        
      ],
  },

  {
    title: "Parent Asset",
    type: "select",
    name: "category",
    contains: "Select",
    options: [
        { value: "", label: "select" },
        { value: "Asset Name 1", label: "Asset Name 1" },
        { value: "Asset Name 2", label: "Asset Name 2" },
      ],
  },
  {
    title: "PM Start Date",
    type: "date",
    name: "startDate",
    contains: "date",
    inpprops: {
      format: "dd/mm/yy",
            },
  },
  {
    title: "Asset Status",
    type: "text",
    name: "status",
    contains: "text",
    inpprops: {
      minlength: 1,
      maxlength: 80,
      
    },
    
  },
{
title: "Asset Initial Value",
type: "text",
name: "status",
contains: "text",
inpprops: {
  minlength: 1,
  maxlength: 80,
  
},

},
{
title: "Depreciation %",
type: "text",
name: "status",
contains: "text",
inpprops: {
  minlength: 1,
  maxlength: 80,
  
},

},
{
title: "Asset Current Value",
type: "text",
name: "status",
contains: "text",
inpprops: {
  minlength: 1,
  maxlength: 80,
  
},

},

{
title: "Is in Warranty",
type: "text",
name: "status",
contains: "text",
inpprops: {
minlength: 1,
maxlength: 80,

},

},
{
    title: "OEM",
    type: "text",
    name: "status",
    contains: "text",
    inpprops: {
      minlength: 1,
      maxlength: 80,
      
    },
    
  },
{
title: "Service Provider",
type: "text",
name: "status",
contains: "text",
inpprops: {
  minlength: 1,
  maxlength: 80,
  
},

},
{
title: "IS in AMC",
type: "text",
name: "status",
contains: "text",
inpprops: {
  minlength: 1,
  maxlength: 80,
  
},

},
{
    title: "Next PM Due Date",
    type: "date",
    name: "startDate",
    contains: "date",
    inpprops: {
      format: "dd/mm/yy",
            },
  },
{
title: "Certificate No",
type: "text",
name: "status",
contains: "text",
inpprops: {
  minlength: 1,
  maxlength: 80,
  
},

},
{
title: "Frequency of PM",
type: "text",
name: "status",
contains: "text",
inpprops: {
minlength: 1,
maxlength: 80,

},

},
{
  title: "Department",
  type: "text",
  name: "status",
  contains: "text",
  inpprops: {
  minlength: 1,
  maxlength: 80,
  
  },
  
  },
  ],
  };


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    

   

  }

  function onSubmit(values) {
    console.log(values);
   
    
  }
  
  return (
    <div className={classes.container}>
      <Popupcard
        title="New Asset"
       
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
  
    </div>
  );
}

export default NewAssetMaster;


