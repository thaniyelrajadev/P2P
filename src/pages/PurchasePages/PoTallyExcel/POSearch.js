import React, { useCallback, useEffect, useState } from "react";
import OrderTable from "./PoTable";
import { saveAs } from 'file-saver';

import {
    Button,
    Col,
    CreateForm,
    Form,
    Row,
    SearchCard, SimpleCard,
    Table,
    alertActions,
    api,
    classes,
    downloadLink,
    modalActions,
    useDispatch, useFetch,
    useForm,
    useSelector
} from '../../../Components/CommonImports/CommonImports';
import NewTable from "../../../Components/NewTable/NewTable"

const rowWiseFields = 4;

const actions = [
  "poForm",
  "grnEntry",
  "poApproval","viewQuotes"
];
function POSearch(props) {
  let { register, handleSubmit, formState:{errors}, watch, setError, clearErrors ,setValue,reset} = useForm();
  const { get, post, cache,response, loading, error } = useFetch({ data: [] });
  const [po, setPo] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [excelItems, setExcelItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
  const [loadState, setLoadState] = useState(Math.random());  
  const [suppliers,setSuppliers]=useState([{ value: "", label: "Select" }])
  const [tdsSlabOption,setTdsSlabOption]=useState([])
  const [costs,setCosts]=useState([{ value: "", label: "Select" }])
  const [requestNo, setRequestNo] = useState(0);
  const [company,setCompany] = useState([])
  const [uom,setUom] = useState([{ value: "", label: "Select" }])
  const [delivery,setDelivery] = useState([{ value: "", label: "Select" }])
  const [payment,setPayment] = useState([{ value: "", label: "Select" }])
  const [department,setDepartment] = useState([{ value: "0", label: "Select" }])
  const [bankAccs,setBankAccs]=useState([{ value: "", label: "Select" }])
  const [matcategory,setMatcategory] = useState([{ value: "", label: "Select" }])
  const [costCenter,setCostCenter] = useState([{ value: "0", label: "Select" }])
  const [poType,setPoType] = useState()
  const [totalValue,setTotalValue]=useState(0)
  const [currency,setCurrency]=useState([])
  const [units,setUnits] = useState([])
      const [defaultValues, setdefaultValues] = useState(null);
      
  const [showModal, selectedForm, selectedData] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
  ]);
  
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const dispatch = useDispatch();


  
  const requestsave = async (values) => {
    const newPo = await post(api + "/poMaster/create", values);
    if (response.ok) {
      if (values.poId) {
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Product Updated Successfully", "success");
      } else {
       // setRequests([...requests, newProduct]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Purchase Order Created Succesfully", "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Product Details Failed To Save", "danger");
    }
  };

  const requestServicesave = async (values) => {
    const newPo = await post(api + "/poMaster/createServicePo", values);
    if (response.ok) {
      if (values.poId) {
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Service Purchase Order Updated Successfully", "success");
      } else {
       // setRequests([...requests, newProduct]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Purchase Order Created Succesfully", "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Product Details Failed To Save", "danger");
    }
  };
  
  const updateItems = (item, action) => {
    if (action == "update") {
      console.log("updated from selected");
      setSelectedItems(
        selectedItems.map((matReq) =>
                  matReq.purchaseRequestId === item.purchaseRequestId ? item : matReq
        )
      );
    } else {
    }
  };


  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };

  
  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const poStatus = ["HO_Approved"]
    const fromDatePrev = new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
    // const initialOrders = await post(api + "/poMaster/search" ,{random:Math.random(),"loadTime":Date().toLocaleString(),
    // status:"HO_Approved",companyId:1,fromDate:fromDatePrev,});
    const initialOrders = await post(api + "/poMaster/searchTallyItemsReport" ,{random:Math.random(),"loadTime":Date().toLocaleString(),
    status:"HO_Approved",companyId:1,fromDate:fromDatePrev,});
    const loadedsuppliers = await get(api + "/supplier/loadOptions");
    const loadedCompany =await get(api + "/company/loadOptions")
    

    if (response.ok){
      console.log("newvaluesupdated",initialOrders)
      setPo(initialOrders);  
      setSuppliers([...suppliers,...loadedsuppliers])
      setCompany([...company,...loadedCompany])
     
    
      
      

    }
    
        //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
       loadInitialData();
    
  }, [get, post, response]); // componentDidMount
