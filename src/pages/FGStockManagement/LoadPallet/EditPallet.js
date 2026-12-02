import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard
  } from '../../../Components/CommonImports/CommonImports'



const rowWiseFields = 4;
const rowcolumns = [2, 2, 3, 3, 3];
function EditPallet(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [defaultValues, setDefaultValues] = useState( props.selectedItem);
    const [location, setLocation] = useState(props.location ? props.location : [{ value: "", label: "Select" }]);
    const [product, setProduct] = useState(props.product ? props.product : [{ value: "", label: "Select" }]);

    const [units, setUnits] = useState(props.units ? props.units :[{ value: "", label: "Select" }]);
   // const [pallets, setPallets] = useState(props.pallets ? props.pallets :[{ value: "", label: "Select" }]);
    const [rack, setRack] = useState(props.rack ? props.rack :[{ value: "", label: "Select" }]);
   // const [zone, setZone] = useState(props.zone ? props.zone : [{ value: "", label: "Select" }]);
   
    const [initalLoad, setInitialLoad] = useState(true);

   
 
 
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
            
            title: "Unit",
            type: "select",
            name: "unitName",
            contains: "select",
            validationProps: "Value is required",
          options:units
          },
          {
            title: "Location",
            type: "select",
            name: "locationId",
            contains: "select",
            validationProps: "Value is required",
          options:location 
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
              title: 'Pallet Number',
              type: 'disabled',
              name: 'palletNumber',
              contains: 'text',
               value:props.selectedItem.palletMaster.palletNumber,
              inpprops:{},
            },
           /*  {   
              title: 'Rack Number',
              type: 'disabled',
              name: 'rackNumber',
              contains: 'text',
               value:props.selectedItem.rackMaster?.rackNumber ?? 'N/A',
              inpprops:{},
            }, */
            {
              title: "Rack Number",
              type: "select",
              name: "rackId",
              contains: "select",
            options:rack
            },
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
       
        title: "Size B",
        type: "text",
        name: "sizeB",
        contains: "text",
        inpprops: {          
        },
    },   
    {
     
      title: "Number Of Bundles",
      type: "text",
      name: "noBundles",
      contains: "text",
      inpprops: {          
      },
    },   
    {
 
      title: "Number Of Reams",
      type: "text",
      name: "noOfReams",
      //validationProps: "Value is required",
      contains: "text",
      inpprops: {          
      },
    },   
     /* {
      title: "Rack Number",
      type: "select",
      name: "rackId",
      contains: "select",
    options:rack
    },  */
   /*  {
      title: "Zone Number",
      type: "select",
      name: "zoneId",
      contains: "select",
      validationProps: "Value is required",
    options:zone
    },  */   
     {
    
      title: "Actual Weight",
      type: "text",
      name: "totalWeight",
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
        name: "transactionId",
        contains: "text",
        inpprops: {
          minlength: 0,
          maxlength: 999999,
        },
      },
      
       ],
      };
    
      
      const validateValues = async (unitName,gsm,sizeA,sizeB,noBundles,noOfReams) => {
    

        if(unitName){
            const loadedProduct = await get(api + `/productMaster/listQualityByUnitIdValue/${unitName}`);
        if(response.ok){
          setProduct([{ value: "", label: "Select" },...loadedProduct])
          console.log("unitName",loadedProduct)
        } 
        
       if(initalLoad){

        setDefaultValues({...props.selectedItem})

        setInitialLoad(false)
       }
      }

      if (gsm && sizeA && sizeB && noBundles) {

        const sheetPerReam1 = 144;
        const sheetPerReam2 = 72;
        let sheetPerReam = sheetPerReam1;
    const parsedGsm = parseFloat(gsm);
      const parsedSizeA = parseFloat(sizeA);
      const parsedSizeB = parseFloat(sizeB);
      const parsednoBundles = parseFloat(noBundles);
      const parsednoOfReams = parseFloat(noOfReams);
      
        
    console.log("gsm",parsedGsm)          
    console.log("sizeA",parsedSizeA)
    console.log("parsedSizeB",parsedSizeB)
        let weight = (parsedGsm * parsedSizeA * parsedSizeB * sheetPerReam1) / 10000000;
        let reamWeight = Math.round(weight);
        console.log("Ream_Weight Initial: " + reamWeight);
    
        if (reamWeight > 32.5) {
          reamWeight = (parsedGsm * parsedSizeA * parsedSizeB * sheetPerReam2) / 10000000;
          sheetPerReam = sheetPerReam2;
        }
    
        console.log("Ream_Weight: " + reamWeight);
        console.log("Sheet_Per_Ream: " + sheetPerReam);
    
        const noR = (65.0 / reamWeight) + 0.5;
        let noReamsInBundle = Math.round(noR);
        let bundleWeight = Math.round(parsednoBundles * noReamsInBundle * reamWeight );
        console.log("No_Reams_in_Bundle Initial: " + noReamsInBundle);
    
        while (bundleWeight > 65) {
          noReamsInBundle -= 1;
          bundleWeight = Math.round(parsednoBundles * noReamsInBundle * reamWeight );
        }
    
        console.log("No_Reams_in_Bundle: " + noReamsInBundle);
        console.log("Bundle_Weight: " + bundleWeight);
    
        // total weight =( (no of bundle *No_Reams_in_Bundle: 3) + numbe of reams(input)     ) *  ream weight 
        const grandTotal = parseFloat(((parsednoBundles * noReamsInBundle) + (parsednoOfReams || 0)) * reamWeight).toFixed(2);
        console.log("type", typeof grandTotal); // This will still log 'string'
        
        console.log(typeof parsednoBundles,"parsednoBundles",parsednoBundles )          
    console.log(typeof noReamsInBundle, "noReamsInBundle",noReamsInBundle)
    console.log(typeof parsednoOfReams, "parsednoOfReams",parsednoOfReams)
        
    console.log("type", typeof grandTotal)
    setDefaultValues({"transactionId":props.selectedItem.transactionId,"palletId":props.selectedItem.palletId,"bundleWeight":bundleWeight,"reamWeight":reamWeight,"totalWeight":grandTotal,"palTrStatusId":props.selectedItem.palTrStatusId})
    // console.log("grand total",grandTotal)
    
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
      validateValues(watchValues[0],watchValues[1],watchValues[2],watchValues[3],watchValues[4],watchValues[5]);
      setPrevWatchValues([...watchValues]);
    }
  }
    
   

     
    async function onSubmit(values) {
        props.saveFunction({...values});
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Edit Pallet"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                   watchFields={["unitName","gsm","sizeA","sizeB","noBundles","noOfReams"]}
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

export default EditPallet;


