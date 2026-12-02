import React, { useCallback, useEffect, useState } from 'react';
import {
    Table, alertActions,
    classes,
    useDispatch,
    useFetch,
    useSelector, Popupcard, PopupSimpleCard, api
} from '../../../../Components/CommonImports/CommonImports';
import HistoryTable from './Table/HistoryTable';




const rowWiseFields = 3;

function ShowPriceHistory(props) {
  const [intialvalues, setIntialvalues] = useState([]);
  const [procMaps, setProcMaps] = useState();
  const [process, setProcess] = useState([{ value: "", label: "Select" }]);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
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
 
  const loadInitialCustomers = useCallback(async () => {




    const loadData = await post(api + `/priceListMaster/getPriceHistoryByItemId`, {"newItemId":props?.selectedItem?.itemId, "rand": Math.random() })
    if (loadData.length > 0) {
        setIntialvalues(loadData)
    }

}, [get, post, response]);

useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers])

  return (
    <div className={classes.container}>
     <Popupcard title={`Product History - ${props?.selectedItem?.productName}`}>  
     
       
    
      <PopupSimpleCard md={12}>
      
   <Table
     cols={HistoryTable()}
    data={intialvalues}
    rows={10}
    striped
   />

      </PopupSimpleCard>
      </Popupcard>
    </div>
  );
}

export default ShowPriceHistory;


function validate(watchValues, errorMethods) {
  let { errors, setError, clearErrors } = errorMethods;

  // Firstname validation
  if (watchValues["firstname"] === "Admin") {
    if (!errors["firstname"]) {
      setError("firstname", {
        type: "manual",
        message: "You cannot use this first name",
      });
    }
  } else {
    if (errors["firstname"] && errors["firstname"]["type"] === "manual") {
      clearErrors("firstname");
    }
  }
}
 
