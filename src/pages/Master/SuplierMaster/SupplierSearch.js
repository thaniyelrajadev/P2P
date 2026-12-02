import React, { useState, useReducer, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import SearchCard from "../../../UI/cards/SearchCard";
import Modal from "../../../UI/Modal/Modal";
import SupplierTable from "./SupplierTable";
import classes from "./orders.module.css";
import Table from "../../../Components/tables/Table";
import SimpleCard from "../../../UI/cards/SimpleCard";
import { Card, Alert, Button, Col, Form, Row } from "react-bootstrap";
import SupplierForm from "./SupplierForm";
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import { saveAs } from 'file-saver';
import NewTable from "../../../Components/NewTable/NewTable";

const rowWiseFields = 4;

const actions = ["edit", "supplierForm", "dispatch", "approval"];

function SupplierSearch(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState, setLoadState] = useState(Math.random())
  const [suppliers, setSuppliers] = useState([]);
  const [states, setStates] = useState([{ "value": "", "label": "Select" }]);
  const [country, setCountry] = useState([{ "value": "", "label": "Select" }]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
  const [excelItems, setExcelItems] = useState([]);
  const [defaultValues, setdefaultValues] = useState(null);

  const [showModal, selectedForm, selectedData] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
  ]);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const dispatch = useDispatch();

  const loadInitialsuppliers = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialCusts = await get(api + "/supplier/suppliers");
    const loadedStates = await get(api + "/state/loadOptions");
    const loadedCountry = await get(api + "/country/loadCountryOptions");

    console.log("supliers", loadedCountry)
    if (response.ok)
      setSuppliers(initialCusts);

    console.log("supliers Inside", loadedCountry)


    if (loadedStates.length > 1) {
      setStates([...states, ...loadedStates])
    }
    setCountry([...country, ...loadedCountry])
    console.log(initialCusts)
  }, [get, response, loadState]);

  useEffect(() => { loadInitialsuppliers() }, [loadInitialsuppliers]) // componentDidMount

  const template = {
    fields: [
      {
        title: "Supplier Name",
        type: "text",
        name: "supplierName",
        contains: "text",
        inpprops: {

        },
      }, {
        title: "State",
        type: "select",
        name: "stateId",
        contains: "select",
        options: states,
        inpprops: {}
      }, {
        title: "Supplier Category",
        type: "select",
        name: "category",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Domestic", label: "Domestic" },
          { value: "Export", label: "Export" },
        ],
      },
    ],
  };


  const saveFuntion = async (supplier) => {
    const newSupplier = await post(api + '/supplier/create', supplier)
    if (response.ok) {
      if (supplier.supplierId) {
        setSuppliers(suppliers.map((cust) => cust.supplierId === supplier.supplierId ? supplier : cust))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Supplier Details Updated Successfully", "success")
      } else {
        setSuppliers([...suppliers, newSupplier])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Supplier Created Succesfully", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Supplier Details Failed To Save", "danger")
    }
  }

  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType
      }
      )
    );
  }


  const onCheckBoxEvent = (item, target) => {
    if (target) {
      setSelectedChecks(selectedChecks + 1);
      setExcelItems((prevState) => [...prevState, item]);
      console.log(excelItems);
    } else {
      setSelectedChecks(selectedChecks + 1);
      setExcelItems(
        excelItems.filter(function (obj) {
          return obj.supplierId !== item.supplierId;
        })
      );

    }
  };

  // const filterFields = ["fromDate", "toDate", "department", "unit", "costCenter", "priority", "matCat"];

  const exportExcel = () => {
    // const isAnyFieldFilled = filterFields?.some(field => {
    //   console.log("file====>",field,defaultValues)
    //   const val = defaultValues?.[field];
    //   return val !== undefined || val !== null || val !== "" || val !== "0" || val !== "Select";
    // });
    const isAnyFieldFilled = defaultValues ?  Object.values(defaultValues).some(val => {
      return (
        val !== undefined ||
        val !== null ||
        val !== "" ||
        val !== "0" ||
        val !== "Select"
      );
    }) : false;


    if (!isAnyFieldFilled) {
      AlertHandler("Please fill all filter fields before exporting Excel.", "danger");
      return;
    }

    // Call your existing searchDetails for excel export
    searchDetails({ ...defaultValues, clicked: "excel" });
  };




  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <SupplierForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={selectedData}
              suppliersave={saveFuntion}
              states={states}
              country={country}
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "supplierForm") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <SupplierForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              suppliersave={saveFuntion}
              states={states}
              country={country}
            />
          ),
          showModal: true,
        })
      );
    }
  };


  function onSubmit(values) {
    values.random = Math.random();
    console.log(values);
    setdefaultValues(values)
    searchDetails(values);
  }

  const searchDetails = async (values) => {
    if (values.clicked == "excel") {
      const orderapi = selectedChecks >= 1 ? `/supplier/selectedEexcelReport` : `/supplier/excelReport`;
      //   console.log(orderapi)
      const returnObject = await post(api + orderapi, selectedChecks >= 1 ? excelItems : values);
      if (returnObject) {


        const blob = await response.blob();
        const now = new Date();
        const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

        // Generate the file name with the date
        const fileName = `Supplier${formattedDate}.xlsx`;
        console.log("genereatedfile", fileName)
        saveAs(blob, fileName)
      }

    } else {
      //  procMaps
      const orderapi = "/supplier/searchSuppliers";
      console.log(orderapi);
      const returnObject = await post(api + orderapi, values);
      console.log(returnObject);
      if (returnObject.length > 0) {
        setSuppliers(returnObject);
      } else {
        setSuppliers([])
      }

    }
  };


  return (
    <div className={classes.container}>
      {/* <SearchCard
        title="Supplier Search"
        buttonName="New Supplier"
        onHeaderClick={showFormHandler({}, "supplierForm",[0,10,2])}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName=""
          btButtons={
            <Row className="">
              <Col md={3}></Col>
            
              < Col className="d-flex justify-content-end">
              <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                Search
              </Button>
              <Button  type="submit" name="excel" variant="secondary" className={classes.btn}>
                Export Excel
              </Button>
              <Button variant="danger" className={classes.btn}>
                Cancel
              </Button>
              </Col>
            </Row>
          }
        ></CreateForm>
      </SearchCard>
      <SimpleCard md={12}>
        <Table
          cols={SupplierTable(showFormHandler, actions)}
          data={suppliers}
          rows={10}
          includeCheck = {1}
          checkBoxEvent={onCheckBoxEvent}
          striped
        />
      </SimpleCard> */}

      <NewTable
        cols={SupplierTable(
          showFormHandler,
          actions
        )}
        data={suppliers}
        // includeCheck={1}
        checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="Supplier Search"
        showPlusCircle={true}
        handleAddClick={showFormHandler({}, "supplierForm", [0, 10, 2])}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
        showExcelIcon={true}
        handleExcelIcon={exportExcel}


      />
    </div>
  );
}

export default SupplierSearch;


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
