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
import PrItemAmendTable from "./PrItemAmendTable";
import ConfirmationBudgetBox from "../../../Components/ConfirmationBudgetBox";
import NewTable from '../../../Components/NewTable/NewTable'
import { generateToken } from "../../../Components/GenerateToken";

const rowWiseFields = 4;


function PrItemAmendSearch(props) {
    const [requests, setRequests] = useState([]);
    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [defaultValues,setDefaultValues]=useState({unit:"",costCenter:"0"})

    const idsArray = localStorage.departmentIds.split(',');
  const namesArray = localStorage.departments.split(',');
  const localDept = idsArray.map((id, index) => ({
    value: id.trim(),
    label: namesArray[index].trim()
  }))

    const [department,setDepartment] = useState([{ value: "", label: "Select" },...localDept]);
    const [units,setUnits] = useState([])
    const [costCenter,setCostCenter] = useState([])
    const [waiting, setWaiting]=useState(false);
    
    const [prevWatchValues, setPrevWatchValues] = useState([]);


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

  

 const loadInitialRequests = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS

    const loginedUserId = localStorage.getItem("userId")
 
    // const loadeddepts = await get(api+"/department/loadOptions");
    // const loadedunits = await get(api+"/unitmaster/loadOptions");
    const loadedunits = await post(api+"/users/loadUnitUsersOptions",{userId:loginedUserId});
    const loadedCosts = await get(api+"/costCenter/loadOptions");
   
  
    // const fromDatePrev = new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
    const initialProds = await post(api + "/matrialPrItems/searchPrItemsAmends", {
        fromDate:"",
        toDate:"",
      department:"0",
      "departmentIds":localStorage.departmentIds.split(","),
      unit:'',
      costCenter:"0",
      statusIn:["Approved","PO_Partially_Generated"],
      userId:loginedUserId,
    //   requestType: "Raw_Materials",
      amendPriceGreaterThanZero:true,
      random:Math.random()
    });

    console.log("initialProds", initialProds)
    if (response.ok) {
   
    // setDepartment([...department,...loadeddepts])
    setUnits([{value:"Select",label:"Select"},...loadedunits])
    setCostCenter([{value:"Select",label:"Select"},...loadedCosts])
 
    const newLoadedProds = initialProds.map((intialProd)=>(Number(intialProd.purchaseRequestId)>0
    ? {...intialProd,
     remainingQty:intialProd.materialQty-intialProd.poQty,
     oldPoQty:intialProd.poQty
     } : 
     {...intialProd}))
     setRequests(newLoadedProds)
    }else{
      AlertHandler(initialProds.error || "Error cannot load", "danger")
    }
  }, [post, get, response]);

  useEffect(() => {
    loadInitialRequests();
  }, [loadInitialRequests]); // componentDidMount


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
        type: "searchSingleSelect",
        name: "department",
        contains: "searchSingleSelect",
        options: department,
      },{
        title: "Unit",
        type: "select",
        name: "unit",
        contains: "Select",
        options: units,
      },{
        title: "Cost Center",
        type: "select",
        name: "costCenter",
        contains: "Select",
        options: costCenter,
      },{
        title: "Priority",
        type: "select",
        name: "priority",
        validationProps: "Please select",
        contains: "Select",
        options: [{value:"Select",label:"Select"},
        {value:"Emergency",label:"Emergency"},
        {value:"High",label:"High"},
        {value:"Medium",label:"Medium"},
        {value:"Low",label:"Low"}],
      }
      
     
    ],
  };

  const requestAmend =  async(prItems)=>{
    setWaiting(true);
    const approvedUser = localStorage.getItem("userId")

    const updatedPayload = {"materialRequestId":prItems.materialRequestId,"purchaseRequestId":prItems.purchaseRequestId, "amendPrice":prItems.amendPrice, "approvedUserId":approvedUser, "random":generateToken()}
    const updateAmendPrice = await post(api + "/matrialPrItems/applyAmendPrice",updatedPayload);
    if(response.ok){
        setRequests(requests.filter((request)=>(request.materialRequestId != prItems.materialRequestId)))
   


      dispatch(modalActions.hideModalHandler());
     AlertHandler("Amend Saved Successfully", "success");
    }else{
       
      setWaiting(false);
      dispatch(modalActions.hideModalHandler());
     AlertHandler(updateAmendPrice.error || "Amend Failed To Save", "danger");
    }
  }

  const requestRejectAmend =  async(prItems)=>{
    setWaiting(true);
    const rejectUser = localStorage.getItem("userId")

    const updatedPayload = {"materialRequestId":prItems.materialRequestId,"purchaseRequestId":prItems.purchaseRequestId, "amendPrice":prItems.amendPrice, "rejectUserId":rejectUser, "random":generateToken()}
    const updateAmendPrice = await post(api + "/matrialPrItems/rejectAmendPrice",{...prItems, "rejectUserId":rejectUser, "random":generateToken()});


    if(response.ok){
      setWaiting(false);
    


      setRequests(requests.filter((request)=>(request.materialRequestId != prItems.materialRequestId)))
   

      dispatch(modalActions.hideModalHandler());
     AlertHandler("Rejected Successfully", "success");
    }else{
      
      setWaiting(false);
      dispatch(modalActions.hideModalHandler());
     AlertHandler("Amend Failed To Save", "danger");
    }
  }

  const actions = ["AmendPrice"];

  const showFormHandler = (item, action) => () => {
   
    if(action=="AmendPrice"){

        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
        modalLeft: '38%',
            selectedForm: (
              <>
                {(
                  <ConfirmationBudgetBox

                  message={`Do you want to Approve Price`}
                  amendPr={requestAmend}
                 onCancel = {requestRejectAmend}
                 selected={item}
                 approveButton={`Approve`}
                 cancelButton={`Reject`}
                  ></ConfirmationBudgetBox>
                ) }
              </>
            ),
            showModal: true,
          })
        );
      }else if(action=="viewPr"){
        handleViewPdf({...item})
      }
  };

  const handleDownload = async (item) => {
    console.log("item.purchae reques ", item.purchaseRequest.status, item.purchaseRequest.purchaseRequestId, )
    try {
      const orderapi = "/materialPr/prPrint";
      const returnObject = await post(api + orderapi, {...item.purchaseRequest,random: Math.random()});  
       
  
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

  const searchDetails = async (values) => {

    const loginedUserId = localStorage.getItem("userId")

    const payloadValues = {
        ...values,
        department: values.department || "0",
        departmentIds: values.department == "" || values.department == undefined ? [...localStorage.departmentIds.split(",")] : [values.department],
        unit: values.unit || "",
        costCenter: values.costCenter.toString() || "0",
        statusIn: ["Approved", "PO_Partially_Generated"],
        userId:loginedUserId,
        amendPriceGreaterThanZero: true,
        priority: values.priority || "Select"
      };

      console.log("payloadvalues ====>", payloadValues)

    if(values.clicked=="Search"){
    const orderapi =  "/matrialPrItems/searchPrItemsAmends";
    // console.log(orderapi);
    
    const returnObject = await post(api + orderapi, payloadValues);

    
  
    if(returnObject.length>0){



      const newLoadedProds = returnObject.map((intialProd)=>(Number(intialProd.purchaseRequestId)>0
      ? {...intialProd,
       remainingQty:intialProd.materialQty-intialProd.poQty,
       oldPoQty:intialProd.poQty} : 
       {...intialProd}))
    setRequests(newLoadedProds)


     }else{
      setRequests([]);
    }
  }
  }

  const validateValues = async (unit) => {
   
  }
   function validate(watchValues, errorMethods) {
     let { errors, setError, clearErrors } = errorMethods;

     if (
       watchValues.some(
         (value, index) =>
           value !== prevWatchValues[index] &&
           value !== "" &&
           value !== undefined
       )
     ) {
     //  validateValues(watchValues[0]);
       setPrevWatchValues([...watchValues]);
     }
   }
 

  const  onSubmit = async (values) => {
   
     await searchDetails(values);

    
  }


  return (
    <div className={classes.container}>
      {/* <SearchCard
        title="Material Item Amend Search"
        buttonName="New PR"
        onHeaderClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit} */}
          {/* onCancel={onCancel} */}
          {/* defaultValues={defaultValues}
          buttonName=""
          btButtons={
            <Row className="">
              <Col md={3}></Col>
            
              < Col className="d-flex justify-content-end">
              <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                Search
              </Button> */}
             {/*  <Button  type="submit" name="excel" variant="secondary" className={classes.btn}>
                Export Excel
              </Button> */}
              {/* <Button variant="danger" className={classes.btn}>
                Cancel
              </Button>
              </Col>
            </Row>
          }
        ></CreateForm>
      </SearchCard>
      <SimpleCard md={12}>
        
          <Table
            cols={PrItemAmendTable(showFormHandler, actions)}
            data={requests}
            rows={10}
            striped
          />
        
      </SimpleCard> */}


      <NewTable
        cols={PrItemAmendTable(
          showFormHandler,
          actions
        )}
        data={requests}
        striped
        rows={25}
        title="Material Item Amend Search"
        showPlusCircle={true}
        handleAddClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        // onCancel={props.onCancel}
        buttonName="Search"


      />
    </div>
  );
}

export default PrItemAmendSearch;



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
