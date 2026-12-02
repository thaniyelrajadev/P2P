import React, { useState, useEffect,useCallback } from 'react';
import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../Visitors.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, {downloadLink} from '../../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';


const rowWiseFields = 4;

function NewAppointment(props) {
 
  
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
        title: "Host Nmae",
        type: "text",
        name: "hostName",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "Department",
        type: "text",
        name: "department",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "Visitor Name",
        type: "text",
        name: "visitorName",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "Company Name",
        type: "text",
        name: "visitorCompany",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "Address",
        type: "text",
        name: "address",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "Phone No",
        type: "text",
        name: "phoneNo",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "Email Id",
        type: "text",
        name: "emailId",
        contains: "text",
       inpprops:{},
      
      },
            {
        title: "Number Of Person",
        type: "text",
        name: "noOfPersons",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: 'Name List',
        type: 'textarea',
        name: 'nameList',
        contains:"textarea",
        inpprops:{
          maxlength:128,
         // md:6
        },
         },
         {
          title: "Visitor Type",
          type: "select",
          name: "visitorTypeId",
          contains: "Select",
          options: props.type,
        },
        {
          title: "Visiting Date",
          type: "date",
          name: "visitingDate",
          contains: "date",
          inpprops:{},
         
        },
      {
        title: "Visiting Time",
        type: "text",
        name: "hour",
        contains: "text",
       inpprops:{},
            },
      {
        title: "Food required",
        type: "select",
        name: "productId",
        contains: "Select",
        options: [
            { value: "", label: "select" },
            { value: "Yes", label: "Yes" },
            { value: "No", label: "No" },
              ],
      },
      {
        title: "Status",
        type: "select",
        name: "productId",
        contains: "Select",
        options: [
            { value: "", label: "select" },
            { value: "Open", label: "Open" },
            { value: "Closed", label: "Closed" },
            { value: "Cancel", label: "Cancel" },
              ],
      },
    ],
  };

 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    

   

  }

  function onSubmit(values) {
    props.saveDetails(values);
   
    
  }
  
  return (
    <div className={classes.container}>
      <Popupcard
        title="New Appointment"
       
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

export default NewAppointment;


