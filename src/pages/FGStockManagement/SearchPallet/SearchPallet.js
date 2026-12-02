import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'

import SearchPalletTable from './Table/SearchPalletTable';
import ReckIN from './Popup/ReckIN';
import EditPallet from '../LoadPallet/EditPallet';
import CheckOut from './Popup/CheckOut';
import CancelTransaction from './Popup/CancelTransaction';
import ChangeRack from './Popup/ChangeRack';
import ChangeLocation from './Popup/ChangeLocation';
import NewTable from "../../../Components/NewTable/NewTable";







const rowWiseFields = 4;

function SearchPallet(props) {

  
  const [data, setData] = useState ([]);
  const [location, setLocation] = useState([{ value: "", label: "Select" }]);
  const [units, setUnits] = useState([{ value: "", label: "Select" }]);
  const [pallets, setPallets] = useState([{ value: "", label: "Select" }]);
  const [rack, setRack] = useState([{ value: "", label: "Select" }]);
  const [zone, setZone] = useState([{ value: "", label: "Select" }]);
  const [product, setProduct] = useState([{ value: "", label: "Select" }]);
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [active,setActive] = useState("Yes");
  const [checkOut,setCheckOut] = useState(true)
  const [defaultValues, setdefaultValues] = useState(null);
  // const roleId = parseFloat(localStorage.getItem('roleId'))
  const activityId = useSelector((state) => state.sideBar.activityId);
const { get, post, cache,response, loading, error } = useFetch({ data: [] });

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
    const loadedPalTransacton = await post(api + "/palletTransaction/palletTransaction",{random:Math.random(),"loadTime":Date().toLocaleString()});

    const loadLocation = await get(api + "/locationMaster/loadOptions");
    const loadUnit = await get(api + "/unitmaster/loadOptions");
    const loadPallet = await get(api + "/pallet/pallet");
    const loadRack = await post(api + "/rack/loadOptions",{random:Math.random(),"loadTime":Date().toLocaleString()});
    const loadZone = await get(api + "/zoneMaster/zoneMaster");
   // const loadProduct = await get(api + "/productMaster/productMaster");
   const unitName = "PM 2"
   const loadedProduct = await get(api + `/productMaster/listQualityByUnitIdValue/${unitName}`);
    if (response.ok){
      
      
      if(loadedPalTransacton.length > 0){
        setData(loadedPalTransacton)}
        if(loadLocation.length > 0){
          setLocation([...loadLocation])
        }
        if(loadUnit.length > 0){
          const loadUnitFilter = loadUnit.filter(unit => unit.value === "PM 2");
      setUnits([{ value: "", label: "Select" },...loadUnitFilter])
        }
      //   if(loadProduct.length > 0){
      //     console.log("loadprod",loadProduct)
      //     const productValAndLab = loadProduct.map(prod => ({ value: prod.id, label: prod.quality }));
      // setProduct([{ value: "", label: "Select" },...productValAndLab])
      //   }
        if (loadPallet.length > 0) {
          const palletValAndLab = loadPallet.map(pal => ({ value: pal.palletId, label: pal.palletNumber }));
          
          // Assuming setPallets is a function from useState hook to update pallets state
          setPallets([{ value: "", label: "Select" }, ...palletValAndLab]);
      }
      
        if(loadRack.length > 0){
        //  const rackValAndLab = loadRack.map(rac => ({ value: rac.rackId, label: rac.rackNumber }));

      setRack([{ value: "", label: "Select" },...loadRack])
        }
        if(loadZone.length > 0){
          const zoneValAndLab = loadZone.map(pal => ({ value: pal.zoneId, label: pal.zoneName }));
      setZone([{ value: "", label: "Select" },...zoneValAndLab])

     }
     console.log("loadedProduct",loadedProduct)
     if(loadedProduct.length > 0){
      console.log("loadedProduct",loadedProduct)
      setProduct([{ value: "", label: "Select" },...loadedProduct])
 }
    }
    
        //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();
 
}, []);


const  saveFunction = async (pallet)=>{

  const newTransac = await post(api+"/palletTransaction/edit"  , pallet)
 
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
         ? newTransaction 
         : pal
 ).filter((pal) => parseFloat(pal.palTrStatusId) !== 0)
 console.log("newTransaction.palTrStatusId",newTransac.palTrStatusId)
console.log("Updated pallet data:", newTransac.palTrStatusId);

//  const isMatch = data.some(pal => pal.transactionId === pallet.transactionId);
//  console.log("Is there a matching transactionId:", isMatch);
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

