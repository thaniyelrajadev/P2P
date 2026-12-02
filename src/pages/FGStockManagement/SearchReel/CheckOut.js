import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard
  } from '../../../Components/CommonImports/CommonImports'



const rowWiseFields = 2;
const rowcolumns = [2, 2, 3, 3, 3];
function CheckOut(props) {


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
             
                title: "Reel Number",
                type: "disabled",
                name: "reelNumber",
                contains: "text",
                value:props.selectedItem.reelNumber,
                inpprops:{},
            },   
            {
        
                title: "Unit",
                type: "disabled",
                name: "unitName",
                contains: "text",
                value:props.selectedItem.unitName,
                inpprops:{},
              },
              {
       
                title: "GSM",
                type: "disabled",
                name: "gsm",
                contains: "text",
                value:props.selectedItem.gsm,
               inpprops:{},
            },     
           
            {
                title: "Order Number",
                type: "text",
                name: "orderNumber",
                contains: "text",
                inpprops: {
                 
                },
              },
              {
                title: "Remarks",
                type: "textarea",
                name: "checkOutRemarks",
                contains: "textarea",
                inpprops: {
                    md: 12
                },
            },{
        type: "hidden",
        name: "reelTransacId",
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
         props.saveFunction({...values});
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Check Out Reel"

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

export default CheckOut;