const saveApprovalStatus = async (pr) => {
  //  procMaps
  const orderapi = "/approvalHist/update";
  const returnObject = await post(api + orderapi, pr);
  console.log(returnObject);
  if (returnObject.retValues.status == 1) {
    setPo(po.map((purchase)=>(purchase.poId==pr.id ? 
      {...returnObject.retValues.updatedItem} : purchase)))
      dispatch(modalActions.hideModalHandler());
    //  AlertHandler(returnObject.retValues.message, "success");
    AlertHandler("Updated SuccesFully", "success");
    } else {
    dispatch(modalActions.hideModalHandler());
    AlertHandler(returnObject.retValues.message, "danger");
  }
};

  const saveDetails = async (order) => {
    //  procMaps
    const orderapi = "/poQuotes/uploadFile"  ;
    const formData = new FormData();
    formData.append("file", order.file[0]);
    formData.append("poId",order.poId)
    formData.append("supplierId",order.supplierId)
    formData.append("remarks",order.remarks)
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

/*   const handleDownload = async (item) => {
    console.log("item poId",item.poId)
    const orderapi = "/jasperReports/report";

    const returnObject = await post(api + orderapi, {poId:item.poId,random:Math.random()});   
    console.log("returnObject",returnObject)

    if(response.ok){
      window.open(`${downloadLink}/REPORTS${returnObject}`,'_blank', 'noreferrer')
    }
  }; */

  const handleDownload = async (rowData) => {
    try {
       const orderapi = "/jasperReports/report";

    const returnObject = await post(api + orderapi, {poId:rowData.poId,random:Math.random()});   

        // Log the entire response object for debugging
        

        if (returnObject) {
           // console.log("docReport",docReport)
         
            const blob = await response.blob();
            const now = new Date();
            const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

            // Generate the file name with the date
            const fileName = `Report_${formattedDate}.pdf`;
            console.log("genereatedfile",fileName)
             saveAs(blob, fileName)

        } else {
            console.error('Error downloading the document: Response data is undefined.');
        }
    } catch (error) {
        console.error('Error during download:', error);
    }
};


  const  saveFunction = async (invoice)=>{
    const saveUrl = invoice.invoiceId > 0 ? '/invoice/edit': '/invoice/create'
    const newInvoice = await post(api+saveUrl  , invoice)
    console.log("Failed newInvoice",newInvoice)
    console.log("Failed invoice newInvoice",newInvoice.status)
    if (response.ok) {
      console.log("newInvoice",newInvoice)
      if(invoice.invoiceId > 0){
       /*  const updatedInvoices = invoices
        .map((inv) => 
        inv.invoiceId === invoice.invoiceId 
            ? invoice 
            : inv
    )
    .filter((inv) => inv.status !== 'Cancel')

setInvoices(updatedInvoices); */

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
     //   setInvoices([...invoices, newInvoice])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Invoice Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Invoice Details Failed To Save","danger")
    }
  }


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
        type: "searchSingleSelect",
        name: "supplierId",
        contains: "searchSingleSelect",
        options: suppliers,
      },
      {
        title: "Company",
        type: "select",
        name: "companyId",
        contains: "Select",
        options: company,
      },
      {
        title: "Cost Center",
        type: "select",
        name: "costCenter",
        contains: "Select",
        options: costCenter,
      },  {
        title: "Hod Aproval Date",
        type: "date",
        name: "approvalDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      }, 
    ],
  };

  const amendChanges=(oldPo,newPo)=>{
    setPo(
      po.map((spo) =>
        spo.poId === oldPo.poId
          ? newPo
          : spo
      )
    );
  }

  const  savePayements = async (poAdvance)=>{
    const localApi = poAdvance.poAdvanceId ? '/poAdvance/edit':'/poAdvance/create';
    const newPayment = await post(api+localApi, poAdvance)
console.log(newPayment)

    if (response.ok) {
      //const loadedinvoices = await get(api + "/payments/create");
     // setInvoices(loadedinvoices)
      if(poAdvance.poAdvanceId){
       
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Po Advance Payment Updated Successfully","success")
    //    setPo(po.map(((poMaster) => poMaster.poId === poAdvance.poId ? newPayment.po : poMaster)))
      }else{
     //   setPo(po.map(((poMaster) => poMaster.poId === poAdvance.poId ? newPayment.po : poMaster)))
   
         dispatch(modalActions.hideModalHandler())
        AlertHandler("Po Advance Saved Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Payment Details Failed To Save","danger")
    }
  }

  const saveApproval = async (pr) => {
    //  procMaps
    const orderapi = "/poMaster/cancel";
    pr.status = "Cancelled"
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      if (pr.poId) {
        setPo(
          po.map((po) =>
            po.poId === pr.poId ? pr : po
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "success");
      } 
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Unable to Cancel Po", "danger");
    }
  };

  const showFormHandler = (item, action,poType) => () => {
    if (action === "amendmentsView") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <>
            {
              <></>
            }
          </>
          ),
          showModal: true,
        })
      );
          }else if (action === "poForm" || action === "amendment") {
            if(item.poType=="PO"){
              console.log("item.poId",item.poId)
              dispatch(
                modalActions.showModalHandler({
                  selectedData: { ...item },
                  modalWidth: '84%',
          modalLeft: '11%',
                  selectedForm: (
                    <>
                    {
                     <></>
                    }
                  </>
                  ),
                  showModal: true,
                })
              );
            }else if(item.poType=="Service_Purchase_Order"){
              dispatch(
                modalActions.showModalHandler({
                  selectedData: { ...item },
                  modalWidth: '84%',
                  modalLeft: '11%',
                  selectedForm: (
                    <>
                    { 
                      <></>
                    }
                  </>
                  ),
                  showModal: true,
                })
              );
            }else if(item.poType=="Jo_Purchase_Order"){
              dispatch(
                modalActions.showModalHandler({
                  selectedData: { ...item },
                  selectedForm: (
                    <>
                    {
                       <></>
                    }
                  </>
                  ),
                  showModal: true,
                })
              );
            }
      
    } if (action === "servicePo") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <>
            {
               <></>
            }
          </>
          ),
          showModal: true,
        })
      );
    } else if (action === "poAdvance") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <>
            {
             <></>
            }
          </>
          ),
          showModal: true,
        })
      );
          }
    else if (action === "grnEntry") {
      if(item.poType=="PO" || item.poType == "Jo_Purchase_Order"){
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '72%',
          modalLeft: '16%',
          selectedForm: (
            <></>
          ),
          showModal: true,
        })
      );
      }else{
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '72%',
            modalLeft: '16%',
            selectedForm: (
             <></>
            ),
            showModal: true,
          })
        );
      }
   }else if (action === "viewPo") {


     handleDownload(item)
    }else  if (action == "cancelForm") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '24%',
      modalLeft: '38%',
          selectedForm: (
            <>
              {(
               <></>
              ) }
            </>
          ),
          showModal: true,
        })
      );
    }else if (action === "poApproval") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          
          selectedForm: (
            <></>
          ),
          showModal: true,
        })
      );
    }else if (action === "viewQuotes") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <></>
          ),
          showModal: true,
        })
      );
    }
    else if (action === "invoice") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '72%',
          modalLeft: '16%',
                   selectedForm: (<></>
            
          ),
          showModal: true,
        })
      );
    } 
  };
