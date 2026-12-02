import React, { useCallback, useEffect, useState } from "react";
import {
  CreateForm,
  SearchCard, SimpleCard, Table,
  alertActions, api, classes,
  modalActions, useDispatch, useFetch,
  useSelector
} from '../../../Components/CommonImports/CommonImports';
import PurchaseRequestForm from "./DamagedGoodsForm";
import PurchaseRequestTable from "./DamagedGoodsTable";
import QtyForm from "./PoStatusForm/QtyForm";
import TransferForm from './PoStatusForm/TransferForm';
import NewTable from "../../../Components/NewTable/NewTable";
const rowWiseFields = 4;
const template = {
  fields: [
    {
      title: "Product Name",
      type: "text",
      name: "tensile",
      contains: "text",
      inpprops: {
        minlength: 0,
        maxlength: 30,
      },
    },
    {
      title: "Customer Name",
      type: "text",
      name: "tensile",
      contains: "text",
      inpprops: {
        minlength: 0,
        maxlength: 30,
      },
    },
    {
      title: "Internal Part No",
      type: "text",
      name: "tensile",
      contains: "text",
      inpprops: {
        minlength: 0,
        maxlength: 30,
      },
    },
    {
      title: "Product Category",
      type: "select",
      name: "outsouredTo",
      contains: "Select",
      options: [
        { value: "", label: "Select" },
        { value: 1, label: "Category 1" },
        { value: 2, label: "Category 2" },
      ],
    },
  ],
};

function MaterialSearch(props) {
  const [products, setProducts] = useState([]);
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
    const initialProds = await get(api + "/damagedGoods/listInwards");
    const loadedmaterials = await get(api + "/material/loadOptions");
  
    if (response.ok) setProducts(initialProds.length>0 ? initialProds : []);
  // By Sathi  setMaterials([...materials,...loadedmaterials])
    }, [get, response,loadState]);

  useEffect(() => {
    loadInitialProducts();
  }, [loadInitialProducts]); // componentDidMount

  const productSave = async (product) => {
    const newProduct = await post(api + "/damagedGoods/create", product);
   
    if (response.ok) {
      if (product.materialInwardId) {
        setProducts(
          products.map((prod) =>
            prod.productId === product.productId ? product : prod
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Product Updated Successfully", "success");
      } else {
        setProducts([...products, newProduct]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Damage Goods Saved Succesfully", "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Damaged Goods Details Failed To Save", "danger");
    }
  };
  const actions = ["edit","productForm","approvalForm","materialForm"];

  const showFormHandler = (item, action) => () => {
    if (action == "productForm") {
         dispatch(
            modalActions.showModalHandler({
              selectedData: { ...item },
              modalWidth: '38%',
              modalLeft: '31%',
              selectedForm: (
                <PurchaseRequestForm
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
                <PurchaseRequestForm
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={item}
                  saveFunction = {productSave}
                  materials = {materials}
                />
              ),
              showModal: true,
          })
        );
      }else  if (action == "approvalForm") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
          modalLeft: '38%',
            selectedForm: (
              <>
                {(
                  <QtyForm
                    selected={item}
                    saveFunction={productSave}
                    onCancel = {() => dispatch(modalActions.hideModalHandler())}
                    loadState={loadState}
                  ></QtyForm>
                ) }
              </>
            ),
            showModal: true,
          })
        );
      }else  if (action == "transfer") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
              <>
                {(
                  <TransferForm
                    selected={item}
                    saveFunction={productSave}
                    onCancel = {() => dispatch(modalActions.hideModalHandler())}
                    loadState={loadState}
                  ></TransferForm>
                ) }
              </>
            ),
            showModal: true,
          })
        );
      }
  };

  return (
    <div className={classes.container}>
      {/* <SearchCard
        title="Damaged Goods Search"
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
            data={products}
            striped
          />
      </SimpleCard> */}

      <NewTable
        cols={PurchaseRequestTable(
          showFormHandler,
          actions

        )}
        data={products}

        striped

        rows={25}
        title="Damaged Goods Search"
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

export default MaterialSearch;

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
