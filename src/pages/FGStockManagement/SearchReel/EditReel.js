import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard
  } from '../../../Components/CommonImports/CommonImports'



const rowWiseFields = 4;
const rowcolumns = [2, 2, 3, 3, 3];
function EditReel(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [defaultValues, setDefaultValues] = useState( props.selectedItem);

    const [units, setUnits] = useState(props.units ? props.units :[{ value: "", label: "Select" }]);
   const [zone, setZone] = useState(props.zone ? props.zone : [{ value: "", label: "Select" }]);
    const [product, setProduct] = useState(props.product ? props.product : [{ value: "", label: "Select" }]);

    const [data, setData] = useState([]);

   useEffect(() => {
   
 setDefaultValues({"productId":props.selectedItem.productId})
 console.log("props.product =>=>=>=>=> 1",props.selectedItem.productId)
}, [props.product]); // componentDidMount 
useEffect(() => {
    setDefaultValues({"productId":props.selectedItem.productId})
    // setDefaultValues({"productId":props.selectedItem.productId})
     console.log("propsprops.selectedItem.productId,props.product =>=>=>=>=> 2",props.selectedItem.productId)
    }, [props.selectedItem]); // componentDidMount 
 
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
            type: "text",
            name: "reelNumber",
            contains: "text",
            inpprops: {
             
            },
          },
          {
            
            title: "Unit",
            type: "select",
            name: "unitName",
            contains: "select",
            validationProps: "Value is required",
          options:units
          },
          {
              
            title: "Grade",
            type: "select",
          name: "productId",
          contains: "select",
          validationProps: "Value is required",
          options:product
        },  
        {
        
            title: "Zone",
            type: "select",
            name: "zoneId",
            contains: "select",
            validationProps: "Value is required",
          options:zone
          },
          {
          
            title: "Type",
            type: "select",
            name: "type",
            contains: "select",
          options:[
            {value: "Prime Lot",label:"Prime Lot"},
            {value: "Stock Lot",label:"Stock Lot"},
            {value: "Mix Lot",label:"Mix Lot"},
             
              
          ]    
          },
      
         
           /*  {
            
              title: "Pallet Number",
              type: "select",
              name: "palletId",
              contains: "select",
              validationProps: "Value is required",
            options:pallets
            },
              */
          
          {
           
            title: "GSM",
            type: "text",
            name: "gsm",
            contains: "text",
            inpprops: {          
            },
        },     
        {
         
          title: "Size A",
          type: "text",
          name: "sizeA",
          contains: "text",
          inpprops: {          
          },
      },   
      
  
     {
    
      title: "Actual Weight",
      type: "text",
      name: "weight",
      contains: "text",
      inpprops: {          
      },
    },    
    {
      title: "Loading Date",
      type: "date",
      name: "loadingDate",
      contains: "date",
      inpprops: {
        format: "dd/mm/yy",
              },
    },
    {
      title: "Manufacturing Date",
      type: "date",
      name: "mafDate",
      contains: "date",
      inpprops: {
        format: "dd/mm/yy",
              },
    },
    {
        type: "hidden",
        name: "reelTransacId",
        contains: "text",
        inpprops: {
         
        },
      },
      
       ],
      };
    
      
      const validateValues = async (unitName) => {
            const loadedProduct = await get(api + `/productMaster/listQualityByUnitIdValue/${unitName}`);
        if(response.ok){
          setProduct([{ value: "", label: "Select" },...loadedProduct])
          console.log("unitName",loadedProduct)
        } 
        setDefaultValues({"productId":props.selectedItem.productId})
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
                title="Edit Reel"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                 //  watchFields={["unitName"]}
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

export default EditReel;