/* 
  const searchDetails = async (values) => {
    //  procMaps
    if(values.clicked=="Search"){
    const orderapi =  "/poMaster/search";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setPo(returnObject);
      const sumGross = returnObject.reduce((accumulator, currentObject) => {
        return accumulator + currentObject.grossAmt;
      }, 0);
     setTotalValue((sumGross.toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})))
     }else{
      setPo([])
    }
  }else if(values.clicked=="Search"){
    const orderapi = selectedChecks>=1 ? `/poMaster/selectedEexcelReport`:`/poMaster/excelReport`;
      console.log(orderapi)
      const returnObject = await post(api + orderapi,selectedChecks>=1 ? excelItems :values);
      if(Number(returnObject.status)!=0){
        console.log(returnObject)
        window.open(`${downloadLink}/excelDownloads/PurchaseDownloads/${returnObject.fileLocation}`,'_blank', 'noreferrer')
      }
  }else{
    const orderapi = selectedChecks>=1 ? `/poMaster/selectedTallyEexcelReport`:`/poMaster/excelTallyReport`;
    console.log(orderapi)
    const returnObject = await post(api + orderapi,selectedChecks>=1 ? excelItems :values);
    if(Number(returnObject.status)!=0){
      console.log(returnObject)//excelDownloads/PurchaseDownloads/
      window.open(`${downloadLink}/excelDownloads/PurchaseDownloads/${returnObject.fileLocation}`,'_blank', 'noreferrer')
    }
  }
}
 */

// const filterFields = ["fromDate", "toDate", "department", "unit", "costCenter", "priority", "matCat"];

