import React, { useCallback, useEffect, useState } from 'react';
import {
  Button, Col, CreateForm,
  Row, SearchCard, SimpleCard, Table,
  alertActions, api, classes, downloadLink, modalActions, useDispatch, useFetch,
  useSelector
} from '../../../Components/CommonImports/CommonImports';
import Approval from '../../ApprovalPageCommon/Approval';
import AddInvoice from './AddInvoice';
import InvoiceUpload from './InvoiceUpload';
import PaymentEntry from './PaymentEntry';
import PoForm from './PoForm/PoForm';
import Status from './Status';
import InvoiceSearchTable from './Table/InvoiceSearchTable';



const rowWiseFields = 4;

function PurchaseSearch(props) {
 
  const [suppliers,setSuppliers]=useState([{ value: "", label: "Select" }])
  const [tdsSlabOption,setTdsSlabOption]=useState([])
  const [bankAccs,setBankAccs]=useState([{ value: "", label: "Select" }])
  const[company,setCompany]=useState([{ value: "", label: "Select" }])
  const [costs,setCosts]=useState([{ value: "", label: "Select" }])
  const [invoices,setInvoices]=useState([])
  const [initialPos,setInitialPos]=useState([{ value: "", label: "Select" }])
  const [selectedChecks, setSelectedChecks] = useState(0);
  const [excelItems, setExcelItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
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
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedinvoices = await post(api + "/invoice/invoices",{"id":Math.random(),"loadTime":Date().toLocaleString()});

    
    const loadedsuppliers = await get(api + "/supplier/loadOptions");
    const loadedbanks = await get(api + "/bankAccs/loadOptions");
    const loadedcosts = await get(api + "/costCenter/loadOptions");
    const loadedTds = await get(api + "/tdsSlab/loadOptions");
    const loadedCompany =await get(api + "/company/loadOptions")
    
    const initialOrders = await post(api + "/poMaster/listAll" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
   

  
    if (response.ok){
      
      setSuppliers([{ value: "", label: "Select" },...loadedsuppliers])
      setTdsSlabOption([...loadedTds])
      setInvoices([...loadedinvoices]) 
      if(initialOrders){
        const poOptions = [
          { value: '', label: 'Select' },
/*           { value: 65, label: 'Select de' },
          { value: 54, label: 'Select de' },
          { value: 92, label: 'Select de' }, */
          ...initialOrders.map(options => ({
            value: options.poId,
            label: options.poNo,
          })),
        ];
        setInitialPos(poOptions);
      
      }
    console.log("loadedinvoices",loadedinvoices)
      setBankAccs([...loadedbanks])
      setCosts([...loadedcosts])
      setCompany([...loadedCompany])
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


  const saveApprovalStatus = async (pr) => {
    //  procMaps
    const orderapi = "/approvalHist/update";
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
        dispatch(modalActions.hideModalHandler());
      //  AlertHandler(returnObject.retValues.message, "success");
      AlertHandler("Updated SuccesFully", "success");
      } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
    }
  };

  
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
      console.log("item.poId",item.poId)
      console.log("initialPos",initialPos)
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
      
                   selectedForm: (
            <AddInvoice
            suppliers = {suppliers}
            tdsSlabOption = {tdsSlabOption}
            costCenter = {costs}
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={{...item}}
              saveDetails = {saveFunction}
              company={company}
              isEdit="Yes"
              initialPos={[{ value: '', label: 'Select' },
              { value: item.poId, label: item.poId },]}
             initialPo={initialPos}
            />
          ),
          showModal: true,
        })
      );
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
                      saveApprovalStatus={saveApprovalStatus}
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
        name: "invoiceNo",
        contains: "text",
       inpprops:{},
      /*  defaultValue:10, */
      },
      {
        title: "Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
            { value: "Waiting_For_Approval", label: "Waiting_For_Approval" },
            { value: "Not_Paid", label: "Not_Paid" },
            { value: "Partially_Paid", label: "partly Paid" },
            { value: "Paid", label: "Paid" },
            { value: "Closed", label: "Closed" },
            { value: "Cancel", label: "Cancel" },
                          ],
      },
     
    ],
  };

 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    

   

  }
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
 
}, [selectedChecks,excelItems]); // componentDidMount
  function onSubmit(values) {
    console.log(values);
    searchDetails(values);
    
  }
  const searchDetails = async (values) => {
    if(values.clicked=="Search"){
        const orderapi =  "/invoice/searchInvoice";

    const returnObject = await post(api + orderapi, values);
    
        if(returnObject.length>0){
      setInvoices(returnObject);
    }else{
      setInvoices([])
    }
  }else{
    const orderapi = selectedChecks>=1 ? `/invoice/selectedEexcelReport`:`/invoice/excelReport`;
      console.log(orderapi)
      const returnObject = await post(api + orderapi,selectedChecks>=1 ? excelItems :values);
      if(Number(returnObject.status)!=0){
        console.log(returnObject)
        window.open(`${downloadLink}excelDownloads/Invoice/${returnObject.fileLocation}`,'_blank', 'noreferrer')
      }
  }
  
  };
  
  const navTemplate = {
    heading: "Purchase Invoice Search",
    fields: [
    
    ],
  };



  return (
    <div className={classes.container}>
   
      <SearchCard
        title="Purchase Invoice Search"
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
               buttonName=""
               btButtons={
                <Row className="">
                  <Col md={3}></Col>
               
                  < Col className="d-flex justify-content-end">
                  <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                    Search
                  </Button>
                  <Button  type="submit" name="excel" variant="secondary" className={classes.btn}>
                    Export Excel
                  </Button>
                  <Button variant="danger" className={classes.btn}>
                    Cancel
                  </Button>
                  </Col>
                </Row>
              }
     
        ></CreateForm>
 
      </SearchCard>
     
   <SimpleCard md={12}>
  
               <Table cols={InvoiceSearchTable(showFormHandler, actions)} 
         data={invoices}
         includeCheck = {1}
          checkBoxEvent={onCheckBoxEvent}
           striped
                  rows={10} />
        
  </SimpleCard> 
    </div>
  );
}

export default PurchaseSearch;



