import React, { useCallback, useEffect, useState } from "react";
import {
  CreateForm,
  SearchCard, SimpleCard, Table,
  alertActions, api, classes,
  modalActions, useDispatch, useFetch,
  useSelector
} from '../../../Components/CommonImports/CommonImports';
import PurchaseRequestForm from "./MaterialRequestForm";
import PurchaseRequestTable from "./MaterialRequestTable";
import ApprovalForm from './RequestStatusForm/ApprovalForm';
import ViewApproved from './RequestStatusForm/ViewApproved';
import NewTable from "../../../Components/NewTable/NewTable";

const rowWiseFields = 4;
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

function MaterialRequestSearch(props) {
  const [storeReqs, setStoreReqs] = useState([]);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState,setLoadState] =useState(Math.random());
  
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
  const loadInitialstoreReqs = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialProds = await post(api + "/storesRequest/approvedStoreRequests",{"random":Math.random()});
    if (response.ok) setStoreReqs(initialProds);
    }, [get, response,loadState]);

  useEffect(() => {
    loadInitialstoreReqs();
  }, [loadInitialstoreReqs]); // componentDidMount

  const saveDetails = async (pr) => {
    //  procMaps
    if(!pr.storesRequestId){

    }
    const orderapi = pr.storesRequestId ? "/storesRequest/update" : "/storesRequest/create";
    console.log(orderapi);
    console.log(pr);
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      if (pr.purchaseRequestId) {
        setStoreReqs(
          storeReqs.map((odr) =>
            odr.purchaseRequestId === returnObject.retValues.materialPR.purchaseRequestId
              ? returnObject.retValues.materialPR
              : odr
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "success");
      } else if (returnObject.retValues.materialPR.purchaseRequestId > 0) {
        setStoreReqs([returnObject.retValues.materialPR, ...storeReqs]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
    }
  };

  const saveApproval = async (pr) => {
    //  procMaps
    const orderapi = "/storesRequest/approval";
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      if (pr.storesRequestId) {
        setStoreReqs(
          storeReqs.map((odr) =>
            odr.storesRequestId === returnObject.retValues.storeRequest.storesRequestId
              ? returnObject.retValues.storeRequest
              : odr
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "success");
      } else if (returnObject.retValues.storeRequest.storesRequestId > 0) {
        setStoreReqs([returnObject.retValues.storeRequest, ...storeReqs]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
    }
  };

  const actions = ["edit","productForm","approvalForm","viewApproved","materialForm"];

  const showFormHandler = (item, action) => () => {
    if (action == "productForm") {
         dispatch(
            modalActions.showModalHandler({
              selectedData: { ...item },
              selectedForm: (
                <PurchaseRequestForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={selectedData}
                  saveFunction = {saveDetails}
                />
              ),
              showModal: true,
            })
          )
    }else if (action === "edit") {
        console.log({...item})
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
                <PurchaseRequestForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={item}
                  saveFunction = {saveDetails}
                />
              ),
              showModal: true,
          })
        );
      }else  if (action == "approvalForm") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '92%',
          modalLeft: '6.5%',
            selectedForm: (
              <>
                {(
                  <ApprovalForm
                    selected={item}
                    saveFunction={saveApproval}
                    onCancel = {() => dispatch(modalActions.hideModalHandler())}
                    loadState={loadState}
                  ></ApprovalForm>
                ) }
              </>
            ),
            showModal: true,
          })
        );
      }else  if (action == "viewApproved") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
              <>
                {(
                  <ViewApproved
                    selected={item}
                    saveFunction={saveApproval}
                    onCancel = {() => dispatch(modalActions.hideModalHandler())}
                    loadState={loadState}
                  ></ViewApproved>
                ) }
              </>
            ),
            showModal: true,
          })
        );
      }
  };

  function onSubmit(values) {
    console.log(values);
    values.random = Math.random()
    searchDetails(values)
  }

  const searchDetails = async (values) => {
    //  procMaps
    const orderapi =  "/storesRequest/search";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setStoreReqs(returnObject);
    }else{
      setStoreReqs([])
    }
  }
    

  return (
    <div className={classes.container}>
      {/* <SearchCard
        title="Material Request Search"
        buttonName=""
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
        
          <Table
            cols={PurchaseRequestTable(showFormHandler, actions)}
            data={storeReqs}
            rows={10}
            striped
          />
        
      </SimpleCard> */}


      <NewTable
        cols={PurchaseRequestTable(
          showFormHandler,
          actions

        )}
        data={storeReqs}

        striped

        rows={25}
        title="Material Request Search"
        // showPlusCircle={true}
        // handleAddClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
      />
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
