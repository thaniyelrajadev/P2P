import React, { useCallback, useEffect, useState } from "react";
import {
  Button, Col, CreateForm,
  Row, SearchCard, SimpleCard, Table,
  alertActions, api, classes,
  modalActions, useDispatch, useFetch,
  useSelector
} from '../../../Components/CommonImports/CommonImports';
import PurchaseRequestForm from "./GateEntryForm";
import PurchaseRequestTable from "./GateEntryTable";
const rowWiseFields = 4;

function MaterialRequestSearch(props) {
  const [entrys, setEntrys] = useState([]);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState,setLoadState] =useState(Math.random());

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
      },{
        title: "Grn No",
        type: "text",
        name: "grnNumber",
        contains: "text",
        inpprops: {
          format: "dd/mm/yy",
                },
       },
       {
        title: "Po No",
        type: "text",
        name: "poNo",
        contains: "text",
        inpprops: {
          format: "dd/mm/yy",
                },
       },
    ],
  };
  const loadInitialEntrys = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialProds = await post(api + "/grnEntry/inwardEntrys",{"randomId":Math.random()});
    if (response.ok) {
    if(initialProds.length>0){
      setEntrys(initialProds)};
    }else{
      setEntrys([])
    }
    
    }, [get, response,loadState]);

  useEffect(() => {
    loadInitialEntrys();
  }, [loadInitialEntrys]); // componentDidMount

  const entrysave = async (products) => {
    const newProduct = await post(api + "/grnEntry/updateStock", products);
    if (response.ok) {
      if (1) {
        loadInitialEntrys()
        dispatch(modalActions.hideModalHandler());
        AlertHandler(response.message, "success");
      } else {
        loadInitialEntrys()
        dispatch(modalActions.hideModalHandler());
        AlertHandler(response.message, "danger");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Stock Update Failed To Save", "danger");
    }
  };
  const actions = ["edit","productForm","approvalForm","materialForm"];

  const showFormHandler = (item, action) => () => {
    if (action == "updateStock") {
       entrysave(selectedItems);
      // console.log(selectedItems)
      // AlertHandler("Stock Updated Successfully", "success");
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

  const onSelectCheckBox = () => {
    setSelectedChecks(selectedChecks + 1);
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
  const searchDetails = async (values) => {
    //  procMaps
    const orderapi =  "/grnEntry/searchGrnEntries";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setEntrys(returnObject);
    }else{
      setEntrys([])
    }
    
   
  };

  function onSubmit(values) {
    values.random = Math.random();
    values.grnStatus = "FinanceApproved"
    console.log(values);
    searchDetails(values);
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
            Update Stock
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
