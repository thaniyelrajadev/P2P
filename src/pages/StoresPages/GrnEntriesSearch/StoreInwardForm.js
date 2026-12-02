import React, { useCallback, useEffect, useState } from "react";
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
function StoreInwardForm(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [defaultValues, setDefaultValues] = useState( props.selectedItem);
    const [storeOptions, setStoreOptions] = useState([{ value: "", label: "Select" }]);
    
   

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
            ...(props?.selectedItem?.poItems?.material?.isStockable == 1 ? [{
              title: "Remarks",
              type: "textarea",
              name: "remarks",
              contains: "textarea",
              // validationProps: "projectDescribtion is required",
              inpprops: {
                  md: 12
              },
          },] :[ {
                title: 'Store',
                type: 'select',
                name: 'storeId',
                contains: 'Select',
                options: storeOptions,
              }]),{
        type: "hidden",
        name: "grnLineId",
        contains: "text",
        inpprops: {
         
        },
      },
      
       ],
      };
    

      const intialLoadFuntion = useCallback(async()=>{
        console.log(props.loadState)
        let loadedData = await post(api + "/storesMaster/loadOptionsStore",{"loadState":Math.random()})
       console.log(loadedData)
        if (response.ok) {
          setStoreOptions([{ value: "", label: "Select" },...loadedData]);
        }
      },[post,response,props.loadState])
  
      useEffect(()=>{
        
        // fetchData();
        
          intialLoadFuntion()
        
      }, [intialLoadFuntion]); 
      
      const validateValues = async (clientName,vehicleName,varient) => {

    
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

        values.materialId = props?.selectedItem?.poItems?.materialId || 0
         props.saveFunction({...values});
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title={`${props?.selectedItem?.poItems?.material?.materialName} - ( ${props?.selectedItem?.poItems?.uomDetails?.uomName} )`}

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

export default StoreInwardForm;


