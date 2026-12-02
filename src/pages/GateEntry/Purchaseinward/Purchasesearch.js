import React, { useState, useEffect, useCallback } from 'react';
import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm, MaterialItemForm
  } from '../../../Components/CommonImports/CommonImports'
import NewPurchase from './Popup/NewPurchase';
import PurchaseTable from './Table/PurchaseTable'


const rowWiseFields = 4;

function Purchasesearch (props) {

  
  const [customer,setCustomer] = useState ([]);
  const [purchaseGe, setPurchaseGe] = useState ([]);
  const [type, setType] = useState ([{ value: "", label: "Select" }]);
  const [mode, setMode] = useState ([{ value: "", label: "Select" }]);
const [units,setUnits] = useState([{ value: "", label: "Select" }])
const { get, post, cache,response, loading, error } = useFetch({  });
  

const saveDetails = async (entry) => {
  //  procMaps
  const gateEntryapi = entry.gateEntryid ? "/purchaseGE/update" : "/purchaseGE/create";
  const returnObject = await post(api + gateEntryapi, entry);
  if (returnObject) {
    if (entry.gateEntryid) {
      setPurchaseGe(
        purchaseGe.map((purchase) =>
            purchase.gateEntryid === returnObject.gateEntryid
            ? returnObject
            : purchase
        )
      );
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Gate Entry Saved Successfully", "success");
    } else if (returnObject.gateEntryid > 0) {
      setPurchaseGe([returnObject, ...purchaseGe]);
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Gate Entry Saved Successfully", "success");
    }
  } else {
    dispatch(modalActions.hideModalHandler());
    AlertHandler("Failed to Save the Details", "danger");
  }
};

  const  customerSave = (entry)=>{

   // setPurchaseGe([...data,entry])
    AlertHandler("Region Created Succesfully","success")
  }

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
    const initialdata = await post(api + "/purchaseGE/listAll" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedUnits = await post(api + "/unitmaster/loadOptionsDto",{});
    const loadedType = await post(api + "/loadCategories/loadOptions",{catName:"Purchase Gate Entry Type"});
    const loadedMode = await post(api + "/loadCategories/loadOptions",{catName:"Purchase Gate Entry Mode"});
    console.log(initialdata)
    if (response.ok){
      setPurchaseGe(initialdata);  
      setUnits([...units,...loadedUnits])
      setMode([...loadedMode])
      setType([...type,...loadedType])
      console.log(purchaseGe)
     
   }
    
        //  console.log(initialCusts)
  }, [get, response]);

  useEffect(() => {
       loadInitialData();
    
  }, []);


  const actions = ["Add","Out","in","item","Edit"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <NewPurchase
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveDetails = {saveDetails}
                units = {units}
                mode={mode}
                type={type}
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "item") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
          
            selectedForm: (
              <MaterialItemForm
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave = {customerSave}
                entryType={"PurchaseGateEntry"}
                entryId={item.gateEntryid}
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "Edit") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
           
            selectedForm: (
              <NewPurchase
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveDetails = {saveDetails}
                units = {units}
                mode={mode}
                type={type}
              />
            ),
            showModal: true,
          })
        );
      }else if(action === "inTime" || action === "outTime" ){
        updateTimeOnClick(item,action)
      }
    };
    
  const template = {
    fields: [
      {
        title: "Unit",
        type: "select",
        name: "unitId",
        contains: "select",
      options:units
      },
      {
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
         formate:"dd/mm/yy"
        },
      },
      {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
         formate:"dd/mm/yy"
        },
      }
    ],
  };

  const updateTimeOnClick = async (values,action) => {
    // Capture the current date-time when the button is clicked
    var differenceInMillis = 0;
    const currentTime = new Date().toISOString();
    if(actions === "inTime" && values.inTime!=null && values.inTime!=""){
      differenceInMillis = currentTime - values.inTime;
      values.inTime = currentTime;
    }
    if(actions === "outTime" && values.outTime!=null && values.outTime!=""){
      differenceInMillis = currentTime - values.outTime;
      values.outTime = currentTime;
    }
    const differenceInMinutes = differenceInMillis / (1000 * 60);
  
    if (differenceInMinutes <= 30) {
     
    const returnObject = await post(api + "/purchaseGE/"+action, values);
    setPurchaseGe(
      purchaseGe.map((purchase) =>
          purchase.gateEntryid === returnObject.gateEntryid
          ? returnObject
          : purchase
      )
    );
    }else{
      AlertHandler("Cant update the time after 30 minutes", "success");
    }
  }

  

  const searchTemplate = {
    heading: "search",
    fields: [
    ],
  };
 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }
  const searchDetails = async (values) => {
    //  procMaps
    const orderapi =  "/purchaseGE/search";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setPurchaseGe(returnObject);
    }else{
      setPurchaseGe([])
    }
  };

  function onSubmit(values) {
    values.random = Math.random();
    console.log(values);
    searchDetails(values);
  }
  
  
  return (
    <div className={classes.container} >
        <SearchCard
        title="Purchase Inward Search"
        buttonName="Purchase"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName=""
          btButtons={
            <Row className="col-12 d-flex justify-content-end">
              <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                Search
              </Button>
              <Button  type="submit" name="excel" variant="secondary" className={classes.btn}>
                Downloaded Excel
              </Button>
              <Button variant="danger" className={classes.btn}>
                Cancel
              </Button>
            </Row>
          }
          /> 
          </SearchCard>

      <SimpleCard md={12}>
<Table cols={PurchaseTable(showFormHandler, actions)}
          data={purchaseGe} 
          striped
         
          rows={10} /> 
      </SimpleCard>
    </div>
  );
}

export default Purchasesearch;


