import React, { useState, useEffect, useCallback } from 'react';
import {
  Popupcard,SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm, PopupSimpleCard
  } from '../../../../Components/CommonImports/CommonImports'
import FGqtytable from '../Table/FGqtytable'

const rowWiseFields = 2;
function FGform(props) {


 const {orderItems, defvalues} = props;
 const[data,setData]=useState([
  {
    "approvedby":"Approved",
    "approvedon":"value",
    "remark":"remark",
  }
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
        title: "Production Date",
        type: "date",
        name: "productiondate",
        contains: "date",
        inpprops: {
          
        },
      },
      {
        title: "Quantity",
        type: "text",
        name: "quantity",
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
                title="FG Quantity"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    defaultValues={defvalues}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Save"
                ></CreateForm>
     <PopupSimpleCard >   
   <Table cols={FGqtytable(showFormHandler, actions)}
             data={data} 
             striped
              /> 
         </PopupSimpleCard>
            </Popupcard>
        </div>
    );
}

export default FGform;


