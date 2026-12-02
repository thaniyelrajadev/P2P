import React, { useCallback, useEffect, useState } from 'react';
import {
  PopupSimpleCard,
  Popupcard,
  Table, alertActions,
  api,
  useDispatch,
  useFetch,
  useSelector, modalActions
} from '../../../../Components/CommonImports/CommonImports';
import ApprovedTable from './ApprovedTable';
import CancelForm from '../CancelForm';
import { Modal } from 'react-bootstrap'

const rowWiseFields=3
const actions = ["acceptedEdit"];
function ViewApproved(props) {
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const { get, post, response, loading, error } = useFetch();
  const dispatch = useDispatch();
  const[prItems,setPrItems]=useState([]);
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


const requestClose =  async(prItems)=>{
 
  const loadedprods = await post(api + "/storesReqItems/updateStatus",prItems);
  if(response.ok){
   
dispatch(modalActions.hideModalHandler());
   AlertHandler("Store Item Closed Successfully", "success");   
   
   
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
  console.log(prItems)
  const loadedprods = await post(api + "/matrialPrItems/update",prItems);
  // console.log({...props.selectedItem})
};

const handleEdit=(saveValue,value,rowData)=>{
  
if(saveValue==="materialQty"){
  rowData.materialQty=value;
  savePrItem(rowData);
}
 }

    const intialLoadFuntion = useCallback(async()=>{
      console.log(props.loadState)
      let loadedData = await post(api + "/storesReqItems/reqItems",{"id":props.selected.storesRequestId,"loadState":Math.random()})
     console.log(loadedData)
      if (response.ok) {
        setPrItems(loadedData);
      }
    },[post,response,props.loadState])

    useEffect(()=>{
      
      // fetchData();
      
        intialLoadFuntion()
      
    }, [intialLoadFuntion]);  // componentDidMount

   
    
     const template = {
        fields: [
          {
      title: 'Remarks',
      type: 'textarea',
      name: 'approvalRemarks',
      contains: 'textarea',
      validationProps: "Please Enter Approval Remarks",
      inpprops:{
        md:6,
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
        values.materialPrId = props.selected.materialPrId
        props.saveFunction(values)
      }
   
  return (
    <>

{ <Modal size={showFormParams.selectedFormType === "FurnanceForm" ? "xl" : "m"}
 show={showFormParams.showForm} style={{position:"fixed",zIndex:1200} }onHide={hideFormHandler} >
       { <Modal.Header /* closeButton */ >
        <Modal.Title style={{textAlign:"center"}}>{showFormParams.selectedFormType === "FurnanceForm" ? "Po Split Up" : "Close Store Item"}</Modal.Title>
        </Modal.Header>}
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>}
    <Popupcard   title="Store Requests"
    >
    
    
    <PopupSimpleCard  
   >
    <Table rows={10}  cols={ApprovedTable(handleEdit,actions, showFormHandler)} data={prItems}
   
    >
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
  

  export default ViewApproved