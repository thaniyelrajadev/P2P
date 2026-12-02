import React, { useState, useEffect, useCallback } from 'react';
import {SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes} from '../../../Components/CommonImports/CommonImports'
import DashboardTable from './Table/DashboardTable';
import FgTransfer from './Popup/FgTransfer';
import NewTable from "../../../Components/NewTable/NewTable";



const rowWiseFields = 4;

function Dashboard(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data,setData] =useState ([])
  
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

  const actions = ["transfer", "ItemCode","dashboardrow"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "transfer") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '46%',
          modalLeft: '26%',
          selectedForm: (
            <FgTransfer
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={{...item}}
              orderNumber={item.orderNumber}
              itemCode={item.itemCode}    
            />
          ),
          showModal: true,
        })
      );
    } 
  };

  const template = {
    fields: [
  {
    title: "Unit Name",
    type: "text",
    name: "paymentAmount",
    contains: "text",
    inpprops: {},
},
{
  title: "Customer Name",
  type: "text",
  name: "paymentAmount",
  contains: "text",
  inpprops: {},
},
{
  title: "GSM",
  type: "text",
  name: "paymentAmount",
  contains: "text",
  inpprops: {},
},
{
  title: "Order No",
  type: "text",
  name: "paymentAmount",
  contains: "text",
  inpprops: {},
},
{
  title: "CC Date",
  type: "date",
  name: "fromDate",
  contains: "date",
  inpprops: {
      format: "dd/mm/yy",
  },
},
{
title: "CC Date",
type: "date",
name: "toDate",
contains: "date",
inpprops: {
    format: "dd/mm/yy",
},
},
    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [
     
    ],
  };



  const loadInitialOrders = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialOrds = await get(api+"/orderDetails/orderDetails");
    if (response.ok) setData(initialOrds);
    console.log(initialOrds)
  }, [get, response]);

  useEffect(() => { loadInitialOrders() }, [loadInitialOrders]) 
  const  customerSave = async (Order)=>{
   
  }
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;


  }

  function onSubmit(values) {
    console.log(values);
    searchDetails(values);
    
  }
  const searchDetails = async (values) => {
    console.log(values);
   }

  
  
  return (
    <div className={classes.container} >
    
    {/* <SearchCard
        title="Transfer Order"
        buttonName=""
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search" /> </SearchCard>
  <SimpleCard md={12}>

<Table cols={DashboardTable(showFormHandler, actions)}
          data={data} striped
          rows={10} />  
      </SimpleCard> */}

      <NewTable
            cols={DashboardTable(
              showFormHandler,
              actions
              
            )}
            data={data}
            
            striped
            
            rows={25}
            title="Transfer Order"
            // showPlusCircle={true}
            // handleAddClick={showFormHandler({},"Add")}
            template={template}           
            rowwise={rowWiseFields}       
            validate={validate}           
            onSubmit={onSubmit}           
            onCancel={props.onCancel}     
            buttonName="Search"
          />
    </div>
  );
}

export default Dashboard;


