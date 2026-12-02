import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import SearchCard from "../../../UI/cards/SearchCard";
import Modal from "../../../UI/Modal/Modal";
import classes from "./orders.module.css";
import { data } from "./data";
import SimpleCard from "../../../UI/cards/SimpleCard";
import { Row, Col,Alert,Button } from "react-bootstrap";
import PurchaseRequestTable from "./ServiceRequestTable";
import ServiceRequestForm from "./ServiceRequestForm";
import Table from "../../../Components/tables/Table";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";
import ApprovalForm from './PoStatusForm/ApprovalForm'
import ViewApproved from './PoStatusForm/ViewApproved'

import Approval from '../../../pages/ApprovalPageCommon/Approval';
import CancelForm from './Cancel Po/ApprovalForm';
import { saveAs } from 'file-saver';
import PdfViewer from "../../../Components/PdfViewer";
import UploadForm from "../../../Components/RytWaysComponents/UploadForm";
import IndentApproval from "../MaterialPR/IndentApproval";
import AmendsVersionsIndent from "../MaterialPR/PurchaseItems/AmendsVersionsIndent";
import ConfirmationBox from "../../../Components/ConfirmationBox";
import Spinner from "../../../Components/loader/Spinner";
const rowWiseFields = 4;


function ApprovalServiceSearch(props) {
  const [materialPRs, setMaterialPRs] = useState([]);
  const [requestNo, setRequestNo] = useState(0);
  const [uom,setUom] = useState([{ value: "", label: "Select" }])
  const [costCenter,setCostCenter] = useState([{ value: "", label: "Select" }])
  const [budgetOptions,setBudgetOptions] = useState([{ value: "", label: "Select" }])
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState,setLoadState] =useState(Math.random());
  const [waiting, setWaiting]=useState(false);
