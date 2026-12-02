import React, { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import {

  Popupcard, SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, PopupSimpleCard
} from '../../../Components/CommonImports/CommonImports'
import DiscountApprovalTable from "./DiscountApprovalTable"

const rowWiseFields = 2;
function DiscountApproval(props) {

  const { get, post, response, loading, error } = useFetch();
  const [appHist, setAppHist] = useState([
    {
      authoriy: {
        approvalName: "Creation",
        approvalStatusName: "Created",
        secondaryStatus: "Yes",
        approvalType:"Role wise",
        isDepartmentSpecific:"Yes",
        roleId:1,
        secondaryUserId:"1,2,3",
        userId:"1,2,3"
      },
      updatedOn: "2025-08-26 16:18:23.512000",
      isApproved: 1,
      isCancelled:0,
      approvalPerson: { personName: "Lokesh G" },
      approverRemarks: "NA",
      showApproval:1,
      departmentId:1
    },
     {
      authoriy: {
        approvalName: "Sales Team Approval",
        approvalStatusName: "Approved",
        secondaryStatus: "Yes",
        approvalType:"Role wise",
        isDepartmentSpecific:"Yes",
        roleId:1,
        secondaryUserId:"1,2,3",
        userId:"1,2,3"
      },
      updatedOn: "2025-08-26 16:18:23.512000",
      isApproved: 0,
      approvalPerson: { personName: "Rajesh G" },
      showApproval:1,
      departmentId:1
    },
     {
      authoriy: {
        approvalName: "Final Approval",
        approvalStatusName: "Approved",
        secondaryStatus: "Yes",
        approvalType:"Role wise",
        isDepartmentSpecific:"Yes",
        roleId:1,
        secondaryUserId:"1,2,3",
        userId:"1,2,3"
      },
      updatedOn: "2025-08-26 16:18:23.512000",
      isApproved: 0,
      approvalPerson: { personName: "Raj" },
      showApproval:0,
      departmentId:1
    }
  ])
  const [showApproval, setShowApproval] = useState(false)
  const [approval, setApproval] = useState({})

  const loadInitialCustomers = useCallback(async () => {
    const loadedcusts = await post(api + "/approvalHist/listApprovals", { processName: props.processName, approvalProcessId: props.processId, random: Math.random() });
    if (loadedcusts.length > 0)
      setAppHist([...loadedcusts]);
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

  useEffect(() => { loadInitialCustomers() }, []);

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
    let { errors, setError, clearErrors } = errorMethods;
  }

  const saveApproval = async (pr) => {
    const orderapi = "/approvalHist/update";
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "success");
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
    }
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

  return (<>
    <Popupcard title={props?.title ? props?.title : "Approval"}>
      {showApproval &&
        <>
          {/* {props.approvalForm} */}
          <CreateForm template={template}
            rowwise={rowWiseFields}
            validate={validate}
            onSubmit={onSubmit}
            onCancel={props.onCancel}
            buttonName="Save"
          >
          </CreateForm>
        </>
      }  <PopupSimpleCard md={12}>
        {!showApproval && <Table
          cols={DiscountApprovalTable(showFormHandler, localStorage.userId, localStorage.roleId, localStorage.departments)}
          data={appHist}
          rows={10}

        />}
      </PopupSimpleCard>
    </Popupcard> </>
  )
}

export default DiscountApproval;