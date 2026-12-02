import React, { useState, useEffect,useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, {downloadLink} from '../../../Api';
import useFetch, { Provider } from "use-http";
/* import  {

    SearchCard,SimpleCard,Popupcard,PopupSimpleCard,CreateForm,Table,NavCreateForm,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider
    

} from '../../CommonImports' */
import classes from '../accounts.module.css';
import AccountsPruchaseTable from './Table/AccountsPruchaseTable';
import { Row, Col,Button, Alert } from "react-bootstrap";
import AddInvoice from './AddInvoice';


const rowWiseFields = 4;

function AcoutsPurchase(props) {
  const[po,setPo]=useState([])
  const [data, setData]=useState([
    {
      "poDate": "2024-04-01",
      "poNo": "PO123",
      "company": { "companyName": "Company A" },
      "supplier": { "supplierName": "Supplier X" },
      "netAmt": 1000,
      "totalPoAmt": 1200,
      "invoiceAmt": 800,
      "netPaid": 700,
      "tdsAmt": "80 Rs",
      "netPoAmount": 1200,
      "invoicedAmount": 800,
      "paidAmount": 700,
      "tobePaidAmount": 100,
      "balanceToBeInvoiced": 400
    },
    {
      "poDate": "2024-04-02",
      "poNo": "PO124",
      "company": { "companyName": "Company B" },
      "supplier": { "supplierName": "Supplier Y" },
      "netAmt": 1500,
      "totalPoAmt": 1800,
      "invoiceAmt": 1200,
      "netPaid": 1000,
      "tdsAmt": 75,
      "netPoAmount": 1800,
      "invoicedAmount": 1200,
      "paidAmount": 1000,
      "tobePaidAmount": 200,
      "balanceToBeInvoiced": 400
    },
    {
      "poDate": "2024-04-03",
      "poNo": "PO125",
      "company": { "companyName": "Company C" },
      "supplier": { "supplierName": "Supplier Z" },
      "netAmt": 2000,
      "totalPoAmt": 2400,
      "invoiceAmt": 1600,
      "netPaid": 1400,
      "tdsAmt": 100,
      "netPoAmount": 2400,
      "invoicedAmount": 1600,
      "paidAmount": 1400,
      "tobePaidAmount": 200,
      "balanceToBeInvoiced": 400
    },
    {
      "poDate": "2024-04-04",
      "poNo": "PO126",
      "company": { "companyName": "Company D" },
      "supplier": { "supplierName": "Supplier W" },
      "netAmt": 2500,
      "totalPoAmt": 3000,
      "invoiceAmt": 2000,
      "netPaid": 1800,
      "tdsAmt": 125,
      "netPoAmount": 3000,
      "invoicedAmount": 2000,
      "paidAmount": 1800,
      "tobePaidAmount": 200,
      "balanceToBeInvoiced": 400
    },
    {
      "poDate": "2024-04-05",
      "poNo": "PO127",
      "company": { "companyName": "Company E" },
      "supplier": { "supplierName": "Supplier V" },
      "netAmt": 3000,
      "totalPoAmt": 3600,
      "invoiceAmt": 2400,
      "netPaid": 2100,
      "tdsAmt": 150,
      "netPoAmount": 3600,
      "invoicedAmount": 2400,
      "paidAmount": 2100,
      "tobePaidAmount": 300,
      "balanceToBeInvoiced": 600
    }
  ]
  
 )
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
  const handleDownload = async (item) => {

    const orderapi = "/jasperReports/report";

    const returnObject = await post(api + orderapi, {poId:item.poId,random:Math.random()});   
    console.log(returnObject)

    if(response.ok){
      window.open(`${downloadLink}Generated/${returnObject}`,'_blank', 'noreferrer')
    }
  };


  
  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialOrders = await post(api + "/poMaster/listGrnEntries" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    if (response.ok){
      setPo(initialOrders);  
       }
    
        //  console.log(initialCusts)
  }, [get, response]);

 
  const actions = ["invoice"];
  const showFormHandler = (item, action) => () => {
    if (action === "viewPo") {
           handleDownload(item)
     }
   
  
    
  };
  const template = {
    
      
        fields: [
            {
              title: "From Date",
              type: "date",
              name: "fromDate",
              contains: "date",
              inpprops: {
                format: "dd/mm/yy",
                      },
            },  {
              title: "To Date",
              type: "date",
              name: "toDate",
              contains: "date",
              inpprops: {
                format: "dd/mm/yy",
                      },
            },
            {
              title: "Supplier",
              type: "select",
              name: "supplierId",
              contains: "Select",
              options: [
                { value: "Select", label: "Select" },
                
              ],
            },
            {
              title: "Department",
              type: "select",
              name: "concernDepartment",
              contains: "Select",
              options: [
                { value: "Select", label: "Select" },
                { value: "Foundry", label: "Foundry" },
                { value: "Machining", label: "Machining" },
                { value: "Quality", label: "Quality" },
                { value: "Purchase", label: "Purchase" },
                { value: "Stores", label: "Stores" },
                { value: "Administration", label: "Administration" },
                { value: "Production", label: "Production" },
                { value: "IT", label: "IT" },
                { value: "Machine_Shop", label: "Machine Shop" },
                { value: "Maintainence", label: "Maintainence" },
                { value: "OutSource", label: "OutSource" },
                { value: "NPD", label: "NPD" },
                { value: "ToolRoom", label: "ToolRoom" },
                { value: "HR", label: "HR " },
                { value: "Packing", label: "Packing" }
              ],
            },
            {
              title: "PO Status",
              type: "select",
              name: "status",
              contains: "Select",
              options: [
                { value: "Select", label: "Select" },
                { value: "Awaiting_Approval", label: "Awaiting Approval" },
                { value: "Created", label: "Created" },
                { value: "Scrutinized", label: "Scrutinized" },
                { value: "Verified", label: "Verified" },
                { value: "Cancelled", label: "Cancelled" },
                { value: "Certified", label: "Certified" },
                { value: "Approved", label: "Approved" },
                { value: "Closed", label: "Closed" },
                { value: "Rejected", label: "Rejected" }
              ],
            }
          ],
  };

 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    

   

  }

  function onSubmit(values) {
    console.log(values);
   
    
  }
  
  const navTemplate = {
    heading: "Purchase Invoice Search",
    fields: [
    
    ],
  };



  return (
    <div className={classes.container}>
   
      <SearchCard
        title="Purchase Search"
        buttonName="Add InVoice"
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
  
               <Table cols={AccountsPruchaseTable(showFormHandler, actions)} 
         data={po}  striped
                  rows={10} />
        
  </SimpleCard> 
    </div>
  );
}

export default AcoutsPurchase;



