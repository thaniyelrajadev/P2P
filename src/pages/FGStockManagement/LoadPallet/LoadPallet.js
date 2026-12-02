import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'

import LoadPalletTable from './Table/LoadPalletTable';
import EditPallet from './EditPallet';



const rowWiseFields = 4;

function LoadPallet(props) {
  const [location, setLocation] = useState([{ value: "", label: "Select" }]);
  const [units, setUnits] = useState([{ value: "", label: "Select" }]);
  const [pallets, setPallets] = useState([{ value: "", label: "Select" }]);
  const [rack, setRack] = useState([{ value: "", label: "Select" }]);
  const [zone, setZone] = useState([{ value: "", label: "Select" }]);
  const [product, setProduct] = useState([{ value: "", label: "Select" }]);
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [hasreams, setHasReams] = useState(false);
  
  const [defaultValues,setDefaultValues] = useState({loadingDate:new Date().toISOString().split('T')[0],mafDate:new Date().toISOString().split('T')[0]});
 
      
      
    const [data, setData] = useState([]);


    
  const { get, post, response, loading, error } = useFetch({ data: [] });
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData,modalWidth,modalLeft] = useSelector((state) => [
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
  
const loadingRefreshData =async()=>{

   const loadPallet = await post(api + "/pallet/loadOptions",{random:Math.random(),"loadTime":Date().toLocaleString()});
   const loadRack = await post(api + "/rack/loadOptions",{random:Math.random(),"loadTime":Date().toLocaleString()});

if(response.ok){

  if(loadPallet.length > 0){
    setPallets([{ value: "", label: "Select" },...loadPallet])
      }
      if(loadRack.length > 0){
    setRack([{ value: "", label: "Select" },...loadRack])
      }
}

}
  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
  //  const loadedPalTransacton = await post(api + "/palletTransaction/palletTransaction",{random:Math.random(),"loadTime":Date().toLocaleString(),"checkOutSearch":"No"});

  const loadLocation = await get(api + "/locationMaster/loadOptions");
    const loadUnit = await get(api + "/unitmaster/loadOptions",);
    const loadPallet = await post(api + "/pallet/loadOptions",{random:Math.random(),"loadTime":Date().toLocaleString()});
    const loadRack = await post(api + "/rack/loadOptions",{random:Math.random(),"loadTime":Date().toLocaleString()});
    const loadZone = await get(api + "/zoneMaster/loadOptions");
   // const loadProduct = await get(api + "/productMaster/loadQualityOptions");
   const unitName = "PM 2"
   const loadedProduct = await get(api + `/productMaster/listQualityByUnitIdValue/${unitName}`);
  
    
  
  
    if (response.ok){

      const loadUnitFilter = loadUnit.filter(unit => unit.value === "PM 2");
      
      console.log("Check =>=>=>=>=>=>=>=>=?",loadPallet.length,loadRack.length)
      // if(loadedPalTransacton.length > 0){
      //   setData(loadedPalTransacton)}
      if(loadLocation.length > 0){
        setLocation(loadLocation)
      }
        if(loadUnitFilter.length > 0){
     // setUnits([{ value: "", label: "Select" },...loadUnitFilter])
     setUnits([{ value: "PM 2", label: "PM 2" }])
        }
        if(loadPallet.length > 0){
      setPallets([{ value: "", label: "Select" },...loadPallet])
        }
        if(loadRack.length > 0){
      setRack([{ value: "", label: "Select" },...loadRack])
        }
        if(loadZone.length > 0){
      setZone([{ value: "", label: "Select" },...loadZone])

        }
        if(loadedProduct.length > 0){
          console.log("loadedProduct",loadedProduct)
          setProduct([{ value: "", label: "Select" },...loadedProduct])
     }
    }
    
        
  }, [get, post, response]);

  useEffect(() => {
       loadInitialData();
    
  }, [get, post, response]); // componentDidMount


  const  saveFunction = async (pallet)=>{
    console.log("pallet",pallet)
     const newTransac = await post(api+"/palletTransaction/create"  , pallet)
    
    if (response.ok) {

    
  const prodLab = product.find((prod) => parseFloat(prod.value) === parseFloat(pallet.productId))?.label ?? '';
  const palLab = pallets.find((pal) => parseFloat(pal.value) === parseFloat(pallet.palletId))?.label ?? '';
  const rackLab = rack.find((rac) => parseFloat(rac.value) === parseFloat(pallet.rackId))?.label ?? '';
  const zoneLab = zone.find((zo) => parseFloat(zo.value) === parseFloat(pallet.zoneId))?.label ?? '';
  const locationLab = location.find((zo) => parseFloat(zo.value) === parseFloat(pallet.locationId))?.label ?? '';
     
  const newTransaction = {
        ...newTransac,
        productMaster: {
          quality:prodLab==="Select" ? "" : prodLab,
        },
        palletMaster: {
          palletNumber:palLab==="Select" ? "" : palLab,
        },
        rackMaster: {
          rackNumber:rackLab==="Select" ? "" : rackLab
        },
        zoneMaster: {
          zoneName: zoneLab==="Select" ? "" : zoneLab,
      },
      locationMaster: {
        locationName: zoneLab==="Select" ? "" : locationLab,
    }
    };

      
      if(pallet.transactionId > 0){
        const updatedPallet = data
        .map((pal) => 
        pal.transactionId === pallet.transactionId 
            ? pallet 
            : pal
    )

setData(updatedPallet);

       
    
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Pallet Transaction Updated Successfully","success")
      }else{
        setData([...data, newTransaction])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Pallet Transaction Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Pallet Transaction Details Failed To Save","danger")
    } 
  //  setProduct([{ value: "", label: "Select" }])
  }

  const  editFunction = async (pallet)=>{
    
    const newTransac = await post(api+"/palletTransaction/edit"  , pallet)
   
   if (response.ok) {
  
    /*  const prodLab=product.find((prod) => prod.value.toString() === pallet.productId)?.label ?? ''
     const palLab=pallets.find((pal) => pal.value.toString() === pallet.palletId)?.label ?? ''
     const rackLap=rack.find((rac) => rac.value.toString() === pallet.rackId)?.label ?? ''
   const zoneLab=zone.find((zo) => zo.value.toString() === pallet.zoneId)?.label ?? ''
   */

   const prodLab = product.find((prod) => parseFloat(prod.value) === parseFloat(pallet.productId))?.label ?? '';
   const palLab = pallets.find((pal) => parseFloat(pal.value) === parseFloat(pallet.palletId))?.label ?? '';
   const rackLab = rack.find((rac) => parseFloat(rac.value) === parseFloat(pallet.rackId))?.label ?? '';
   const zoneLab = zone.find((zo) => parseFloat(zo.value) === parseFloat(pallet.zoneId))?.label ?? '';
   
 
     const newTransaction = {
       ...newTransac,
       productMaster: {
         quality:prodLab==="Select" ? "" : prodLab,
       },
       palletMaster: {
         palletNumber:palLab==="Select" ? "" : palLab,
       },
       rackMaster: {
         rackNumber:rackLab==="Select" ? "" : rackLab
       },
       zoneMaster: {
         zoneName: zoneLab==="Select" ? "" : zoneLab,
     }
   };
  
     
     if(pallet.transactionId > 0){
       const updatedPallet = data
       .map((pal) => 
       pal.transactionId === pallet.transactionId 
           ? pallet 
           : pal
   )
  
  setData(updatedPallet);
  
      
   
       dispatch(modalActions.hideModalHandler())
       AlertHandler("Pallet Transaction Updated Successfully","success")
     }else{
       setData([...data, newTransaction])
       dispatch(modalActions.hideModalHandler())
       AlertHandler("Pallet Transaction Created Succesfully","success")
     }
   }else{
     dispatch(modalActions.hideModalHandler())
     AlertHandler("Pallet Transaction Details Failed To Save","danger")
   } 
  //  setProduct([{ value: "", label: "Select" }])
  }
  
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
        validationProps: "Value is required",
      options:[
        {value: "Prime Lot",label:"Prime Lot"},
          {value: "Stock Lot",label:"Stock Lot"},
          {value: "Mix Lot",label:"Mix Lot"},
              ]    
      },
     /*  {
      
        title: "Type Search",
        type: "searchSingleSelect",
        name: "typeSearch",
        contains: "text",
      options:[
        {value: "",label:"Select"},
        {value: "Good Stock One",label:"Good Stock One"},
        {value: "Good Stock Two",label:"Good Stock Two"},
        {value: "Good Stock Three",label:"Good Stock Three"},
        {value: "Good Stock Four",label:"Good Stock Four"},
        {value: "Good Stock Five",label:"Good Stock Five"},
         
          
      ]    
      },
      {
      
        title: "Type multi",
        type: "mulitioptions",
        name: "multi",
        contains: "text",
      options:[
        {value: "",label:"Select"},
        {value: "Good Stock One",label:"Good Stock One"},
        {value: "Good Stock Two",label:"Good Stock Two"},
        {value: "Good Stock Three",label:"Good Stock Three"},
        {value: "Good Stock Four",label:"Good Stock Four"},
        {value: "Good Stock Five",label:"Good Stock Five"},
         
          
      ]    
      }, */
     
       /*  {
        
          title: "Pallet Number",
          type: "select",
          name: "palletId",
          contains: "select",
          validationProps: "Value is required",
        options:pallets
        }, */
         
      {
       
        title: "GSM",
        type: "text",
        name: "gsm",
        contains: "text",
        validationProps: "Value is required",
        inpprops: {    
          number:true     
        },
    },     
    {
     
      title: "Size A",
      type: "text",
      name: "sizeA",
      contains: "text",
      validationProps: "Value is required",
      inpprops: {   
       float:true     
      },
  },   
  {
   
    title: "Size B",
    type: "text",
    name: "sizeB",
    contains: "text",
    validationProps: "Value is required",
    inpprops: {      
      float:true       
    },
},  
 {
 
  title: "Number Of Bundles",
  type: "text",
  name: "noBundles",
  validationProps: "Value is required",
  contains: "text",
  inpprops: {     
    //number:true      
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
 {
  title: "Rack Number",
  type: "searchSingleSelect",
  name: "rackId",
  contains: "text",
options:rack
}, 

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
  validationProps: "Value is required",
  inpprops: {
    format: "dd/mm/yy",
          },
},

   ],
  };

  const actions = ["Add","edit","Rejection"];
  const showFormHandler = (item, action) => () => {
    if (action === "edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          
          selectedForm: (
            <EditPallet
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={{...item}}
              units={units}
              pallets={pallets}
              rack={rack}
              zone={zone}
              product={product}
              saveFunction = {editFunction}
          
            />
          ),
          showModal: true,
        })
      );
    }
  };

  const validateValues = async (unitName,gsm,sizeA,sizeB,noBundles,noOfReams) => {
    if(unitName){

console.log("unitName",unitName)
    const loadedProduct = await get(api + `/productMaster/listQualityByUnitIdValue/${unitName}`);
if(response.ok){
  setProduct([{ value: "", label: "Select" },...loadedProduct])
  console.log("unitName",loadedProduct)
}
    }

    
    console.log(gsm,sizeA,sizeB,noBundles,noOfReams)
  if (gsm && sizeA && sizeB && (noBundles || noOfReams)) {

    console.log("noOfReams",noOfReams)
    noOfReams = noOfReams === "" ? 0 : noOfReams || 0;

    console.log("noOfReams",noOfReams)
    const sheetPerReam1 = 144;
    const sheetPerReam2 = 72;
    let sheetPerReam = sheetPerReam1;
const parsedGsm = parseFloat(gsm);
  const parsedSizeA = parseFloat(sizeA);
  const parsedSizeB = parseFloat(sizeB);
  const parsednoBundles = parseFloat(noBundles);
  const parsednoOfReams = parseFloat(noOfReams);
  
    

    let weight = ((parsedGsm * parsedSizeA * parsedSizeB * sheetPerReam1) / 10000000).toFixed(2);
    let reamWeight = weight;
    console.log("Ream_Weight Initial: " + reamWeight);

    if (reamWeight > 32.5) {
      reamWeight = ((parsedGsm * parsedSizeA * parsedSizeB * sheetPerReam2) / 10000000).toFixed(2);
      sheetPerReam = sheetPerReam2;
    }

    console.log("Ream_Weight: " + reamWeight);
    console.log("Sheet_Per_Ream: " + sheetPerReam);

    const noR = (65.0 / reamWeight) + 0.5;
    let noReamsInBundle = Math.round(noR);
    // let bundleWeight = Math.round(noReamsInBundle * reamWeight * 100) / 100;
   // let bundleWeight = Math.round(parsednoBundles * noReamsInBundle * reamWeight );
   let bundleWeight = Math.round( noReamsInBundle * reamWeight );
    console.log("No_Reams_in_Bundle Initial: " + noReamsInBundle);
// no of bundle * bundlesper ream * ream weight
    while (bundleWeight > 65) {
      noReamsInBundle -= 1;
     // bundleWeight = Math.round(parsednoBundles * noReamsInBundle * reamWeight );
     bundleWeight = Math.round(noReamsInBundle * reamWeight);
    }

    console.log("No_Reams_in_Bundle: " + noReamsInBundle);
    console.log("Bundle_Weight: " + bundleWeight);

    // total weight =( (no of bundle *No_Reams_in_Bundle: 3) + numbe of reams(input)     ) *  ream weight 
const grandTotal = (((parsednoBundles * noReamsInBundle) + (parsednoOfReams || 0)) * reamWeight).toFixed(2)
setDefaultValues({"bundleWeight":bundleWeight,"reamWeight":reamWeight,"noOfReamsPerBundles":noReamsInBundle,"noOfSheetsPerReam":sheetPerReam,"totalWeight":grandTotal})
// console.log("grand total",grandTotal)

  }
};

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log("testing ====================> ");
  
   /*  // Only set watchValues[5] to 0 once if it's undefined or an empty string
    if (!hasreams && (watchValues[5] === undefined || watchValues[5] === "")) {
      watchValues[5] = 0;
      console.log("testing ====================> 1");
      setHasReams(true); // Mark that we have set the default value
    } */
  
    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
      )
    ) {
     // setHasReams(false)
     // console.log("testing ====================> 2");
      validateValues(watchValues[0],watchValues[1],watchValues[2],watchValues[3],watchValues[4],watchValues[5]);
      setPrevWatchValues([...watchValues]);
    }
  }
  const onSubmit = async (values)=> {
// values.locationId=1
    values.palletId=1
    values.noOfReams = !isNaN(parseFloat(values.noOfReams)) && parseFloat(values.noOfReams) > 0 ? parseFloat(values.noOfReams) : 0;
    console.log("values",values)
    await saveFunction(values);  
    setDefaultValues({loadingDate:new Date().toISOString().split('T')[0],mafDate:new Date().toISOString().split('T')[0]})

    loadingRefreshData()
  }
 
  return (
    <div className={classes.container}>
    <SearchCard
        title="Load Pallet"
        buttonName=""
       
        bottonShow={true}
        
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          watchFields={["unitName","gsm","sizeA","sizeB","noBundles","noOfReams"]}
          validate={validate}
          onSubmit={onSubmit}
          defaultValues={defaultValues}
          onCancel={props.onCancel}
          buttonName={"Add"}
          /> </SearchCard>
     <SimpleCard md={12} > 
         
            
               <Table cols={LoadPalletTable(showFormHandler, actions)} 
          data={data} 
           striped
          rows={10} />  
  </SimpleCard> 
    </div>
  );
}

export default LoadPallet;
