import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard
  } from '../../../Components/CommonImports/CommonImports'



const rowWiseFields = 1;
const rowcolumns = [2, 2, 3, 3, 3];
function ChangeZone(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [defaultValues, setDefaultValues] = useState( props.selectedItem);

    const [pallets, setPallets] = useState([{ value: "", label: "Select" }]);
    
    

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


    const loadInitialData = useCallback(async () => {
      // const { ok } = response // BAD, DO NOT DO THIS
    
      const loadPallet = await get(api + "/zoneMaster/loadOptions");
      
      
    
    
      if (response.ok){
        
       
          if(loadPallet.length > 0){
        setPallets([{ value: "", label: "Select" },...loadPallet])
          }
         
      }
      
          //  console.log(initialCusts)
    }, [get, post, response]);
  
    useEffect(() => {
         loadInitialData();
      
    }, []); 

    const template = {
        fields: [
        
   
            {
            
                title: "Zone",
                type: "select",
                name: "zoneId",
                type: "select",
                validationProps: "Value is required",
              options:pallets
              },
              {
                type: "hidden",
                name: "reelTransacId",
                contains: "text",
                inpprops: {
                  minlength: 0,
                  maxlength: 999999,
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
    
    /*
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;

        if (watchValues[0] != ""  && watchValues[0] != selectedType) {
          
          setSelectedType(watchValues[0]);
                 }
        if (watchValues[1] != ""  && watchValues[1] != selectedCountry) {
          
          setSelectedCountry(watchValues[1]);
          validateCountry(watchValues[1]);
        }


    } */

  

     
    async function onSubmit(values) {
      
        props.saveFunction({...values});
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Change Rack"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                 //  watchFields={["bundlesTaken"]}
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

export default ChangeZone;


