import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import SearchCard from "../../../UI/cards/SearchCard";
import Modal from "../../../UI/Modal/Modal";
import classes from "./orders.module.css";
import { data } from "./data";
import SimpleCard from "../../../UI/cards/SimpleCard";
import { Row, Col,Alert } from "react-bootstrap";
import PurchaseRequestTable from "./JoPrTable";
import ServiceRequestForm from "./JoPrForm";
import Table from "../../../Components/tables/Table";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";
import ApprovalForm from './PoStatusForm/ApprovalForm'
import ViewApproved from './PoStatusForm/ViewApproved'
import Approval from '../../../pages/ApprovalPageCommon/Approval';

const rowWiseFields = 4;



function ServiceRequestSearch(props) {
  const [materialPRs, setMaterialPRs] = useState([]);
  const [requestNo, setRequestNo] = useState(0);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState,setLoadState] =useState(Math.random());
  const [uom,setUom] = useState([{ value: "", label: "Select" }])
  const [costCenter,setCostCenter] = useState([{ value: "", label: "Select" }])
  const [department,setDepartment] = useState([{ value: "0", label: "Select" }])
 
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
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialProds = await post(api + "/materialPr/joRequests",{"random":Math.random(),"year":new Date().getFullYear(),
    "departmentIds":localStorage.departments.split(",")});
  //  const reqNo = await post(api + "/materialPr/loadReqNo",{"random":Math.random()});
    const currentYear = new Date().getFullYear();
    const loadUom =await get(api + "/uomMaster/loadOptions")
    const loadCostCenter =await get(api + "/costCenter/loadOptions")
    const loadeddepts = await get(api+"/department/loadOptions");
   
    if (response.ok) 
    setMaterialPRs(initialProds.length > 0 ? initialProds : []);
  //  setRequestNo(`JOPR-${currentYear}-000${Number(reqNo)+1}`);
  setUom([...uom, ...loadUom]);
    setCostCenter([...costCenter, ...loadCostCenter]);
    setDepartment([...department,...loadeddepts])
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
        title: "Depatment",
        type: "select",
        name: "departmentId",
        contains: "Select",
        options: department,
      },
      {
        title: "PR Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Requested", label: "Requested" },
          { value: "Approved", label: "Approved" },
          { value: "PO_Generated", label: "Po Generated" },
          { value: "Closed", label: "Closed" },
        ],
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
    const orderapi = "/materialPr/approval";
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
        setMaterialPRs(
          materialPRs.map((odr) =>
            odr.materialPrId === returnObject.retValues.materialPR.materialPrId
              ? returnObject.retValues.materialPR
              : odr
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "success");
      } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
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
                <ServiceRequestForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={item}
                  saveFunction = {saveDetails}
                  reqNo = {requestNo}
                  uom={uom}
                  costCenter={costCenter}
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
                  processName = "Purchase Request"
                  processId = {item.purchaseRequestId}
                  approvalForm = { <ApprovalForm
                    selected={item}
                    saveFunction={saveApproval}
                    onCancel = {() => dispatch(modalActions.hideModalHandler())}
                    loadState={loadState}
                  ></ApprovalForm>}
                    selected={item}
                    saveFunction={saveApproval}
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
              {(
                <Approval
                processName = "Purchase Request"
                processId = {item.purchaseRequestId}
                approvalForm = { <ApprovalForm
                  selected={item}
                  saveFunction={saveApproval}
                  onCancel = {() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                ></ApprovalForm>}
                  selected={item}
                  saveFunction={saveApproval}
                  onCancel = {() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                ></Approval>
              ) }
            </>
            ),
            showModal: true,
          })
        );
      }
  };

  const filterFields = [
    "requestNo","user.userName","requestDate","purpose"
  ];

  function onSubmit(values) {
    console.log(values);
    values.requestType="JO"
    values.random = Math.random()
   // values.department = localStorage.departmentId =="Foundry" ? localStorage.departmentId : values.department
    searchDetails(values)
  }

  const searchDetails = async (values) => {
    //  procMaps
    const orderapi =  "/materialPr/searchService";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setMaterialPRs(returnObject);
    }else{
      setMaterialPRs([])
    }
  }
    
  const[defValues,setDefValues]=useState({})
  const onCancel =()=> {
    console.log(23);
    setDefValues({"status":"Select","department":"Select","toDate":"","fromDate":""})
    loadInitialmaterialPRs()
  }
  return (
    <div className={classes.container}>
      <SearchCard
        title="Job Order Request Search"
        buttonName="New Jo PR"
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
          buttonName="Search"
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
