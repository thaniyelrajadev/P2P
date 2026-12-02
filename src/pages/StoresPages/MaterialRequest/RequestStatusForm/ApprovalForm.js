import React,{useState,useCallback,useEffect,useRef} from 'react'
import CreateForm from '../../../../Components/Forms/CreateForm'
import Table from '../../../../Components/tables/Table';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import ApprovalTable from './ApprovalTable';
import {data} from './data'
import { Modal } from 'react-bootstrap'
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../../store/modal-Slice";
import { alertActions } from "../../../../store/alert-slice";
import useFetch, { Provider } from "use-http";
import api from "../../../../Api";
import QtyForm from './QtyForm';
import EditEntry from "./EditEntry";
import Ctheme from '../../../../Components/Ctheme/Ctheme';
import Popupcard from "../../../../UI/cards/Popupcard";
import PopupSimpleCard from "../../../../UI/cards/PopupSimpleCard"
import MovementTransaction from './MovementTransaction';
import CancelForm from '../../../ProductionPages/MaterialRequest/CancelForm';

const stylesUpper = {
  margin: "0",
  padding: "0",

};


const stylesUpperTwo = {
  margin: Ctheme.margins.mg,
  
  
  /*backgroundColor:'yellow' */
};

const styles = {
  simplettl: {
    height: '3rem',
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: Ctheme.colors.ttle,
    borderBottomLeftRadius: '0px', 
    borderBottomRightRadius: '0px', 
  }
}

const rowWiseFields=3
const actions = ["acceptedEdit"];
function ApprovalForm(props) {
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const { get, post, response, loading, error } = useFetch();
  const dispatch = useDispatch();
  const[prItems,setPrItems]=useState([]);
  const [minId,setMinId]=useState()
  const [maxId,setMaxId]=useState()
  const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are zero-based, so add 1
    const day = String(today.getDate()).padStart(2, '0');
  const [todaysDate,setTodaysDate] =useState(`${year}-${month}-${day}`); 
  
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
        }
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
  
const savePrItem = async (prItem) => {
  // const { ok } = response // BAD, DO NOT DO THIS
  console.log(prItem)
  const loadedprods = await post(api + "/storesReqItems/updateIssuedQty",prItem);
  // console.log({...props.selectedItem})
};

const saveReturn = async (prItem) => {
  // const { ok } = response // BAD, DO NOT DO THIS
  console.log(prItem)
  const loadedprods = await post(api + "/storesReqItems/updateReturnQty",prItem);
  // console.log({...props.selectedItem})
};



