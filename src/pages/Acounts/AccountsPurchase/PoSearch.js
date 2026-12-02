import React, { useCallback, useEffect, useState } from "react";
import {
  Button, Col, CreateForm,
  Row, SearchCard, SimpleCard, Table,
  alertActions, api, classes, downloadLink, modalActions, useDispatch, useFetch,
  useSelector
} from '../../../Components/CommonImports/CommonImports';
import GrnEntry from "../../PurchasePages/PoSearch/GrnEntry/GrnEntry";
import ServiceGrnEntry from "../../PurchasePages/PoSearch/GrnEntry/ServicePoEntry";
import PoAdvance from "../../PurchasePages/PoSearch/PoAdvance/PoAdvance";
import OrderTable from "./PoTable";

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
  const [excelItems, setExcelItems] = useState([]);
   const [suppliers,setSuppliers]=useState([{ value: "", label: "Select" }])
  const [requestNo, setRequestNo] = useState(0);
  const [company,setCompany] = useState([{ value: "", label: "Select" }])
  const [bankAccs,setBankAccs]=useState([{ value: "", label: "Select" }])
  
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

  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialOrders = await post(api + "/poMaster/listGrnEntries" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedsuppliers = await get(api + "/supplier/loadOptions");
    const loadedCompany =await get(api + "/company/loadOptions")
    console.log(loadedCompany)
    const reqNo = await post(api + "/poMaster/loadReqNo",{"random":Math.random()});
    const currentYear = new Date().getFullYear()-2000;
    const currentMonth = new Date().getMonth()+1; 
    const loadedbanks = await get(api + "/bankAccs/loadOptions");
    const loadCostCenter =await get(api + "/costCenter/loadOptions")
    if (response.ok){
      setPo(initialOrders);  
      setSuppliers([...suppliers,...loadedsuppliers])
      setCompany([...company,...loadedCompany])
      currentMonth>=4 && setRequestNo(`${currentYear}/${currentYear+1}-0000${Number(reqNo)+1}`)
      currentMonth<4 && setRequestNo(`${currentYear-1}/${currentYear}-0000${Number(reqNo)+1}`)
      setBankAccs([...loadedbanks])
   // setCostCenter([...costCenter, ...loadCostCenter]);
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
  const  savePayements = async (poAdvance)=>{
    const localApi = poAdvance.poAdvanceId ? '/poAdvance/edit':'/poAdvance/create';
    const newPayment = await post(api+localApi, poAdvance)
console.log(newPayment)

    if (response.ok) {
      //const loadedinvoices = await get(api + "/payments/create");
     // setInvoices(loadedinvoices)
      if(poAdvance.poAdvanceId){
       
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Po Advance Payment Updated Successfully","success")
    //    setPo(po.map(((poMaster) => poMaster.poId === poAdvance.poId ? newPayment.po : poMaster)))
      }else{
     //   setPo(po.map(((poMaster) => poMaster.poId === poAdvance.poId ? newPayment.po : poMaster)))
   
         dispatch(modalActions.hideModalHandler())
        AlertHandler("Po Advance Saved Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Payment Details Failed To Save","danger")
    }
  }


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
         
          { value: "Approved", label: "Approved" },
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
          modalWidth: '72%',
          modalLeft: '16%',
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
      }
    }else if (action === "viewPo") {


     handleDownload(item.fileName)
    }else if (action === "poAdvance") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <>
            {
              <PoAdvance
                selectedItem = {item}
                showFormHandler={showFormHandler}
                onCancel={() => dispatch(modalActions.hideModalHandler())}
                banks= {bankAccs}
                saveDetails={savePayements}
              ></PoAdvance>
            }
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
    const orderapi =  "/poMaster/search";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setPo(returnObject);
    }else{
      setPo([])
    }
  }else{
    const orderapi = selectedChecks>=1 ? `/poMaster/selectedEexcelReport`:`/poMaster/excelReport`;
      console.log(orderapi)
      const returnObject = await post(api + orderapi,selectedChecks>=1 ? excelItems :values);
      if(Number(returnObject.status)!=0){
        console.log(returnObject)
        window.open(`${downloadLink}excelDownloads/PurchaseDownloads/${returnObject.fileLocation}`,'_blank', 'noreferrer')
      }
  }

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
        return obj.poId !== item.poId;
      })
    );
    console.log(selectedItems);
  }
};

  function onSubmit(values) {
    console.log(values);
    values.random = Math.random()
    searchDetails(values)
  }

  const filterFields = ["poNo","supplier.supplierName"]

  return (
    <div className={classes.container}>
      <SearchCard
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
        {<Table
          cols={OrderTable(showFormHandler, actions)}
          data={po}
          rows={10}
          includeCheck = {1}
          checkBoxEvent={onCheckBoxEvent}
          filterFields={filterFields}
        />}
      </SimpleCard>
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
