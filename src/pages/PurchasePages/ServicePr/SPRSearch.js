import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import SearchCard from "../../../UI/cards/SearchCard";
import Modal from "../../../UI/Modal/Modal";
import classes from "./orders.module.css";
import { data } from "./data";
import SimpleCard from "../../../UI/cards/SimpleCard";
import { Row, Col,Alert,Button } from "react-bootstrap";
import PurchaseRequestTable from "./SPRTable";
import ServiceRequestForm from "./ServiceRequestForm";
import Table from "../../../Components/tables/Table";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";
import ApprovalForm from './PoStatusForm/ApprovalForm'
import ViewApproved from './PoStatusForm/ViewApproved'
import {

  UploadForm
  } from '../../../Components/CommonImports/CommonImports'
import Approval from '../../../pages/ApprovalPageCommon/Approval';
import CancelForm from './Cancel Po/ApprovalForm';
import { saveAs } from 'file-saver';
import PdfViewer from "../../../Components/PdfViewer";
import Spinner from "../../../Components/loader/Spinner";
import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 4;


function ServiceRequestSearch(props) {
  const [materialPRs, setMaterialPRs] = useState([]);
  const [userOptions, setUserOptions] = useState([{ value: "", label: "Select" }])
  const [requestNo, setRequestNo] = useState(0);
  const [uom,setUom] = useState([{ value: "", label: "Select" }])
  const [costCenter,setCostCenter] = useState([{ value: "", label: "Select" }])
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState,setLoadState] =useState(Math.random());
 // const [department,setDepartment] = useState([{ value: "0", label: "Select" }])
 const idsArray = localStorage.departmentIds.split(',');
  const namesArray = localStorage.departments.split(',');
  const [pdfUrl, setPdfUrl] = useState(null); // State to hold the PDF URL
  const [showPdfModal, setShowPdfModal] = useState(false); 
       const [defaultValues, setdefaultValues] = useState(null);

  
  const localDept = idsArray.map((id, index) => ({
    value: id.trim(),
    label: namesArray[index].trim()
  }))
 const[departments,setDepartments] = useState([{ value: "", label: "Select" },...localDept])
 const [waiting, setWaiting]=useState(false);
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
  const loadInitialmaterialPRs = useCallback(async () => {
    setWaiting(true)
    const currentDate = new Date();
    
    // Subtract 3 days
    currentDate.setDate(currentDate.getDate() - 90);
    
    // Format the date to YYYY-MM-DD
    // const year = currentDate.getFullYear();
    // const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
    // const day = String(currentDate.getDate()).padStart(2, '0');
    
    // const date =  `${year}-${month}-${day}`
    const date = new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
   const user = 0 
   const statusToLoad = ["Select"]
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialProds = await post(api + "/materialPr/searchService",{"random":Math.random(),"year":new Date().getFullYear(),
    "departmentIds":[],
    "unit":localStorage.machineName,
    "userId":user,
    "fromDate":date,
    "requestType":"Service",
    "statusIn" : ["Select"]
  });
    const reqNo = await post(api + "/materialPr/loadReqNo",{"random":Math.random()});
   // const currentYear = new Date().getFullYear();
   const loadUom =await get(api + "/uomMaster/loadOptions")
    const loadCostCenter =await get(api + "/costCenter/loadOptions")
    const loadedCreatedBy = await get(api + "/users/loadOptions");
    if(loadedCreatedBy){
 setUserOptions(loadedCreatedBy)
    }
    
    if (response.ok){
      setWaiting(false)
      setMaterialPRs(initialProds.length > 0 ? initialProds : []);
  //  setRequestNo(`SPR-${currentYear}-000${Number(reqNo)+1}`);
  setUom([...uom, ...loadUom]);
    setCostCenter([...costCenter, ...loadCostCenter]);
    }else{
      setWaiting(false)
    } 
    
    }, [get, response,loadState]);

  useEffect(() => {
    loadInitialmaterialPRs();
  }, [loadInitialmaterialPRs]); // componentDidMount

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
        title: "Department",
        type: "select",
        name: "department",
        contains: "Select",
        options: departments
      },
      {
        title: "PR Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Requested", label: "Requested" },
          { value: "Verified", label: "Verified" },
            { value: "Approved", label: "Approved" },
          { value: "PO_Partially_Generated", label: "PO_Partially_Generated" },
          { value: "Closed", label: "Closed" },
          { value: "Cancelled", label: "Cancelled" },
          { value: "Rejected", label: "Rejected" },
        ],
      },{
        title: "Unit",
        type: "select",
        name: "unit",
        contains: "Select",
        options: [{value:"",label:"Select"},...localStorage.machineName.split(',').map((item) => {
          return {
            value: item,
            label: item,
          };
        })],
      },{
        title: "Created By",
        type: "searchSingleSelect",
        name: "userId",
        contains: "searchSingleSelect",
        options: userOptions,
      }
    ],
  };
  

  const saveDetails = async (pr) => {
    //  procMaps
    if(!pr.materialPrId){

    }
    const orderapi = pr.purchaseRequestId ? "/materialPr/update" : "/materialPr/create";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      if (pr.purchaseRequestId) {
        setMaterialPRs(
          materialPRs.map((odr) =>
            odr.purchaseRequestId === returnObject.retValues.materialPR.purchaseRequestId
              ? returnObject.retValues.materialPR
              : odr
          )
        );
        dispatch(modalActions.hideModalHandler());
        loadInitialmaterialPRs();
        AlertHandler(returnObject.retValues.message, "success");
      } else if (returnObject.retValues.materialPR.purchaseRequestId > 0) {
        setMaterialPRs([returnObject.retValues.materialPR, ...materialPRs]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
    }
  };

  const saveApproval = async (pr) => {
    //  procMaps
    const orderapi = "/approvalHist/update";
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      setMaterialPRs(materialPRs.map((req)=>
      req.purchaseRequestId === pr.id ?
      {...returnObject.retValues.updatedItem} : req));
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "success");
      } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
    }
  };

  const saveCancel = async (pr) => {
    //  procMaps
    const orderapi = "/materialPr/cancel";
    pr.status = "Cancelled"
    pr.cancelledUserId = localStorage.userId
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      if (pr.purchaseRequestId) {
        setMaterialPRs(
          materialPRs.map((matPr) =>
          matPr.purchaseRequestId === pr.purchaseRequestId ? returnObject.retValues.pr : matPr
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Indent Cancelled Successfully", "success");
      } 
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Unable to Cancel Indent", "danger");
    }
  };

  const actions = ["edit","productForm","approvalForm","viewApproved","materialForm"];

  const showFormHandler = (item, action) => () => {
    if (action == "productForm") {
         dispatch(
            modalActions.showModalHandler({
              selectedData: { ...item },
              selectedForm: (
                <ServiceRequestForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={selectedData}
                  saveFunction = {saveDetails}
                  reqNo = {requestNo}
                  uom={uom}
                  costCenter={costCenter}
                  units = {localStorage.machineName.split(',').map((mN) => {
                    return {
                      value: mN,
                      label: mN,
                    };
                  })}
                />
              ),
              showModal: true,
            })
          )
    }else if(action=="viewPr"){
      handleViewPdf({...item})
     /*  handleDownload(item)// Show the PDF modal if conditions are met
      if (showPdfModal) {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
           
            selectedForm: (
              <PdfViewer pdfUrl={pdfUrl} />
            ),
            showModal: true,
          })
        );
      } */
    }else if (action === "edit") {
        console.log({...item})
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
                <ServiceRequestForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={item}
                  saveFunction = {saveDetails}
                  reqNo = {requestNo}
                  uom={uom}
                  costCenter={costCenter}
                  units = {[{label:item.unit,value:item.unit}]}
                />
              ),
              showModal: true,
          })
        );
      }else  if (action == "approvalForm") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
              <>
              {(
                <Approval
                processName = {item.reqDepartment.departmentId!=25  && item.reqDepartment.departmentId!=19 ? "Purchase Request" : "Purchase Request Stores"}
                processId = {item.purchaseRequestId}
                approvalForm = { <ApprovalForm
                  selected={item}
                  saveApprovalStatus={saveApproval}
                  onCancel = {() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                ></ApprovalForm>}
                  selected={item}
                  saveApprovalStatus={saveApproval}
                  onCancel = {() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                ></Approval>
              ) }
            </>
            ),
            showModal: true,
          })
        );
      }else  if (action == "viewApproved") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
              <>
              <ViewApproved
                  processName = "Purchase Request"
                  processId = {item.purchaseRequestId}
                    selected={item}
                    saveFunction={saveApproval}
                    onCancel = {() => dispatch(modalActions.hideModalHandler())}
                    loadState={loadState}
                  ></ViewApproved>
            </>
            ),
            showModal: true,
          })
        );
      }else if (action === "upload") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
          
            selectedForm: (
              <UploadForm
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
               // itemStatus = {item.status}
                entryType={"PurchaseRequest"}
                hideForm={true}
                entryId={item.purchaseRequestId}
              />
            ),
            showModal: true,
          })
        );
       }else  if (action == "cancelForm") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
        modalLeft: '38%',
            selectedForm: (
              <>
                {(
                  <CancelForm
                    selected={item}
                    saveFunction={saveCancel}
                    onCancel = {() => dispatch(modalActions.hideModalHandler())}
                    loadState={loadState}
                  ></CancelForm>
                ) }
              </>
            ),
            showModal: true,
          })
        );
      }
  };
