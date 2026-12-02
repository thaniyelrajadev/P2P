import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import SearchCard from "../../../UI/cards/SearchCard";
import Modal from "../../../UI/Modal/Modal";
import classes from "./orders.module.css";
import { data } from "./data";
import SimpleCard from "../../../UI/cards/SimpleCard";
import { Row, Col,Alert ,Button} from "react-bootstrap";
import PurchaseRequestTable from "./GateEntryTable";
import PurchaseRequestForm from "./GateEntryForm";
import Table from "../../../Components/tables/DataGridTable";
import api,{downloadLink} from "../../../Api";
import useFetch, { Provider } from "use-http";
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";
import Popupcard from "../../../UI/cards/Popupcard";

const rowWiseFields = 4;

function MaterialRequestSearch(props) {
  const [entrys, setEntrys] = useState([]);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState,setLoadState] =useState(Math.random());
  const [suppliers,setSuppliers]=useState([{ value: "", label: "Select" }])
  const [requestNo, setRequestNo] = useState(0);
  const [company,setCompany] = useState([{ value: "", label: "Select" }])
  const [selectedItems, setSelecetedItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
  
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
  const loadInitialEntrys = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialProds = await post(api + "/grnEntry/listForDepartment",{"randomId":Math.random(),"departmentIds":localStorage.departments.split(",")});
    const loadedsuppliers = await get(api + "/supplier/loadOptions");
     if (response.ok) 
     if(initialProds.length>1){
      setEntrys(initialProds);
     
     }
     setSuppliers(loadedsuppliers)
    }, [post, response]);

  useEffect(() => {
    loadInitialEntrys();
  }, [loadInitialEntrys]); // componentDidMount

 
  const actions = ["edit","productForm","approvalForm","materialForm"];

  const entrysave = async (products) => {
    const newProduct = await post(api + "/grnEntry/updateStatusDept", products);

    if (response.ok) {
      if (response.status==1) {
        setEntrys(response.grnEntries);
        dispatch(modalActions.hideModalHandler());
        AlertHandler(response.message, "success");
      } else {
        dispatch(modalActions.hideModalHandler());
        AlertHandler(response.message, "danger");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Stock Update Failed To Save", "danger");
    }
  };

  const showFormHandler = (item, action) => () => {
    if (action == "updateStock") {
      entrysave(selectedItems);
    }else if (action === "edit") {
        console.log({...item})
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
                <PurchaseRequestForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={item}
                  saveFunction = {entrysave}
                />
              ),
              showModal: true,
          })
        );
      }else  if (action == "approvalForm") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
              <>
                
              </>
            ),
            showModal: true,
          })
        );
      }
  };


  const onCheckBoxEvent = (item, target) => {
    if (target) {
        setSelecetedItems((prevState) => [...prevState, item]);
        console.log(selectedItems);
    } else {
      setSelecetedItems(
        selectedItems.filter(function (obj) {
          return obj.grnId !== item.grnId;
        })
      );
      console.log(selectedItems);
    }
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
      // {
      //   title: "Supplier",
      //   type: "select",
      //   name: "department",
      //   contains: "Select",
      //   options: suppliers,
      // }
    ],
  };

  const searchDetails = async (values) => {
    //  procMaps
    if(values.clicked=="Search"){
    const orderapi =  "/grnEntry/searchGrnEntries";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setEntrys(returnObject);
    }else{
      setEntrys([])
    }
  }else{
    const orderapi = `/grnEntry/excelReport`;
      console.log(orderapi)
      const returnObject = await post(api + orderapi,values);
      if(Number(returnObject.status)!=0){
        console.log(returnObject)
        window.open(`${downloadLink}excelDownloads/FY2023/grnEntries/${returnObject.fileLocation}`,'_blank', 'noreferrer')
      }
  }
  }
  
  function onSubmit(values) {
    console.log(values);
    values.random = Math.random()        
    searchDetails(values)
  }

  return (
    <div className={classes.container}>
      <SearchCard
        title="GRN Items Search"
        buttonName="Add"
        onHeaderClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
        bottonShow={true}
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
      <Row>
        <Col md={3}>
          <Button
            className={classes.btn}
            onClick={showFormHandler({}, "updateStock")}
          >
            Approve Grn
          </Button></Col>
        </Row>
          <Table
          rows={10}
            cols={PurchaseRequestTable(showFormHandler, actions)}
            data={entrys}
            includeCheck = {1}
            striped
            checkBoxEvent={onCheckBoxEvent}
          />
      </SimpleCard>
    </div>
  );
}

export default MaterialRequestSearch;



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
