import React, { useCallback, useEffect, useState } from "react";
import {
  CreateForm,
  SearchCard, SimpleCard,
  Table, alertActions,
  api,
  classes,
  modalActions,
  useDispatch,
  useFetch,
  useSelector
} from '../../../Components/CommonImports/CommonImports';
import StockInwardForm from "./GateEntryForm";
import PurchaseRequestTable from "./GateEntryTable";

const rowWiseFields = 4;

function StockInwardSearch(props) {
  const [products, setProducts] = useState([]);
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
        title: "Supplier Name",
        type: "text",
        name: "supplierName",
        contains: "text",
        inpprops: {
          format: "dd/mm/yy",
                },
       },
       {
        title: "Po No",
        type: "text",
        name: "poNumber",
        contains: "text",
        inpprops: {
          format: "dd/mm/yy",
                },
       },
    ],
  };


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
    const initialProds = await get(api + "/gateEntry/gateEntries");
    if (response.ok) setProducts(initialProds.length > 0 ? initialProds : []);
    }, [get, response,loadState]);

  useEffect(() => {
    loadInitialProducts();
  }, [loadInitialProducts]); // componentDidMount

  const productSave = async (product) => {
    const newProduct = await post(api + "/gateEntry/create", product);
    if (response.ok) {
      if (product.productId) {
        setProducts(
          products.map((prod) =>
            prod.productId === product.productId ? product : prod
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Gate Entry Updated Successfully", "success");
      } else {
        setProducts([...products, newProduct]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Gate Entry Created Succesfully", "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Gate Entry Details Failed To Save", "danger");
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
    const orderapi =  "/gateEntry/searchGateEntries";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setProducts(returnObject);
    }else{
      setProducts([])
    }
    
   
  };

  function onSubmit(values) {
    values.random = Math.random();
    console.log(values);
    searchDetails(values);
  }

  return (
    <div className={classes.container}>
      <SearchCard
        title="Gate Entry Search"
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
            rows={10}
            striped
          />
        
      </SimpleCard>
    </div>
  );
}

export default StockInwardSearch;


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
