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



const rowWiseFields = 2;
const rowcolumns = [2, 2, 3, 3, 3];
function UpdateApproval(props) {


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
                type: "disabled",
                name: "receivedQty",
                contains: "text",
                // inpprops:{},
               
            },
            {
             
                title: "Accepted Qty",
                type: "text",
                name: "acceptedQty",
                contains: "text",
                inpprops:{
                    max:Number(props?.selectedItem?.receivedQty)
                },
            },   
             {
        
                title: "Rejected Qty",
                type: "disabled",
                name: "rejectedQty",
                contains: "text",
                
                inpprops:{},
              }, {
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
    
      
      const validateValues = async (accQty) => {

    
  const rejectedQty = Number(props?.selectedItem?.receivedQty) - Number(accQty) 
         if(accQty){
          setDefaultValues({...defaultValues,"rejectedQty":rejectedQty,"acceptedQty":accQty})
      } 
    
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
               validateValues(watchValues[0]);
               setPrevWatchValues([...watchValues]);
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
                    watchFields={["acceptedQty"]}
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

export default UpdateApproval;


