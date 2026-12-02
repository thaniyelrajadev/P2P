import React, { useCallback, useEffect, useState } from "react";
import { Modal, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from "react-redux";
import useFetch from "use-http";
import Table from '../../../Components/tables/Table';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import Popupcard from '../../../UI/cards/Popupcard';
import { alertActions } from "../../../store/alert-slice";
import GrnItemTable from './GrnItemTable';
import api from "../../../Api";
import ViewPoItemTable from "./ViewPoItemTable";
import PORequestsTable from "./PORequestsTable";




const rowWiseFields=3
const actions = ["acceptedEdit"];
function ViewGrn(props) {
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const { get, post, response, loading, error } = useFetch();
  const dispatch = useDispatch();
  const[grnItems,setGrnItems]=useState([]);
  const[prItems,setPrItems]=useState([]);
  const[showPoItem,setShowPoItem]=useState(false);
  const[showPrItems,setShowPrItem]=useState(false);
  const[poItems, setPoItems]=useState([])
  const[grnId, setGrnId]=useState("")
  const [showFormParams,setShowformparams]=useState({
    showForm:false,
    selectedForm:"",
    title:"",
    selectedItem:{ id:0,
        productName: "",
        cusName: "",
        part: "",
        quantity: "",
        cost: ""
        },
        selectedFormType: null,
})

const AlertHandler = (alertContent, alertType) => {
  dispatch(
    alertActions.showAlertHandler({
      showAlert: !showAlert,
      alertMessage: alertContent,
      alertVariant: alertType,
    })
  );
}
  

const loadInitialData = useCallback(async () => {
  // const { ok } = response // BAD, DO NOT DO THIS

  console.log("props?.selectedItem",props?.selectedItem)
  const initialOrders = await post(api + "/grnEntry/listAllGrnEntriesByPoItem" ,{"poItemsId":props?.selectedItem?.poItemsId,
    "id":Math.random()});
 
 
  if (response.ok){
    setGrnItems(initialOrders);  
    
  }
  
      //  console.log(initialCusts)
}, [get, response]);

useEffect(() => {
     loadInitialData();
  
}, []); // componentDidMount



const validateValues = async (poItemsId,grnLineId) => {
  /* if(poItemsId){
  const loadedpos = await post(api + "/matrialPrItems/requestsByGrn",{id:poItemsId,random:Math.random()});
    if(response.ok){
      console.log("loadedpos",loadedpos)
      setPrItems(loadedpos)
      setShowPrItem(true)
    }
  } */
  if(poItemsId){
    const loadedpos = await post(api + "/grnEntry/listAllGrnPoItem",{poItemsId:poItemsId,grnLineId:grnLineId,random:Math.random()});
      if(response.ok){
        console.log("loadedpos",loadedpos)
        setPoItems(loadedpos)
        setShowPoItem(true)
      }
    }
}

const loadAllPr = async (poItemsId) => {
   if(poItemsId){
  const loadedpos = await post(api + "/matrialPrItems/requestsByGrn",{id:poItemsId,random:Math.random()});
    if(response.ok){
      console.log("loadedpos",loadedpos)
      setPrItems(loadedpos)
      setShowPrItem(true)
    }
  } 
}

const loadCurrentPr = async () => {
 // console.log("called grnId ", grnLineId)
  if(grnId){
 const loadedpos = await post(api + "/grnEntry/listCurrentGrnPrItem",{grnLineId:grnId,random:Math.random()});
   if(response.ok){
    //  console.log("loadedpos",loadedpos)
     setPrItems(loadedpos)
     setShowPrItem(true)
   }
 } 
}
const showFormHandler = (item, action) => () => {
  if (action === "poItem") {
      //  setShowPoItem(true)
        // setPoItems([item.poItems])
        setGrnId(item?.grnLineId)
        validateValues(item?.poItemsId, item?.grnLineId)
       
        }else if(action==="prDetails"){
          console.log(item?.poItemsId)
          loadCurrentPr()
     }else if(action==="loadAllPr"){
      loadAllPr(item?.poItemsId)
     }
      }
    const hideFormHandler=()=>{
      setShowformparams({...showFormParams,
          showForm:false,
          selectedForm:"",
          title:"",
          selectedItem:{...showFormParams.selectedItem,...{ id:0,
              productName: "",
              cusName: "",
              part: "",
              quantity: "",
              cost: "",
              }}
      })
     
      }
    
  return (
    <> 
   { <Modal size={showFormParams.selectedFormType === "FurnanceForm" ? "xl" : "m"}
 show={showFormParams.showForm} style={{position:"fixed",zIndex:1200} }onHide={hideFormHandler} >
        <Modal.Header >
        <Modal.Title style={{textAlign:"center"}}>{showFormParams.selectedFormType === "FurnanceForm" ? "Po Split Up" : "Close PR Item"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>}
   <Popupcard   title="View Grn Item">
      <PopupSimpleCard>
      <Row style={{ width: "100%", padding: "10px" }}>
  <div style={{ fontSize: "18px", fontWeight: "bold", paddingBottom: "8px", color: "#333", textTransform: "uppercase" }}>
    GRN ITEM
  </div>
  <div style={{ width: "100%", padding: "10px", borderRadius: "8px", boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)", backgroundColor: "#fff" }}>
    <Table rows={10} cols={GrnItemTable(actions, showFormHandler)} data={grnItems} />
  </div>
</Row>

{showPoItem && (
  <Row style={{ width: "100%", padding: "10px" }}>
    <div style={{ fontSize: "18px", fontWeight: "bold", paddingBottom: "8px", color: "#333", textTransform: "uppercase" }}>
      PO ITEM
    </div>
    <div style={{ width: "100%", padding: "10px", borderRadius: "8px", boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)", backgroundColor: "#fff" }}>
      <Table rows={10} cols={ViewPoItemTable(actions, showFormHandler)} data={poItems} />
    </div>
  </Row>
)}

{showPrItems && (
  <Row style={{ width: "100%", padding: "10px" }}>
    <div style={{ fontSize: "18px", fontWeight: "bold", paddingBottom: "8px", color: "#333", textTransform: "uppercase" }}>
      PR ITEM
    </div>
    <div style={{ width: "100%", padding: "10px", borderRadius: "8px", boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)", backgroundColor: "#fff" }}>
      <Table rows={10} cols={PORequestsTable(actions, showFormHandler)} data={prItems} />
    </div>
  </Row>
)}

    </PopupSimpleCard>
    </Popupcard>
   
     </>
  )
}

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  
    // Firstname validation
    if(watchValues['firstname'] === 'Admin'){
        if(!errors['firstname']){
            setError('firstname', {
                type: 'manual',
                message: 'You cannot use this first name'
            })
        }
    }else{
        if(errors['firstname'] && errors['firstname']['type'] === 'manual'){
            clearErrors('firstname');
        }
    }
  }
  

  export default ViewGrn

  