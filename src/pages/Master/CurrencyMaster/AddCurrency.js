import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard, SimpleCard, CreateForm, ApprovalForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, Popupcard
} from '../../../Components/CommonImports/CommonImports'



const rowWiseFields = 1;
function AddCurrency(props) {

   const { get, post, cache, response, loading, error } = useFetch({ data: [] });
  const [showExcelForm, setShowExcelForm] = useState(false)
  const [defaultValues, setDefaultValues] = useState(props.selectedItem);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
    state.modalProps.modalWidth,
    state.modalProps.modalLeft,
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

  const template = {
    fields: [
      {

        title: "Currency Name",
        type: "text",
        name: "currencyName",
        contains: "text",
        inpprops: {},
        validationProps:"Currency is Required"
      }, {
        title: 'Currency Short Name',
        type: 'text',
        name: 'currencyShortName',
        contains: 'text',
        inpprops: {},
        validationProps:"Currency Short Name is Required"
      },
      {
        title: 'Rate Conversion',
        type: 'text',
        name: 'conversionRate',
        contains: 'text',
        inpprops: {},
        validationProps:"Rate Conversion is Required"
      },
      {
        type: "hidden",
        name: "currencyId",
        contains: "text",
        inpprops: {
        },
      },
    ],
  };

  const template1 = {
    fields: [
      {
        title: "Currency (Excel File)",
        type: "Document",
        name: "file",
        contains: "Document",
        inpprops: {},
        validationProps: "File is Required"
      }
    ]
  }


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }

  async function onSubmit(values) {
    if (values.clicked === "save")
      props.saveFunction({ ...values });    
  }

  async function onSubmit1(values) {
    const formData = new FormData();
    formData.append("file", values.file[0]);
    formData.append("rand", Math.random())
    const obj = await post(api + "/currencyMaster/upload", formData);
    if (response.ok) {
      setShowExcelForm(false);
      props.onCancel();
      props?.setData(prev => [...prev, ...obj])
      AlertHandler("File Uploaded Successfully", "success")
    } else
      AlertHandler("Failed to Upload", "danger")
  }

  return (
    <div className={classes.container}>
      <Popupcard
        title={props?.selectedItem?.currencyId ? "Edit Currency" : "Add Currency"}

      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
          btButtons={<div style={{ display: "flex", justifyContent: "flex-end", gap: "5px" }}>
            {!props?.selectedItem?.currencyId && <Button onClick={()=>setShowExcelForm(true)} variant='secondary' name='excel'>Excel Upload</Button>}
            <Button type='submit' variant='primary' name="save">Save</Button>
            <Button onClick={props?.onCancel} variant='danger'>Cancel</Button>
          </div>}
        ></CreateForm>
        {showExcelForm && (
          <CreateForm
            template={template1}
            rowwise={rowWiseFields}
            validate={validate}
            onSubmit={onSubmit1}
            onCancel={props.onCancel}
            btButtons={<div style={{ display: "flex", justifyContent: "flex-end", gap: "5px" }}>
              <Button type='submit' variant='primary' name="save">Save</Button>
              <Button onClick={() => setShowExcelForm(false)} variant='danger'>Cancel</Button>
            </div>}
          ></CreateForm>
        )
        }
      </Popupcard>

    </div>
  );
}

export default AddCurrency;


