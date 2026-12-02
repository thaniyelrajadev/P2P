import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm,
  saveAs
} from '../../../Components/CommonImports/CommonImports'
import AddCountry from './AddCountry';
import CountrySearchTable from './Table/CountrySearchTable';
import NewTable from "../../../Components/NewTable/NewTable";








const rowWiseFields = 4;

function CountrySearch(props) {


  const [data, setData] = useState([]);
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [currency, setCurrency] = useState([{ value: "", label: "Select" }])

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
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialData = await post(api + "/country/listAll", { random: Math.random(), "loadTime": Date().toLocaleString() });
    const initCurrency = await get(api + "/currencyMaster/loadOptions");

    if (initCurrency.length > 0) {
      setCurrency(initCurrency)

      if (initialData.length > 0) {
        setData(initialData)
      }


    }

    //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();

  }, []);




  const saveFunction = async (values) => {


    const newData = await post(api + '/country/create', values)

    if (response.ok) {
      if (values.countryId) {

        setData(data.map((dat) => dat.countryId === values.countryId ? newData : dat))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Country Updated Successfully", "success")
      } else {
        setData([...data, newData])
        console.log("new Data", newData)
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Country  Created Succesfully", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Country Details Failed To Save", "danger")
    }
  }
  const actions = ["Add", "Edit", "Delete"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '25%',
          modalLeft: '35%',
          selectedForm: (
            <AddCountry
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              setData={setData}
              saveFunction={saveFunction}
              currency={currency}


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
            <AddCountry
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              currency={currency}
              selectedItem={{ ...item }}
              saveFunction={saveFunction}


            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "Delete") {
      handleDelete(item);
    }
  };

  const handleDelete = async (values) => {
    const obj = await post(api + "/country/delete", { values })
    if (response.ok) {
      await loadInitialData();
      AlertHandler("Country Deleted Successfully", "success")
    } else {
      AlertHandler("Faild to Delete", "danger")
    }
  }

  const template = {

    fields: [

      {
        title: "Country Name",
        type: "text",
        name: "countryName",
        contains: "text",
        inpprops: {

        },
        validationProps: "Country is Required"
      }

    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [

    ],
  };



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
      //  validateValues(watchValues[0],watchValues[1]);
      setPrevWatchValues([...watchValues]);
    }
  }

  const handleExcelDownload = async () => {
    const fileName = "CountryListExcelTemplate.xlsx";
    const obj = await post(api + `/country/getExcelTemplate/${fileName}`, { "rand": Math.random() })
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
    const orderapi = "/country/searchCountry";
    const returnObject = await post(api + orderapi, { ...values, rand: Math.random() });
    if (returnObject.length > 0) {
      setData(returnObject);
    } else {
      setData([])
    }
  };


  return (
    <div className={classes.container} >

      {/* <SearchCard
        title="Search Country - Prototype (H)"
        buttonName="Add"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          // watchFields={["palTrStatusId","unitName"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          btButtons={<div style={{ display: "flex", justifyContent: "flex-end", gap: "5px" }}>
            <Button type='submit' variant='primary' name="search">Search</Button>
            <Button variant='danger'>Cancel</Button>
            <Button onClick={handleExcelDownload} variant='secondary' name='excel'>Excel Template</Button>
          </div>}
          // buttonName="Search"

        /> </SearchCard>

      <SimpleCard md={12}>
        <Table cols={CountrySearchTable(showFormHandler, actions)}
          data={data}
          striped
          rows={10} />
      </SimpleCard> */}

      <NewTable
        cols={CountrySearchTable(
          showFormHandler,
          actions
        )}
        data={data}
        // includeCheck = {1}
        // checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="Search Country"
        showPlusCircle={true}
        // defaultValues={defaultValues}
        handleAddClick={showFormHandler({}, "Add")}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
        showExcelIcon={true}
        handleExcelIcon={handleExcelDownload}


      />
    </div>
  );
}

export default CountrySearch;


