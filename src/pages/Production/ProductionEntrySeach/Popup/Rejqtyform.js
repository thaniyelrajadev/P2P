import React, { useState, useEffect, useCallback } from 'react';
import {
  Popupcard,SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm, PopupSimpleCard
  } from '../../../../Components/CommonImports/CommonImports'
import Rejectiontable from '../Table/Rejectiontable';


const rowWiseFields = 2;
function Rejqtyform(props) {


 const {orderItems, defvalues} = props;
 const[data,setData]=useState([
  {
    "stocklock": "PM 1",
    "mixfield":"58",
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
        title: "Stock Lock Quantity",
        type: "text",
        name: "stocklock",
        contains: "text",
        inpprops: {
        },
    },
    {
      title: "Mix Field Quantity",
      type: "text",
      name: "mixfield",
      contains: "text",
      inpprops: {
      },
  },
    {
        title: "Remark",
        type: "text",
        name: "remark",
        contains: "text",
        inpprops: {
          md:12,
        },}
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
                title="Rejection Quantity"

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
   
   <Table cols={Rejectiontable(showFormHandler, actions)}
             data={data} 
             striped
            
              /> 
         </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default Rejqtyform;


