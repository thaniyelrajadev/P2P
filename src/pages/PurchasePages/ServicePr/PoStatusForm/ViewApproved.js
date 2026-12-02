import React,{useState,useCallback,useEffect} from 'react'
import CreateForm from '../../../../Components/Forms/CreateForm'
import Table from '../../../../Components/tables/Table';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import ApprovedTable from './ApprovedTable';
import {data} from './data'
import { Modal } from 'react-bootstrap'
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../../store/modal-Slice";
import { alertActions } from "../../../../store/alert-slice";
import useFetch, { Provider } from "use-http";
import api from "../../../../Api";
import QtyForm from './QtyForm';
import Ctheme from '../../../../Components/Ctheme/Ctheme';
import PopupSimpleCard from '../../../../UI/cards/PopupSimpleCard';
import Popupcard from '../../../../UI/cards/Popupcard';
import POSplitUp from '../../MaterialPR/PoStatusForm/POSplitUp';
import ApprovalForm from '../../PurchaseRequest/Cancel Po/ApprovalForm';
import ViewGrn from '../../MaterialPR/ViewGrn';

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
  },simplettl: {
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
function ViewApproved(props) {
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const { get, post, response, loading, error } = useFetch();
  const dispatch = useDispatch();
  const[prItems,setPrItems]=useState([]);
  const [totalVal, setTotalVal] = useState("0")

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
      let loadedData = await post(api + "/matrialPrItems/prItems",{"id":props.selected.purchaseRequestId,"loadState":Math.random()})
     console.log(loadedData)
      if (response.ok) {

        const allowedStatuses = ["requested", "approved", "po_generated", "verified", "closed", "po_partially_generated", "draft_pr"];


      const filteredList = loadedData.filter(item =>
        allowedStatuses.includes(item.status?.toLowerCase())
      );

      const grandTotal = filteredList.reduce((total, { unitPrice, materialQty }) => {
        const price = parseFloat(unitPrice);
        const quantity = parseFloat(materialQty);

        if (isNaN(price) || isNaN(quantity)) return total;

        return total + price * quantity;
      }, 0).toFixed(2);


      setTotalVal(grandTotal);

        setPrItems(loadedData);
      }
    },[post,response,props.loadState])

    useEffect(()=>{
      
      // fetchData();
      
        intialLoadFuntion()
      
    }, [intialLoadFuntion]);  // componentDidMount

    /* const showFormHandler = (item) => {
      
      //   loadMultiReqs(item.requestItems,item)
         const newState={
           showForm:true,
           selectedForm:<POSplitUp
           rowData = {item}
           onCancel={hideFormHandler}
           ></POSplitUp>,
           selectedItem:{...item}
       }
       setShowformparams({...showFormParams,...newState}) 
         
           } */

           const requestClose = async (prItem) => {
            console.log("prItem", prItem)
            console.log("prItem.poQty", prItem.poQty)
            // prItem.poQty = prItem.oldPoQty
            console.log(prItem)
            const loadedprods = await post(api + "/matrialPrItems/updateStatus",prItem);
            if(response.ok){
             const updatePrItems = prItems.map((item) =>
        item.materialRequestId === prItem.materialRequestId
          ? {
            ...item,closingRemarks:prItem.closingRemarks, status: prItem.status, closingUserId: localStorage.userId, closingUser: {

              personName: localStorage.userName
            }
          }
          : item
      );
      setPrItems(updatePrItems)
      const allowedStatuses = ["requested", "approved", "po_generated", "verified", "closed", "po_partially_generated", "draft_pr"];


      const filteredList = updatePrItems.filter(item =>
        allowedStatuses.includes(item.status?.toLowerCase())
      );

      const grandTotal = filteredList.reduce((total, { unitPrice, materialQty }) => {
        const price = parseFloat(unitPrice);
        const quantity = parseFloat(materialQty);

        if (isNaN(price) || isNaN(quantity)) return total;

        return total + price * quantity;
      }, 0).toFixed(2);


      setTotalVal(grandTotal);
       dispatch(modalActions.hideModalHandler());
      AlertHandler("Indent Item Closed Successfully", "success");
             }
          
          };

          
          const actions = ["edit","productForm","approvalForm","viewApproved","materialForm","viewGrn"];

  const showFormHandler = (item, action) => () => {
    if (action == "FurnanceForm") {
     
         dispatch(
            modalActions.showModalHandler({
              selectedData: { ...item },
              modalWidth: '92%',
           modalLeft: '6.5%',
              backdropOnClose:false,
              selectedForm: (
                <POSplitUp
                  rowData={item}
                  onCancel={() => dispatch(modalActions.hideModalHandler())}
                ></POSplitUp>
              ),
              showModal: true,
            })
          )
    }else if (action == "close") {
      dispatch(
         modalActions.showModalHandler({
           selectedData: { ...item },
           modalWidth: '92%',
           modalLeft: '6.5%',
           backdropOnClose:false,
           selectedForm: (
            <ApprovalForm
            selectedItem={item}
            selected={item} // Pass the selected item details
            saveFunction={requestClose} // Function to handle the "close" action
            onCancel={() => dispatch(modalActions.hideModalHandler())}
            isCancell
            headerName= "Close PR Item"
          ></ApprovalForm>
           ),
           showModal: true,
         })
       )
 }else if (action == "viewGrn") {
  dispatch(
     modalActions.showModalHandler({
       selectedData: { ...item },
       modalWidth: '72%',
       modalLeft: '16%',
      //  backdropOnClose:false,
       selectedForm: (
         <ViewGrn
         onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
         />
       ),
       showModal: true,
     })
   )
}
  }

          /*  const showFormHandler = (item, action) => {
            // Prepare the initial state for showing the modal
            console.log("action =====>",action)
            const newState = {
              showForm: true, // Show the modal
              selectedFormType: action, // Store the action type to determine modal size
              selectedItem: { ...item }, // Save the selected item details
            };
          
            // Conditionally set the form content based on the action
            if (action === "FurnanceForm") {
              newState.selectedForm = (
                <POSplitUp
                  rowData={item}
                  onCancel={hideFormHandler} // Callback to close the modal
                ></POSplitUp>
              );
            } else if (action === "close") {
              console.log("action 2=====>",action)
              newState.selectedForm = (
                <ApprovalForm
                  selectedItem={item}
                  selected={item} // Pass the selected item details
                  saveFunction={requestClose} // Function to handle the "close" action
                  onCancel={hideFormHandler} // Callback to close the modal
                  isCancell
                ></ApprovalForm>
              );
            } else {
              console.warn("Unhandled action type:", action); // Handle unexpected actions
            }
          
            // Update the state with the new modal configuration
            setShowformparams((prevState) => ({
              ...prevState, // Retain the existing state
              ...newState, // Merge with the new state values
            }));
          }; */
    /* const hideFormHandler=()=>{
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
      const filterFields = [
        "specification",
      ];
      // const totalVal =  prItems.reduce((acc, obj) => acc + Number(obj.reqQty)*Number(obj.unitPrice), 0).toFixed(2)
    

  return (
    <> 
   {/* { <Modal size={showFormParams.selectedFormType === "FurnanceForm" ? "xl" : "m"}
 show={showFormParams.showForm} style={{position:"fixed",zIndex:1200} }onHide={hideFormHandler} >
        <Modal.Header >
        <Modal.Title style={{textAlign:"center"}}>{showFormParams.selectedFormType === "FurnanceForm" ? "Po Split Up" : "Close PR Item"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>} */}
   <Popupcard   title="Purchase Request Approval">
      <PopupSimpleCard>
      <h4 style={{  display: "flex", 
  justifyContent: "center", // Horizontally center
  alignItems: "center",     // Vertically center
  textAlign: "center", 
  fontSize: "20px", 
  gap: "20px",              // Adds space between elements
  margin: "10px 0",      }}>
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
    <Table filterFields={filterFields} rows={10} cols={ApprovedTable(handleEdit,actions,showFormHandler)} data={prItems} styles={styles}>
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