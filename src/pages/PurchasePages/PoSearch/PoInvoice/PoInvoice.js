import React, { useState, useEffect, useCallback, useReducer } from "react";
import {

    Popupcard,PopupSimpleCard,Table,CreateForm,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider
    
  
  } from '../../../../Components/CommonImports/CommonImports'
  import PoInvoiceForm from './PoInvoiceForm'
import AddInvoice from "../../../Acounts/Invoice/AddInvoice";
import Status from "../../../Acounts/Invoice/Status";
import PaymentEntry from "../../../Acounts/Invoice/PaymentEntry";
import InvoiceUpload from "../../../Acounts/Invoice/InvoiceUpload";
import Approval from '../../../ApprovalPageCommon/Approval'
import PoForm from "../../../Acounts/Invoice/PoForm/PoForm";
import PoInvoiceTable from "./Table/PoInvoiceTable";

  
const PoInvoice = (props) => {

    const [suppliers,setSuppliers]=useState([{ value: "", label: "Select" }])
    const [tdsSlabOption,setTdsSlabOption]=useState([{ value: "", label: "Select" }])
    const [bankAccs,setBankAccs]=useState([{ value: "", label: "Select" }])
    const[company,setCompany]=useState([{ value: "", label: "Select" }])
    const [costs,setCosts]=useState([{ value: "", label: "Select" }])
    const [invoices,setInvoices]=useState([])
    const [initialPos,setInitialPos]=useState([{ value: "", label: "Select" }])
    const [selectedChecks, setSelectedChecks] = useState(0);
    const [excelItems, setExcelItems] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const [defaultValues, setDefaultValues] = useState({})
    const { get, post, cache,response, loading, error } = useFetch({ data: [] });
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
  
    const  saveFunction = async (invoice)=>{
      const saveUrl = invoice.invoiceId > 0 ? '/invoice/edit': '/invoice/create'
      const newInvoice = await post(api+saveUrl  , invoice)
      console.log("Failed newInvoice",newInvoice)
      console.log("Failed invoice newInvoice",newInvoice.status)
      if (response.ok) {
        console.log("newInvoice",newInvoice)
        if(invoice.invoiceId > 0){
          const updatedInvoices = invoices
          .map((inv) => 
          inv.invoiceId === invoice.invoiceId 
              ? invoice 
              : inv
      )
      .filter((inv) => inv.status !== 'Cancel')
  
  setInvoices(updatedInvoices);
  
         /*  setInvoices((prevInvoices) => 
          prevInvoices
              .map((inv) => 
                  inv.invoiceId === newInvoice.invoiceId 
                      ? newInvoice 
                      : inv
              )
              .filter((inv) => inv.status !== 'Cancel')
      ); */
          dispatch(modalActions.hideModalHandler())
          AlertHandler("Invoice Updated Successfully","success")
        }else{
          setInvoices([...invoices, newInvoice])
          dispatch(modalActions.hideModalHandler())
          AlertHandler("Invoice Created Succesfully","success")
        }
      }else{
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Invoice Details Failed To Save","danger")
      }
    }
  
    
    const  savePoInvoiceMap = async (invoice)=>{
      const localApi = invoice?.invoicePoMapId >0 ? '/invoicePo/edit' :'/invoicePo/create'; 
      console.log(localApi)
      const newInvoice = await post(api+localApi, invoice)
      if (response.ok) {
        if(invoice.invoicePoMapId){
         dispatch(modalActions.hideModalHandler())
          AlertHandler("Invoice Po Map Updated Successfully","success")
        }else{
          const voice = newInvoice.retValues.invoice
          setInvoices(invoices.map((invoice)=>invoice.invoiceId === voice.invoiceId ? voice : invoice))
          dispatch(modalActions.hideModalHandler())
          AlertHandler("Invoice Po Map Created Succesfully","success")
        }
      }else{
        const voice = newInvoice.retValues.invoice
          setInvoices(invoices.map((invoice)=>invoice.invoiceId === voice.invoiceId ? voice : invoice))
         
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Invoice Details Failed To Save","danger")
      }
    }
  
    const  savePayements = async (payment)=>{
      const newPayment = await post(api+'/payments/create', payment)
      if (response.ok) {
        //const loadedinvoices = await get(api + "/payments/create");
       // setInvoices(loadedinvoices)
        if(payment.paymentId){
         
          dispatch(modalActions.hideModalHandler())
          AlertHandler("Payment Updated Successfully","success")
        }else{
          const newInvoice = newPayment.retValues.payment.invoice
          setInvoices(invoices.map((invoce)=>
            invoce.invoiceId === newInvoice.invoiceId ? newInvoice : invoce
          ))
           dispatch(modalActions.hideModalHandler())
          AlertHandler("Payment Created Succesfully","success")
        }
      }else{
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Payment Details Failed To Save","danger")
      }
    }
    const  deleteUpload = async (payment)=>{
      const answer = true
     if (answer === true) {
       const newPayment = await post(api+'/docsUpload/deleteDocs', payment)
    
     if (response.ok) {
       //const loadedinvoices = await get(api + "/payments/create");
      // setInvoices(loadedinvoices)
      dispatch(modalActions.hideModalHandler())
         AlertHandler("Deleted Successfully","success")
       }else{
          dispatch(modalActions.hideModalHandler())
         AlertHandler("Failed to delete","success")
       }
     }
   }
    const loadInitialData = useCallback(async () => {
  
   
      
    
      const loadedinvoices = await post(api + "/invoice//getById",{"poId":props.selectedItem.poId,"id":Math.random(),"loadTime":Date().toLocaleString()});

      
  
    
      if (response.ok){
        
        
       
        setInvoices([...loadedinvoices]) 
       
      
        
       
       }
      
          //  console.log(initialCusts)
    }, [get, response]);
  
    useEffect(() => {
         loadInitialData();
      
    }, []); // componentDidMount
   
    
    const saveDetails = async (order) => {
      //  procMaps
      const orderapi = "/docsUpload/uploadFile"  ;
      const formData = new FormData();
      formData.append("file", order.file[0]);
      formData.append("id",order.id)
      formData.append("remarks",order.remarks)
      formData.append("typeId",order.typeId)
      console.log(orderapi);
      const returnObject = await post(api + orderapi, formData);
      cache.clear()
      console.log(returnObject);
      if (returnObject.retValues.status == 1) {
          dispatch(modalActions.hideModalHandler());
          AlertHandler(returnObject.retValues.message, "success");
      } else {
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "danger");
      }
    };

    const onCheckBoxEvent = (item, target) => {
        // console.log("target",target)
         if (target) {
     
             setSelectedChecks(selectedChecks + 1);
             setExcelItems((prevState) => [...prevState, item]);
             
         } else {
           setSelectedChecks(selectedChecks - 1);
     
           setExcelItems(
             excelItems.filter(function (obj) {
               return obj.invoiceId !== item.invoiceId;
             })
           );
          
         }
       };
       useEffect(() => {
         console.log("excelItems",excelItems);
         console.log("selectedChecks",selectedChecks);
      
     }, [selectedChecks,excelItems]);

     const actions = ["Add","statusUpdate","payment","upload","approval","po","Edit"];
     const showFormHandler = (item, action) => () => {
       console.log(action);
       if (action === "Add") {
         dispatch(
           modalActions.showModalHandler({
             selectedData: { ...item },
           
                      selectedForm: (
               <AddInvoice
               suppliers = {suppliers}
               tdsSlabOption = {tdsSlabOption}
               costCenter = {costs}
                 onCancel={()=>dispatch(modalActions.hideModalHandler())}
                 selectedItem={item}
                 saveDetails = {saveFunction}
                 company={company}
               />
             ),
             showModal: true,
           })
         );
       } 
       else if (action === "Edit") {
         
        setDefaultValues(item)
        console.log("setDefaultValues",item)
       } 
       else if (action === "statusUpdate") {
           dispatch(
             modalActions.showModalHandler({
               selectedData: { ...item },
               modalWidth: '24%',
         modalLeft: '38%',
   
               selectedForm: (
                 <Status
                   onCancel={()=>dispatch(modalActions.hideModalHandler())}
                   selectedItem={item}
                   saveDetails = {saveFunction}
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
                 <PaymentEntry
                   onCancel={()=>dispatch(modalActions.hideModalHandler())}
                   selectedItem={item}
                   banks={bankAccs}
                   saveDetails={savePayements}
                   ispoInvoice="Yes"
                   selectedPoList={props.selectedItem}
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
               modalWidth: '48%',
             modalLeft: '26%',
               selectedForm: (
                 <InvoiceUpload
                   onCancel={()=>dispatch(modalActions.hideModalHandler())}
                   selectedItem={item}
                   deleteUpload ={deleteUpload}
                   saveDetails = {saveDetails}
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
                 (
                   <Approval
                       processName = "Invoice"
                       processId = {item.invoiceId}
                       approvalForm = {<></>}
                         selected={item}
                         onCancel = {() => dispatch(modalActions.hideModalHandler())}
                       ></Approval>
                 )
               ),
               showModal: true,
             })
           );
         } 
         else if (action === "po") {
           // alert(JSON.stringify({...item}));
           dispatch(
             modalActions.showModalHandler({
               selectedData: { ...item },
               showModal: true,
               selectedForm: (
                 <PoForm
                 onCancel={() => dispatch(modalActions.hideModalHandler())}
                 selectedItem={item}
                 saveFunction={savePoInvoiceMap}
               />
             
               ),
             })
           );
         }
     };
  return (
    <Popupcard title="Add Invoice">
<PoInvoiceForm  
selectedPoList={props.selectedItem}
tdsSlabOption = {props.tdsSlabOption}
costCenter = {props.costCenter}
saveDetails = {saveFunction}
onCancel={props.oncancel}
        defaultValues={defaultValues}       />

<PopupSimpleCard>
     <Table cols={PoInvoiceTable(showFormHandler, actions)} 
         data={invoices}
         includeCheck = {1}
          checkBoxEvent={onCheckBoxEvent}
           striped
                  rows={10} />
    
</PopupSimpleCard>
    </Popupcard>
  )
}

export default PoInvoice