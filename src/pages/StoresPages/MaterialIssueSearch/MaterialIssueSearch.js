import React, { useState, useEffect, useCallback, useReducer } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import SearchCard from "../../../UI/cards/SearchCard";
import Modal from "../../../UI/Modal/Modal";
import OrderTable from "./MaterialIssue";
import classes from "./orders.module.css";
import Table from "../../../Components/tables/Table";
import SimpleCard from "../../../UI/cards/SimpleCard";
import { Row, Col,Button } from "react-bootstrap";
import Alert from "react-bootstrap/Alert";
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";
import { Fa500Px } from "react-icons/fa";
import useFetch, { Provider } from "use-http";
import api,{downloadLink} from "../../../Api";
import { render } from "@testing-library/react";
import { loadStateActions } from "../../../store/loadState-Slice";
import { orderEntryActions } from "../../../store/loadStates/orderEntry-slice";
import GrnEntry from "../../PurchasePages/PoSearch/GrnEntry/GrnEntry"
import ServiceGrnEntry from "../../PurchasePages/PoSearch/GrnEntry/ServicePoEntry"
import PDFView from "../../PurchasePages/PoSearch/ViewPo/PDFView"
import { PDFDownloadLink, PDFViewer } from '@react-pdf/renderer';
import { Link } from 'react-router-dom'
import { usePost } from 'use-http';
import { saveAs } from 'file-saver';
import { useNavigate } from "react-router-dom";
import NewTable from "../../../Components/NewTable/NewTable"

//making sure the content reloads from db

const rowWiseFields = 4;

const actions = [
  "poForm",
  "grnEntry",
  "poApproval","viewQuotes"
];
function POSearch(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [po, setPo] = useState([]);
  const [selectedItems, setSelecetedItems] = useState([]);
  const [loadState, setLoadState] = useState(Math.random());
  const [selectedChecks, setSelectedChecks] = useState(0);
  const [suppliers,setSuppliers]=useState([{ value: "Select", label: "Select" }])
  const [requestNo, setRequestNo] = useState(0);
  const [company,setCompany] = useState([{ value: "", label: "Select" }])
  const [poType,setPoType] = useState()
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





  
  const updateItems = (item, action) => {
    if (action == "update") {
      console.log("updated from selected");
      setSelecetedItems(
        selectedItems.map((matReq) =>
          matReq.purchaseRequestId === item.purchaseRequestId ? item : matReq
        )
      );
    } else {
    }
  };

  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialOrders = await post(api + "/storesReqItems/prItemsForPo" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedsuppliers = await get(api + "/supplier/loadOptions");
    const loadedCompany =await get(api + "/company/loadOptions")
    console.log(loadedCompany)
    const reqNo = await post(api + "/poMaster/loadReqNo",{"random":Math.random()});
    const currentYear = new Date().getFullYear()-2000;
    const currentMonth = new Date().getMonth()+1; 
       
    if (response.ok){
      setPo(initialOrders);  
      setSuppliers([...suppliers,...loadedsuppliers])
      setCompany([...company,...loadedCompany])
      currentMonth>=4 && setRequestNo(`${currentYear}/${currentYear+1}-0000${Number(reqNo)+1}`)
      currentMonth<4 && setRequestNo(`${currentYear-1}/${currentYear}-0000${Number(reqNo)+1}`)
    }
    
        //  console.log(initialCusts)
  }, [get, response]);

  useEffect(() => {
       loadInitialData();
    
  }, []); // componentDidMount

  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };


  const handleDownload = async (documentName) => {
    
    window.open(`${downloadLink}Generated/${documentName}`,'_blank', 'noreferrer')
  };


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
        title: "Department",
        type: "select",
        name: "department",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Foundry", label: "Foundry" },
          { value: "Machining", label: "Machining" },
          { value: "Machine_Shop", label: "Machine Shop" },
          { value: "NPD", label: "NPD" },
          { value: "Maintainence", label: "Maintainence" },
          { value: "Quality", label: "Quality" },
          { value: "Stores", label: "Stores" },
          { value: "Administration", label: "Administration" },
          { value: "Production", label: "Production" },
          { value: "Packing", label: "Packing" },
        ],
      },
      {
        title: "Store Req Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Approved", label: "Approved" },
          { value: "Partially_Issued", label: "Partially_Issued" },
          { value: "Closed", label: "Closed" },
        ],
      }
    ],
  };

  const showFormHandler = (item, action,poType) => () => {
 if (action === "grnEntry") {
      if(item.poType=="PO" || item.poType == "Jo_Purchase_Order"){
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <GrnEntry
              poType = {poType}
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            />
          ),
          showModal: true,
        })
      );
      }else{
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
              <ServiceGrnEntry
                poType = {poType}
                onCancel={() => dispatch(modalActions.hideModalHandler())}
                selectedItem={{ ...item }}
  
              />
            ),
            showModal: true,
          })
        );
      }
    }else if (action === "viewPo") {


     handleDownload(item.fileName)
    }
  };

  const searchDetails = async (values) => {
    //  procMaps
    if(values.clicked=="Search"){
    const orderapi =  "/storesReqItems/searchPrItems";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setPo(returnObject);
    }else{
      setPo([])
    }
  }else{
    const orderapi = `/storesReqItems/excelReport`;
      console.log(orderapi)
      const returnObject = await post(api + orderapi,values);
      if(Number(returnObject.status)!=0){
        console.log(returnObject)
        window.open(`${downloadLink}excelDownloads/FY2023/StoresDownloads/${returnObject.fileLocation}`,'_blank', 'noreferrer')
      }
  }
}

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

function onSubmit(values) {
  console.log(values);
  values.random = Math.random()  
  setdefaultValues(values)      
  searchDetails(values)
}
  return (
    <div className={classes.container}>
      {/* <SearchCard
        title="Material Issue Search"
        onHeaderClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName=""
          btButtons={
            <Row className="col-12 d-flex justify-content-end">
              <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                Search
              </Button>
              <Button  type="submit" name="excel" variant="secondary" className={classes.btn}>
                Export Excel
              </Button>
              <Button variant="danger" className={classes.btn}>
                Cancel
              </Button>
            </Row>
          }
        ></CreateForm>
      </SearchCard>
      <SimpleCard md={12}>
        {<Table
          cols={OrderTable(showFormHandler, actions)}
          data={po}
          rows={10}
        />}
      </SimpleCard> */}


      <NewTable
        cols={OrderTable(
          showFormHandler,
          actions
        )}
        data={po}
        // includeCheck = {1}
          // checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="Material Issue Search"
        // showPlusCircle={true}
        // // defaultValues={defaultValues}
        // handleAddClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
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
export default POSearch;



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
