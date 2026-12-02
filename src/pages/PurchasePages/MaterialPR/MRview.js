import React, { useState, useEffect, useCallback } from "react";
import {

  Col,SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,UploadForm
    } from '../../../Components/CommonImports/CommonImports'
  
import PurchaseRequestTable from "./MRViewTable";
import PurchaseRequestForm from "./MaterialRequestForm";
import ApprovalForm from './PoStatusForm/ApprovalForm'
import CancelForm from './Cancel Po/ApprovalForm';
import ViewApproved from './PoStatusForm/ViewApproved'
import Approval from '../../../pages/ApprovalPageCommon/Approval';
import { saveAs } from 'file-saver';
import PdfViewer from "../../../Components/PdfViewer";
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
  //const [department,setDepartment] = useState([{ value: "0", label: "Select" }])
  const idsArray = localStorage.departmentIds.split(',');
  const namesArray = localStorage.departments.split(',');
       const [defaultValues, setdefaultValues] = useState(null);
  const localDept = idsArray.map((id, index) => ({
    value: id.trim(),
    label: namesArray[index].trim()
  }))
 const[departments,setDepartments] = useState([{ value: "", label: "Select" },...localDept])
 const [userOptions, setUserOptions] = useState([{ value: "", label: "Select" }])
 const [pdfUrl, setPdfUrl] = useState(null); // State to hold the PDF URL
  const [showPdfModal, setShowPdfModal] = useState(false); 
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
    // const currentDate = new Date();
    
    // // Subtract 3 days
    // currentDate.setDate(currentDate.getDate() - 90);
    
    // // Format the date to YYYY-MM-DD
    // const year = currentDate.getFullYear();
    // const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
    // const day = String(currentDate.getDate()).padStart(2, '0');
    
    // const date =  `${year}-${month}-${day}`
    const date = new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
   const user = 0 
   const statusToLoad = "Select"
   const initialProds = await post(api + "/materialPr/search",{"random":Math.random(),"year":new Date().getFullYear(),
    "departmentIds":[],
    "unit":localStorage.machineName,
    "userId":user,
    "fromDate":date,
    "requestType":"Raw_Materials",
    "statusIn" : [statusToLoad]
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
   
    const loadedCreatedBy = await get(api + "/users/loadOptions");
    if(loadedCreatedBy){
 setUserOptions(loadedCreatedBy)
    }
    
 
    if (response.ok) {
    setWaiting(false)
      setMaterialPRs(initialProds);
   //   setRequestNo(`PR-${currentYear}-000${Number(reqNo)+1}`);
   setMatcategory([...matcategory, ...loadCat]);
   setCostCenter([...loadCostCenter]);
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
    const orderapi = pr.purchaseRequestId>0 ? "/materialPr/update" : "/materialPr/create";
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

    console.log(pr)
    //  procMaps
    const orderapi = "/approvalHist/update";
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      setMaterialPRs(materialPRs.map((req)=>
      req.purchaseRequestId === pr.id ?
      {...returnObject.retValues.updatedItem} : req))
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
              modalWidth: '72%',
              modalLeft: '16%',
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
            selectedForm: (
                <PurchaseRequestForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={item}
                  saveFunction = {saveDetails}
                  matcategory={matcategory}
                  costCenter={costCenter}
                  units = {[{label:item.unit,value:item.unit}]}
                 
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
            selectedForm: (
                <>
                  {(
                    <Approval
                    processName = {item.reqDepartment.departmentId!=25 && item.reqDepartment.departmentId!=19 ? "Purchase Request" : "Purchase Request Stores"}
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
            modalWidth: "92%",
          modalLeft: "6.5%",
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
                hideForm={true}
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
       /*  handleDownload(item)
        // Show the PDF modal if conditions are met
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
      } 
  };

  /* const handleDownload = async (rowData) => {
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
};
 */

const handleDownload = async (item) => {
  try {
    const orderapi = "/materialPr/prPrint";

    const returnObject = await post(api + orderapi, {...item});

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
    console.log(values)
    values.status==""||values.status=="Select"|| values.status==undefined ?
    values.statusIn=["Select"] : values.statusIn=[values.status]
    values.random = Math.random()
    values.requestType="Raw_Materials"
    values.department == "Select" || values.department == ""? 
    values.departmentIds = []:
    values.departmentIds =[values.department] 
    values.unit == "" || values.unit == undefined ? values.unit = localStorage.machineName : values.unit = values.unit
    values.userId = values?.userId || 0 
    console.log("satus  =====>",values.status)
    /* values.status=="Select" || values.status =="" || values.select==undefined ? 
    values.statusIn=["Select"] : values.statusIn = [values.status] */
    console.log("statusIn  =====>",values.statusIn)
  
//     if (values.fromDate=="" || values.fromDate==undefined){
//       const date = new Date();
// const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
// const formattedDate = firstDayOfYear.toISOString().split('T')[0];
// values.fromDate=formattedDate
//     }
const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
    values.fromDate = fromDate
    console.log(values)
    setdefaultValues(values)
    searchDetails(values)
  }

  const searchDetails = async (values) => {
    //  procMaps
    setWaiting(true)
    console.log(values);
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
 //   values.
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
        title="Material Purchase Request Search"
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
        title="Material Purchase Request Search"
        // showPlusCircle={true}
        // handleAddClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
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
