import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard, SimpleCard, CreateForm, ApprovalForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, Popupcard
} from '../../../Components/CommonImports/CommonImports'



const rowWiseFields = 1;
const rowcolumns = [2, 2, 3, 3, 3];
function AddCountry(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [showExcelForm, setShowExcelForm] = useState(false)
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [defaultValues, setDefaultValues] = useState(props.selectedItem);
  const [currency, setCurrency] = useState(props.currency || [{ value: "", label: "Select" }])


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


  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initData = await get(api + "/currencyMaster/loadOptions");


    if (response.ok) {


      if (initData.length > 0) {
        !props.currency && setCurrency(initData)
      }

    }

    //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();

  }, []);


  const template = {
    fields: [
      {

        title: "Country Name",
        type: "text",
        name: "countryName",
        contains: "text",

        inpprops: {},
        validationProps:"Contry is Required"
      }, {
        title: 'Currency',
        type: 'select',
        name: 'currencyId',
        contains: 'Select',
        options: currency,
        validationProps:"Currency is Requried"
      },
      {
        type: "hidden",
        name: "countryId",
        contains: "text",
        inpprops: {

        },
      },

    ],
  };

  const template1 = {
    fields: [
      {
        title: "Country (Excel File)",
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



  async function onSubmit(values) {
    if (values.clicked === "save")
      props.saveFunction({ ...values });    
  }

  async function onSubmit1(values) {
    const formData = new FormData();
    formData.append("file", values.file[0]);
    formData.append("rand", Math.random())
    const obj = await post(api + "/country/upload", formData);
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
        title={props?.selectedItem?.countryId ? "Edit Country" : "Add Country"}

      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          // rowcolumns={rowcolumns}

          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
          btButtons={<div style={{ display: "flex", justifyContent: "flex-end", gap: "5px" }}>
            {!props?.selectedItem?.countryId && <Button onClick={()=>setShowExcelForm(true)} variant='secondary' name='excel'>Excel Upload</Button>}
            <Button type='submit' variant='primary' name="save">Save</Button>
            <Button onClick={props?.onCancel} variant='danger'>Cancel</Button>
          </div>}
        // buttonName="Save"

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

export default AddCountry;


