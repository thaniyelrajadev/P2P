import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard
  } from '../../../Components/CommonImports/CommonImports'



const rowWiseFields = 1;
const rowcolumns = [2, 2, 3, 3, 3];
function PaymentTermsMaster(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [defaultValues, setDefaultValues] = useState( props.selectedItem);

   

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
                title: "Payment Terms",
                type: "text",
                name: "paymentTermsName",
                contains: "text",
                inpprops: {
                
                },
              },{
        type: "hidden",
        name: "paymentTermsId",
        contains: "text",
        inpprops: {
         
        },
      },
      
       ],
      };
    
      
      

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
      )
    ) {
    //  validateValues(watchValues[0]);
      setPrevWatchValues([...watchValues]);
    }
  }
    
    
     
    async function onSubmit(values) {
         props.savePayment(values);
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Add Payment Terms"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                  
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

export default PaymentTermsMaster;



