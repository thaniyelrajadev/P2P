import React, { useCallback, useEffect, useState } from "react";
import {
  CreateForm,
  SearchCard, SimpleCard, Table,
  alertActions, api, classes,
  modalActions, useDispatch, useFetch,
  useSelector
} from '../../../Components/CommonImports/CommonImports';
import StockInwardForm from "./StockInwardForm";
import PurchaseRequestTable from "./StockInwardTable";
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
      title: "Inward Type",
      type: "select",
      name: "inwardType",
      contains: "select",
      options:[ { value: "", label: "Select" },
      { value: "Internal_Movement", label: "Internal Stock Movement" },
      { value: "Bill_Entry", label: "Bill Entry" },
      { value: "Return_Reject", label: "Return Reject" },
      { value: "Return", label: "Return" }]
    },
    {
      title: "Department",
      type: "select",
      name: "inwardDepartment",
      contains: "Select",
      options: [
        { value: "Select", label: "Select" },
        { value: "Foundry", label: "Foundry" },
        { value: "Machining", label: "Machining" },
        { value: "Quality", label: "Quality" },
        { value: "Purchase", label: "Purchase" },
        { value: "Stores", label: "Stores" },
        { value: "Administration", label: "Administration" },
        { value: "Production", label: "Production" },
        { value: "IT", label: "IT" },
        { value: "Machine_Shop", label: "Machine Shop" },
        { value: "Maintainence", label: "Maintainence" },
        { value: "OutSource", label: "OutSource" },
        { value: "NPD", label: "NPD" },
        { value: "ToolRoom", label: "ToolRoom" },
        { value: "HR", label: "HR " },
        { value: "Packing", label: "Packing" }
      ],
    }
  ],
};

function StockInwardSearch(props) {
  const [matInwards, setMatInwards] = useState([]);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState,setLoadState] =useState(Math.random());
  const [materials,setMaterials] = useState([{ value: "", label: "Select" }]);
  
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
  const loadInitialProducts = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialProds = await get(api + "/materialInward/listInwards");
    const loadedmaterials = await get(api + "/material/loadOptions");
   
    if (response.ok) setMatInwards(initialProds.length>0 ? initialProds : []);
  // By Sakthi  setMaterials([...materials,...loadedmaterials])
    }, [get, response,loadState]);

  useEffect(() => {
    loadInitialProducts();
  }, [loadInitialProducts]); // componentDidMount

  const productSave = async (product) => {
    const newProduct = await post(api + "/materialInward/create", product);
    if (response.ok) {
      if (product.productId) {
        setMatInwards(
          matInwards.map((prod) =>
            prod.productId === product.productId ? product : prod
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Product Updated Successfully", "success");
      } else {
        setMatInwards([...matInwards, newProduct]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Product Created Succesfully", "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Product Details Failed To Save", "danger");
    }
  };
  const actions = ["edit","productForm","approvalForm","materialForm"];

  const showFormHandler = (item, action) => () => {
    if (action == "productForm") {
         dispatch(
            modalActions.showModalHandler({
              selectedData: { ...item },
              modalWidth: '48%',
              modalLeft: '26%',
              selectedForm: (
                <StockInwardForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={selectedData}
                  saveFunction = {productSave}
                  materials = {materials}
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
            modalWidth: '48%',
            modalLeft: '26%',
            selectedForm: (
                <StockInwardForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={item}
                  saveFunction = {productSave}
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
  const searchDetails = async (values) => {
    //  procMaps
    if(values.clicked=="Search"){
    const orderapi =  "/materialInward/searchMaterialInward";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setMatInwards(returnObject);
    }else{
      setMatInwards([])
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
      {/* <SearchCard
        title="Stock Inward Search"
        buttonName="Add"
        onHeaderClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
        bottonShow={showModal}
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
            data={matInwards}
            striped
            rows={10}
          />
        
      </SimpleCard> */}


      <NewTable
        cols={PurchaseRequestTable(
          showFormHandler,
          actions

        )}
        data={matInwards}

        striped

        rows={25}
        title="Stock Inward Search"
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

export default StockInwardSearch;

function onSubmit(values) {
  console.log(values);
}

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
