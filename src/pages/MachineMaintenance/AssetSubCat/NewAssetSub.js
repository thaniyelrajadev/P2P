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


const rowWiseFields = 1;

function NewAssetSub(props) {
 
  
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
            title: "Category",
            type: "select",
            name: "category",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "Category  1", label: "Category  1" },
                { value: "Category  2", label: "Category  2" },
                { value: "Category  3", label: "Category  3" },
                { value: "Category  4", label: "Category  4" },
                { value: "Category  5", label: "Category  5" },
              ],
          },
          {
            title: "Sub Category",
            type: "text",
            name: "status",
            contains: "text",
            inpprops: {
              minlength: 1,
              maxlength: 80,
              
            },
            
          },
      {
        title: "Display Name",
        type: "text",
        name: "status",
        contains: "text",
        inpprops: {
          minlength: 1,
          maxlength: 80,
          
        },
        
      },
      {
        title: "Status",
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
        title="New Asset Sub Category"
       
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

export default NewAssetSub;


