import React,{useState,useCallback,useEffect} from 'react'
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
import Ctheme from '../../../../Components/Ctheme/Ctheme';
import Popupcard from '../../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../../UI/cards/PopupSimpleCard';
import CloseForm from '../../PurchaseRequest/Cancel Po/ApprovalForm';

const stylesUpper = {
  margin: "0",
  padding: "0",

};
const styles = { 
  table: {
  padding: "1rem",
  
  },
  upper: {
    padding:'1rem',
  },
  simplettl: {
    height: '3rem',
    display: 'flex',
    justifyContent: 'center',
    backgroundColor:Ctheme.colors.ttle,
    borderBottomLeftRadius: '0px', 
    borderBottomRightRadius: '0px', 
  }
};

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
  const [totalValue,setTotalValue]=useState(0)
 /*  const [showFormParams,setShowformparams]=useState({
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
 */

const [showFormParams,setShowformparams]=useState({
  showForm:false,
  selectedForm:<></>,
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
  
const savePrItem = async (prItems) => {
 // console.log("called 2 =======================>")
  // const { ok } = response // BAD, DO NOT DO THIS
  console.log(prItems)
  const loadedprods = await post(api + "/matrialPrItems/updateQty",prItems);
  if(response.ok){
   console.log("{...props.selectedItem}",loadedprods)
  }
};

const handleEdit=(saveValue,value,rowData)=>{
  
if(saveValue==="materialQty"){
 // console.log("called 1 =======================>")
  rowData.materialQty=value;
  rowData.totalCost = Number(rowData.unitPrice)*Number(value)
  savePrItem(rowData);
  const updatedItem = prItems.map((item)=> item.materialRequestId === rowData.materialRequestId ? {...rowData,verificationAppQty:value} : item )
  setPrItems(updatedItem)
  setTotalValue(prItems.reduce((acc,prItem)=>acc+Number(prItem.totalCost),0))
}else if(saveValue==="verifiedQty"){
  // console.log("called 1 =======================>")
   rowData.verifiedQty=value;
   rowData.materialQty=value;
   rowData.totalCost = Number(rowData.unitPrice)*Number(value)
   savePrItem(rowData);
   setTotalValue(prItems.reduce((acc,prItem)=>acc+Number(prItem.totalCost),0))

   const updatedItem = prItems.map((item)=> item.materialRequestId === rowData.materialRequestId ? {...rowData,reqVerifiedQty:value} : item )
  setPrItems(updatedItem)
 }
 }

    const intialLoadFuntion = useCallback(async()=>{
      console.log(props.loadState)
      let loadedData = await post(api + "/matrialPrItems/prItems",{"id":props.selected.purchaseRequestId,"loadState":Math.random()})
     console.log(loadedData)
      if (response.ok) {
        setPrItems(loadedData.map((prItem) => {return {...prItem,totalCost:Number(prItem.materialQty)*Number(prItem.material.lastPurchasePrice),reqVerifiedQty:prItem.reqQty, verificationAppQty:prItem.verifiedQty}}));
        const totalVal = prItems.reduce((acc, obj) => acc + Number(obj.totalCost), 0)
        console.log(totalVal)
        setTotalValue(totalValue => prItems.reduce((acc, obj) => acc + Number(obj.materialQty)*Number(obj.material.lastPurchasePrice), 0))
    
      }
    },[post,response,props.loadState])

    useEffect(()=>{
      
      // fetchData();
      
        intialLoadFuntion()
      
    }, [intialLoadFuntion]);  // componentDidMount


    const requestClose =  async(prItem)=>{
      console.log(prItem)
      prItem.poQty = prItem.oldPoQty
      console.log(prItem)
      const loadedprods = await post(api + "/matrialPrItems/rejectItemStatus",prItem);
      if(response.ok){
        const updatePrItems = prItems.map((item) =>
        item.materialRequestId === prItem.materialRequestId
          ? { ...item, status: "Rejected" }
          : item
      );
      setPrItems(updatePrItems)
       console.log("{...props.selectedItem}",loadedprods)
    //   setPrItems(prItems.filter((request)=>(request.materialRequestId != prItems.materialRequestId)))
   // dispatch(modalActions.hideModalHandler());
       AlertHandler("Indent Item Closed Successfully", "success");  
       hideFormHandler() 
      // 
       
       }
    
    };


    const showFormHandler = (item, action) => {
      // Prepare the initial state for showing the modal
      const newState = {
        showForm: true, // Show the modal
        selectedFormType: action, // Store the action type to determine modal size
        selectedItem: { ...item }, // Save the selected item details
      };
    
      // Conditionally set the form content based on the action
     if (action === "close") {
        newState.selectedForm = (
          <CloseForm
            selectedItem={item}
            selected={item} // Pass the selected item details
            saveFunction={requestClose} // Function to handle the "close" action
            onCancel={hideFormHandler} // Callback to close the modal
          ></CloseForm>
        );
      } else {
        console.warn("Unhandled action type:", action); // Handle unexpected actions
      }
    
      // Update the state with the new modal configuration
      setShowformparams((prevState) => ({
        ...prevState, // Retain the existing state
        ...newState, // Merge with the new state values
      }));
    };
    
const hideFormHandler=()=>{
  console.log("test =====>")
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
 
  /*   const hideFormHandler=()=>{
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
     
      } */
      const totalVal =  prItems.reduce((acc, obj) => acc + Number(obj.materialQty)*Number(obj.unitPrice), 0).toFixed(2)
      const template = {
        fields: [
      {
        title: 'Total Value',
        type: 'disabled',
        name: "totalValue",
        contains: 'text',
       value:totalValue==0 ? 
       prItems.reduce((acc, obj) => acc + Number(obj.materialQty)*Number(obj.unitPrice), 0) : totalValue,
     inpprops:{
          md:4,
          maxLength:512
        }
        },{
        type: "hidden",
        name: 'status',
        contains:"hidden",
        value:props.selected.department == "Foundry" ? props.selected.status=="Verified" ? "Approved" : "Verified" : "Approved"
         },
    
    
        ]     
       }
      function onSubmit(values) {
        console.log(values);
        values.purchaseRequestId = props.selected.purchaseRequestId
        props.saveFunction(values)
      }
      const filterFields = [
        "material.materialName",
      ];
      

  return (
    <>
    { <Modal size={showFormParams.selectedFormType === "FurnanceForm" ? "xl" : "m"}
 show={showFormParams.showForm} style={{position:"fixed",zIndex:1200} }onHide={hideFormHandler} >
       { <Modal.Header /* closeButton */ >
        <Modal.Title style={{textAlign:"center"}}>{showFormParams.selectedFormType === "FurnanceForm" ? "Po Split Up" : "Reject PR Item"}</Modal.Title>
        </Modal.Header>}
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>}
    
      <PopupSimpleCard>
      <h4 style={{  display: "flex", 
  justifyContent: "center", 
  alignItems: "center",     
  textAlign: "center", 
  fontSize: "20px", 
  gap: "20px",              
  margin: "10px 0" }}>
  <span>{`Request No : `}</span>
  <span style={{ color: "green" }}>{props.selected.requestNo}</span>
  <br />
  <span>{`Request value : `}</span>
  <span style={{ color: "green" }}>
    {Number(totalVal).toLocaleString("en-IN", {
      style: "decimal",
      maximumFractionDigits: 2,
    })}
  </span>
</h4>
    <Table filterFields={filterFields} rows = {10} cols={ApprovalTable(handleEdit,actions,props.selected.status,props.selected.department,showFormHandler)} data={prItems} styles={styles}>
    </Table>
    </PopupSimpleCard>
    
   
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