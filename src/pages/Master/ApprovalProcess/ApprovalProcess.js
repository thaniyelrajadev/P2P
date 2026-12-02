import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import SearchCard from "../../../UI/cards/SearchCard";
import Modal from "../../../UI/Modal/Modal";
import classes from "./orders.module.css";
import { data } from "./data";
import SimpleCard from "../../../UI/cards/SimpleCard";
import { Row, Col,Alert } from "react-bootstrap";
import ProductTable from "./ProductTable";
import ApprovalForm from "./ApprovalForm";
import ProcessMapForm from "./ProcessForm/ProcessMapForm";
import Table from "../../../Components/tables/Table";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";
const rowWiseFields = 4;
const template = {
  fields: [
    {
      title: "Approval Category",
      type: "select",
      name: "outsouredTo",
      contains: "Select",
      options: [
        { value: "", label: "Select" },
        { value: 1, label: "Orderly/Sequential" },
        { value: 2, label: "Parellel Approval" },
      ],
    },
    {
      title: "Process Name",
      type: "text",
      name: "tensile",
      contains: "text",
      inpprops: {
        minlength: 0,
        maxlength: 30,
      },
    },
  ],
};

function ApprovalProcess(props) {
  const [products, setProducts] = useState();
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState,setLoadState] =useState(Math.random());
  const [approvals,setApprovals] =useState([]);
  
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
  const loadInitialProducts = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialOrders = await post(api + "/approvalProcess/approvals" ,{"id":0,"loadTime":Date().toLocaleString()});
    
    if (response.ok) setApprovals(initialOrders);
    }, [get, response,loadState]);

  useEffect(() => {
    loadInitialProducts();
  }, [loadInitialProducts]); // componentDidMount

  const saveDetails = async (approvalProcess) => {
    //  procMaps
    const orderapi = approvalProcess.approvalProcessId ? "/approvalProcess/update" : "/approvalProcess/create";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, approvalProcess);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      if (approvalProcess.approvalProcessId) {
        setApprovals(
          approvals.map((approval) =>
            approval.approvalProcessId === returnObject.retValues.approvalProcess.approvalProcessId
              ? returnObject.retValues.approvalProcess
              : approval
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "success");
      } else if (returnObject.retValues.approvalProcess.approvalProcessId > 0) {
        setApprovals([returnObject.retValues.approvalProcess, ...approvals]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
    }
  };

  const actions = ["edit","approvalForm"];

  const showFormHandler = (item, action) => () => {
    if (action == "approvalForm") {
         dispatch(
            modalActions.showModalHandler({
              selectedData: { ...item },
              selectedForm: (
                <ApprovalForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={selectedData}
                 saveFunction = {saveDetails}
                />
              ),
              showModal: true,
            })
          )
    }else if (action === "edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <ApprovalForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              saveFunction={saveDetails}
            />
          ),
          showModal: true,
        })
      );
    }
  };

  return (
    <div className={classes.container}>
      <SearchCard
        title="Approval Process Search"
        buttonName="New Approval"
        onHeaderClick={showFormHandler({}, "approvalForm", [0, 1, 2, 3, 4])}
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
            <Table
            cols={ProductTable(showFormHandler, actions)}
            data={approvals}
            striped
          />
      </SimpleCard>
    </div>
  );
}

export default ApprovalProcess;

function onSubmit(values) {
  console.log(values);
}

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
