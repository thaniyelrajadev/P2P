import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard
  } from '../../../../Components/CommonImports/CommonImports'



const rowWiseFields = 2;
const rowcolumns = [2, 2, 3, 3, 3];
function AddStore(props) {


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
             
                title: "Store Name",
                type: "text",
                name: "reelNumber",
                contains: "text",
               inpprops:{},
            },   
            {
                title: 'Unit',
                type: 'select',
                name: 'unit',
                contains: 'Select',
                options: [
                    { value: '', label: 'Select' },
                  { value: 'PM 1', label: 'PM 1' },
                  { value: 'PM 2', label: 'PM 2' },
                  
                ]
              },{
                title: 'Type',
                type: 'select',
                name: 'storeType',
                contains: 'Select',
                options: [
                    { value: '', label: 'Select' },
                  { value: 'Type 1', label: 'Type 1' },
                  { value: 'Type 2', label: 'Type 2' },
                  
                ]
              },...(props.selectedItem.status === "Active" ? [
              {
                title: 'Status',
                type: 'select',
                name: 'storeStatus',
                contains: 'Select',
                options: [
                    { value: '', label: 'Select' },
                  { value: 'Active', label: 'Active' },
                  { value: 'In Active', label: 'In Active' },
                  
                ]
              },] : []),
           
            
              {
                title: "Remarks",
                type: "textarea",
                name: "storeRemarks",
                contains: "textarea",
                inpprops: {
                 
                },
            },{
        type: "hidden",
        name: "storeId",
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
                title="Add Store"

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

export default AddStore;


