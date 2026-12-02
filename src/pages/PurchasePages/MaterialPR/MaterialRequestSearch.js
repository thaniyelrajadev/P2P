import React, { useState, useEffect, useCallback } from "react";
import {

  Col,SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
    } from '../../../Components/CommonImports/CommonImports'
  
import PurchaseRequestTable from "./MaterialRequestTable";
import PurchaseRequestForm from "./MaterialRequestForm";
import ApprovalForm from './PoStatusForm/ApprovalForm'
import CancelForm from './Cancel Po/ApprovalForm';
import ViewApproved from './PoStatusForm/ViewApproved'
import Approval from '../../../pages/ApprovalPageCommon/Approval';
import { saveAs } from 'file-saver';
import PdfViewer from "../../../Components/PdfViewer";
import UploadForm from "../../../Components/RytWaysComponents/UploadForm";
import ViewGrn from "./ViewGrn";
import IndentApproval from "./IndentApproval";
import ConfirmationBox from "../../../Components/ConfirmationBox";
import AmendsVersionsIndent from "./PurchaseItems/AmendsVersionsIndent";
import Spinner from "../../../Components/loader/Spinner";

import NewTable from "../../../Components/NewTable/NewTable";

const rowWiseFields = 4;


function MaterialRequestSearch(props) {
  const [materialPRs, setMaterialPRs] = useState([]);
  const [requestNo, setRequestNo] = useState(0);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState,setLoadState] =useState(Math.random());
  const [matcategory,setMatcategory] = useState([{ value: "", label: "Select" }])
  const [costCenter,setCostCenter] = useState([{ value: "", label: "Select" }])
  const [budgetOptions,setBudgetOptions] = useState([{ value: "", label: "Select" }])
  const [unitList, setUnitList] = useState([])
  const [userOptions, setUserOptions] = useState([{ value: "", label: "Select" }])
  //const [department,setDepartment] = useState([{ value: "0", label: "Select" }])
  const [pdfUrl, setPdfUrl] = useState(null); // State to hold the PDF URL
  const [showPdfModal, setShowPdfModal] = useState(false); 
  const [waiting, setWaiting]=useState(false);
  const activityId = useSelector((state) => state.sideBar.activityId);

  const idsArray = localStorage.departmentIds.split(',');
  const namesArray = localStorage.departments.split(',');
  const localDept = idsArray.map((id, index) => ({
    value: id.trim(),
    label: namesArray[index].trim()
  }))
 const[departments,setDepartments] = useState([{ value: "", label: "Select" },...localDept]);
 const [totalAmount, setTotalAmount]=useState(0);
      const [defaultValues, setdefaultValues] = useState(null);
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
  const loadInitOptions = useCallback(async () => {
    const loadCat =await post(api + "/budgetDepartmentMapping/loadOptions",{depatmentId:0,random:Math.random()})
    const loadUnit =await post(api + "/unitmaster/loadAll",{depatmentId:0,random:Math.random()})
    const loadedCreatedBy = await get(api + "/users/loadOptions");
    if(loadedCreatedBy){
 setUserOptions(loadedCreatedBy)
    }
   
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


  const loadInitialmaterialPRs = useCallback(async () => {
    setWaiting(true);
    const currentDate = new Date();
    
    // Subtract 3 days
    currentDate.setDate(currentDate.getDate() - 90);
    
    // Format the date to YYYY-MM-DD
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
    const day = String(currentDate.getDate()).padStart(2, '0');
    
    const date =  `${year}-${month}-${day}`

    const loaginRoleId = Number(localStorage.getItem("roleId")) || 0;


   const user = [163].includes(activityId)
   ? 0 : [1].includes(loaginRoleId) ? 0 : localStorage.userId 
   const statusToLoad = ["Requested","Verified","Draft_PR"]
 /*  const statusToLoad = 
    (localStorage.roleId === "15" || 
     localStorage.roleId === "19" || 
     localStorage.roleId === "18" || 
     localStorage.roleId === "10")
        ? ["Requested"] 
        : (localStorage.roleId === "16") 
            ? ["Verified"] 
            : ["Requested", "Verified", "Draft_PR"]; */
            const fromDatePrev = new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
            

    const initialProds = await post(api + "/materialPr/search",{"random":Math.random(),"year":new Date().getFullYear(),
    "departmentIds":localStorage.departmentIds.split(","),
    "unit":localStorage.machineName,
    "userId":user,
    "fromDate":date,
    "requestType":"Raw_Materials",
    "statusIn" : statusToLoad,
    "fromDate" : ""
  });
   console.log({"random":Math.random(),"year":new Date().getFullYear(),
   "departmentIds":localStorage.departmentIds.split(","),
   "unit":localStorage.machineName,
   "userId":user,
   "fromDate":date,
   "requestType":"Raw_Materials",
   "statusIn" : statusToLoad
 })
  //  const reqNo = await post(api + "/materialPr/loadReqNo",{"random":Math.random()});
    const currentYear = new Date().getFullYear();
    
    const loadCat =await get(api + "/materialCategory/loadOptions")
    const loadCostCenter =await get(api + "/costCenter/loadOptions")
   
 
    if(initialProds.length>0){
      setMaterialPRs(initialProds);
    }else{
      setMaterialPRs([])
    }
    if (response.ok) {
      setWaiting(false);
    
      
   //   setRequestNo(`PR-${currentYear}-000${Number(reqNo)+1}`);
   setMatcategory([...matcategory, ...loadCat]);
   setCostCenter([...loadCostCenter]);
    }else{
      setWaiting(false);
    }
    }, [get, response,loadState, activityId]);
    
  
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
        options: departments,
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
          { value: "Draft_PR", label: "Draft_PR" },
          
          
        ],
      }, {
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
      /* {
        title: "Created By",
        type: "searchSingleSelect",
        name: "userId",
        contains: "searchSingleSelect",
        options: userOptions,
      } */
    ],
  };

  const saveDetails = async (pr) => {
    //  procMaps
    setWaiting(true)
    if(!pr.materialPrId){

    }
    const orderapi = pr.purchaseRequestId>0 ? "/materialPr/update" : "/materialPr/create";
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

  //   console.log(pr)
  //   //  procMaps
  //   // const orderapi = "/approvalHist/update";
  //   const orderapi = "/approvalHist/updateIndentApproval";
  //   const returnObject = await post(api + orderapi, pr);
  //   console.log("returnObject",returnObject);
  //   if (returnObject.status == 500) {
  //     dispatch(modalActions.hideModalHandler());
  //     AlertHandler("Failed To Save, May be Insufficient Budget", "danger");
  //   }else if (returnObject?.status == 1 || returnObject?.retValues?.status == 1) {
  //     setMaterialPRs(materialPRs.map((req)=>
  //     req.purchaseRequestId === pr.id ?
  //     {...returnObject.retValues.updatedItem} : req))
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
    const userId =localStorage.getItem("userId")
    const orderapi = "/materialPr/cancel";
    // pr.status = "Cancelled"
    // pr.cancelledUserId = userId
    const returnObject = await post(api + orderapi, {...pr,status:"Cancelled",cancelledUserId : userId  });
    console.log("returnObject ==>", returnObject);
     if (returnObject?.status == 500) {
      setWaiting(false)
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Unable to Cancel Indent", "danger");

     }else if (returnObject?.retValues?.status == 1) {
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
  const amendPr = async (pr) => {
    setWaiting(true)
    const userId =localStorage.getItem("userId")
    const orderapi = "/materialPr/amendPr";
    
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

  const updateIndentGross =async(totalItemAmount)=>{
console.log("totalItemamount",totalItemAmount)
    setTotalAmount(totalItemAmount)
  }
  
  const onCanceled = async (pr) => {
   
    dispatch(modalActions.hideModalHandler());
    
  }
  const actions = ["edit","productForm","approvalForm","viewApproved","materialForm","viewGrn"];

  const showFormHandler = (item, action) => () => {
    if (action == "productForm") {
         dispatch(
            modalActions.showModalHandler({
              selectedData: { ...item },
              modalWidth: '92%',
              modalLeft: '6.5%',
              backdropOnClose:false,
              selectedForm: (
                <PurchaseRequestForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={selectedData}
                  saveFunction = {saveDetails}
                  reqNo = {requestNo}
                  matcategory={matcategory}
                  costCenter={costCenter}
                  units = {localStorage.machineName.split(',').map((mN) => {
                    return {
                      value: mN,
                      label: mN,
                    };
                  })}
                  unitList={unitList}
                  department = {idsArray.map((id, index) => ({
                    value: id.trim(),
                    label: namesArray[index].trim()
                  }))}
                  budgetOptions={budgetOptions}
                />
              ),
              showModal: true,
            })
          )
    }else if (action === "edit") {
        console.log({...item})
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '92%',
              modalLeft: '6.5%',
              backdropOnClose:false,
            selectedForm: (
                <PurchaseRequestForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={item}
                  saveFunction = {saveDetails}
                  matcategory={matcategory}
                  costCenter={costCenter}
                  unitList={unitList}
                  units = {[{label:item.unit,value:item.unit}]}
                  /* department = {[{value:item.department,
                    label:item.reqDepartment.departmentName}]
               } */

               department = {idsArray.map((id, index) => ({
                value: id.trim(),
                label: namesArray[index].trim()
              }))}
                  budgetOptions={budgetOptions}
                 />
              ),
              showModal: true,
          })
        );
      }else  if (action == "approvalForm") {
        console.log("item",item)
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '92%',
              modalLeft: '6.5%',
            selectedForm: (
                <>
                  {(
                    <IndentApproval
                    processName = {item.reqDepartment.departmentId!=25 && item.reqDepartment.departmentId!=19 ? "Purchase Request" : "Purchase Request Stores"}
                    processId = {item.purchaseRequestId}
                    key={totalAmount} // ?? force re-render
                    totalAmount={totalAmount}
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
      }else  if (action == "IndentapprovalForm") {
        console.log("item",item)
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '92%',
              modalLeft: '6.5%',
            selectedForm: (
                <>
                  {(
                    <Approval
                    processName = {item.reqDepartment.departmentId!=25 && item.reqDepartment.departmentId!=19 ? "Purchase Request" : "Purchase Request Stores"}
                    processId = {item.purchaseRequestId}
                    key={totalAmount} // ?? force re-render
                    totalAmount={totalAmount}
                    approvalForm = { <ApprovalForm
                      selected={item}
                      saveApprovalStatus={saveApproval}
                      onCancel = {() => dispatch(modalActions.hideModalHandler())}
                      loadState={loadState}
                      updateIndentGross={updateIndentGross}
                      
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
                {(
                  <ViewApproved
                  processName = "Purchase Request"
                  processId = {item.purchaseRequestId}
                    selected={item}
                    saveFunction={saveApproval}
                    onCancel = {() => dispatch(modalActions.hideModalHandler())}
                    loadState={loadState}
                  ></ViewApproved>
                ) }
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
                // hideForm={["Approved","Cancelled","Rejected","PO_Partially_Generated","PO_Generated","Closed"].includes(item.status)}
                hideForm={!["Requested"].includes(item.status)}
               entryType={"PurchaseRequest"}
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
      }else if(action=="viewPr"){
        handleViewPdf({...item})
        // Show the PDF modal if conditions are met
   /*  if (showPdfModal) {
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
                 onCancel = {onCanceled}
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
                    handleViewPdf={handleViewPdf}
                  ></AmendsVersionsIndent>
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
          return url
          // Save the URL in state and open the modal
       //   setPdfUrl(url);
        //  setShowPdfModal(true);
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
    console.log(values)
    const user = [165,163].includes(activityId)
   ? 0 :localStorage.userId 
    values.status==""||values.status=="Select"|| values.status==undefined ?
    values.statusIn=["Select"] : values.statusIn=[values.status]
    console.log("sttus =========>",values.statusIn)
    values.random = Math.random()
    values.requestType="Raw_Materials"
    values.department == "" || values.department == undefined ? 
    values.departmentIds=[...localStorage.departmentIds.split(",")] :
    values.departmentIds=[values.department]
    values.unit == "" || values.unit == undefined ? values.unit = localStorage.machineName : values.unit = values.unit
    values.userId = user
//     if (values.fromDate=="" || values.fromDate==undefined){
//       const date = new Date();
// const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
// const formattedDate = firstDayOfYear.toISOString().split('T')[0];
// values.fromDate=formattedDate
//     }

const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
    values.fromDate = values.fromDate ? values.fromDate : ["Requested","Verified","Draft_PR"].includes(values.status) ? "" : fromDate
    searchDetails(values)
    setdefaultValues(values)
  }

  const searchDetails = async (values) => {
    //  procMaps
    setWaiting(true);
    console.log("called======",values);
    if(values.clicked=="excel"){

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
           saveAs(blob, fileName);
            setWaiting(false);
       
      }else{
        setWaiting(false);
      }
    }else{
      const orderapi =  "/materialPr/search";
      console.log(orderapi);

      const loaginRoleId = Number(localStorage.getItem("roleId")) || 0;

      const user = [163].includes(activityId)
   ? 0 : [1].includes(loaginRoleId) ? 0 : localStorage.userId 
   
      const returnObject = await post(api + orderapi, {...values,"userId":user});
   //   values.
      console.log(returnObject);
      if(returnObject.length>0){
        setWaiting(false);
        setMaterialPRs(returnObject);
        setDefValues(values)
       }else{
        setWaiting(false);
        setMaterialPRs([]);
        setDefValues(values)
      }
    }
  //   }
  //   else if(values.clicked=="excel"){
  //     const orderapi = `/materialPr/excelReport`;
  //       console.log(orderapi)
  //       const returnObject = await post(api + orderapi,values);
  //       if (returnObject) {
        
  //         setWaiting(false);
  //         const blob = await response.blob();
  //         const now = new Date();
  //         const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;
    
  //         // Generate the file name with the date
  //         const fileName = `Purchase_Indent_${formattedDate}.xlsx`;
  //         console.log("genereatedfile",fileName)
  //          saveAs(blob, fileName)
       
  //     }else{
  //       setWaiting(false);
  //     }
  // }
}

  // const filterFields = [
  //   "requestNo","user.userName","requestDate","purpose"
  // ];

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
        title="Material Purchase Request Search"
        buttonName="New PR"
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
          actions,activityId
        )}
        data={materialPRs}
        striped
        rows={25}
        title="Material Purchase Request Search"
        showPlusCircle={[165].includes(activityId) ? true : false}
        handleAddClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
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

export default MaterialRequestSearch;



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
