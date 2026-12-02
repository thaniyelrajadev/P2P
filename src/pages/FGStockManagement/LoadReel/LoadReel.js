import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import LoadReelTable from './Table/LoadReelTable';






const rowWiseFields = 4;

function LoadReel(props) {
 
  const [units, setUnits] = useState([{ value: "", label: "Select" }]);
  const [zone, setZone] = useState([{ value: "", label: "Select" }]);
  const [product, setProduct] = useState([{ value: "", label: "Select" }]);
  const [prevWatchValues, setPrevWatchValues] = useState([]);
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
  

  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
//    const loadedPalTransacton = await post(api + "/reelTransaction/reelTransaction",{"id":Math.random(),"loadTime":Date().toLocaleString()});

    
    const loadUnit = await get(api + "/unitmaster/loadOptions",);
    const loadZone = await get(api + "/zoneMaster/loadOptions");
   // const loadProduct = await get(api + "/productMaster/loadQualityOptions");
  
  
    if (response.ok){
      const loadUnitFilter = loadUnit.filter(unit => unit.value === "PM 2");
    /* 
      if(loadedPalTransacton.length > 0){
        setData(loadedPalTransacton)} */
        if(loadUnitFilter.length > 0){
      setUnits([{ value: "", label: "Select" },...loadUnitFilter])
        }
       
        if(loadZone.length > 0){
          setZone([{ value: "", label: "Select" },...loadZone])
    
            }
       
      /*   if(loadProduct.length > 0){
      setProduct([{ value: "", label: "Select" },...loadProduct])
        } */
    }
    
        //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
       loadInitialData();
    
  }, []); // componentDidMount


  const  saveFunction = async (reel)=>{
    
     const newTransac = await post(api+"/reelTransaction/create"  , reel)
    
    if (response.ok) {

     /*  const prodLab=product.find((prod) => prod.value.toString() === pallet.productId)?.label ?? ''
      const palLab=pallets.find((pal) => pal.value.toString() === pallet.palletId)?.label ?? ''
      const rackLap=rack.find((rac) => rac.value.toString() === pallet.rackId)?.label ?? ''
    const zoneLab=zone.find((zo) => zo.value.toString() === pallet.zoneId)?.label ?? ''
   */

    const prodLab = product.find((prod) => parseFloat(prod.value) === parseFloat(reel.productId))?.label ?? '';
   const zoneLab = zone.find((zo) => parseFloat(zo.value) === parseFloat(reel.zoneId))?.label ?? '';
      const newTransaction = {
        ...newTransac,
        productMaster: {
          quality:prodLab==="Select" ? "" : prodLab,
        },
       
        zoneMaster: {
          zoneName: zoneLab==="Select" ? "" : zoneLab,
      }
    };

      
      if(reel.transactionId > 0){
        const updatedPallet = data
        .map((pal) => 
        pal.transactionId === reel.transactionId 
            ? reel 
            : pal
    )

setData(updatedPallet);

       
    
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Reel Transaction Updated Successfully","success")
      }else{
        setData([...data, newTransaction])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Reel Transaction Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Reel Transaction Details Failed To Save","danger")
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
        
        title: "Zone",
        type: "select",
        name: "zoneId",
        contains: "select",
        validationProps: "Value is required",
      options:zone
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
        {
          title: "Reel Number",
          type: "text",
          name: "reelNumber",
          contains: "text",
          validationProps: "Value is required",
          inpprops: {
           
          },
        },
      {
          
        title: "Grade",
        type: "select",
      name: "productId",
      contains: "select",
      validationProps: "Value is required",
      options:product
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
     
     
         
      {
       
        title: "GSM",
        type: "text",
        name: "gsm",
        contains: "text",
        validationProps: "Value is required",
        inpprops: {          
        },
    },     
    {
     
      title: "Size A",
      type: "text",
      name: "sizeA",
      contains: "text",
      validationProps: "Value is required",
      inpprops: {          
      },
  },   

/* {
  title: "Location",
  type: "select",
  name: "zoneId",
  contains: "select",
  validationProps: "Value is required",
options:zone // Whare House 1
},    */  

 

 {

  title: "Actual Weight",
  type: "text",
  name: "weight",
  contains: "text",
  inpprops: {          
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
   
  };

  const validateValues = async (unitName) => {

console.log("unitName",unitName)
    const loadedProduct = await get(api + `/productMaster/listQualityByUnitIdValue/${unitName}`);
if(response.ok){
  setProduct([{ value: "", label: "Select" },...loadedProduct])
  console.log("unitName",loadedProduct)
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
  const onSubmit = async (values)=> {
    values.locationId=1
    await saveFunction(values);  
    setDefaultValues({loadingDate:new Date().toISOString().split('T')[0],mafDate:new Date().toISOString().split('T')[0]})

  }
 
  return (
    <div className={classes.container}>
    <SearchCard
        title="Load Reel"
        buttonName=""
       
        bottonShow={true}
        
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          watchFields={["unitName"]}
          validate={validate}
          onSubmit={onSubmit}
          defaultValues={defaultValues}
          onCancel={props.onCancel}
          buttonName={"Add"}
          /> </SearchCard>
     <SimpleCard md={12} > 
         
            
               <Table cols={LoadReelTable(showFormHandler, actions)} 
          data={data} 
           striped
          rows={10} />  
  </SimpleCard> 
    </div>
  );
}

export default LoadReel;
