import React, { useState, useEffect,useCallback } from 'react';
import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../Maintenance.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, {downloadLink} from '../../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';


const rowWiseFields = 1;

function Resolve(props) {
 
  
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
            title: "Primary Responsibility",
            type: "select",
            name: "productId",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "User 1", label: "User 1" },
                { value: "User 2", label: "User 2" },
               
              ],
          },
          {
            title: "status",
            type: "select",
            name: "productId",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "Open", label: "Open" },
                { value: "InProgress", label: "InProgress" },
                { value: "Completed", label: "Completed" },
                             ],
          },
          {
            title: "Remarks",
            type: "textarea",
            name: "deliveryAddress",
            contains: "textarea",
            validationProps: "Delivery Address is required",
            inpprops: {
              md:12
            },
          },
          {
            title: "Completed Date Time",
            type: "date",
            name: "toDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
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
        title="Resolve"
       
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
         validate={validate}
         onSubmit={onSubmit}
          onCancel={props.onCancel}
               buttonName="Submit"
     
        ></CreateForm>
      </Popupcard>
  
    </div>
  );
}

export default Resolve;


