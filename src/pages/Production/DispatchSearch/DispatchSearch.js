import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, ApprovalForm, UploadForm
  } from '../../../Components/CommonImports/CommonImports'

import Dispathpopup from './Popup/Dispathpopup';
import DispatchSearchTable from './Table/DispatchSearchTable';
import DispathslipForm from './Popup/DispathslipForm';
import NewTable from "../../../Components/NewTable/NewTable";

const rowWiseFields = 4;

function DispatchSearch(props) {
 
  
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
    const [data, setData] = useState([ 
      {
        "unit": "PM 1",
        "dispatchDate": "2024-04-19",
        "dispatchNumber": "DS001",
        "dealarname": "ABC Transport",
        "approval":"Created",
        "remarks": "Fragile items, handle with care"
      },
      {
        "unit": "PM 2",
        "dispatchDate": "2023-05-20",
        "dispatchNumber": "DS0388",
        "dealarname": "XYZ Transport",
        "approval":"Approved",
        "remarks": "Handle with caution"
      },
      {
        "unit": "PM 3",
        "dispatchDate": "2024-01-20",
        "dispatchNumber": "DS0039",
        "dealarname": "A1 Transport",
        "approval":"Cancelled",
        "remarks": "Handle with caution"
      },
      ]);

  const { get, post, response, loading, error } = useFetch({ data: [] });
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData,modalWidth,modalLeft] = useSelector((state) => [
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
      title: "Dispatch Date",
      type: "date",
      name: "fromDate",
      contains: "date",
      inpprops: {
          format: "dd/mm/yy",
      },
  },
  {
    title: "Dispatch No",
    type: "text",
    name: "paymentAmount",
    contains: "text",
    inpprops: {},
},

    {
      title: "Vehicle Number",
      type: "text",
      name: "paymentAmount",
      contains: "text",
      inpprops: {},
  },

    ],
  };

  const actions = ["DispatchSlip","Add","edit","approval","upload"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
  
    if (action == "Add") {
      dispatch(
        modalActions.showModalHandler({
       selectedData: { ...item },
     
     
          selectedForm: (
            <Dispathpopup
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
            />
          ),
          showModal: true,
        })
      );
    }  
    if (action == "edit") {
      dispatch(
        modalActions.showModalHandler({
         selectedData: { ...item },
       
     
          selectedForm: (
            <Dispathpopup
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
      
            />
          ),
          showModal: true,
        })
      );
    } 
    if (action == "DispatchSlip") {
      dispatch(
        modalActions.showModalHandler({
         selectedData: { ...item },
     
          selectedForm: (
            <DispathslipForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
       
            />
          ),
          showModal: true,
        })
      );
    }   
    if (action == "approval") {
      dispatch(
        modalActions.showModalHandler({
         selectedData: { ...item },
    
     
          selectedForm: (
            <ApprovalForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
          
            />
          ),
          showModal: true,
        })
      );
    }   
    if (action == "upload") {
      dispatch(
        modalActions.showModalHandler({
         selectedData: { ...item },
      
     
          selectedForm: (
            <UploadForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
         
            />
          ),
          showModal: true,
        })
      );
    }   
  };

  const checkBoxEvent = (rowData, checked) => {
    
  };
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

  }

  function onSubmit(values) {
    console.log(values);
   
    
  }
 
  return (
    <div className={classes.container}>
     {/* <SearchCard
        title="Dispatch Search"
        buttonName="Dispatch Entry"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search" /> </SearchCard>



   <SimpleCard md={12}>
 
               <Table cols={DispatchSearchTable(showFormHandler, actions)} 
          data={data} 
           striped
                  rows={10} />
        
  </SimpleCard>  */}


  <NewTable
            cols={DispatchSearchTable(
              showFormHandler,
              actions
              
            )}
            data={data}
            
            striped
            
            rows={25}
            title="Dispatch Search"
            showPlusCircle={true}
            handleAddClick={showFormHandler({},"Add")}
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

export default DispatchSearch;
