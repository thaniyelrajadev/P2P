import React, { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
    Button,
    CreateForm,
    Row,
    SearchCard, SimpleCard, Table,
    alertActions,
    api,
    classes,
    modalActions,
    useDispatch,
    useFetch,
    useSelector,
    Col,UploadForm, useHistory
} from '../../../Components/CommonImports/CommonImports';
import PoEntry from "../PoSearch//GeneratePo/PoEntry";
import JoPoEntry from '../PoSearch/JobOrderPo/JoPoEntry';
import ServicePoEntry from '../PoSearch/ServicePo/ServicePoEntry';
import ApprovalForm from "./PoStatusForm/ApprovalForm";
import PurchaseRequestForm from "./PurchaseRequestForm";
import PurchaseRequestTable from "./PurchaseRequestTable";
import NewTable from "../../../Components/NewTable/NewTable";
import CancelForm from './Cancel Po/ApprovalForm';
import { saveAs } from 'file-saver';
import CancelPr from "./Cancel Po/CancelPr";
import CeoPoEntry from "../PoSearch/GeneratePo/CeoPoEntry";
import AmendItem from "./Cancel Po/AmendItem";
import Spinner from "../../../Components/loader/Spinner";
import { generateToken } from "../../../Components/GenerateToken";

const styles = {
  upper: {
    
    padding: "0", // Add the padding property here
  },
  upperRow: {
    margin: '.5rem 1rem 0 1rem',
    padding: '0 1rem 0 1rem',
    backgroundColor: 'darkgrey',
    borderRadius:'1rem'
  }
};
const rowWiseFields = 4;



