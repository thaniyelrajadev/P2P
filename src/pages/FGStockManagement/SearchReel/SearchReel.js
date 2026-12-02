import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'

import SearchReelTable from './Table/SearchReelTable';
import EditReel from './EditReel';
import CheckOut from './CheckOut';
import CancelTransaction from './CancelTransaction';
import ChangeZone from './ChangeZone';
import NewTable from "../../../Components/NewTable/NewTable";







const rowWiseFields = 4;

function SearchReel(props) {

  
  const [data, setData] = useState ([]);
  const [units, setUnits] = useState([{ value: "", label: "Select" }]);
  
  const [zone, setZone] = useState([{ value: "", label: "Select" }]);
  const [product, setProduct] = useState([{ value: "", label: "Select" }]);
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [active,setActive] = useState("Yes")
  const [checkOut,setCheckOut] = useState(true)
  // const roleId = parseFloat(localStorage.getItem('roleId'))
  const activityId = useSelector((state) => state.sideBar.activityId);
const [defaultValues, setdefaultValues] = useState(null);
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
    const loadedPalTransacton = await post(api + "/reelTransaction/reelTransaction",{random:Math.random(),"loadTime":Date().toLocaleString()});

    
    const loadUnit = await get(api + "/unitmaster/loadOptions");
      const loadZone = await get(api + "/zoneMaster/zoneMaster");
    const loadProduct = await get(api + "/productMaster/productMaster");
  
  
    if (response.ok){
      
     
      if(loadedPalTransacton.length > 0){
        setData(loadedPalTransacton)}
        if(loadUnit.length > 0){
      setUnits([{ value: "", label: "Select" },...loadUnit])
        }
        if(loadProduct.length > 0){
          console.log("loadprod",loadProduct)
          const productValAndLab = loadProduct.map(prod => ({ value: prod.id, label: prod.quality }));
      setProduct([{ value: "", label: "Select" },...productValAndLab])
        }
       
      
       
        if(loadZone.length > 0){
          const zoneValAndLab = loadZone.map(pal => ({ value: pal.zoneId, label: pal.zoneName }));
      setZone([{ value: "", label: "Select" },...zoneValAndLab])

     }
         
    }
    
        //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();
 
}, []);


const  saveFunction = async (reel)=>{

  const newTransac = await post(api+"/reelTransaction/edit"  , reel)
 
 if (response.ok) {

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

   
   if(reel.reelTransacId > 0){
     const updatedReel = data
     .map((pal) => 
     pal.reelTransacId === reel.reelTransacId 
         ? newTransaction 
         : pal
 ).filter((pal) => parseFloat(pal.palTrStatusId) !== 0)
 

//  const isMatch = data.some(pal => pal.reelTransacId === Reel.reelTransacId);
//  console.log("Is there a matching reelTransacId:", isMatch);
setData(updatedReel);

    
 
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

const  saveCheckOut = async (reel)=>{
    
  const newTransac = await post(api+"/reelTransaction/checkOut"  , reel)
 
 
  if (response.ok) {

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
  
     
     if(reel.reelTransacId > 0){
       const updatedReel = data
       .map((pal) => 
       pal.reelTransacId === reel.reelTransacId 
           ? newTransaction 
           : pal
   )
   

  //  const isMatch = data.some(pal => pal.reelTransacId === Reel.reelTransacId);
  //  console.log("Is there a matching reelTransacId:", isMatch);
  setData(updatedReel);
  
      
   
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
  const actions = ["Edit","CheckOut","Cancel","changeZone"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Edit") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            // modalWidth: '24%',
            // modalLeft: '38%',
            selectedForm: (
              <EditReel
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                zone={zone}
                product={product}
                units={units}
                saveFunction = {saveFunction}
            
              />
            ),
            showModal: true,
          })
        );
      }else if (action === "CheckOut") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '38%',
          modalLeft: '31%',
            selectedForm: (
              <CheckOut
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveFunction = {saveCheckOut}
            
              />
            ),
            showModal: true,
          })
        );
      }else if (action === "Cancel") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
            modalLeft: '38%',
            selectedForm: (
              <CancelTransaction
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveFunction = {saveCheckOut}
            
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "changeZone") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
            modalLeft: '38%',
            selectedForm: (
              <ChangeZone
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                
                zone={zone}
                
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
        
        title: "Status",
        type: "select",
        name: "reelStatusId",
        contains: "select",
      options:[
       
        {value:1,label:"Active"},
        {value:0,label:"Check Out"},
        {value:2,label:"Cancelled"},
      ]    
      },
      ...(checkOut ? [
        {
          title: "Loading From Date",
          type: "date",
          name: "fromDate",
          contains: "date",
          inpprops: {
            format: "dd/mm/yy",
                  },
        },
        {
          title: "Loading To Date",
          type: "date",
          name: "toDate",
          contains: "date",
          inpprops: {
            format: "dd/mm/yy",
                  },
        },]:[{
          title: "CheckOut From Date",
          type: "date",
          name: "checkOutFromDate",
          contains: "date",
          inpprops: {
            format: "dd/mm/yy",
                  },
        },
        {
          title: "CheckOut To Date",
          type: "date",
          name: "checkOutToDate",
          contains: "date",
          inpprops: {
            format: "dd/mm/yy",
                  },
        },]),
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
        title: "GSM",
        type: "text",
        name: "gsm",
        contains: "text",
        inpprops: {
         
        },
      }, {
        title: "Size A",
        type: "text",
        name: "sizeA",
        contains: "text",
        inpprops: {
          // minlength: 1,
          // maxlength: 1,
        },
      },
     
    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [
     
    ],
  };

  const validateValues = async (reelStatusId,unitName) => {

if (reelStatusId) {
  if (parseFloat(reelStatusId) === 1 || parseFloat(reelStatusId) === 2) {
   
    setCheckOut(true);
  } else {
    
    setCheckOut(false);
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
    const status=parseFloat(values.reelStatusId) === 1 ? "Yes" : "No"
    setActive(status);
    searchDetails(values);
  }
  const searchDetails = async (values) => {
    if(values.clicked=="Search"){
        const orderapi =  "/reelTransaction/searchReelTransaction";

    const returnObject = await post(api + orderapi, values);
    
        if(returnObject.length>0){
      setData(returnObject);
    }else{
      setData([])
    }
  }

  if(values.clicked=="print"){
   
     
    
    const printPath = await post(api + "/jasperReports/realTransacReport", values);
  
    if (printPath) {
      window.open(`${downloadLink}/RealTransacReports/${printPath}`, '_blank', 'noreferrer');
     
    } else {
        console.log("Error receiving file");
    }



}
  
  };
  
  
  return (
    <div className={classes.container} >

        {/* <SearchCard
        title="Search Reel"
     
        buttonName=""
       
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          watchFields={["reelStatusId","unitName"]}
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
<Table cols={SearchReelTable(showFormHandler, actions,active,roleId)}
          data={data} 
          striped
          rows={10} /> 
      </SimpleCard> */}

       <NewTable
        cols={SearchReelTable(
          showFormHandler,
          actions,active,activityId)}
        data={data}
        striped
        rows={25}
        title="Search Reel"
        // showPlusCircle={true}
        // handleAddClick={showFormHandler({}, "customerForm", [0, 10, 2])}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
        showExcelIcon={true}
        handleExcelIcon={exportExcel}


      />
    </div>
  );
}

export default SearchReel;


