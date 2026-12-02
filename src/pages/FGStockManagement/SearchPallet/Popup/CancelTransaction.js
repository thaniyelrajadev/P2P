import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard
  } from '../../../../Components/CommonImports/CommonImports'



const rowWiseFields = 1;
const rowcolumns = [2, 2, 3, 3, 3];
function CancelTransaction(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
  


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




    const template = {
        fields: [
        
   
            {
          
                title: "Cancel Pallet",
                type: "select",
                name: "palTrStatusId",
                contains: "select",
              options:[
                {value: "",label:"Select"},
                {value: 2,label:"Cancel"},
                 
                  
              ]    
              }, 
    {
        type: "hidden",
        name: "transactionId",
        contains: "text",
        inpprops: {
          minlength: 0,
          maxlength: 999999,
        },
      },
      
       ],
      };
    
      
  
  function validate(watchValues, errorMethods) {

  }
  
     
    async function onSubmit(values) {
      console.log("values.PalTrStatusId",values.PalTrStatusId)
        props.saveFunction({...values});
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Cancel Pallet"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                  // watchFields={["bundlesTaken"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props.selectedItem}
                    buttonName="Save"

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default CancelTransaction;