/* 
  const handleDownload = async (rowData) => {
    try {
       const orderapi = "/materialPr/prPrint";

    const returnObject = await post(api + orderapi, {...rowData});   

        // Log the entire response object for debugging
        

        if (returnObject) {
          const blob = await response.blob();
          const url = window.URL.createObjectURL(blob);
    
          // Save the URL in state and open the modal
          setPdfUrl(url);
          setShowPdfModal(true);
        } else {
          console.error("Failed to fetch the PDF. Status:", response.status);
        }
    } catch (error) {
        console.error('Error during download:', error);
    }
}; */


const handleDownload = async (item) => {
  try {
    const orderApi = "/materialPr/prPrint";
    const returnObject = await post(api + orderApi, {...item});   

    if (returnObject) {
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      return url; // Return the URL to be used in the modal
    }
  } catch (error) {
    console.error("Error downloading PDF:", error);
    throw error; // Rethrow the error for further handling
  }
};

const handleViewPdf = async (item) => {
  try {
    // Fetch the PDF URL
    const pdfUrl = await handleDownload({ ...item });

    // Dispatch the modal with the fetched PDF URL
    dispatch(
      modalActions.showModalHandler({
        selectedData: { ...item },
        modalWidth: "92%",
        modalLeft: "6.5%",
        selectedForm: <PdfViewer pdfUrl={pdfUrl} />,
        showModal: true,
      })
    );
  } catch (error) {
    alert("Failed to load the PDF. Please try again."); // Notify the user about the failure
  }
};

  function onSubmit(values) {
    console.log(values);
    values.requestType="Service"
    values.random = Math.random()
    values.departmentIds = values.department == "Select" ? [] : [values.department]
    values.unit == "" || values.unit == undefined ? values.unit = localStorage.machineName : values.unit = values.unit
     values.userId = values?.userId || 0 
    // if (values.fromDate=="" || values.fromDate==undefined){
    //   const date = new Date();
    //   const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    //   const formattedDate = firstDayOfYear.toISOString().split('T')[0];
    //   values.fromDate=formattedDate
    // }
    const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
    values.fromDate = fromDate
    values.status==""||values.status=="Select"|| values.status==undefined ?
    values.statusIn=["Select"] : values.statusIn=[values.status]
    setdefaultValues(values)
    searchDetails(values)
  }

  const searchDetails = async (values) => {
    //  procMaps
    setWaiting(true)
     if(values.clicked=="excel"){
      const orderapi = `/materialPr/excelReport`;
        console.log(orderapi)
        const returnObject = await post(api + orderapi,values);
        if (returnObject) {
          setWaiting(false)
       
          const blob = await response.blob();
          const now = new Date();
          const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;
    
          // Generate the file name with the date
          const fileName = `Purchase_Indent_${formattedDate}.xlsx`;
          console.log("genereatedfile",fileName)
           saveAs(blob, fileName)
       
      }else{
        setWaiting(false)
      }
  }else{
    const orderapi =  "/materialPr/search";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setWaiting(false)
      setMaterialPRs(returnObject);
     }else{
      setWaiting(false)
      setMaterialPRs([])
    }
  }
}

  const filterFields = [
    "requestNo","user.userName","requestDate","purpose"
  ];

  const[defValues,setDefValues]=useState({})
  const onCancel =()=> {
    console.log(23);
    setDefValues({"status":"Select","department":"Select","toDate":"","fromDate":""})
    loadInitialmaterialPRs()
  }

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

  return (
    <div className={classes.container}>
      {waiting && <Spinner />}
      {/* <SearchCard
        title="Service Purchase Request Search"
        buttonName=""
        onHeaderClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={onCancel}
          defaultValues={defValues}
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
        
          <Table
          filterFields={filterFields}
            cols={PurchaseRequestTable(showFormHandler, actions,localStorage.departmentId)}
            data={materialPRs}
            rows={10}
            striped
          />
        
      </SimpleCard> */}


      <NewTable
        cols={PurchaseRequestTable(
          showFormHandler,
          actions,localStorage.departmentId
        )}
        data={materialPRs}
        striped
        rows={25}
        title="Service Purchase Request Search"
        // showPlusCircle={true}
        handleAddClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={onCancel}
        defaultValues={defValues}
        buttonName="Search"
        showExcelIcon={true}
        handleExcelIcon={exportExcel}


      />
    </div>
  );
}

export default ServiceRequestSearch;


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
