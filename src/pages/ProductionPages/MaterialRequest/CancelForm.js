import React, { useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import useFetch from "use-http";
import CreateForm from '../../../Components/Forms/CreateForm';
import { alertActions } from "../../../store/alert-slice";



const rowWiseFields=1
const actions = ["acceptedEdit"];
function CancelForm(props) {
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
  
     const template = {
        fields: [
          {
      title: 'Remarks',
      type: 'textarea',
      name: 'cancelledRemarks',
      contains: 'textarea',
      validationProps: "Please Enter Cancel Remarks",
      inpprops:{
        md:12,
        maxLength:512
      }
      } ,{
        type: "hidden",
        name: 'status',
        contains:"hidden",
        value:"Closed"
         },{
          type:"hidden",
          name:"closingUserId",
          contains:"hidden",
          value:localStorage.userId
         }
    
        ]     
       }
      function onSubmit(values) {
        console.log(values);
       const pr = {...props.selectedItem,...values}
       pr.closingRemarks = values.cancelledRemarks
     //  pr.poQty=pr.oldPoQty
      //  pr.status = "Closed"
        pr.closingUserId = localStorage.userId
        props.saveFunction(pr)
      }
    

  return (
    <>
    
    <>
    <CreateForm  
    template={template} 
    rowwise={rowWiseFields}
     validate={validate}
     onSubmit={onSubmit} 
     onCancel={props.onCancel}
     defaultValues={{...props.selected}}
     buttonName={props.isCancell ? "Close Store Item" : "Reject Store Item"}
     >
     </CreateForm>
     </>
   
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
  

  export default CancelForm


  