const exportExcel = () => {
    // const isAnyFieldFilled = filterFields?.some(field => {
    //   console.log("file====>",field,defaultValues)
    //   const val = defaultValues?.[field];
    //   return val !== undefined || val !== null || val !== "" || val !== "0" || val !== "Select";
    // });
    const isAnyFieldFilled = defaultValues ?  Object.values(defaultValues).some(val => {
      return (
        val !== undefined ||
        val !== null ||
        val !== "" ||
        val !== "0" ||
        val !== "Select"
      );
    }) : false;


    if (!isAnyFieldFilled) {
      AlertHandler("Please fill all filter fields before exporting Excel.", "danger");
      return;
    }

    // Call your existing searchDetails for excel export
    searchDetails({ ...defaultValues, clicked: "excel" });
  };

const searchDetails = async (values) => {
  console.log("values =====>",values)
  //  procMaps
  if(values.clicked=="excel"){

  const orderapi = selectedChecks>=1 ? `/poMaster/selectedTallyEexcelReport`:`/poMaster/excelTallyReport`;
  console.log(orderapi)
  const returnObject = await post(api + orderapi,selectedChecks>=1 ? excelItems :values);
  if (returnObject) {
    
   
    const blob = await response.blob();
    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

    // Generate the file name with the date
    const fileName = `Purchase_Order_${formattedDate}.xlsx`;
    console.log("genereatedfile",fileName)
     saveAs(blob, fileName)
 
}
    
}else{
// const orderapi =  "/poMaster/search";
  const orderapi =  "/poMaster/searchTallyItemsReport";
  console.log(orderapi);
  const returnObject = await post(api + orderapi, values);
  console.log(returnObject);
  if(returnObject.length>0){
    setPo(returnObject);
    const sumGross = returnObject.reduce((accumulator, currentObject) => {
      return accumulator + currentObject.grossAmt;
    }, 0);
   setTotalValue((sumGross.toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})))
   }else{
    setTotalValue(0)
    setPo([])
  }

}
}

const onCheckBoxEvent = (item, target) => {
  if (target) {
      setSelectedChecks(selectedChecks + 1);
      setExcelItems((prevState) => [...prevState, item]);
      console.log(excelItems);
  } else {
    setSelectedChecks(selectedChecks + 1);
    setExcelItems(
      excelItems.filter(function (obj) {
        return obj.poId !== item.poId;
      })
    );
    console.log(selectedItems);
  }
};


  function onSubmit(values) {
    console.log(values);
    values.random = Math.random()  
    values.status="HO_Approved"  
        setdefaultValues(values)    
    searchDetails(values)
  }

  const filterFields = ["poNo","supplier.supplierName","company.companyName","status","requestNo"]
  const  poSave = async (editedPo)=>{
    
    if (po) {
      if(po.poId){
        setPo(po.map((po) => po.poId === editedPo.poId ? editedPo : po))
      
      }
    }
  }

  return (
    <div className={classes.container}>
      {/* <SearchCard
        title="Purchase Order Tally Download"
        
        onHeaderClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
        bottonShow={true}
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
            <Col md={4}>
                <Form.Group key="lineNo" className={classes.formPo}>
                  <Row><Col md={4}>
                            <Form.Label htmlFor="lineNo" className={classes.formLabel}>Total Value : </Form.Label>
                            </Col><Col md={5}>
                            <Form.Control type="textarea" id="lineNo" name="lineNo" disabled defaultValue={totalValue} className={classes.formtext}
                            {...register("totalValue")}/>
                            {errors["lineNo"] && ((
                        <Form.Text className="text-danger">
                        {errors["lineNo"]['message']}
                        </Form.Text>
                        
                     ))}
                     </Col>
                        </Row>
                        </Form.Group>
                        </Col>
              < Col className="d-flex justify-content-end">
              <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                Search
              </Button>
              <Button  type="submit" name="excel" variant="secondary" className={classes.btn}>
                Tally Excel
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
        {<Table
          cols={OrderTable(showFormHandler, actions)}
          data={po}
          rows={10}
          includeCheck = {1}
          checkBoxEvent={onCheckBoxEvent}
          filterFields={filterFields}
         
        />}
      </SimpleCard> */}

      <NewTable
        cols={OrderTable(
          showFormHandler,
          actions
        )}
        data={po}
        // includeCheck = {1}
          checkBoxEvent={onCheckBoxEvent}
          filterFields={filterFields}
        striped
        rows={25}
        title="Purchase Order Tally Download"
        // showPlusCircle={true}
        // // defaultValues={defaultValues}
        // handleAddClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
        showExcelIcon={true}
        handleExcelIcon={exportExcel}


      />
    </div>
  );
}

export default POSearch;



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
