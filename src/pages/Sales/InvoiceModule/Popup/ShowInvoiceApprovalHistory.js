import React, { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from "react-redux";
import useFetch from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';
import CreateForm from '../../../../Components/Forms/CreateForm';
import api from '../../../../Api';
import { alertActions } from '../../../../store/alert-slice';

const rowWiseFields = 4;
function ShowInvoiceApprovalHistory(props) {
  const { register, setValue, getValues } = useForm();
  const [data, setData] = useState('');
  const [statusOptions, setStatusOptions] = useState([
    { value: 'Approved', label: 'Approve' },
    { value: 'Reject', label: 'Reject' }
  ]);
  const [selectedData, setSelectedData] = useState("")
  const { get, post, response, loading, error } = useFetch();
  const [appHist, setAppHist] = useState([])
  const [showApproval, setShowApproval] = useState(false)
  const [approval, setApproval] = useState({})
  const [defaultValues, setDefaultValues] = useState({})
  const [totalAmount, setTotalAmount] = useState(props.totalAmount);

  const loadInitialCustomers = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedcusts = await post(api + "/approvalHist/listApprovals", { processName: props.processName, approvalProcessId: props.processId, random: Math.random() });

    if (response.ok && loadedcusts.length > 0) {
      setAppHist(loadedcusts);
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
    // heading: props.title,
    fields: [
      {
        title: "Status",
        type: "select",
        name: "status",
        contains: "select",
        validationProps: "Status is required",
        options: statusOptions
      }, {
        title: 'Remarks',
        type: 'textarea',
        name: 'approverRemarks',
        contains: "textarea",
        inpprops: {
          maxlength: 128,
          md: 9
        },
      }, {
        type: 'hidden',
        name: 'approvedBy',
        contains: "hidden",
        value: localStorage.userId,
        inpprops: {
          maxlength: 128,
          // md:6
        },
      }
    ],
  };
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    if (watchValues[0] != "" && watchValues[0] != selectedData) {
    }
  }


  function onSubmit(values) {

    if (values.status === 'Approved') {
      values.approvalHistoryId = props?.selectedItem.approvalHistoryId
      values.isApproved = 1
      values.id = props?.selectedItem.invoiceId
    } else {
      values.approvalHistoryId = props?.selectedItem.approvalHistoryId
      values.isCancelled = 1
      values.id = props?.selectedItem.invoiceId
    }
    console.log("app--->",values,props?.selectedItem)
    props.saveApprovalStatus(values)  // 

    //  props.saveFunction(values)
  }

  return (
    <>


      <Popupcard title={`Approval`}>
        {props.approvalForm}
        <CreateForm
          template={template}
          defaultValues={defaultValues}
          rowwise={rowWiseFields}
          watchFields={[]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Save"

        >
        </CreateForm>
      </Popupcard>


    </>
  )
}

export default ShowInvoiceApprovalHistory

