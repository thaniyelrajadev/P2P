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
import GrnEntry from "../../PurchasePages/PoSearch/GrnEntry/GrnEntry";
import ServiceGrnEntry from "../../PurchasePages/PoSearch/GrnEntry/ServicePoEntry";
import OrderTable from "./PoTable";
import AddGrn from "../../PurchasePages/PoSearch/GrnEntry/AddGrn";
import NewTable from "../../../Components/NewTable/NewTable";
import { generateToken } from "../../../Components/GenerateToken";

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
  const [suppliers,setSuppliers]=useState([{ value: "", label: "Select" }])
  const [requestNo, setRequestNo] = useState(0);
  const [company,setCompany] = useState([{ value: "", label: "Select" }])
  const [poType,setPoType] = useState()
   
  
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

  const requestsave = async (values) =>{
    const newPo = await post(api + "/grnEntry/create", values);
    console.log(values)
    if (response.ok) {
      
    //    loadInitialData();
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Grn Entry Created Successfully", "success");
     
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Grn Entry Details Failed To Save", "danger");
    }
  };

  const loadInitialData = useCallback(async () => {

    const fromDate = new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
    

    // const { ok } = response // BAD, DO NOT DO THIS
    const initialOrders = await post(api + "/poMaster/listGrnEntries" ,{"fromDate" : fromDate,"id":generateToken(),"loadTime":Date().toLocaleString()});
    const loadedsuppliers = await get(api + "/supplier/loadOptions");
    const loadedCompany =await get(api + "/company/loadOptions")
    console.log(loadedCompany)
   
    if (response.ok){
      setPo(initialOrders);  
      setSuppliers([...suppliers,...loadedsuppliers])
      setCompany([...company,...loadedCompany])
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
        title: "Supplier",
        type: "select",
        name: "supplierId",
        contains: "Select",
        options: suppliers,
      },
      {
        title: "PO Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Approved", label: "Approved" },
          { value: "Partially_Received", label: "Partially_Received" },
        ],
      }
    ],
  };


  const showFormHandler = (item, action,poType) => () => {
 if (action === "grnEntry") {
      // if(item.poType=="PO" || item.poType == "Jo_Purchase_Order"){
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '72%',
          modalLeft: '16%',
          selectedForm: (
            <AddGrn
              poType = {poType}
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              saveFunction={requestsave}
            />
          ),
          showModal: true,
        })
      );
     /*  }else{
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '72%',
            modalLeft: '16%',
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
      } */
    }else if (action === "viewPo") {


     handleDownload(item.fileName)
    }
  };
  const searchDetails = async (values) => {
    //  procMaps
    // if(values.clicked=="Search"){
    const orderapi =  "/poMaster/search";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setPo(returnObject);
    }else{
      setPo([])
    }
  // }
}
  function onSubmit(values) {
    console.log(values);
    values.random = Math.random()
    const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
    values.fromDate = fromDate
    searchDetails(values)
  }

  const filterFields = ["poNo","supplier.supplierName"]

  return (
    <div className={classes.container}>
      {/* <SearchCard
        title="Purchase Order Search"
        onHeaderClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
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
        {<Table
          cols={OrderTable(showFormHandler, actions)}
          data={po}
          rows={10}
          filterFields={filterFields}
        />}
      </SimpleCard> */}


       <NewTable
        cols={OrderTable(
          showFormHandler,
          actions

        )}
        data={po}

        striped

        rows={25}
        title="Purchase Order Search"
        // showPlusCircle={true}
        // handleAddClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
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
