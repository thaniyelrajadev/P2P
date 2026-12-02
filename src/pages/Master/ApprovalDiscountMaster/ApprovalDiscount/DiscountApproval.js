
import React, { useState, useEffect, useCallback } from 'react';
import {
  Popupcard, SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, PopupSimpleCard,
  NewTable
} from '../../../../Components/CommonImports/CommonImports'
import DiscountApprovalTable from './DiscountApprovalTable'

const rowWiseFields = 2;
function DiscountApproval(props) {

  const { get, post, response, loading, error } = useFetch();
  const [appHist, setAppHist] = useState([])
  const [showApproval, setShowApproval] = useState(false)
  const [approval, setApproval] = useState({})

  const loadInitialCustomers = useCallback(async () => {
    const loadedcusts = await post(api + "/approvalHist/listApprovals", { processName: props.processName, approvalProcessId: props.processId, random: Math.random() });
    if (loadedcusts.length > 0){
      console.log("loaded====>",loadedcusts)
      setAppHist([...loadedcusts]);
    }
  }, []);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData1] = useSelector((state) => [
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

  useEffect(() => { loadInitialCustomers() }, [])

  const template = {
    fields: [
      {
        title: "Status",
        type: "select",
        name: "status",
        contains: "select",
        validationProps: "Status is required",
        options: [
          { value: "", label: 'Select' },
          { value: 'Approved', label: 'Approved' },
          { value: 'Reject', label: 'Reject' }
        ]
      },
      {
        title: 'Remarks',
        type: 'textarea',
        name: 'approverRemarks',
        contains: "textarea",
        inpprops: {
          maxlength: 128,
          md: 6
        },
      }, {
        type: 'hidden',
        name: 'approvedBy',
        contains: "hidden",
        value: localStorage.userId,
        inpprops: {
          maxlength: 128,
          md: 6
        },
      }
    ],
  };

  function validate(watchValues, errorMethods) {
  }

  const saveApproval = async (pr) => {
    const orderapi = "/approvalHist/update";
    const returnObject = await post(api + orderapi, {...pr,appType:props?.processName,"rand":Math.random()});
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      setAppHist((returnObject?.retValues?.history && returnObject?.retValues?.history.length>0) ? returnObject?.retValues?.history : []);
      AlertHandler(pr.status ==="Approved" ? "Approved Successfully" : "Request Discount Rejected", pr.status ==="Approved" ? "success" :"danger");
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
    }
    setShowApproval(false);
    setApproval({});
    loadInitialCustomers()
  };

  const showFormHandler = (item) => () => {
    setShowApproval(true)
    setApproval(item)
  }

  function onSubmit(values) {
    if (values.status === 'Approved') {
      values.approvalHistoryId = approval.approvalHistoryId
      values.isApproved = 1
    } else {
      values.approvalHistoryId = approval.approvalHistoryId
      values.isCancelled = 1
    }
    console.log(approval)
    saveApproval(values)
  }

  return (
    <>
      {showApproval &&
        <CreateForm template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Save"
        />
      }
        <NewTable
          cols={DiscountApprovalTable(showFormHandler, localStorage.userId, localStorage.roleId, localStorage.departmentIds)}
          title={"Approval"}
          data={appHist}
          rows={5}

        />
    </>
  )
}

export default DiscountApproval;