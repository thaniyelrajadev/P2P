import React, { useState, useEffect,useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../accounts.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, {downloadLink} from '../../../Api';
import useFetch, { Provider } from "use-http";
import { Row, Col,Button, Alert } from "react-bootstrap";
import AdvanceReceivedTable from "./Table/AdvanceReceivedTable"
import AddReceived from "./AddReceived";
import {data} from "./Table/data";


const rowWiseFields = 4;

function AdvanceReceiveSearch(props) {
 
  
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
  
 
  const actions = ["Add"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
        
                   selectedForm: (
            <AddReceived
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
           //   saveDetails = {editDetails}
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
            title: "Date From",
            type: "date",
            name: "fromDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
                    },
          },
          {
            title: "To Date",
            type: "date",
            name: "ToDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
                    },
          },
     
          {
            title: "Customer Name",
            type: "select",
            name: "receivedCustomerName",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "customer1", label: "customer1" },
                { value: "customer2", label: "customer2" },
                              ],
              
          },
     
    ],
  };

 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    

   

  }

  function onSubmit(values) {
    console.log(values);
   
    
  }
  
  return (
    <div className={classes.container}>
      <SearchCard
        title="Advance Received Search"
        buttonName="Advance Entry"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
         validate={validate}
         onSubmit={onSubmit}
          onCancel={props.onCancel}
               buttonName="Search"
     
        ></CreateForm>
 
      </SearchCard>
     
   <SimpleCard md={12}>
  
               <Table cols={AdvanceReceivedTable(showFormHandler, actions)} 
         data={data}  striped
                  rows={10} />
        
  </SimpleCard> 
    </div>
  );
}

export default AdvanceReceiveSearch;



