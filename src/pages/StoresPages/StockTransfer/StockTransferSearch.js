import React, { useCallback, useEffect, useState } from "react";

import {
  CreateForm,
  SearchCard, SimpleCard,
  Table, alertActions,
  api,
  classes,
  downloadLink,
  modalActions,
  useDispatch,
  useFetch,
  useSelector
} from '../../../Components/CommonImports/CommonImports';
import NewTable from "../../../Components/NewTable/NewTable";


import StockTransferForm from "./StockTransferForm";
import TransferSearchTable from "./TransferSearchTable";

const rowWiseFields = 4;


function StockTransferSearch(props) {
  const [storeReqs, setStoreReqs] = useState([]);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState, setLoadState] = useState(Math.random());
  const [requestNo, setRequestNo] = useState(0);
  const [departments, setDepartments] = useState([{ value: 0, label: "Select" }]);
  const [materialCat, setMaterialCat] = useState([{ value: 0, label: "Select" }]);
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
      }, {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      },
      {
        title: "Depatment",
        type: "select",
        name: "departmentId",
        validationProps: "Please select Shift",
        contains: "Select",
        options: departments,
      },
      {
        title: "Request Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Requested", label: "Requested" },
          { value: "Approved", label: "Approved" },
          { value: "Partially_Issued", label: "Partially_Issued" },
          { value: "Closed", label: "Closed" },
        ],
      }
    ],
  };
  const loadInitialstoreReqs = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedcusts = await get(api + "/department/loadOptions");
    const initialProds = await post(api + "/storesRequest/storeRequests", { "random": Math.random(), "year": new Date().getFullYear(), "departmentIds": localStorage.departments.split(",") });
    // const initialReqNo = await post(api + "/storesRequest/loadReqNo",{"random":Math.random(),"year":new Date().getFullYear()});
    console.log(initialProds)
    const currentYear = new Date().getFullYear();
    const loadCat = await get(api + "/materialCategory/loadOptions")
    if (response.ok) {
      setStoreReqs(initialProds);
      setDepartments([...departments, ...loadedcusts])
      setMaterialCat([...materialCat, ...loadCat])
      // setRequestNo(`SR-${currentYear}-00${Number(initialReqNo)+1}`);
    }
  }, [get, response, loadState]);

  useEffect(() => {
    loadInitialstoreReqs();
  }, [loadInitialstoreReqs]); // componentDidMount

  const saveDetails = async (pr) => {
    //  procMaps
    if (!pr.storesRequestId) {

    }
    const orderapi = pr.storesRequestId ? "/storesRequest/update" : "/storesRequest/create";
    console.log(orderapi);
    console.log(pr);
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

  /* Commanded For Common Approval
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
    };  */

  const saveApproval = async (pr) => {


    //  procMaps
    const orderapi = "/approvalHist/update";
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "success");
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
    }
  };


  const handleDownload = async (item) => {

    const orderapi = "/jasperReports/materialReport";

    const returnObject = await post(api + orderapi, { storesRequestId: item.storesRequestId, random: Math.random() });
    console.log(returnObject)

    if (response.ok) {
      //    window.open(`${downloadLink}Generated/${returnObject}`,'_blank', 'noreferrer')
    }
  };


  const actions = ["edit", "productForm", "approvalForm", "viewApproved", "materialForm"];

  const showFormHandler = (item, action) => () => {
    if (action == "productForm") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '92%',
          modalLeft: '6.5%',
          selectedForm: (
            <StockTransferForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              matcategory={materialCat}
              selectedItem={selectedData}
              saveFunction={saveDetails}
              reqNo={requestNo}
            />
          ),
          showModal: true,
        })
      )
    } else if (action === "print") {
      handleDownload(item)
    }
  };

  function onSubmit(values) {
    console.log(values);
    values.random = Math.random()
    //values.departmentId = localStorage.departmentId ==="Foundry" ? localStorage.departmentId : values.departmentId
    searchDetails(values)
  }

  const searchDetails = async (values) => {
    //  procMaps
    const orderapi = "/storesRequest/search";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if (returnObject.length > 0) {
      setStoreReqs(returnObject);
    } else {
      setStoreReqs([])
    }
  }

  const filterFields = [
    "requestNo", "user.userName", "requestDate", "purpose"
  ];
  const [defaultValues, setDefaultValues] = useState({})
  const onCancel = () => {
    console.log(23);
    setDefaultValues({ "status": "Select", "department": "Select", "toDate": "", "fromDate": "" })
    loadInitialstoreReqs()
  }

  return (
    <div className={classes.container}>
      {/* <SearchCard
        title="Stock Transfer Search"
        buttonName="Add"
        onHeaderClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          defaultValues={defaultValues}
          onCancel={onCancel}
          buttonName="Search"
        ></CreateForm>
      </SearchCard>
      <SimpleCard md={12}>
        
          <Table
          filterFields={filterFields}
            cols={TransferSearchTable(showFormHandler, actions,localStorage.departmentId)}
            data={storeReqs}
            rows={10}
            striped
          />
        
      </SimpleCard> */}


      <NewTable
        cols={TransferSearchTable(
          showFormHandler,
          actions, localStorage.departmentId

        )}
        data={storeReqs}
        filterFields={filterFields}
        striped

        rows={25}
        title="Stock Transfer Search"
        showPlusCircle={true}
        handleAddClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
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

export default StockTransferSearch;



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