const  saveCheckOut = async (pallet)=>{
    
  const newTransac = await post(api+"/palletTransaction/palletCheckOut"  , pallet)
 
 
  if (response.ok) {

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
           ? newTransaction 
           : pal
   ).filter((pal) => parseFloat(pal.palTrStatusId) !== 0)
   

  //  const isMatch = data.some(pal => pal.transactionId === pallet.transactionId);
  //  console.log("Is there a matching transactionId:", isMatch);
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
  const actions = ["Cancel","CheckOut",'changeRack', "changeLocation"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Cancel") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
            modalLeft: '38%',
            selectedForm: (
              <CancelTransaction
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                
                saveFunction = {saveFunction}
            
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "CheckOut") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
              <CheckOut
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                units={units}
                pallets={pallets}
                rack={rack}
                zone={zone}
                product={product}
                saveFunction = {saveCheckOut}
            
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "edit") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <EditPallet
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                
                saveFunction = {saveFunction}
                location={location}
                units={units}
                product={product}
                pallets={pallets}
                rack={rack}
                zone={zone}
                selectedItem={{...item}}
                
                
            
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "changeRack") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
            modalLeft: '38%',
            selectedForm: (
              <ChangeRack
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                
                pallets={pallets}
                
                saveFunction = {saveFunction}
            
              />
            ),
            showModal: true,
          })
        );
      }else if (action === "changeLocation") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
            modalLeft: '38%',
            selectedForm: (
              <ChangeLocation
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                
               
                
                saveFunction = {saveFunction}
            
              />
            ),
            showModal: true,
          })
        );
      }
    };
    

  const template = {
    
    fields: [
      {
        title: "Location",
        type: "select",
        name: "locationId",
        contains: "select",
// validationProps: "Value is required",
      options:location 
      }, 
      {
        
        title: "Status",
        type: "select",
        name: "palTrStatusId",
        contains: "select",
      options:[
       
            {value:1,label:"In Stock"},
            {value:0,label:"Dispached"},
            {value:2,label:"Cancelled"},
          
      ]    
      },...(checkOut ? [
      {
        title: "Loading From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
     //   validationProps: "Value is required",
      },
      {
        title: "Loading To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
       // validationProps: "Value is required",
      },]:[{
        title: "CheckOut From Date",
        type: "date",
        name: "checkOutFromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
        validationProps: "Value is required",               
      },
      {
        title: "CheckOut To Date",
        type: "date",
        name: "checkOutToDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      //  validationProps: "Value is required",                
      },]),
      {
        
        title: "Unit",
        type: "select",
        name: "unitName",
        contains: "select",
        
      options:units
      },
      {
          
        title: "Grade",
        type: "select",
      name: "productId",
      contains: "select",
      
      options:product
    }, 
      {
        
        title: "Type",
        type: "select",
        name: "type",
        contains: "select",
      options:[
        {value: "",label:"select"},
        {value: "Prime Lot",label:"Prime Lot"},
        {value: "Stock Lot",label:"Stock Lot"},
        {value: "Mix Lot",label:"Mix Lot"},
          
      ]    
      },
     
      {
        title: "GSM",
        type: "text",
        name: "gsm",
        contains: "text",
        inpprops: {
          // minlength: 1,
          // maxlength: 1,
        },
      },
      {
        title: "Size A",
        type: "text",
        name: "sizeA",
        contains: "text",
        inpprops: {
          // minlength: 1,
          // maxlength: 1,
        },
      },
      {
        title: "Size B",
        type: "text",
        name: "sizeB",
        contains: "text",
        inpprops: {
          // minlength: 1,
          // maxlength: 1,
        },
      },
     /*  {
        
        title: "Pallet Number",
        type: "select",
        name: "palletId",
        contains: "select",
        
      options:pallets
      }, */

    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [
     
    ],
  };

  const validateValues = async (palTrStatusId,unitName) => {

    
    if(palTrStatusId){
      if (parseFloat(palTrStatusId) === 1 || parseFloat(palTrStatusId) === 2) {
   
        setCheckOut(true)
      }else{
        setCheckOut(false)
      }
    }
    if(unitName){
        const loadedProduct = await get(api + `/productMaster/listQualityByUnitIdValue/${unitName}`);
    if(response.ok){
      setProduct([{ value: "", label: "Select" },...loadedProduct])
      console.log("unitName",loadedProduct)
    }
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
      validateValues(watchValues[0],watchValues[1]);
      setPrevWatchValues([...watchValues]);
    }
  }

  const exportExcel = () => {
    // const isAnyFieldFilled = filterFields?.some(field => {
    //   console.log("file====>",field,defaultValues)
    //   const val = defaultValues?.[field];
    //   return val !== undefined || val !== null || val !== "" || val !== "0" || val !== "Select";
    // });
    const isAnyFieldFilled = defaultValues ?  Object.values(defaultValues).some(val => {
      return (
        val !== undefined ||
        val !== null ||
        val !== "" ||
        val !== "0" ||
        val !== "Select"
      );
    }) : false;


    if (!isAnyFieldFilled) {
      AlertHandler("Please fill all filter fields before exporting Excel.", "danger");
      return;
    }

    // Call your existing searchDetails for excel export
    searchDetails({ ...defaultValues, clicked: "print" });
  };

  function onSubmit(values) {
console.log(values)
    const status=parseFloat(values.palTrStatusId) === 1 ? "Yes" : "No"
    setActive(status);
    values.locationId = !isNaN(parseFloat(values.locationId)) && parseFloat(values.locationId) > 1 
    ? parseFloat(values.locationId) 
    : 1;

    values.fromDate = parseFloat(values.palTrStatusId) === 1 || parseFloat(values.palTrStatusId) === 2 ? values.fromDate : "";
    values.toDate = parseFloat(values.palTrStatusId) === 1 || parseFloat(values.palTrStatusId) === 2 ? values.toDate : "";
    
    values.checkOutFromDate = parseFloat(values.palTrStatusId) === 0 ? values.checkOutFromDate : ""
    values.checkOutToDate = parseFloat(values.palTrStatusId) === 0 ? values.checkOutToDate : ""
    searchDetails(values);
  }
  const searchDetails = async (values) => {
    if(values.clicked=="Search"){
      const orderapi = parseFloat(values.palTrStatusId) === 0 ? "/palletTransaction/searchCheckOutTransaction" : "/palletTransaction/searchPalletTransaction";

    const returnObject = await post(api + orderapi, values);
    
        if(returnObject.length>0){
      setData(returnObject);
    }else{
      setData([])
    }
  }

 
  if(values.clicked=="print"){
   
    const orderapi = parseFloat(values.palTrStatusId) === 0 ? "/jasperReports/palCheckOutTransacReport" : "/jasperReports/palTransacReport";
    
          const printPath = await post(api + orderapi, values);
        
          if (printPath) {
            window.open(`${downloadLink}/PalletTransacReports/${printPath}`, '_blank', 'noreferrer');
           
          } else {
              console.log("Error receiving file");
          }
       }
  };

  const exportPrint = () => {
    // const isAnyFieldFilled = filterFields?.some(field => {
    //   console.log("file====>",field,defaultValues)
    //   const val = defaultValues?.[field];
    //   return val !== undefined || val !== null || val !== "" || val !== "0" || val !== "Select";
    // });
    const isAnyFieldFilled = defaultValues ?  Object.values(defaultValues).some(val => {
      return (
        val !== undefined ||
        val !== null ||
        val !== "" ||
        val !== "0" ||
        val !== "Select"
      );
    }) : false;


    if (!isAnyFieldFilled) {
      AlertHandler("Please fill all filter fields before exporting Excel.", "danger");
      return;
    }

    // Call your existing searchDetails for excel export
    searchDetails({ ...defaultValues, clicked: "print" });
  };
  
  
  return (
    <div className={classes.container} >

        {/* <SearchCard
        title="Search Pallet"
     
        buttonName=""
       
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          watchFields={["palTrStatusId","unitName"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName=""
          btButtons={
            <Row className="col-12 d-flex justify-content-end">
              <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                Search
              </Button>
              <Button  type="submit" name="print" variant="secondary" className={classes.btn}>
                Print
              </Button>
              <Button variant="danger" className={classes.btn}>
                Cancel
              </Button>
            </Row>
          }
          /> </SearchCard>
            
            <SimpleCard md={12}>
<Table cols={SearchPalletTable(showFormHandler, actions,active,roleId)}
          data={data} 
          striped
          rows={10} /> 
      </SimpleCard> */}


       <NewTable
              cols={SearchPalletTable(
                showFormHandler,
                actions,active,activityId)}
              data={data}
              striped
              itle="Search Pallet"
              // showPlusCircle={true}
              // handleAddClick={showFormHandler({}, "customerForm", [0, 10, 2])}
              template={template}
              rowwise={rowWiseFields}
              validate={validate}
              onSubmit={onSubmit}
              onCancel={props.onCancel}
              buttonName="Search"
              showPrintIcon={true}
              handlePrintIcon={exportPrint}
      
      
            />
    </div>
  );
}

export default SearchPallet;


