import React,{useState,useCallback,useEffect} from 'react'
import ApprovalTable from './ApprovalTable';
import {
  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard,PopupSimpleCard
  } from '../../../../Components/CommonImports/CommonImports'
import CancelForm from '../CancelForm';
import { Modal } from 'react-bootstrap'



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
  
const savePrItem = async (prItems) => {
  // const { ok } = response // BAD, DO NOT DO THIS
  console.log("prItems.totalCost",prItems.totalCost)
  const loadedprods = await post(api + "/storesReqItems/updateApprovedQty",prItems);
  // console.log({...props.selectedItem})
};

const handleEdit=(saveValue,value,rowData)=>{
  
if(saveValue==="materialQty"){
  rowData.approvedQty=value;
  const calucatedTotal = parseFloat(rowData.material.lastPurchasePrice)*parseFloat(value)
  rowData.totalCost = calucatedTotal.toFixed(2)
  savePrItem(rowData);
  setTotalValue(prItems.reduce((acc,prItem)=>acc+Number(prItem.totalCost),0))
}
 }

 const handleTempUpdate=(saveValue,value,rowData)=>{
  
  if(saveValue==="materialQty"){
    if(value <=0){AlertHandler(`Approve Qty Should Greater than 0 `, "danger");
  }else{
    rowData.approvedQty=value;
    // rowData.totalCost = Number(rowData.material.lastPurchasePrice)*Number(value)
    const calucatedTotal = parseFloat(rowData.material.lastPurchasePrice)*parseFloat(value)
  rowData.totalCost = calucatedTotal.toFixed(2)
    const updatedItem = prItems.map((item)=> item.storesReqItemsId === rowData.storesReqItemsId ? {...rowData,verificationAppQty:value} : item )
    console.log("updated item ====>", updatedItem)
    setPrItems(updatedItem)
   // savePrItem(rowData);
    setTotalValue(prItems.reduce((acc,prItem)=>acc+Number(prItem.totalCost),0))
  }
}
   }

    const intialLoadFuntion = useCallback(async()=>{
      console.log(props.loadState)
      let loadedData = await post(api + "/storesReqItems/reqItems",{"id":props.selected.storesRequestId,"loadState":Math.random()})
     console.log(loadedData)
      if (response.ok) {
        setPrItems(loadedData.map((prItem) => {return {...prItem,totalCost:Number(prItem.approvedQty)*Number(prItem.material.lastPurchasePrice), verificationAppQty:prItem.approvedQty}}));
        const totalVal = prItems.reduce((acc, obj) => acc + Number(obj.totalCost), 0)
        console.log(totalVal)
        setTotalValue(totalValue => prItems.reduce((acc, obj) => acc + Number(obj.reqQty)*Number(obj.material.lastPurchasePrice), 0))
      }
    },[post,response,props.loadState])

    useEffect(()=>{
      
      // fetchData();
      
        intialLoadFuntion()
      
    }, [intialLoadFuntion]);  // componentDidMount

   

    const requestClose =  async(prItem)=>{
      console.log(prItem)
      
      console.log(prItem)
      const loadedprods = await post(api + "/storesReqItems/rejectItemStatus",prItem);
      if(response.ok){
        const updatePrItems = prItems.map((item) =>
        item.storesReqItemsId === prItem.storesReqItemsId
          ? { ...item, status: "Rejected",closingUserId:localStorage.userId,closingUser: {
            
            personName: localStorage.userName
          }}
          : item
      );
      setPrItems(updatePrItems)
       console.log("{...props.selectedItem}",loadedprods)
    //   setPrItems(prItems.filter((request)=>(request.materialRequestId != prItems.storesRequestId)))
   // dispatch(modalActions.hideModalHandler());
       AlertHandler("Store Item Rejected Successfully", "success");   
      // 
      hideFormHandler()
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
        <CancelForm
          selectedItem={item}
          selected={item} // Pass the selected item details
          saveFunction={requestClose} // Function to handle the "close" action
          isCancell
          onCancel={hideFormHandler} // Callback to close the modal
        ></CancelForm>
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
     const template = {
        fields: [
          {
      title: 'Remarks',
      type: 'textarea',
      name: props.selected.status=="Verified" ? 'approvalRemarks' : "verifiedRemarks",
      contains: 'textarea',
      validationProps: "Please Enter Remarks",
      inpprops:{
        md:4,
        maxLength:512
      }
      } ,{
        title: 'Total Value',
        type: 'disabled',
        name: "totalValue",
        contains: 'text',
        value:totalValue==0 ? 
        prItems.reduce((acc, obj) => acc + Number(obj.approvedQty)*Number(obj.material.lastPurchasePrice), 0) : totalValue,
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
        values.storesRequestId = props.selected.storesRequestId
        values.approvedBy = localStorage.userId
        props.saveFunction(values)
      }
    
      // const filterFields = [
      //   "material.materialName",
      // ];
      
  return (
    <>
   {/*  <Popupcard
                title="Approve Requests"

            > */}
               { <Modal size={showFormParams.selectedFormType === "FurnanceForm" ? "xl" : "m"}
 show={showFormParams.showForm} style={{position:"fixed",zIndex:1200} }onHide={hideFormHandler} >
       { <Modal.Header /* closeButton */ >
        <Modal.Title style={{textAlign:"center"}}>{showFormParams.selectedFormType === "FurnanceForm" ? "Po Split Up" : "Reject Store Item"}</Modal.Title>
        </Modal.Header>}
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>}
    
              <PopupSimpleCard>
    <Table   cols={ApprovalTable(handleEdit,actions,[5], handleTempUpdate, showFormHandler)} data={prItems} rows={10} >
    </Table>
    </PopupSimpleCard>
  {/*   <CreateForm  
    template={template} 
    rowwise={rowWiseFields}
     validate={validate}
     onSubmit={onSubmit} 
     onCancel={props.onCancel}
     buttonName="Approve"
     >
     </CreateForm> */}
     {/* </Popupcard> */}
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