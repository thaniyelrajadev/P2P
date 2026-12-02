import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import useFetch from "use-http";
import api from "../../../../Api";
import Ctheme from '../../../../Components/Ctheme/Ctheme';
import Table from '../../../../Components/tables/Table';
import PopupSimpleCard from "../../../../UI/cards/PopupSimpleCard";
import Popupcard from "../../../../UI/cards/Popupcard";
import { alertActions } from "../../../../store/alert-slice";
import { modalActions } from "../../../../store/modal-Slice";
import MovementTable from './MovementTable';



const rowWiseFields=3
const actions = ["acceptedEdit"];
function MovementTransaction(props) {
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const { get, post, response, loading, error } = useFetch();
  const dispatch = useDispatch();
  const[prItems,setPrItems]=useState([]);
 
  

const AlertHandler = (alertContent, alertType) => {
  dispatch(
    alertActions.showAlertHandler({
      showAlert: !showAlert,
      alertMessage: alertContent,
      alertVariant: alertType,
    })
  );
}
  


    const intialLoadFuntion = useCallback(async()=>{
      console.log(props.loadState)
      let loadedData = await post(api + "/storesReqItems/listAllStoreMovement",{"subTypeId":props.selectedItem.storesReqItemsId, movementType:props.movementType,"loadState":Math.random()})
     console.log("loadedData",loadedData)
      if (response.ok) {
        setPrItems(loadedData);
       
      }
    },[post,response,props.loadState])

    useEffect(()=>{
      
      // fetchData();
      
        intialLoadFuntion()
      
    }, [intialLoadFuntion]);  // componentDidMount

    const saveDetails =async (rowData) => {
      
     
      const returnObject = await post(api + "/storesReqItems/updateMovement", rowData);
      console.log({returnObject})
      if (returnObject){
       
        const updatedItem = prItems.filter(
          (odr) => odr.movementId !== rowData.movementId
        );
        
        setPrItems(updatedItem);

          AlertHandler("Deleted Succesfully", "success");
        }  else {
          console.log("called 5")
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Deleted Successfully", "danger");
      }
    }
    
      function onSubmit(values) {
      
        
        saveDetails(values)
      }
    

      const showFormHandler = (rowData, action)=>() => {
        if(action == "delete"){
            rowData.movementCancelled = 1;

            const userId = localStorage.getItem('userId');

            rowData.cancelledByUserId=userId;

           saveDetails(rowData)

        }
      }
  return (
    <>
      <Popupcard
    title="View Details"

>
   
      <PopupSimpleCard>
    <Table rows={10} cols={MovementTable(showFormHandler)} data={prItems}>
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
  

  export default MovementTransaction
  