import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm,
  saveAs
} from '../../../Components/CommonImports/CommonImports'
import CurrencySearchTable from './Table/CurrencySearchTable';
import AddCurrency from './AddCurrency';


const rowWiseFields = 4;
function CurrencySearch(props) {

  const [data, setData] = useState([]);
  const { get, post, cache, response, loading, error } = useFetch({ data: [] });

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
    const initialData = await post(api + "/currencyMaster/listAll", { random: Math.random(), "loadTime": Date().toLocaleString() });
    if (initialData.length > 0)
      setData(initialData)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();
  }, []);

  const saveFunction = async (values) => {
    const newData = await post(api + '/currencyMaster/create', values)
    if (response.ok) {
      if (values.currencyId) {
        setData(data.map((dat) => dat.currencyId === values.currencyId ? newData : dat))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Currency Updated Successfully", "success")
      } else {
        setData([...data, newData])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Currency  Created Succesfully", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Currency Details Failed To Save", "danger")
    }
  }
  const actions = ["Add", "Edit"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '25%',
          modalLeft: '35%',
          selectedForm: (
            <AddCurrency
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              setData={setData}
              saveFunction={saveFunction}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "Edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '25%',
          modalLeft: '35%',
          selectedForm: (
            <AddCurrency
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              saveFunction={saveFunction}
            />
          ),
          showModal: true,
        })
      );
    }
  };

  const template = {
    fields: [
      {
        title: "Currency Name",
        type: "text",
        name: "currencyName",
        contains: "text",
        inpprops: {
        },
        validationProps: "Currency is Required"
      }
    ],
  };

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }

  const handleExcelDownload = async () => {
    const fileName = "CurrencyListExcelTemplate.xlsx";
    const obj = await post(api + `/currencyMaster/getExcelTemplate/${fileName}`, { "rand": Math.random() })
    if (response.ok) {
      const blob = await response.blob();
      saveAs(blob, fileName);
    }
  }

  function onSubmit(values) {
    if (values.clicked === "search")
      searchDetails(values);
  }
  const searchDetails = async (values) => {
      const orderapi = "/currencyMaster/search";
      const returnObject = await post(api + orderapi, {...values,"rand":Math.random()});
      if (returnObject.length > 0) {
        setData(returnObject);
      } else {
        setData([])
      }
  };

  return (
    <div className={classes.container} >

      <SearchCard
        title="Search Currency"
        buttonName="Add"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          btButtons={<div style={{ display: "flex", justifyContent: "flex-end", gap: "5px" }}>
            <Button type='submit' variant='primary' name="search">Search</Button>
            <Button variant='danger'>Cancel</Button>
            <Button onClick={handleExcelDownload} variant='secondary' name='excel'>Excel Template</Button>
          </div>}
        /> </SearchCard>
      <SimpleCard md={12}>
        <Table cols={CurrencySearchTable(showFormHandler, actions)}
          data={data}
          striped
          rows={10} />
      </SimpleCard>
    </div>
  );
}

export default CurrencySearch;


