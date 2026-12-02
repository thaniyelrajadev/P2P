import React, { useState, useEffect, useCallback } from 'react';
import { Popupcard,CreateForm,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,PopupSimpleCard,Table
      } from '../../../../../Components/CommonImports/CommonImports'
import MaFormTable from '../Table/MaFormTable'
import MaItems from './MaItems';
const rowWiseFields = 1;
const rowColors = ["#e4eaf5", "#dee7fc", "#e4ecf5", "#dee7fc"];
function MaItemsForm(props) {
    const { saveOrderItems, handleEdit} = props;
 
    const [defaultValues, setDefaultValues] = useState({})
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [data, setData] = useState([]);
    const { get, post, response, loading, error } = useFetch({ data: [] });
   // const [data,setData] = useState ([]);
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

    const actions = ["delete"];
    const showFormHandler = (rowData, action) => () => {
      console.log(action);
      if (action === "Delete") {
        // Update the state with the selected item
     
        handleEdit(action,rowData)
      }
    }


    
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    
        if (
          watchValues.some(
            (value, index) =>
              value !== prevWatchValues[index] &&
              value !== "" &&
              value !== undefined
          )
        ) {
        
           setPrevWatchValues([...watchValues]);
        }
      }

    function onSubmit(values) {
        console.log(values);


    }

    return (
        <>
        <MaItems 
    
      
   
        showFormHandler={showFormHandler}
        handleEdit={handleEdit}
      ></MaItems>
        <div style={{padding:"0 1.5rem"}}>
        <Table data={saveOrderItems} cols={MaFormTable(showFormHandler,actions)} ></Table>   </div >
  
       


           

        </>
    );
}
export default MaItemsForm;


