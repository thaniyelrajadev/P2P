import React,{useState,useCallback,useEffect} from 'react'
import CreateForm from '../../../../../Components/Forms/CreateForm'
import Table from '../../../../../Components/tables/Table';
import SimpleCard from '../../../../../UI/cards/SimpleCard';
import { Modal } from 'react-bootstrap'
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../../../store/modal-Slice";
import { alertActions } from "../../../../../store/alert-slice";
import useFetch, { Provider } from "use-http";
import api from "../../../../../Api";
import Ctheme from '../../../../../Components/Ctheme/Ctheme';
import Popupcard from '../../../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../../../UI/cards/PopupSimpleCard';
import ApprovedTable from './RequestTable';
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
        setPrItems(loadedData);
      }
    },[post,response,props.loadState])

    useEffect(()=>{
      
      // fetchData();
      
        intialLoadFuntion()
      
    }, [intialLoadFuntion]);  // componentDidMount

    const showFormHandler = (item) => {
      
     //   loadMultiReqs(item.requestItems,item)
        const newState={
          showForm:true,
          selectedForm:<></>,
          selectedItem:{...item}
      }
      setShowformparams({...showFormParams,...newState}) 
        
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
        "material.materialName",
      ];
      const totalVal =  prItems.reduce((acc, obj) => acc + Number(obj.reqQty)*Number(obj.unitPrice), 0).toFixed(2)
    
  return (
     

    <Table rows={10} cols={ApprovedTable(handleEdit,actions,showFormHandler)} data={prItems} filterFields={filterFields} 
    styles={styles}>
    </Table>
    
    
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