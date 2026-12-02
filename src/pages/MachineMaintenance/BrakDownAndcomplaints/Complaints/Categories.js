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

function Categories(props) {
 
  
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
            title: "Issue Category Macro",
            type: "select",
            name: "productId",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "Macro 1", label: "Macro 1" },
                { value: "Macro 2", label: "Macro 2" },
                { value: "Macro 3", label: "Macro 3" },
                { value: "Macro 4", label: "Macro 4" },
                { value: "Macro 5", label: "Macro 5" },
              ],
          },
          {
            title: "Issue Category Micro",
            type: "select",
            name: "productId",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "Micro 1", label: "Micro 1" },
                { value: "Micro 2", label: "Micro 2" },
                { value: "Micro 3", label: "Micro 3" },
                { value: "Micro 4", label: "Micro 4" },
                { value: "Micro 5", label: "Micro 5" },
              ],
          },
          {
            title: "Issue Category Nano",
            type: "select",
            name: "productId",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "Nano 1", label: "Nano 1" },
                { value: "Nano 2", label: "Nano 2" },
                { value: "Nano 3", label: "Nano 3" },
                { value: "Nano 4", label: "Nano 4" },
                { value: "Nano 5", label: "Nano 5" },
              ],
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
        title="Category"
       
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

export default Categories;


