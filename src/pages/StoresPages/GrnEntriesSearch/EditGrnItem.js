import React, { useState } from 'react';
import {
    CreateForm,
    Popupcard,
    alertActions,
    api,
    classes,
    useDispatch,
    useFetch,
    useSelector
} from '../../../Components/CommonImports/CommonImports';



const rowWiseFields = 1;
const rowcolumns = [2, 2, 3, 3, 3];
function EditGrnItem(props) {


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
             
                title: "Received Qty",
                type: "text",
                name: "receivedQty",
                contains: "text",
                inpprops:{},
            },   
            /* {
        
                title: "Rejected Qty",
                type: "text",
                name: "rejectedQty",
                contains: "text",
                
                inpprops:{},
              }, */{
                title: "Remarks",
                type: "textarea",
                name: "remarks",
                contains: "textarea",
                // validationProps: "projectDescribtion is required",
                inpprops: {
                    md: 12
                },
            },{
        type: "hidden",
        name: "grnLineId",
        contains: "text",
        inpprops: {
         
        },
      },
      
       ],
      };
    
      
      const validateValues = async (clientName,vehicleName,varient) => {

    
  
      /*   if(clientName){
            const initialVehicle = await post(api+"/emissionData/vehicleLoadOptions",{"clientName":clientName});
        if(response.ok){
          setVehicleOption([{ value: "", label: "Select" },...initialVehicle])
         
        }
      } if(vehicleName){
        const initialVehicle = await post(api+"/emissionData/varientLoadOptions",{"clientName":clientName,"vehicleName":vehicleName});
    if(response.ok){
      setVarientOption([{ value: "", label: "Select" },...initialVehicle])
     
    }
    }if(varient){
        const initialVehicle = await post(api+"/emissionData/fileNameLoadOptions",{"clientName":clientName,"vehicleName":vehicleName,"varient":varient});
    if(response.ok){
      setFileOption([{ value: "", label: "Select" },...initialVehicle])
     
    }
    } */
    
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
            //   validateValues(watchValues[0],watchValues[1],watchValues[2]);
            //   setPrevWatchValues([...watchValues]);
            }
          }
        
     
    async function onSubmit(values) {
         props.saveFunction({...values});
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title={`${props?.selectedItem?.poItems?.material?.materialName} - ( ${props?.selectedItem?.poItems?.uomDetails?.uomName} )` }

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    // watchFields={["clientName","vehicleName","varient"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName="Save"

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default EditGrnItem;


