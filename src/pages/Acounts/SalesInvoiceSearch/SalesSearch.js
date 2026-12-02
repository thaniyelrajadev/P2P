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
import {data} from '../Invoice/Table/data';
import SalesInvoiceSearchTable from './Table/SalesInvoiceSearchTable';
import SalesStatus from "./SalesStatus";
import SalesPaymentEntry from './SalesPaymentEntry';
import SalesInvoiceUpload from "./SalesInvoiceUpload";
import SalesApprovalForm from "./SalesApprovalForm";
import { Row, Col,Button, Alert } from "react-bootstrap";

const rowWiseFields = 4;

function SalesSearch(props) {
 
  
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
  
 
  const actions = ["statusUpdate","payment","upload","approval"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "statusUpdate") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
            modalLeft: '38%',
      
            selectedForm: (
              <SalesStatus
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={item}
             //   saveDetails = {editDetails}
              />
            ),
            showModal: true,
          })
        );
      } 
      else if (action === "payment") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <SalesPaymentEntry
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={item}
             //   saveDetails = {editDetails}
              />
            ),
            showModal: true,
          })
        );
      } 
      else if (action === "upload") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
            modalLeft: '38%',
      
            selectedForm: (
              <SalesInvoiceUpload
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={item}
             //   saveDetails = {editDetails}
              />
            ),
            showModal: true,
          })
        );
      } 
    
      else if (action === "approval") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <SalesApprovalForm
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
            title: "Invoice Date From",
            type: "date",
            name: "fromDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
                    },
          },
          {
            title: "Invoice Date To",
            type: "date",
            name: "ToDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
                    },
          },
      {
        title: "Invoice No",
        type: "text",
        name: "invoiceno",
        contains: "text",
       inpprops:{},
       defaultValue:10,
      },
      {
        title: "Status",
        type: "select",
        name: "invoiceStatus",
        contains: "Select",
        options: [
            { value: "", label: "select" },
            { value: "notPaid", label: "Not Paid" },
            { value: "partlyPaid", label: "partly Paid" },
            { value: "fullyPaid", label: "Fully Paid" },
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
  const navTemplate = {
    heading: "Sales Invoice Search",
    fields: [
    
    ],
  };
  return (
    <div className={classes.container}>
{/*       <SimpleCard><NavCreateForm template={navTemplate}
      bottonShow={true}/>
       </SimpleCard> */}

      <SearchCard
        title="Sales Invoice Search"
      
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow="true"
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
  
               <Table cols={SalesInvoiceSearchTable(showFormHandler, actions)} 
         data={data}  striped
                  rows={10} />
        
  </SimpleCard> 
    </div>
  );
}

export default SalesSearch;