const [pdfUrl, setPdfUrl] = useState(null); // State to hold the PDF URL
const [unitList, setUnitList] = useState([])
const [showPdfModal, setShowPdfModal] = useState(false); 
 // const [department,setDepartment] = useState([{ value: "0", label: "Select" }])
 const idsArray = localStorage.departmentIds.split(',');
  const namesArray = localStorage.departments.split(',');
  const localDept = idsArray.map((id, index) => ({
    value: id.trim(),
    label: namesArray[index].trim()
  }))
 const[departments,setDepartments] = useState([{ value: "", label: "Select" },...localDept])
 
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
    // const currentDate = new Date();
    
    // // Subtract 3 days
    // currentDate.setDate(currentDate.getDate() - 90);
    
    // // Format the date to YYYY-MM-DD
    // const year = currentDate.getFullYear();
    // const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
    // const day = String(currentDate.getDate()).padStart(2, '0');
    
    // const date =  `${year}-${month}-${day}`
    setWaiting(true);

    const fromDate = new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
    const date = fromDate;
   const user = localStorage.roleId== 1 || localStorage.roleId== 15 || localStorage.roleId== 10 || localStorage.roleId== 16 || localStorage.roleId== 19 || localStorage.roleId== 18|| localStorage.userId == 1/* || localStorage.userId == 124 */
   ? 0 :localStorage.userId 
   const statusToLoad = ["Requested","Verified"]
  
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialProds = await post(api + "/materialPr/searchService",{"random":Math.random(),"year":new Date().getFullYear(),
    "departmentIds":localStorage.departmentIds.split(","),
    "unit":localStorage.machineName,
    "userId":user,
    "fromDate":"",
    "requestType":"Service",
    "statusIn" : statusToLoad
  });
    const reqNo = await post(api + "/materialPr/loadReqNo",{"random":Math.random()});
   // const currentYear = new Date().getFullYear();
   const loadUom =await get(api + "/uomMaster/loadOptions")
    const loadCostCenter =await get(api + "/costCenter/loadOptions")
    if (response.ok) {
      setWaiting(false);
    setMaterialPRs(initialProds.length > 0 ? initialProds : []);
  //  setRequestNo(`SPR-${currentYear}-000${Number(reqNo)+1}`);
  setUom([...uom, ...loadUom]);
    setCostCenter([...costCenter, ...loadCostCenter]);
    }else{
      setWaiting(false);
    }
    }, [get, response,loadState]);

  useEffect(() => {
    loadInitialmaterialPRs();
  }, [loadInitialmaterialPRs]); // componentDidMount


  const loadInitOptions = useCallback(async () => {
    const loadCat =await post(api + "/budgetDepartmentMapping/loadOptions",{depatmentId:0,random:Math.random()})
    const loadUnit =await post(api + "/unitmaster/loadAll",{depatmentId:0,random:Math.random()})
    if(loadCat){
      setBudgetOptions([{ value: "", label: "Select" },...loadCat])
    }
    if(loadUnit){
      setUnitList(loadUnit)
    }
  }, [get, post, response,]);
  useEffect(() => {
    loadInitOptions();
  }, []); 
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
          /*   { value: "Approved", label: "Approved" },
          { value: "PO_Partially_Generated", label: "PO_Partially_Generated" },
          { value: "Closed", label: "Closed" },
          { value: "Cancelled", label: "Cancelled" },
          { value: "Rejected", label: "Rejected" },
          { value: "Draft_PR", label: "Draft_PR" }, */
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
        title: "Priority",
        type: "select",
        name: "priority",
        validationProps: "Please select Unit",
        contains: "Select",
        options: [{value:"Select",label:"Select"},
        {value:"Emergency",label:"Emergency"},
        {value:"High",label:"High"},
        {value:"Medium",label:"Medium"},
        {value:"Low",label:"Low"}],
      },
    ],
  };
  

  const saveDetails = async (pr) => {
    setWaiting(true)
    //  procMaps
    if(!pr.materialPrId){

    }
    const orderapi = pr.purchaseRequestId ? "/materialPr/update" : "/materialPr/create";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      setWaiting(false)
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
      setWaiting(false)
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
    }
  };

  // const saveApproval = async (pr) => {
  //   //  procMaps
  //   const orderapi = "/approvalHist/update";
  //   const returnObject = await post(api + orderapi, pr);
  //   console.log(returnObject);
  //   if (returnObject.retValues.status == 1) {
  //     setMaterialPRs(materialPRs.map((req)=>
  //     req.purchaseRequestId === pr.id ?
  //     {...returnObject.retValues.updatedItem} : req));
  //       dispatch(modalActions.hideModalHandler());
  //       AlertHandler(returnObject.retValues.message, "success");
  //     } else {
  //     dispatch(modalActions.hideModalHandler());
  //     AlertHandler(returnObject.retValues.message, "danger");
  //   }
  // };

  const saveApproval = async (pr) => {

    setWaiting(true)
    console.log(pr)
    //  procMaps
    // const orderapi = "/approvalHist/update";
    const orderapi = "/approvalHist/updateIndentApproval";
    const returnObject = await post(api + orderapi, pr);
    console.log("returnObject",returnObject);
    if (returnObject) {
      setWaiting(false)
      setMaterialPRs(materialPRs.map((req)=>
      req.purchaseRequestId === pr.id ?
      {...returnObject} : req))
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Approved Successfully", "success");
    
      } else {
        setWaiting(false)
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.error || "Error occurred while saving approval history", "danger");
    
    }
  };
  const saveCancel = async (pr) => {
    //  procMaps
    setWaiting(true)
    const orderapi = "/materialPr/cancel";
    pr.status = "Cancelled"
    pr.cancelledUserId = localStorage.userId
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      setWaiting(false)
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
      setWaiting(false)
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Unable to Cancel Indent", "danger");
    }
  };

  const actions = ["edit","productForm","approvalForm","viewApproved","materialForm"];

  const showFormHandler = (item, action) => () => {
    console.log("item =====>",item)
    if (action == "productForm") {
         dispatch(
            modalActions.showModalHandler({
              selectedData: { ...item },
              modalWidth: '92%',
              modalLeft: '6.5%',
              backdropOnClose:false,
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
                  department = {idsArray.map((id, index) => ({
                    value: id.trim(),
                    label: namesArray[index].trim()
                  }))}
                  budgetOptions={budgetOptions}
                  unitList={unitList}
                />
              ),
              showModal: true,
            })
          )
    }else if(action=="viewPr"){

      handleViewPdf({...item})

   /*  handleDownload(item)
     // Show the PDF modal if conditions are met
    if (showPdfModal) {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '92%',
          modalLeft: '6.5%',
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
            modalWidth: '92%',
              modalLeft: '6.5%',
              backdropOnClose:false,
            selectedForm: (
                <ServiceRequestForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={item}
                  saveFunction = {saveDetails}
                  reqNo = {requestNo}
                  uom={uom}
                  costCenter={costCenter}
                  units = {[{label:item.unit,value:item.unit}]}
                  department = {[{value:item.department,
                    label:item.reqDepartment.departmentName}]}
                    budgetOptions={budgetOptions}
                    unitList={unitList}
                />
              ),
              showModal: true,
          })
        );
      }else  if (action == "approvalForm") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '92%',
            modalLeft: '6.5%',
            selectedForm: (
              <>
              {(
                <IndentApproval
                processName = {item.reqDepartment.departmentId!=25  && item.reqDepartment.departmentId!=19 ? "Purchase Request" : "Purchase Request Stores"}
                processId = {item.purchaseRequestId}
                selected={item}
                  saveApprovalStatus={saveApproval}
                  onCancel = {() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                ></IndentApproval>
              ) }
            </>
            ),
            showModal: true,
          })
        );
      }else  if (action == "approvalFormOld") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '92%',
            modalLeft: '6.5%',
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
            modalWidth: '92%',
              modalLeft: '6.5%',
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
                hideForm={["Approved","Cancelled","Rejected","PO_Partially_Generated","PO_Generated","Closed"].includes(item.status)}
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
      }else if(action=="amend"){

        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
        modalLeft: '38%',
            selectedForm: (
              <>
                {(
                  <ConfirmationBox

                  message={`Do you want to Amend - ${item?.requestNo}`}
                  amendPr={amendPr}
                 onCancel = {() => dispatch(modalActions.hideModalHandler())}
                 selected={item}
                 
                  ></ConfirmationBox>
                ) }
              </>
            ),
            showModal: true,
          })
        );
      }else  if (action == "listAmend") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <>
                {(
                  <AmendsVersionsIndent
                    selected={item}
                    
                    onCancel = {() => dispatch(modalActions.hideModalHandler())}
                    
                  ></AmendsVersionsIndent>
                ) }
              </>
            ),
            showModal: true,
          })
        );
      }
  };


  const amendPr = async (pr) => {
    setWaiting(true)
    const userId =localStorage.getItem("userId")
    const orderapi = "/materialPr/amendPr";
    
    // pr.amendUserId = userId
    const returnObject = await post(api + orderapi, {...pr,"amendUserId":userId});

    console.log("returnobject ====>", returnObject)
    if(response.ok){

      setWaiting(false)
      setMaterialPRs((prev) => [
        ...prev.filter((matPr) => matPr.purchaseRequestId !== pr.purchaseRequestId),
        returnObject,
      ]);
      dispatch(modalActions.hideModalHandler());
        AlertHandler("Indent Amended Successfully", "success");
    }else{
      setWaiting(false)
      dispatch(modalActions.hideModalHandler());
        AlertHandler("Indent Amendment Failed To Save", "danger");
    }
  }

  /* const handleDownload = async (rowData) => {
    try {
       const orderapi = "/materialPr/prPrint";

    const returnObject = await post(api + orderapi, {...rowData});   

        // Log the entire response object for debugging
        

        if (returnObject) {
           // console.log("docReport",docReport)
         
           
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
  setWaiting(true)
  try {
    const orderapi = "/materialPr/prPrint";
    const returnObject = await post(api + orderapi, {...item,random: Math.random()});  
     

    if (returnObject) {
      setWaiting(false)
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      return url; // Return the URL to be used in the modal
    }else{

      setWaiting(false)
      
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
    values.department == "" || values.department == undefined ? values.departmentIds=[...localStorage.departmentIds.split(",")] :
    values.departmentIds=[values.department]
    values.unit == "" || values.unit == undefined ? values.unit = localStorage.machineName : values.unit = values.unit
     values.userId = localStorage.roleId== 1 || localStorage.roleId== 15 || localStorage.roleId== 16 || localStorage.roleId== 10 || localStorage.roleId== 19 || localStorage.roleId== 18 || localStorage.userId == 1/* || (localStorage.userId == 124 && values.department==25) */
    ? 0 :localStorage.userId 
    values.status==""||values.status=="Select"|| values.status==undefined ?
    values.statusIn=["Select"] : values.statusIn=[values.status]
    
    // if (values.fromDate=="" || values.fromDate==undefined){
    //   const date = new Date();
    //   const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    //   const formattedDate = firstDayOfYear.toISOString().split('T')[0];
    //   values.fromDate=formattedDate
    // }

    const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
    values.fromDate = values.fromDate ? values.fromDate : ["Requested","Verified"].includes(values.status) ? "" : fromDate
    searchDetails(values)
  }

  const searchDetails = async (values) => {
    //  procMaps
    setWaiting(true);
    if(values.clicked=="Search"){
      const orderapi =  "/materialPr/search";
      console.log(orderapi);
      const returnObject = await post(api + orderapi, values);
      console.log(returnObject);
      if(returnObject.length>0){
        setWaiting(false);
        setMaterialPRs(returnObject);
       }else{
        setWaiting(false);
        setMaterialPRs([])
      }
    }else if(values.clicked=="excel"){
      setWaiting(true);
      const orderapi = `/materialPr/excelReport`;
        console.log(orderapi)
        const returnObject = await post(api + orderapi,values);
        if (returnObject) {
          setWaiting(false);
       
          const blob = await response.blob();
          const now = new Date();
          const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;
    
          // Generate the file name with the date
          const fileName = `Purchase_Indent_${formattedDate}.xlsx`;
          console.log("genereatedfile",fileName)
           saveAs(blob, fileName)
       
      }else{
        setWaiting(false);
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

  return (
    <div className={classes.container}>
      {waiting && <Spinner />}
      <SearchCard
        title="Service Purchase Request Search"
        buttonName="New Service PR"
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
        
      </SimpleCard>
    </div>
  );
}

export default ApprovalServiceSearch;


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
