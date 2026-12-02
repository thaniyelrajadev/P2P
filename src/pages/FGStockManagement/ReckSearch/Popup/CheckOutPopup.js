import React, { useState, useEffect, useCallback } from 'react';



import {

  Popupcard,SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm, PopupSimpleCard
  } from '../../../../Components/CommonImports/CommonImports'

import CheckoutTable from '../Table/CheckoutTable';



const rowWiseFields = 2;


function CheckOutPopup(props) {


 const {orderItems, defvalues} = props;
 const[data,setData]=useState([
  {
    "availablebundle":"25",
    "checkoutbundle":"24",
    "updatedby":"Praveen",
    "updateddate":'01/06/2024',
  },
 
 ])
    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
        state.alertProps.showAlert,
        state.alertProps.alertMessage,
        state.alertProps.alertVariant,
    ]);

    const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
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


    const actions = ["Status"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
   
      
  };
  

  const template = {
    fields: [
    
      
      {
        title: "Available Bundle Qty",
        type: "text",
        name: "availablebundle",
        contains: "text",
        inpprops: {
          
        },
    },
    {
        title: "Checkout Bundle Qty",
        type: "text",
        name: "availablebundle",
        contains: "text",
        inpprops: {
          
        },
    },
    ],
  };
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;




    }

 
      function onSubmit(values) {
      
        props.orderSave({
            id: values.id,
            orderStatusId: values.orderStatusId,
            remarks: values.remarks,
              },"status");
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Check-Out"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    defaultValues={defvalues}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Check-out"

                ></CreateForm>
     <PopupSimpleCard >
   
   <Table cols={CheckoutTable(showFormHandler, actions)}
             data={data} 
             striped
            
              /> 
         </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default CheckOutPopup;