function PurchaseRequestSearch(props) {

  const history = useHistory()

  const [requests, setRequests] = useState([]);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  let [selectedItems, setSelectedItems] = useState([]);
  const [loadState, setLoadState] = useState(Math.random());
  const [selectedChecks, setSelectedChecks] = useState(0);
  const [suppliers,setSuppliers]=useState([{ value: "", label: "Select" }])
  const [defaultValues,setDefaultValues]=useState({unit:"PM 1",costCenter:1})
  const [department,setDepartment] = useState([{ value: "0", label: "Select" }])
  const [units,setUnits] = useState([])
  const [costCenter,setCostCenter] = useState([])
  const [multipleReqs,setMultipleReqs] = useState([])
  const [selectedReqs,setSelectedReqs] = useState([]);
  const [requestNo, setRequestNo] = useState(0);
  const [company,setCompany] = useState([{ value: "", label: "Select" }])
  const [poType,setPoType]=useState("PO")
  const [iGst,setIGst]=useState(false)
  const[igstAmt,setIgstAmt]=useState(0)
  const [gstTotal, setGstTotal] = useState(0);
  const [gross, setGross] = useState(0);
  const [net, setNet] = useState(0); 
  const[finalSubmit,setFinalSubmit]= useState({termsAndConId:"",roundOff:0,notes:""});
  const[render,setRender]=useState(Math.random())
  const location = useLocation();
  const [excelItems,setExcelItems]=useState([])
  const [matCategory,setMatcategory]=useState([{ value: "0", label: "Select" }])
  const [agents,setAgents] = useState([{ value: "", label: "Select" }])
  const [countryOrgins,setCountryOrgins] = useState([{ value: "", label: "Select" }])
  const [deliPorts,setDeliPorts] = useState([{ value: "", label: "Select" }])
  const [loadPorts,setLoadPorts] = useState([{ value: "", label: "Select" }])
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [waiting, setWaiting]=useState(false);
  console.log(location)

  const activityId = useSelector((state) => state.sideBar.activityId);
  const activityTittle = useSelector((state) => state.sideBar.activityTittle);
  
  const pathName = location.pathname;

  const onSelectCheckBox = () => {
    setSelectedChecks(selectedChecks + 1);
  };
  const matCat=pathName === "/purchase/ceoMatprsearch" ? {
    title: "Material Category",
    type: "searchSingleSelect",
    name: "matCat",
    contains: "searchSingleSelect",
    options: matCategory,
  } : { type: "hidden",
  name: "matCat",
  contains: "hidden",
  defaultValue:0 }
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
        type: "searchSingleSelect",
        name: "department",
        contains: "searchSingleSelect",
        options: department,
      },{
        title: "Unit",
        type: "select",
        name: "unit",
        contains: "Select",
        options: units,
      },{
        title: "Cost Center",
        type: "select",
        name: "costCenter",
        contains: "Select",
        options: costCenter,
      },{
        title: "Priority",
        type: "select",
        name: "priority",
        validationProps: "Please select Unit",
        contains: "Select",
        options: [{value:"Select",label:"Select"},
        {value:"Emergency",label:"Emergency"},
        {value:"High",label:"High"},
        {value:"Medium",label:"Medium"},
        {value:"Low",label:"Low"}],
      },matCat
      
     
    ],
  };
  const updateAmounts=()=>{
    setGstTotal(
      selectedItems.length>0
        ? selectedItems
            .map((item) => item.gstAmt)
            .reduce((prev, next) => Number(prev) + Number(next))
        : 0
    );
    setGross(
      selectedItems.length>0
        ? selectedItems
            .map((item) => item.amount)
            .reduce((prev, next) => Number(prev) + Number(next))
        : 0
    );
    setNet(gstTotal + gross);
  }
  const onCheckBoxEvent = (item, target) => {
    if (target) {
      setSelectedChecks(selectedChecks + 1);
      setSelectedReqs((prevState) => [...prevState, item.materialRequestId])
      setExcelItems((prevState) => [...prevState, item])
      console.log(selectedReqs)
     let alreadyAvail = selectedItems.find(
      old => {
        return old.material.materialId === item.material.materialId && 
        old.material.materialId != 1487 && 
        old.material.materialId != 1418 && 
        item.material.category !="Quality" &&
        item.specification == old.specification
      }
      )
      if (alreadyAvail?.purchaseRequestId) {
        item.poQty = Number(item.materialQty) - Number(item.oldPoQty)
        alreadyAvail.requestQty=[...alreadyAvail.requestQty,item.poQty]
        alreadyAvail.requests = Number(alreadyAvail.requests) + 1;
        if(!alreadyAvail.unit.split(",").includes(item.purchaseRequest.unit)){
          alreadyAvail.unit = alreadyAvail.unit + "," +item.purchaseRequest.unit
        }
      alreadyAvail.requestItems = [
          ...alreadyAvail.requestItems,
          Number(item.materialRequestId),
        ];
        if(alreadyAvail.expectedDate > item.expectedDate){
          alreadyAvail.dueDate = item.expectedDate
        }
        alreadyAvail.poQty = alreadyAvail.poQty+item.poQty
        alreadyAvail.amount =0;
        alreadyAvail.gstAmt =0;
        setSelectedItems(
          selectedItems.map((odr) =>
            odr.materialRequestId === alreadyAvail.materialRequestId
              ? alreadyAvail
              : odr
          )
        );
        alreadyAvail = {};
      } else {
        if(item.purchaseRequest.requestType=="Service"){
          setPoType("Service_Purchase_Order")
          item.poQty=Number(item.materialQty)-Number(item.oldPoQty)
          item.amount = item.unitPrice * item.poQty;
          item.discPerc=0
          item.discPrice=0
          item.gstAmt = (
            0 *
            item.poQty *
            0.01 *
            item.material.gst
          ).toFixed(2);
          item.itemName = item.specification
          item.costCenterDetails = item.costCenterDetails
          item.uomDetails = item.uomDetails
          item.uom = item.uom
          item.costCenter = item.costCenter
          item.unit = item.unit
          item.requestQty=[item.poQty]
          item.isRequest='Yes'
          item.requestItems = [Number(item.materialRequestId)];
        }else if(item.purchaseRequest.requestType=="JO"){
          setPoType("Jo_Purchase_Order")
          item.poQty = Number(item.materialQty) - Number(item.oldPoQty)        
          item.amount = item.material.lastPurchasePrice * item.materialQty;
          item.gstAmt = (
            0 *
            item.poQty *
            0.01 *
            item.material.gst
          ).toFixed(2);
          item.itemName = item.specification
          item.uom = item.uom
          item.costCenter = item.costCenter
          item.unit = item.unit
          item.costCenterDetails = item.costCenterDetails
          item.uomDetails = item.uomDetails
          item.purchaseRequest.unit = item.purchaseRequest.unit
          item.discPerc=0
          item.discPrice=0
        }else{
          item.poQty = Number(item.materialQty)-Number(item.oldPoQty)
          item.amount = item.unitPrice * (Number(item.poQty));
          item.costCenter = item.costCenter
          item.unit = item.unit
          item.gstAmt = (
            item.unitPrice *
            item.poQty *
            0.01 *
            item.material.gst
          ).toFixed(2);
          item.itemName = item.material.materialName
          item.uom = item.material.uom
          item.costCenter = item.costCenter          
        }
        item.discPerc=0
        item.discPrice=0
        item.status="Yet_To_Receive"
        item.specs = item.specification
        item.requestQty=[item.poQty]
        item.unit = item.purchaseRequest.unit
        item.gst = item.material.gst;
        item.requests = 1;
        item.isRequest='Yes'
        item.requestItems = [Number(item.materialRequestId)];
        item.dueDate = item.expectedDate
        item.unitPrice = item.unitPrice;
       // item.specs= ""  
        //console.log(item)
        setSelectedItems((prevState) => [...prevState, {...item}]);
        console.log(selectedItems);
      }
    } else {
      setSelectedChecks(selectedChecks - 1);
      setSelectedReqs( selectedReqs.filter(function (obj) {
        return obj !== item.materialRequestId;
      }))
      setSelectedItems(
        selectedItems.filter(function (obj) {
          return obj.materialRequestId !== item.materialRequestId;
        })
      );
      setRequests(requests.map(request=>(request.materialRequestId === item.materialRequestId ? {...item,poQty:item.oldPoQty} : request)))
       console.log(selectedItems);
      setExcelItems(excelItems.filter(function(obj){
        return obj
      }))
    }
    updateAmounts();
  };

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

  const setCostDetails = ()=>{
    console.log("costDetails")
    setGstTotal(
      selectedItems.length>0
        ? selectedItems
            .map((item) => item.gstAmt)
            .reduce((prev, next) => Number(prev) + Number(next))
        : 0
    )
    setGross(
      selectedItems.length>0
        ? selectedItems
            .map((item) => item.amount)
            .reduce((prev, next) => Number(prev) + Number(next))
        : 0
    );
    setNet(gstTotal + gross);
    console.log(net)
  }
 useEffect(()=>{setCostDetails();},[selectedItems])

 const finalSubmitHandler =(values)=>{
  setFinalSubmit({...finalSubmit,roundOff:values[0],notes:values[1]})
  console.log(finalSubmit)
  console.log(props.net)
}


 const loadInitialRequests = useCallback(async () => {
  setWaiting(true); 
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedsuppliers = await get(api + "/supplier/loadOptions");
     const loadedCompany =await get(api + "/company/loadOptions")
    const loadeddepts = await get(api+"/department/loadOptions");
    const loadedunits = await get(api+"/unitmaster/loadOptions");
    const loadedCosts = await get(api+"/costCenter/loadOptions");
    const matCats = await get(api+"/materialCategory/loadOptions");
    const loadedAgents = await post(api + "/loadCategories/loadOptions",{catName:"Agent Name"});
    const loadedCOI = await post(api + "/loadCategories/loadOptions",{catName:"Country Of Orgin"});
    const loadedLoadPorts = await post(api + "/loadCategories/loadOptions",{catName:"Loading Ports"});
    const loadedDelPorts = await post(api + "/loadCategories/loadOptions",{catName:"Port Of Delivery"});
    console.log(loadedCOI)
    // const fromDatePrev = new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
    const initialProds = await post(api + "/matrialPrItems/searchCeoPrItems", {
      // requestType: pathName === "/purchase/matprsearch" ? "Raw_Materials" : pathName === '/purchase/joprsearch'? "JO" : pathName === '/purchase/ceoMatprsearch'? "Raw_Materials" : "Service",
      // requestType:"",
      department:0,
      unit:'PM 1',
      costCenter:1,
      matCat:0,
      statusIn:["Approved","PO_Partially_Generated"],
      random:Math.random()
    });
    if (response.ok) {
      setWaiting(false); 
    setSuppliers([...suppliers, ...loadedsuppliers]);
    setCompany([...company,...loadedCompany])
    console.log(loadeddepts)
    setDepartment([...department,...loadeddepts])
    setUnits([...loadedunits])
    setCostCenter([...loadedCosts])
    setMatcategory([...matCategory,...matCats])
    setLoadPorts([...loadPorts,...loadedLoadPorts ])
    setCountryOrgins([...countryOrgins,...loadedCOI])
    setAgents([...agents,...loadedAgents])
    setDeliPorts([...deliPorts,...loadedDelPorts])
    const newLoadedProds = initialProds.map((intialProd)=>(Number(intialProd.purchaseRequestId)>0
      ? {...intialProd,
       remainingQty:intialProd.materialQty-intialProd.poQty,
       oldPoQty:intialProd.poQty,
      highlight:( Number(intialProd.amendPrice) || 0) > 0} : 
       {...intialProd, highlight:( Number(intialProd.amendPrice) || 0) > 0}))
    setRequests(newLoadedProds)
    }else{
      setWaiting(false); 
    }
  }, [get, response, loadState]);

  useEffect(() => {
    loadInitialRequests();
  }, [loadInitialRequests]); // componentDidMount


  const requestClose =  async(prItems)=>{
    setWaiting(true); 
    console.log(prItems)
    prItems.poQty = prItems.oldPoQty
    console.log(prItems)
    const loadedprods = await post(api + "/matrialPrItems/updateStatus",prItems);
    if(response.ok){
      setWaiting(false); 
     console.log("{...props.selectedItem}",loadedprods)
     setRequests(requests.filter((request)=>(request.materialRequestId != prItems.materialRequestId)))
   
     dispatch(modalActions.hideModalHandler());
     AlertHandler("Indent Closed Successfully", "success");   
     }else{
      setWaiting(false); 
     }
  
  };


  const requestAmend =  async(prItems)=>{
    setWaiting(true);
    const amenduser = localStorage.getItem("userId")
    const updatedPayload = {"materialRequestId":prItems.materialRequestId, "purchaseRequestId":prItems.purchaseRequestId,"unitPrice":prItems.unitPrice, "amendPrice":prItems.amendPrice, "amendUserId":amenduser, "random":generateToken()}
   

    const isRequestItemAlreadyChecked = selectedItems.some(
      (item) => item.materialRequestId === prItems.materialRequestId
    );
    if (isRequestItemAlreadyChecked) {
      AlertHandler("Please deselect the checkbox before amending the item price.", "danger");
      setWaiting(false); 
      return; // Prevent further execution
    }

   
   
    const updateAmendPrice = await post(api + "/matrialPrItems/updateAmendPrice",updatedPayload);
    console.log(" updated price", updateAmendPrice)
    if(response.ok){
      setWaiting(false);
      setRequests(
        requests.map((matReq) =>
          matReq.materialRequestId === prItems.materialRequestId ? {...prItems, highlight:( Number(prItems.amendPrice) || 0) > 0} : matReq
        )
      );

      dispatch(modalActions.hideModalHandler());
     AlertHandler("Amend Price Successfully", "success");
    }else{
      
      setWaiting(false);
      dispatch(modalActions.hideModalHandler());
     AlertHandler(updateAmendPrice.error ||"Amend Price Failed To Save", "danger");
    }
  }

  const requestsave = async (values) =>{
    setWaiting(true); 
    const newPo = await post(poType == "PO" ? api + "/poMaster/create" : api + "/poMaster/createServicePo", values);
    if (response.ok) {
      setWaiting(false); 
      if (values.poId) {
        loadInitialRequests();
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Product Updated Successfully", "success");
      } else {
       // setRequests([...requests, newProduct]);
       loadInitialRequests();
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Purchase Order Created Succesfully", "success");
      }
    } else {
      setWaiting(false); 
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Product Details Failed To Save", "danger");
    }
  };
  const actions = ["edit", "productForm", "approvalForm", "materialForm"];

  const updateItems = (item, action) => {
    if (action == "update") {
      console.log("updated from selected");
      setSelectedItems(
        selectedItems.map((matReq) =>
          matReq.purchaseRequestId === item.purchaseRequestId ? item : matReq
        )
      );
    } else {
    }
  };

  const resetItem = () => {
   setSelectedItems([]);
   setSelectedChecks(0);
   setExcelItems([]);
  };

  const savePo = (values,action) => {
    if(action==="add"){
      values.isRequest = 'No'
      setSelectedItems(matReqs=>[...matReqs,values])
       }else{
      console.log({...values})
      setSelectedItems(selectedItems.filter(function( obj ) {
             return obj.materialRequestId !== values.materialRequestId;
         }))
    }

/* 
    if(action==="generate"){

      const filterLogic =   selectedItems.filter(item => item.materialRequestId !== values.materialRequestId); // Filter logic

      setRequests(filterLogic)
    } */
  };

  

  const showFormHandler = (item, action) => () => {
    if (action == "productForm") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <PurchaseRequestForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={selectedData}
              saveFunction={requestsave}
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "edit") {
      console.log({ ...item });
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <PurchaseRequestForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
              saveFunction={requestsave}
            />
          ),
          showModal: true,
        })
      );
    } else if (action == "approvalForm") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <>
              {
                <ApprovalForm
                  selected={item}
                  saveFunction={requestsave}
                  onCancel={() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                ></ApprovalForm>
              }
            </>
          ),
          showModal: true,
        })
      );
    } else if (action == "generatePo") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '92%',
          modalLeft: '6.5%',
          selectedForm: (
            <>
              {poType == "PO" &&
                <CeoPoEntry
                  selectedItems={[...selectedItems]}
                  saveFunction={requestsave}
                  updateItems={updateItems} 
                  onCancel={() => dispatch(modalActions.hideModalHandler())}
              //    selectedItem = {{"currencyId":"1","conversionRate":1}}
                  loadState={loadState}
                  gstAmt={gstTotal}
                  gross={gross} 
                  net={net}
                  igstAmt ={igstAmt}
                  isGeneratePo="Yes"
                  savePo={savePo}
                  render={render}
                  popClass={true}
                  company={company.filter(item => item.label.includes(selectedItems[0].unit))}
                  units = {units.filter(uni=>uni.value==selectedItems[0].unit)}
                  costCenter={costCenter.filter(cost=>cost.value==selectedItems[0].costCenter)}

                  afterSave={loadInitialRequests}
                  loadingPorts = {loadPorts}
                        deliveryPorts = {deliPorts}
                        agents={agents}
                        countryOrgins={countryOrgins}
                        resetItem={resetItem}
                ></CeoPoEntry>}
                {poType == "Service_Purchase_Order" &&
                <ServicePoEntry
                  selectedItems={[...selectedItems]}
                  saveFunction={requestsave}
                  updateItems={updateItems} 
                  onCancel={() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                  reqNo = {requestNo}
                  popClass={true}
                  company={company.filter(item => item.label.includes(selectedItems[0].unit))}
                  units = {units.filter(uni=>uni.value==selectedItems[0].unit)}
                  costCenter={costCenter}
                  afterSave={loadInitialRequests}
                  loadingPorts = {loadPorts}
                        deliveryPorts = {deliPorts}
                        agents={agents}
                        countryOrgins={countryOrgins}
                        resetItem={resetItem}
                ></ServicePoEntry>
          }
          {poType == "Jo_Purchase_Order" &&
                <JoPoEntry
                  suppliers = {suppliers}
                  company = {company}
                  selectedItems={[...selectedItems]}
                  saveFunction={requestsave}
                  updateItems={updateItems} 
                  onCancel={() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                  reqNo = {requestNo}
                  popClass={true}
                ></JoPoEntry>
        }
            </>
          ),
          showModal: true,
        })
      );
    }else  if (action == "closeForm") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '24%',
      modalLeft: '38%',
          selectedForm: (
            <>
              {(
                <CancelPr
                  selected={item}
                  saveFunction={requestClose}
                  onCancel = {() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                ></CancelPr>
              ) }
            </>
          ),
          showModal: true,
        })
      );
    }else if (action === "upload") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
        
          selectedForm: (
            <UploadForm
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={{...item}}
              hideForm={["Approved","Cancelled","Rejected","PO_Partially_Generated","PO_Generated","Closed"].includes(item.purchaseRequest.status)}
             entryType={"PurchaseRequest"}
              entryId={item.purchaseRequestId}
            />
          ),
          showModal: true,
        })
      );
     }else  if (action == "AmendPrice") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '24%',
      modalLeft: '38%',
          selectedForm: (
            <>
              {(
                <AmendItem
                  selected={item}
                  saveFunction={requestAmend}
                  onCancel = {() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                ></AmendItem>
              ) }
            </>
          ),
          showModal: true,
        })
      );
    }
  };

  function formatToIndianRupees(value) {
    return value.toString().replace(/\B(?=(\d{2})+(?!\d))/g, ",");
}

  const searchDetails = async (values) => {
    setWaiting(true)
    //  procMaps
    if(values.clicked=="excel"){
    const orderapi = selectedChecks>=1 ? `/matrialPrItems/selectedExcelItemsReport`:`/matrialPrItems/excelItemsReport`;
      console.log(orderapi)
      console.log(excelItems)
      const returnObject = await post(api + orderapi,selectedChecks>=1 ? [...excelItems] :values);
      if (returnObject) {     
        setWaiting(false)
        const blob = await response.blob();
        const now = new Date();
        const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;
  
        // Generate the file name with the date
        const fileName = `Purchase_Indents_${formattedDate}.xlsx`;
        console.log("genereatedfile",fileName)
         saveAs(blob, fileName)
     
    }else{
      setWaiting(false)
     
    }
  }else{
    const orderapi =  "/matrialPrItems/searchCeoPrItems";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log("returnObject",returnObject);
    if(returnObject.length>0){
      setWaiting(false)


      const newLoadedProds = returnObject.map((intialProd)=>(Number(intialProd.purchaseRequestId)>0
      ? {...intialProd,
       remainingQty:intialProd.materialQty-intialProd.poQty,
       oldPoQty:intialProd.poQty,
       highlight:( Number(intialProd.amendPrice) || 0) > 0} : 
       {...intialProd,highlight:( Number(intialProd.amendPrice) || 0) > 0}))
    setRequests(newLoadedProds)

    

   /*    setRequests((intialProd)=>(Number(intialProd.purchaseRequestId)>0
      ? {...intialProd,
       remainingQty:intialProd.materialQty-intialProd.poQty,
       oldPoQty:intialProd.poQty} : 
       {...intialProd})); */
     }else{
      setWaiting(false)
      setRequests([]);
    }
  }
  }

  const validateValues = async (unit) => {
    if(unit){
      setSelectedChecks(0);
      setSelectedReqs([])
      setExcelItems([])
      setSelectedItems([])
    }
  }
   function validate(watchValues, errorMethods) {
     let { errors, setError, clearErrors } = errorMethods;

     if (
       watchValues.some(
         (value, index) =>
           value !== prevWatchValues[index] &&
           value !== "" &&
           value !== undefined
       )
     ) {
       validateValues(watchValues[0]);
       setPrevWatchValues([...watchValues]);
     }
   }
 

      
   const exportExcel = () => {
  

   
    searchDetails({ ...defaultValues, clicked: "excel" });
  };

  const  onSubmit = async (values) => {
    console.log(values);
    values.statusIn=["Approved","PO_Partially_Generated"]
    values.random = Math.random();
    // values.requestType= pathName === "/purchase/matprsearch" ? "Raw_Materials" : pathName === '/purchase/joprsearch'? "JO": "Service"

    console.log("path",values.requestType)
    // const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
    // values.fromDate = fromDate
    await searchDetails(values);

    setSelectedChecks(0);
    setSelectedReqs([])
    setExcelItems([])
    setSelectedItems([])
    setDefaultValues(values)
  }


  const handleAddClick = async () => {
  
    
    
      // history.push("/purchase/ceoMatprEntry")

      history.replace("/purchase/ceoMatprEntry", {});
    
        
      }
    

  return (
    <div className={classes.container}>
      {waiting && <Spinner />}

     {/*  {[170].includes(activityId) ? (
        <>
      <SearchCard
        title= {pathName === "/purchase/matprsearch" ? "Material PR Search" : pathName === '/purchase/joprsearch'? "Jo PR Search" : pathName === '/purchase/ceoMatprsearch'? "CEO Material PR Search" : "Service PR Search"}
        onHeaderClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
         // watchFields={["unit"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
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
      
          { selectedChecks <= 0 ?
          <Row> <Button className={classes.btn}
              variant="secondary"
              onClick={showFormHandler({}, "generatePo")} 
               disabled 
            >
              Generate PO
            </Button>  </Row>:
           <Row><Button
            variant="primary"
            className={classes.btn}
            onClick={showFormHandler({}, "generatePo")} 
          > 
            Generate PO
          </Button>
          
          </Row>
}
        <Table
          cols={PurchaseRequestTable(showFormHandler, actions)}
          data={requests}
          includeCheck={1}
          rows={10}
          striped
         checkBoxEvent={onCheckBoxEvent}
        />
      </SimpleCard>
      

</> ) : ( */}
<>
  <SimpleCard md={12}>
      <NewTable
          cols={PurchaseRequestTable(
            showFormHandler,
            actions
            
          )}
          data={requests}
          
          striped
          rows={25}
          
         showPlusCircle={true}
          // handleAddClick={showFormHandler({},"productForm", [0, 1, 2, 3, 4])}
          template={template}           
          rowwise={rowWiseFields}       
          validate={validate}           
          onSubmit={onSubmit}           
          // onCancel={props.onCancel}     
          defaultValues={defaultValues}
          showExcelIcon={true}
          handleExcelIcon={exportExcel}
          handleAddClick={handleAddClick}
          buttonName="Search"
        />
        </SimpleCard>
        </>
    </div>
  );
}

export default PurchaseRequestSearch;