const inputRefs = useRef([]);
/* const handleEdit=(saveValue,value,rowData,e)=>{
  e.preventDefault()  
if(saveValue==="issuedQty"){

  rowData.issuedQty=value;
  savePrItem(rowData);
    // const nextIndex = rowData.storesReqItemsId + 1;
    // console.log(e)
    // if (Number(nextIndex) <= Number(maxId)) {
    //             inputRefs.current[nextIndex].focus(); // Focus on the next input field
    //         }
}
 } */


 const handleEdit=(saveValue,value,rowData,e)=>{
  // e.preventDefault()  
  const userId = localStorage.getItem('userId');
if(saveValue==="issuedQty"){
  rowData.movementType = "OutwardEntry"
  rowData.movSubType ="RequestStoreOutward"
  rowData.movementDate = todaysDate
  rowData.transactionUser=userId;
  rowData.issuedQty = Number(rowData.issuedQty || 0) + Number(value || 0);
  // rowData.locationId =rowData.storeId;
  // rowData.issuedQty = Number(rowData.issuedQty || 0) + Number(value || 0);
  rowData.issueQty=value;
  savePrItem(rowData);
  const updatedItem = prItems.map((item)=> item.storesReqItemsId === rowData.storesReqItemsId ? rowData : item )
  setPrItems(updatedItem)
    // const nextIndex = rowData.storesReqItemsId + 1;
    // console.log(e)
    // if (Number(nextIndex) <= Number(maxId)) {
    //             inputRefs.current[nextIndex].focus(); // Focus on the next input field
    //         }
}else if(saveValue==="returnQty"){
  rowData.movementType = "InwardEntry"
  rowData.movSubType ="RequestStoreInward"
  rowData.movementDate = todaysDate
  rowData.transactionUser=userId;
  // rowData.locationId =1;
  rowData.returnedQty = Number(rowData.returnedQty || 0) + Number(value || 0);
  rowData.returnQty=value;

  
 
  saveReturn(rowData);

  const updatedItem = prItems.map((item)=> item.storesReqItemsId === rowData.storesReqItemsId ? rowData : item )
  setPrItems(updatedItem)
    // const nextIndex = rowData.storesReqItemsId + 1;
    // console.log(e)
    // if (Number(nextIndex) <= Number(maxId)) {
    //             inputRefs.current[nextIndex].focus(); // Focus on the next input field
    //         }
}else{
  if(Number(rowData.material.currentStock)<Number(value)){
    AlertHandler("Cannot Issue Greater than Stock", "danger");
  }else{
    AlertHandler("Please enter the value in return", "danger");
  }
 
}
 }


 const handleTemp=(saveValue,value,rowData,e)=>{
  // e.preventDefault()  
  const userId = localStorage.getItem('userId');
if(saveValue==="issuedQty"){
  rowData.movementType = "OutwardEntry"
  rowData.movSubType ="RequestStoreOutward"
  rowData.movementDate = todaysDate
  // rowData.locationId =rowData.storeId;
  
  rowData.issueQty=value;
  rowData.transactionUser=userId;
  rowData.movementDate = todaysDate
  const updatedItem = prItems.map((item)=> item.storesReqItemsId === rowData.storesReqItemsId ? rowData : item )
  setPrItems(updatedItem)
}else if(saveValue==="returnQty"){
  rowData.movementType = "InwardEntry"
  rowData.movSubType ="RequestStoreInward"
  rowData.movementDate = todaysDate
  rowData.transactionUser=userId;
  // rowData.locationId =1;
  // rowData.returnedQty = Number(rowData.returnedQty || 0) + Number(value || 0);
  rowData.returnQty=value;

  const updatedItem = prItems.map((item)=> item.storesReqItemsId === rowData.storesReqItemsId ? rowData : item )
  setPrItems(updatedItem)

  
}else{
  if(Number(rowData.material.currentStock)<Number(value)){
    AlertHandler("Cannot Issue Greater than Stock", "danger");
  }else{
    AlertHandler("Please enter the value in return", "danger");
  }
 
}
 }

    const intialLoadFuntion = useCallback(async()=>{
      console.log(props.loadState)
      let loadedData = await post(api + "/storesReqItems/reqItems",{"id":props.selected.storesRequestId,"loadState":Math.random()})
     console.log("loadedData",loadedData)
      if (response.ok) {
        setPrItems(loadedData);
        setMinId(loadedData[0].storesReqItemsId)
        setMaxId(loadedData[loadedData.length - 1].storesReqItemsId)
      }
    },[post,response,props.loadState])

    useEffect(()=>{
      
      // fetchData();
      
        intialLoadFuntion()
      
    }, [intialLoadFuntion]);  // componentDidMount

    const saveDetails =async (schedule) => {
      //  procMaps
      const scheduleapi = "/deliSchedule/update";
      const returnObject = await post(api + "/deliSchedule/update", schedule);
      console.log({returnObject})
      if (returnObject.retValues.status == 1) {
        if (schedule.deliveryId) {
         
          hideFormHandler();
         props.loadStateContoller({type:"approval"});
         props.loadStateContoller({type:"orderSearch"});
         //dispatch(loadStateActions.alterLoadStatelHandler())

          AlertHandler(returnObject.retValues.message, "success");
        } } else {
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "danger");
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


      const requestClose =  async(prItem)=>{
        console.log("prItem==>",prItem)
        
        console.log(prItem)
        const loadedprods = await post(api + "/storesReqItems/updateStatus",prItem);
        if(response.ok){
          const updatePrItems = prItems.map((item) =>
          item.storesReqItemsId === prItem.storesReqItemsId
            ? { ...item, status: item.issuedQty > 0 ? "Closed" : "Cancelled",closingUserId:localStorage.userId,closingUser: {
              
              personName: localStorage.userName
            }}
            : item
        );
        setPrItems(updatePrItems)
         console.log("{...props.selectedItem}",loadedprods)
      //   setPrItems(prItems.filter((request)=>(request.materialRequestId != prItems.storesRequestId)))
    //  dispatch(modalActions.hideModalHandler());
         AlertHandler("Store Item Rejected Successfully", "success");   
        // 
        hideFormHandler()
         }else{
          AlertHandler("Failed to save store item", "danger");
         }
      
      };
  

      const showFormHandler = (item,action)=>() => {
        if(action=="EditEntry"){
              const newState={
                showForm:true,
                selectedForm:<EditEntry onCancel={hideFormHandler} 
                selectedItem={item}
                saveFunction={handleEdit}
                />,
                selectedItem:{...item}
            }
            setShowformparams({...showFormParams,...newState})    
            }else if(action=="issuedTransac"){
              const newState={
                showForm:true,
                selectedForm:<MovementTransaction onCancel={hideFormHandler} 
                selectedItem={item}
                movementType={2}
                saveFunction={handleEdit}
                />,
                selectedItem:{...item},
                title: "Issued"
            }
            setShowformparams({...showFormParams,...newState})    
            }else if(action=="returnTransac"){
              const newState={
                showForm:true,
                selectedForm:<MovementTransaction onCancel={hideFormHandler} 
                selectedItem={item}
                movementType={1}
                saveFunction={handleEdit}
                />,
                selectedItem:{...item},
                title: "Returned"
            }
            setShowformparams({...showFormParams,...newState})    
            }else if(action=="close"){
              const newState={
                showForm:true,
                selectedForm:<CancelForm onCancel={hideFormHandler} 
                selectedItem={item}
               // selected={item}
              //  movementType={1}
                saveFunction={requestClose}
                />,
                selectedItem:{...item},
                title: "Cancell"

            }
            setShowformparams({...showFormParams,...newState})    
            }
    }

     const template = {
        fields: [
          {
      title: 'Remarks',
      type: 'textarea',
      name: 'approvalRemarks',
      contains: 'textarea',
      validationProps: "Please Enter Approval Remarks",
      inpprops:{
        md:12,
        maxLength:512
      }
      } ,{
        type: "hidden",
        name: 'status',
        contains:"hidden",
        value:"Approved"
         },
    
        ]     
       }
      function onSubmit(values) {
        console.log(values);
        values.storesRequestId = props.selected.storesRequestId
        props.saveFunction(values)
      }
    

  return (
    <>
      <Popupcard
    title="Approve Requests"

>
    <Modal size={showFormParams.title === "cancell" ? "s" : "xxl"} show={showFormParams.showForm} onHide={hideFormHandler} >
        <Modal.Header closeButton >
          <Modal.Title>{showFormParams.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>
      <PopupSimpleCard>
    <Table rows={10} cols={ApprovalTable(handleEdit,actions,[5],showFormHandler,inputRefs, handleTemp)} data={prItems}>
    </Table>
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
  

  export default ApprovalForm