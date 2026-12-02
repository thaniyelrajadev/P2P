import React, { useCallback, useEffect, useRef, useState,useContext } from "react";
import classes from "./MaterialWiz.module.css";
import * as FaIcons from "react-icons/fa";
import {
  Button,
  CreateForm,
  Row,
  SearchCard, SimpleCard, Table,
  alertActions,
  api,
  modalActions,
  useDispatch,
  useFetch,
  useSelector,
  Col,UploadForm,
  useHistory,
  AuthContext
  
} from '../../../Components/CommonImports/CommonImports';
import { Modal } from 'react-bootstrap';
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
import AmendItem from "./Cancel Po/AmendItem";
import Spinner from "../../../Components/loader/Spinner";
import { generateToken } from "../../../Components/GenerateToken";
import { useLocation } from "react-router-dom";
import { checkBoxChange } from "@syncfusion/ej2-react-grids";
import PaymentTermsMaster from "../../Master/PaymentTerms/PaymentTermsMaster";
import DeliveryMaster from "../../Master/PaymentTerms/DeliveryMaster";
import EditSpecs from "../PoSearch/GeneratePo/POItems/EditSpecs";
import EditSpecsService from "../PoSearch/ServicePo/POItems/EditSpecs";
import PurchaseRequests from "../PoSearch/GeneratePo/POItems/PurchaseRequests";
import POItemsTable from "../PoSearch/GeneratePo/POItems/POItemsTable";
import PoFooter from "../PoSearch/GeneratePo/POItems/PoFooter";
import POItemsTableService from "../PoSearch/ServicePo/POItems/POItemsTable";
import PoFooterService from "../PoSearch/ServicePo/POItems/PoFooter";

const rowWiseFields = 4;
const rowWiseFieldsWiz = 3;
const rowColors = ["#00000"];
const SHOW_STEPPER = true;
const STATIC_TABLE_DATAS = [
  { id: 1, materialName: "CRCA Sheet", materialQty: 120, uom: "KG" },
  { id: 2, materialName: "Aluminium Rod", materialQty: 45, uom: "NOS" },
  { id: 3, materialName: "Copper Wire", materialQty: 300, uom: "MTR" },
];

const STATIC_DATA = {
  materialName: "CRCA Sheet",
  materialQty: 120,
  uom: "KG",
  price: "10",
  date: "2025-10-12",
  dispatchedQty: "6",
  orderQty: "6"
};

const MaterialWiz = (props) => {
  const [step, setStep] = useState(1);
  const [saveClicked, setSaveClicked]= useState(true);

  const history = useHistory()
   const dispatch = useDispatch();
   const location = useLocation();
   
 
  const pathName = location.pathname;

  const authCtx = useContext(AuthContext);
  let userId =authCtx.userId;

  // ---------------------------
  // Read data from route state
  // ---------------------------
  const {
    selectedItemsListWiz = false,
    loadStateWiz,
    gstAmtWiz = 0,
    grossWiz = 0,
    netWiz = 0,
    igstAmtWiz = 0,
    isGeneratePoWiz,
    companyWiz = false,
    unitsWiz = false,
    costCenterWiz = false,
    loadingPortsWiz = false,
    deliveryPortsWiz = false,
    agentsWiz =false,
    countryOrginsWiz = false,
    isAmendmentWiz = "No",
    suppliersWiz=false,
    deliveryWiz=false,
    paymentWiz=false,
    termsAndCondsWiz=false,
    currenciesWiz=false,
    matcategoryWiz=false,
    uomWiz=false,
    selectedItemsWiz =false,
    isEditWiz = "false",
    poTypeWiz,
    departmentsWiz=[],
    invoiceAmountWiz,

  } = location.state || props || {};


  // const steps = [
  //     { title: pathName === "/purchase/prEntry" ? "Material PR Search" : pathName === '/purchase/joprsearch'? "Jo PR Search" : pathName === '/purchase/ceoMatprEntry'? "CEO Material PR Search" : "Service PR Search", icon: <FaIcons.FaCogs /> },
  //    { title: "PO", icon: <FaIcons.FaCogs /> },
  //    { title: "Items", icon: <FaIcons.FaList /> },
  //    { title: "Preview", icon: <FaIcons.FaEye /> },
  // ];

  const steps = [
    {
      title:
        pathName === "/purchase/prEntry"
          ? "Material PR Search"
          : pathName === "/purchase/joprsearch"
          ? "Jo PR Search"
          : pathName === "/purchase/ceoMatprEntry"
          ? "CEO Material PR Search"
          : "Service PR Search",
      icon: <FaIcons.FaCogs />,
    },
    { title: "PO", icon: <FaIcons.FaCogs /> },
    { title: "Items", icon: <FaIcons.FaList /> },
  
    // include Preview step only if selectedItemsWiz exists
    selectedItemsWiz && {
      title: "Preview",
      icon: <FaIcons.FaEye />,
    },
  ].filter(Boolean);
  

  const [requests, setRequests] = useState([]);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  // let [selectedItems, setSelectedItems] = useState([]);
  // const [selectedItems, setSelectedItems] = useState(selectedItemsListWiz ? selectedItemsListWiz ?.map((item, index) => ({
  //   ...item,
  //   uniqueId: index + 1, // Adding uniqueID starting from 1
  // })) : []);

  const [selectedItems, setSelectedItems] = useState(
    selectedItemsListWiz
      ? selectedItemsListWiz.map((item, index) => ({
          ...item,
          uniqueId: index + 1,
          specs: item.specs || item.specification, // ?? normalize
          requestItems: item.requestItems || [],
          requestQty: item.requestQty || [],
        }))
      : []
  );

  const [loadState, setLoadState] = useState(Math.random());
  const [selectedChecks, setSelectedChecks] = useState(0);
 
  const [searchDefValues,setSearchDefValues]=useState({unit:"PM 1",costCenter:1})
  const [department,setDepartment] = useState([{ value: "0", label: "Select" }])

   // const [suppliers,setSuppliers]=useState([{ value: "", label: "Select" }])
  // const [units,setUnits] = useState([])
  // const [costCenter,setCostCenter] = useState([])
  //const [company,setCompany] = useState([{ value: "", label: "Select" }])
 // const [matCategory,setMatcategory]=useState([{ value: "0", label: "Select" }])
// const [units,setUnits] = useState(unitsWiz ? [...unitsWiz ] :[]);
 // const [agents,setAgents] = useState([{ value: "", label: "Select" }])
  // const [countryOrgins,setCountryOrgins] = useState([{ value: "", label: "Select" }])
  // const [deliPorts,setDeliPorts] = useState([{ value: "", label: "Select" }])
  // const [loadPorts,setLoadPorts] = useState([{ value: "", label: "Select" }])
    // const[finalSubmit,setFinalSubmit]= useState({termsAndConId:"",roundOff:0,notes:""});

  const [suppliers,setSuppliers]=useState(suppliersWiz ? [{ value: "", label: "Select" },...suppliersWiz] : [{ value: "", label: "Select" }])
    const [costCenter,setCostCenter] = useState(costCenterWiz ? [...costCenterWiz ] :[])
  const [company,setCompany] = useState(companyWiz ? [...companyWiz] :[{ value: "", label: "Select" }] ) 
  const [matCategory,setMatcategory] = useState(matcategoryWiz ? [{ value: "", label: "Select" },...matcategoryWiz] :[{ value: "", label: "Select" }] )
  const [units,setUnits] = useState(unitsWiz ? [...unitsWiz ] :[]);
 
const [agents,setAgents] = useState(agentsWiz ?  [...agentsWiz]:[])
const [countryOrgins,setCountryOrgins] = useState(countryOrginsWiz ?  [...countryOrginsWiz]:[])
const [deliPorts,setDeliPorts] = useState(deliveryPortsWiz ?  [...deliveryPortsWiz ]:[]) 
const [loadPorts,setLoadPorts] = useState(loadingPortsWiz ?  [...loadingPortsWiz]:[])


  // new added
  const [delivery,setDelivery] = useState(deliveryWiz ? [{ value: 'AddNew', label: 'Add New' },...deliveryWiz] :[{ value: 'AddNew', label: 'Add New' }] ) 
          const [payment,setPayment] = useState(paymentWiz ? [{ value: 'AddNew', label: 'Add New' },...paymentWiz,] :[{ value: 'AddNew', label: 'Add New' }] ) 
          const [uom,setUom] = useState(uomWiz ? [{ value: "", label: "Select" },...uomWiz ] :[{ value: "", label: "Select" }])
          
          const [currencyId,setCurrencyId]=useState(selectedItemsWiz?.currencyId ? selectedItemsWiz?.currencyId :"1")
  const [suppId,setSuppId]=useState(selectedItemsWiz?.supplierId ? selectedItemsWiz?.supplierId : "")
  const [selectedCompany, setSelectedCompany]=useState(selectedItemsWiz?.companyId ? 
    selectedItemsWiz?.company.companyName : "")
    const [selectedCountry, setSelectedCountry]=useState(selectedItemsWiz?.supplierId ? 
      selectedItemsWiz?.supplier.country.countryName : "")
     const [selectedCountryId, setSelectedCountryId]=useState(selectedItemsWiz?.supplierId ? 
      selectedItemsWiz?.supplier.country.countryId : 1)

      const[gstSupp,setGstSupp]=useState(selectedItemsWiz?.supplierId ? selectedItemsWiz?.supplier.gst : "")
          const[suppAdd,setSuppAdd]=useState(selectedItemsWiz?.supplierId ? selectedItemsWiz?.supplier.supplierAddress : "")

          const [exchangeRate,setExchangeRate] = useState(selectedItemsWiz?.conversionRate ? selectedItemsWiz.conversionRate : 1) 
          const [currency,setCurrency] = useState(currenciesWiz ? [...currenciesWiz] :[] ) 
          const[termsAndConds,setTermsAndConds] = useState(termsAndCondsWiz ? [...termsAndCondsWiz] : [])
          const [state,setState]=useState("")
          const[showButtons,setShowButtons]=useState(true);


  const [discTotal,setDiscTotal] = useState(0)
  const [companyId,setCompanyId]=useState(props.selectedItem?.companyId ? props.selectedItem?.companyId : "" )
  const[paymentTermsId,setPaymentTermsId]=useState("");
  const[deliveryTermsId,setDeliverytermsId]=useState("");
  const [footerreset, setFooterreset] = useState(false);
// end


  const [multipleReqs,setMultipleReqs] = useState([])
  const [selectedReqs,setSelectedReqs] = useState([]);
  const [requestNo, setRequestNo] = useState(0);
  const[finalSubmit,setFinalSubmit]= useState(selectedItemsWiz  ? {roundOff:selectedItemsWiz .roundOff,notes:selectedItemsWiz .notes} :{roundOff:0,notes:""});
  
  
  const [poType,setPoType]=useState("PO")
  const [iGst,setIGst]=useState(false)
  const[igstAmt,setIgstAmt]=useState(0)
  const [gstTotal, setGstTotal] = useState(0);
  const [gross, setGross] = useState(0);
  const [net, setNet] = useState(0); 

 const[render,setRender]=useState(Math.random())
  const[terms,setTerms] = useState([{ value: "", label: "Select" }])

  const [excelItems,setExcelItems]=useState([])
 
 
 
  const [waiting, setWaiting]=useState(false);
  const [prevSearchWatchValues, setPrevSearchWatchValues] = useState([]);
  
const[defaultValues,setDefaultValues]=useState(selectedItemsWiz ? {...selectedItemsWiz, ...(selectedItemsWiz === "PO" && {
  currencyId: currencyId,
}),poDate: isAmendmentWiz === "Yes" 
? new Date().toISOString().split('T')[0] 
: selectedItemsWiz?.poDate } : {conversionRate:1,currencyId:"1",poDate:new Date().toISOString().split('T')[0]})
// const[defaultValuesService,setDefaultValuesService]=useState(selectedItemsWiz  ? {...selectedItemsWiz ,poDate: isAmendmentWiz === "Yes" 
// ? new Date().toISOString().split('T')[0] 
// : selectedItemsWiz?.poDate } : {conversionRate:1,currencyId:"1",poDate:new Date().toISOString().split('T')[0]})
const [dueError,setDueError]=useState(false);
const [poWatchDate,setPoWatchDate]=useState(false)

  const activityId = useSelector((state) => state.sideBar.activityId);
  const activityTittle = useSelector((state) => state.sideBar.activityTittle);
  
  useEffect(() => {
    const runEffect = async () => {
      if (!selectedItemsListWiz || selectedItemsListWiz.length === 0) {
        setGstTotal(0);
        setGross(0);
        setDiscTotal(0);
        setSelectedChecks(0);
        return;
      }
  
      const gstSum = selectedItemsListWiz.reduce(
        (sum, i) => sum + Number(i.gstAmt || 0),
        0
      );
  
      const grossSum = selectedItemsListWiz.reduce(
        (sum, i) => sum + Number(i.amount || 0),
        0
      );
  
      const discSum = selectedItemsListWiz.reduce(
        (sum, i) => sum + Number(i.discPrice || 0),
        0
      );
  if(selectedItemsWiz?.poType == "PO" || pathName == "/purchase/ceoMatprEntry"){
      const maList = await post(
        api + "/poMaster/fildoldItem",
        { poId: selectedItemsWiz?.poId }
      );
  console.log(selectedItemsWiz?.poId, "poId", maList)
  if (maList && maList.length > 0) {
        const reqIds = maList.map(item => Number(item.prItemsId)); // Ensure numbers
        
        
        setRequests(prev => {
          const updated = prev.map(req => {
            const reqIdNum = Number(req.materialRequestId); // Convert to number
            const isChecked = reqIds.includes(reqIdNum);
            
            return {
              ...req,
              isAlreadyChecked: isChecked,
            };
          });
        
          const checkedReqIds = updated
            .filter(r => r.isAlreadyChecked)
            .map(r => r.materialRequestId);
        
                 
          return updated;
        });
        
      }
      }
  
      setGstTotal(gstSum);
      setGross(grossSum);
      setDiscTotal(discSum);
      setSelectedChecks(selectedItemsListWiz.length);
    };
  
    runEffect();
  }, [selectedItemsListWiz, selectedItemsListWiz?.poId, requests.length]);
  

  useEffect(() => {
    if (
      selectedItemsWiz?.poType !== "Service_Purchase_Order" ||
      !requests?.length ||
      !selectedItemsListWiz?.length
    ) {
      return;
    }
  
    const normalize = (val = "") =>
      val
        .toString()
        .toLowerCase()
        .replace(/[,]/g, "")
        .replace(/\s+/g, " ")
        .trim();
  
    const buildRequestKey = (req = {}) =>
      `${normalize(req.specification)}__${normalize(req.specification)}`;
  
    const buildSelectedKey = (item = {}) =>
      `${normalize(item.itemName)}__${normalize(item.specs)}`;
  
   
  
    /* Build lookup set from selected items */
    const serviceKeys = new Set(
      selectedItemsListWiz.map(buildSelectedKey)
    );
  
    /*  Update only when needed */
    setRequests(prev =>
      prev.map(req => {
        const isAlreadyChecked = serviceKeys.has(
          buildRequestKey(req)
        );
        return req.isAlreadyChecked === isAlreadyChecked
          ? req
          : { ...req, isAlreadyChecked };
      })
    );
  
  }, [
    selectedItemsWiz?.poType,
    requests.length,
    selectedItemsListWiz.length,
  ]);
  
  
  const onSelectCheckBox = () => {
    setSelectedChecks(selectedChecks + 1);
  };

  const progress = SHOW_STEPPER == false ? 0 : ((step - 1) / (steps.length - 1)) * 100;
  // const handleStepClick = (index) => {
  //   setStep(index);
  // };

  const handleStepClick = (targetStep) => {
    //  Block jumping to Step 4 if dueError exists
    // if ((targetStep == 3) && (!dueError || !selectedItems.length > 0)) {
     
    //   AlertHandler("Please Click Save Button", "button");   
    //   return;
    // }
  
    // //  Optional: block jumping forward more than 1 step
    // if (targetStep > step + 1) {
    //   return;
    // }
  
    setStep(targetStep);
  };
  
  const matCat=pathName === "/purchase/prEntry" ? {
    title: "Material Category",
    type: "searchSingleSelect",
    name: "matCat",
    contains: "searchSingleSelect",
    options: matCategory,
  } : { type: "hidden",
  name: "matCat",
  contains: "hidden",
  defaultValue:0 }
  const searchTemplate = {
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


  const template = {
    fields: [
    
      {
        title: "Po Date",
        type: "readonlyDate",
        name: "poDate",
        contains: "date",
        value: defaultValues.poDate || new Date().toISOString().split('T')[0],
        inpprops: {
          format: "dd/mm/yyyy",
          dateValidation:dueError,
          errorMsg:"All Due Dates Should be Greater than PO Date"
        },
      },
      ...(selectedItemsWiz ? [ {
        title: "Company",
        type: "disabled",
        name: "companyName",
        contains: "text",
        value: selectedCompany,
      } ] :[{
        title: "Company",
        type: "select",
        name: "companyId",
        contains: "Select",
        validationProps: "Value is required",
        options: company,
      }
      ]),
      {
        title: "Supplier",
        type: "searchSingleSelect",
        name: "supplierId",
        contains: "searchSingleSelect",
        validationProps: "Value is required",
        options: suppliers,
      },{
        title: "Supplier State",
        type: "disabled",
        name: "supplierState",
        contains: "text",
        value: state,
      },{
        title: "Supplier GST",
        type: "disabled",
        name: "supplierGst",
        contains: "disabled",
        value: gstSupp,
      },{
        title: "Supplier Address",
        type: "disabled",
        name: "supplierAddress",
        contains: "text",
        value:suppAdd,
      },{
        title: "Supplier Country",
        type: "disabled",
        name: "countryName",
        value:selectedCountry,
        contains: "text",
        inpprops: {
              },
       
      },{
        title: "Supplier Quote Ref No",
        type: "text",
        name: "supplierQuoteNo",
        contains: "text",
        inpprops: {
         },
      },{
        title: "Delivery Address",
        type: "textarea",
        name: "deliveryAddress",
        contains: "textarea",
        validationProps: "Delivery Address is required",
        inpprops: {
          md:4
        },
      },{
        title: "Payment Terms",
        type: "searchSingleSelect",
        name: "paymentTermsId",
        validationProps: "Please select Payment Terms",
        contains: "searchSingleSelect",
        options:payment
      },
      {
        title: "Delivery Terms",
        type: "searchSingleSelect",
        name: "deliveryTermsId",
        validationProps: "Please select Delivery Terms",
        contains: "searchSingleSelect",
        options:delivery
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
        title: "Terms And Conditions",
        type: "select",
        name: "termsAndConId",
        contains: "Select",
        options: termsAndConds,
      },{
        title: "Dispatch Through",
        type: "text",
        name: "dispatchThrough",
        contains: "text",
        inpprops: {
         },
      },{
        title: "Currency",
        type: "select",
        name:   "currencyId",
        contains: "Select",
        validationProps: "Value is required",
        options: selectedCountryId==1 ? currency.slice(0,1) : currency,
       // value : currencyId == 1 ? "INR" : currencyId
      },{
        title: "Exchange Rate",
        type: currencyId=="1" ? "hidden" :"text",
        name: "conversionRate",
        contains: currencyId=="1" ? "hidden" :"text",
        value:exchangeRate
      },{
        title: "Agent Name",
        type: selectedCountryId==1 ? "hidden" : "select",
        name:   "agentId",
        contains: selectedCountryId==1 ? "hidden" : "select",
        validationProps: "Value is required",
        options: agents,
       // value : currencyId == 1 ? "INR" : currencyId
      },{
        title: "Country of Orgin",
        type: selectedCountryId==1 ? "hidden" : "select",
        name:   "countryOfOrginId",
        contains: selectedCountryId==1 ? "hidden" : "select",
        validationProps: "Value is required",
        options: countryOrgins,
       // value : currencyId == 1 ? "INR" : currencyId
      },{
        title: "Port of Loading",
        type: selectedCountryId==1 ? "hidden" : "select",
        name:   "portOfLoadingId",
        contains: selectedCountryId==1 ? "hidden" : "select",
        validationProps: "Value is required",
        options: loadPorts,
       // value : currencyId == 1 ? "INR" : currencyId
      },{
        title: "Delivery Port",
        type: selectedCountryId==1 ? "hidden" : "select",
        name:   "portOfDeliveryId",
        contains: selectedCountryId==1 ? "hidden" : "select",
        validationProps: "Value is required",
        options: deliPorts,
       // value : currencyId == 1 ? "INR" : currencyId
      },{
        title: "Allowed Moisture",
        type: selectedCountryId==1 ? "hidden" : "text",
        name: "allowedMoisture",
        contains: selectedCountryId==1 ? "hidden" : "text",
        inpprops: {
         },
      },{
        title: "Out Throws",
        type: selectedCountryId==1 ? "hidden" : "text",
        name: "outThrows",
        contains: selectedCountryId==1 ? "hidden" : "text",
        inpprops: {
         },
      },{
        title: "Allowance In Quantity",
        type: selectedCountryId==1 ? "hidden" : "text",
        name: "allowanceInQuantity",
        contains: selectedCountryId==1 ? "hidden" : "text",
        inpprops: {
         },
      },{
        title: "Shipment Details",
        type: selectedCountryId==1 ? "hidden" :"textarea",
        name: "shipmentDetails",
        contains: selectedCountryId==1 ? "hidden" : "textarea",
         inpprops: {
          md:4
        },
      },
      /* {
        title: "Anexture Document",
        type: "Document",
        name: "file",
        contains: "Document",
        inpprops: {
            md:4,
          },
      }, */
      {
        type: "hidden",
         name: 'userId',
         contains:"hidden",
         value:userId,
          },{
            type: "hidden",
             name: 'termsAndConId',
             contains:"hidden",
             value:1,
              },{
                type: "hidden",
                 name: 'isProductionJo',
                 contains:"hidden",
                 value:"No",
                  }
    
    ],
  };




const templateService = {
  fields: [
    // isAmendmentWiz === "Yes" ? {
    //   // title: "Amendment Date",
    //   // type: "date",
    //   // name: "amendDate",
    //   // contains: "date",
    //   // validationProps: "Amendment Date is required",
    //   // inpprops: {
    //   //   format: "dd/mm/yyyy",
    //   // },
    //   title: "Po Date",
    //   type: "disabled",
    //   name: "poDateT",
    //   contains: "disabled",
    //   value:format(new Date(selectedItemsWiz?.poDate), "MM/dd/yyyy") 
    // } : 
    /* {
      title: "Po Date",
      type: "date",
      name: "poDate",
      contains: "date",
      validationProps: "Po Date is required",
      inpprops: {
        format: "dd/mm/yyyy",
        dateValidation:dueError,
        errorMsg:"All Due Dates Should be Greater than PO Date"
      },
    } */
    {
      title: "Po Date",
      type: "readonlyDate",
      name: "poDate",
      contains: "date",
      value: defaultValues.poDate || new Date().toISOString().split('T')[0],
      inpprops: {
        format: "dd/mm/yyyy",
        dateValidation:dueError,
        errorMsg:"All Due Dates Should be Greater than PO Date"
      },
    },
    ...(selectedItemsWiz  ? [ {
      title: "Company",
      type: "disabled",
      name: "companyName",
      contains: "text",
      value: selectedCompany,
    } ] :[{
      title: "Company",
      type: "select",
      name: "companyId",
      contains: "Select",
      validationProps: "Value is required",
      options: company,
    }
    ]),
    {
      title: "Supplier",
      type: "searchSingleSelect",
      name: "supplierId",
      contains: "searchSingleSelect",
      validationProps: "Value is required",
      options: suppliers,
    },{
      title: "Supplier State",
      type: "disabled",
      name: "supplierState",
      contains: "text",
      value: state,
    },{
      title: "Supplier GST",
      type: "disabled",
      name: "supplierGst",
      contains: "disabled",
      value: gstSupp,
    },{
      title: "Supplier Address",
      type: "disabled",
      name: "supplierAddress",
      contains: "text",
      value:suppAdd,
    },{
      title: "Supplier Country",
      type: "disabled",
      name: "countryName",
      value:selectedCountry,
      contains: "text",
      inpprops: {
            },
     
    },{
      title: "Supplier Quote Ref No",
      type: "text",
      name: "supplierQuoteNo",
      contains: "text",
      inpprops: {
       },
    },{
      title: "Delivery Address",
      type: "textarea",
      name: "deliveryAddress",
      contains: "textarea",
      validationProps: "Delivery Address is required",
      inpprops: {
        md:4
      },
    },{
      title: "Payment Terms",
      type: "searchSingleSelect",
      name: "paymentTermsId",
      validationProps: "Please select Payment Terms",
      contains: "searchSingleSelect",
      options:payment
    },
    {
      title: "Delivery Terms",
      type: "searchSingleSelect",
      name: "deliveryTermsId",
      validationProps: "Please select Delivery Terms",
      contains: "searchSingleSelect",
      options:delivery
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
    }, {
      title: "Terms And Conditions",
      type: "select",
      name: "termsAndConId",
      contains: "Select",
      options: termsAndConds,
    },{
      title: "Dispatch Through",
      type: "text",
      name: "dispatchThrough",
      contains: "text",
      inpprops: {
       },
    },{
      title: "Currency",
      type: "select",
      name:   "currencyId",
      contains: "Select",
      validationProps: "Value is required",
      options: selectedCountryId==1 ? currency.slice(0,1) : currency,
     // value : currencyId == 1 ? "INR" : currencyId
    },{
      title: "Exchange Rate",
      type: currencyId=="1" ? "hidden" :"text",
      name: "conversionRate",
      contains: currencyId=="1" ? "hidden" :"text",
      value:exchangeRate
     }
     //{
    //   title: "Agent Name",
    //   type: selectedCountryId==1 ? "hidden" : "select",
    //   name:   "agentId",
    //   contains: selectedCountryId==1 ? "hidden" : "select",
    //   validationProps: "Value is required",
    //   options: agents,
    //  // value : currencyId == 1 ? "INR" : currencyId
    // },{
    //   title: "Country of Orgin",
    //   type: selectedCountryId==1 ? "hidden" : "select",
    //   name:   "countryOfOrginId",
    //   contains: selectedCountryId==1 ? "hidden" : "select",
    //   validationProps: "Value is required",
    //   options: countryOrgins,
    //  // value : currencyId == 1 ? "INR" : currencyId
    // },{
    //   title: "Port of Loading",
    //   type: selectedCountryId==1 ? "hidden" : "select",
    //   name:   "portOfLoadingId",
    //   contains: selectedCountryId==1 ? "hidden" : "select",
    //   validationProps: "Value is required",
    //   options: loadPorts,
    //  // value : currencyId == 1 ? "INR" : currencyId
    // },{
    //   title: "Delivery Port",
    //   type: selectedCountryId==1 ? "hidden" : "select",
    //   name:   "portOfDeliveryId",
    //   contains: selectedCountryId==1 ? "hidden" : "select",
    //   validationProps: "Value is required",
    //   options: deliPorts,
    //  // value : currencyId == 1 ? "INR" : currencyId
    // },{
    //   title: "Allowed Moisture",
    //   type: selectedCountryId==1 ? "hidden" : "text",
    //   name: "allowedMoisture",
    //   contains: selectedCountryId==1 ? "hidden" : "text",
    //   inpprops: {
    //    },
    // },{
    //   title: "Out Throws",
    //   type: selectedCountryId==1 ? "hidden" : "text",
    //   name: "outThrows",
    //   contains: selectedCountryId==1 ? "hidden" : "text",
    //   inpprops: {
    //    },
    // },{
    //   title: "Allowance In Quantity",
    //   type: selectedCountryId==1 ? "hidden" : "text",
    //   name: "allowanceInQuantity",
    //   contains: selectedCountryId==1 ? "hidden" : "text",
    //   inpprops: {
    //    },
    // },{
    //   title: "Shipment Details",
    //   type: selectedCountryId==1 ? "hidden" :"textarea",
    //   name: "shipmentDetails",
    //   contains: selectedCountryId==1 ? "hidden" : "textarea",
    //    inpprops: {
    //     md:4
    //   },
    // }
/*     ,{
      title: "Anexture Document",
      type: "Document",
      name: "file",
      contains: "Document",
      inpprops: {
          md:8,
        },
    } */
    ,{
      type: "hidden",
       name: 'userId',
       contains:"hidden",
       value:userId,
        },{
          type: "hidden",
           name: 'termsAndConId',
           contains:"hidden",
           value:1,
            },{
              type: "hidden",
               name: 'isProductionJo',
               contains:"hidden",
               value:"No",
                }
  
  ],
};

  // const updateAmounts=()=>{
  //   setGstTotal(
  //     selectedItems.length>0
  //       ? selectedItems
  //           .map((item) => item.gstAmt)
  //           .reduce((prev, next) => Number(prev) + Number(next))
  //       : 0
  //   );
  //   setGross(
  //     selectedItems.length>0
  //       ? selectedItems
  //           .map((item) => item.amount)
  //           .reduce((prev, next) => Number(prev) + Number(next))
  //       : 0
  //   );
  //   setNet(gstTotal + gross);
  // }


  //  const updateAmounts=()=>{
  //   setGstTotal(
  //     selectedItems.length>0
  //       ? selectedItems
  //           .map((item) => item.gstAmt)
  //           .reduce((prev, next) => Number(prev) + Number(next))
  //       : 0
  //   );
  //   setGross(
  //     selectedItems.length>0
  //       ? selectedItems
  //           .map((item) => item.amount)
  //           .reduce((prev, next) => Number(prev) + Number(next))
  //       : 0
  //   );
  //   setNet(gstTotal + gross);
  // }

  const updateAmounts = (items) => {
    const gst = items.reduce((sum, i) => sum + Number(i.gstAmt || 0), 0);
    const grossAmt = items.reduce((sum, i) => sum + Number(i.amount || 0), 0);
  
    setGstTotal(gst);
    setGross(grossAmt);
    setNet(gst + grossAmt);
  };
  // const getNextUniqueId = (items) => {
  //   if (!items || items.length === 0) return 1;
  //   return Math.max(...items.map(i => i.uniqueId || 0)) + 1;
  // };
  const getNextUniqueId = (items) => {
    if (!items || items.length === 0) return 1;
    return Math.max(...items.map(i => i.uniqueId || 0)) + 1;
  };
  
  
//   const onCheckBoxEvent = (item, target) => {
//     console.log("action =====>", target)

//     if (target == "add") {
//       console.log("add =====>", target)

//       setSelectedChecks(prev => prev + 1);
//       setSelectedReqs((prevState) => [...prevState, item.materialRequestId])
//       setExcelItems((prevState) => [...prevState, item])
//       setRequests(prevState =>
//         prevState.map(req =>
//           req.materialRequestId === item.materialRequestId
//             ? { ...req, isChecked: true }
//             : req
//         )
//       );
      
//       console.log(selectedReqs)
//      let alreadyAvail = selectedItems.find(
//       old => {
//         return old.material.materialId === item.material.materialId && 
//         old.material.materialId != 1487 && 
//         old.material.materialId != 1418 && 
//         item.material.category !="Quality" &&
//         item.specification == old.specification
//       }
//       )
//       if (alreadyAvail?.purchaseRequestId) {
//         item.poQty = Number(item.materialQty) - Number(item.oldPoQty)
//         alreadyAvail.requestQty=[...alreadyAvail.requestQty,item.poQty]
//         alreadyAvail.requests = Number(alreadyAvail.requests) + 1;
//         if(!alreadyAvail.unit.split(",").includes(item.purchaseRequest.unit)){
//           alreadyAvail.unit = alreadyAvail.unit + "," +item.purchaseRequest.unit
//         }
//       alreadyAvail.requestItems = [
//           ...alreadyAvail.requestItems,
//           Number(item.materialRequestId),
//         ];
//         if(alreadyAvail.expectedDate > item.expectedDate){
//           alreadyAvail.dueDate = item.expectedDate
//         }
//         alreadyAvail.poQty = alreadyAvail.poQty+item.poQty
//         alreadyAvail.amount =0;
//         alreadyAvail.gstAmt =0;
//         setSelectedItems(
//           selectedItems.map((odr) =>
//             odr.materialRequestId === alreadyAvail.materialRequestId
//               ? alreadyAvail
//               : odr
//           )
//         );
//         alreadyAvail = {};
//       } else {
//         if(item.purchaseRequest.requestType=="Service"){
//           setPoType("Service_Purchase_Order")
//           item.poQty=Number(item.materialQty)-Number(item.oldPoQty)
//           item.amount = item.unitPrice * item.poQty;
//           item.discPerc=0
//           item.discPrice=0
//           item.gstAmt = (
//             0 *
//             item.poQty *
//             0.01 *
//             item.material.gst
//           ).toFixed(2);
//           item.itemName = item.specification
//           item.costCenterDetails = item.costCenterDetails
//           item.uomDetails = item.uomDetails
//           item.uom = item.uom
//           item.costCenter = item.costCenter
//           item.unit = item.unit
//           item.requestQty=[item.poQty]
//           item.isRequest='Yes'
//           item.requestItems = [Number(item.materialRequestId)];
//         }else if(item.purchaseRequest.requestType=="JO"){
//           setPoType("Jo_Purchase_Order")
//           item.poQty = Number(item.materialQty) - Number(item.oldPoQty)        
//           item.amount = item.material.lastPurchasePrice * item.materialQty;
//           item.gstAmt = (
//             0 *
//             item.poQty *
//             0.01 *
//             item.material.gst
//           ).toFixed(2);
//           item.itemName = item.specification
//           item.uom = item.uom
//           item.costCenter = item.costCenter
//           item.unit = item.unit
//           item.costCenterDetails = item.costCenterDetails
//           item.uomDetails = item.uomDetails
//           item.purchaseRequest.unit = item.purchaseRequest.unit
//           item.discPerc=0
//           item.discPrice=0
//         }else{
//           item.poQty = Number(item.materialQty)-Number(item.oldPoQty)
//           item.amount = item.unitPrice * (Number(item.poQty));
//           item.costCenter = item.costCenter
//           item.unit = item.unit
//           item.gstAmt = (
//             item.unitPrice *
//             item.poQty *
//             0.01 *
//             item.material.gst
//           ).toFixed(2);
//           item.itemName = item.material.materialName
//           item.uom = item.material.uom
//           item.costCenter = item.costCenter          
//         }
//         item.discPerc=0
//         item.discPrice=0
//         item.status="Yet_To_Receive"
//         item.specs = item.specification
//         item.requestQty=[item.poQty]
//         item.unit = item.purchaseRequest.unit
//         item.gst = item.material.gst;
//         item.requests = 1;
//         item.isRequest='Yes'
//         item.requestItems = [Number(item.materialRequestId)];
//         item.dueDate = item.expectedDate
//         item.unitPrice = item.unitPrice;
      
//         const nextUniqueId = getNextUniqueId(selectedItems);

//         setSelectedItems(prevState => [
//           ...prevState,
//           { ...item, uniqueId: nextUniqueId },
//         ]);
//         console.log(selectedItems);
//       }
//     } else {
      

//       setSelectedChecks(prev => Math.max(prev - 1, 0));
// setSelectedReqs(prev =>
//   prev.filter(id => id !== item.materialRequestId)
// );
 

//       setRequests(prevState =>
//         prevState.map(req =>
//           req.materialRequestId === item.materialRequestId
//             ? { ...req, isChecked: false, poQty:item.oldPoQty }
//             : req
//         )
//       );
      
//       setSelectedItems(
//         selectedItems.filter(function (obj) {
//           return obj.materialRequestId !== item.materialRequestId;
//         })
//       );
     
//        console.log(selectedItems);
//       setExcelItems(excelItems.filter(function(obj){
//         return obj
//       }))
//     }
//      updateAmounts();
//   };

const onCheckBoxEvent = (item, target) => {

  const isAdd = target === "add";
  const isService = item.purchaseRequest.requestType === "Service";

  if (isAdd) {

    setSelectedChecks(prev => prev + 1);
    setSelectedReqs(prev => [...prev, item.materialRequestId]);
    setExcelItems(prev => [...prev, item]);

    setRequests(prev =>
      prev.map(req =>
        req.materialRequestId === item.materialRequestId
          ? { ...req, isChecked: true }
          : req
      )
    );

    const poQty = Number(item.materialQty) - Number(item.oldPoQty);

    // ? FIND EXISTING (IMPORTANT FIX)
    let alreadyAvail = selectedItems.find(old => {
      if (isService) {
        return old.specs === item.specification;
      }
      return (
        old.materialId === item.material.materialId &&
        old.specs === item.specification
      );
    });

    // =========================
    // ? MERGE EXISTING ITEM
    // =========================
    if (alreadyAvail) {

      const updatedItem = {
        ...alreadyAvail,
        poQty: Number(alreadyAvail.poQty) + poQty,
        requestItems: [
          ...(alreadyAvail.requestItems || []),
          item.materialRequestId,
        ],
        requestQty: [
          ...(alreadyAvail.requestQty || []),
          poQty,
        ],
        requests: (alreadyAvail.requests || 0) + 1,
        dueDate:
          alreadyAvail.dueDate > item.expectedDate
            ? item.expectedDate
            : alreadyAvail.dueDate,
        amount: 0,
        gstAmt: 0,
      };

      const updatedList = selectedItems.map(obj =>
        obj.uniqueId === alreadyAvail.uniqueId ? updatedItem : obj
      );

      setSelectedItems(updatedList);
      updateAmounts(updatedList);

    } else {

      // =========================
      // ? NEW ITEM
      // =========================
      let newItem = {
        ...item,
        poQty,
        specs: item.specification,
        requestItems: [item.materialRequestId],
        requestQty: [poQty],
        requests: 1,
        isRequest: "Yes",
        dueDate: item.expectedDate,
        uniqueId: getNextUniqueId(selectedItems),
        discPerc: 0,
        discPrice: 0,
        status: "Yet_To_Receive",
        gst: item.material.gst,
        unit: item.purchaseRequest.unit,
      };

      if (isService) {
        newItem.itemName = item.specification;
        newItem.amount = item.unitPrice * poQty;
        newItem.gstAmt = 0;
      } else {
        newItem.itemName = item.material.materialName;
        newItem.amount = item.unitPrice * poQty;
        newItem.gstAmt = (
          item.unitPrice *
          poQty *
          0.01 *
          item.material.gst
        ).toFixed(2);
      }

      const updatedList = [...selectedItems, newItem];

      setSelectedItems(updatedList);
      updateAmounts(updatedList);
    }

  } else {

    // =========================
    // ? REMOVE ITEM (FIXED)
    // =========================

    setSelectedChecks(prev => Math.max(prev - 1, 0));

    setSelectedReqs(prev =>
      prev.filter(id => id !== item.materialRequestId)
    );

    setRequests(prev =>
      prev.map(req =>
        req.materialRequestId === item.materialRequestId
          ? { ...req, isChecked: false, poQty: item.oldPoQty }
          : req
      )
    );

    const updatedList = selectedItems
      .map(obj => {
        if (!obj.requestItems.includes(item.materialRequestId)) return obj;

        const newReqItems = obj.requestItems.filter(
          id => id !== item.materialRequestId
        );

        if (newReqItems.length === 0) return null;

        return {
          ...obj,
          requestItems: newReqItems,
          requests: obj.requests - 1,
        };
      })
      .filter(Boolean);

    setSelectedItems(updatedList);
    updateAmounts(updatedList);
  }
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



 const loadInitialRequests = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    setWaiting(true);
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
    
if(pathName === "/purchase/ceoMatprEntry" ){
    const initialProduct = await post(api + "/matrialPrItems/searchCeoPrItems", {
      // requestType: pathName === "/purchase/prEntry" ? "Raw_Materials" : pathName === '/purchase/joprsearch'? "JO" : pathName === '/purchase/ceoMatprEntry'? "Raw_Materials" : "Service",
      // requestType:"",
      department:0,
      unit:'PM 1',
      costCenter:1,
      matCat:0,
      statusIn:["Approved","PO_Partially_Generated"],
      random:Math.random()
    });
    if(initialProduct){

      const newLoadedProds = initialProduct.map((intialProd)=>(Number(intialProd.purchaseRequestId)>0
      ? {...intialProd,
       remainingQty:intialProd.materialQty-intialProd.poQty,
       oldPoQty:intialProd.poQty,
      highlight:( Number(intialProd.amendPrice) || 0) > 0} : 
       {...intialProd, highlight:( Number(intialProd.amendPrice) || 0) > 0}))
    setRequests(newLoadedProds)

    }
  }else{
    const initialProdList = await post(api + "/matrialPrItems/searchPrItemsExclude", {
      requestType: pathName === "/purchase/prEntry" ? "Raw_Materials" : pathName === '/purchase/joprsearch'? "JO": "Service",
      department:0,
      unit:'PM 1',
      costCenter:1,
      matCat:0,
      statusIn:["Approved","PO_Partially_Generated"],
      random:Math.random()
    });
if(initialProdList){

  const newLoadedProds = initialProdList.map((intialProd)=>(Number(intialProd.purchaseRequestId)>0
  ? {...intialProd,
   remainingQty:intialProd.materialQty-intialProd.poQty,
   oldPoQty:intialProd.poQty,
   highlight:( Number(intialProd.amendPrice) || 0) > 0} : 
   {...intialProd, highlight:( Number(intialProd.amendPrice) || 0) > 0}))
   setRequests(newLoadedProds)
}

  }
    // New Added

    const loadedDelivery =await post(api + "/deliveryTerms/initialTerms",{"random":Math.random()})
    const loadedPayment =await post(api + "/patmentTerms/initialTerms",{"random":Math.random()})
    const loaduom =await get(api + "/uomMaster/loadOptions")
    const loadCurrency =await get(api + "/currencyMaster/loadOptions")
    const loadTerms =await get(api + "/terms/loadOptions")

    if (!deliveryWiz && Array.isArray(loadedDelivery)) {
      const deliveryTerms = [
        { value: 'AddNew', label: 'Add New' },
        ...loadedDelivery.map(delivery => ({
          value: delivery.deliveryTermsId,
          label: delivery.deliveryTermsName,
        })),
      ];
      setDelivery([...deliveryTerms]);
    } 
    if (!paymentWiz && Array.isArray(loadedPayment)) {
      const paymentTerms = [
        { value: 'AddNew', label: 'Add New' }, 
        ...loadedPayment.map(payment => ({
          value: payment.paymentTermsId,
          label: payment.paymentTermsName,
        })),
      ];
      setPayment([...paymentTerms]);
    } 

    !uomWiz &&  setUom([...uom,...loaduom])
    !currenciesWiz && setCurrency([...loadCurrency])
    !termsAndCondsWiz && setTermsAndConds([...loadTerms])


    
    if(!companyWiz){
       setCompany([...company,...loadedCompany])
       console.log(companyWiz, "initialProds 2 =====>", loadedCompany)
    }
    if (response.ok) {
      setWaiting(false);
    !suppliersWiz && setSuppliers([...suppliers, ...loadedsuppliers]);
   
    
    setDepartment([...department,...loadeddepts])
    !unitsWiz && setUnits([...loadedunits])
    !loadingPortsWiz && setCostCenter([...loadedCosts])
    ! matcategoryWiz && setMatcategory([...matCategory,...matCats])
    !loadingPortsWiz && setLoadPorts([...loadPorts,...loadedLoadPorts ])
    !countryOrginsWiz && setCountryOrgins([...countryOrgins,...loadedCOI])
    !agentsWiz && setAgents([...agents,...loadedAgents])
    !deliveryPortsWiz && setDeliPorts([...deliPorts,...loadedDelPorts])
    // const newLoadedProds = initialProds.map((intialProd)=>(Number(intialProd.purchaseRequestId)>0
    //   ? {...intialProd,
    //    remainingQty:intialProd.materialQty-intialProd.poQty,
    //    oldPoQty:intialProd.poQty} : 
    //    {...intialProd}))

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
  


  const buildCleanPayload = (values) => {
    return {
      ...values,
      poItems: values.poItems.map(item => ({
        materialId: item.materialId,
  
        // ? REQUIRED for backend logic
        material: {
          materialId: item.materialId,
          materialName: item.material?.materialName,
          uom: item.material?.uom
        },
  
        poQty: item.poQty,
        unitPrice: item.unitPrice,
        amount: item.amount,
        gst: item.gst,
        gstAmt: item.gstAmt,
        specs: item.specs,
  
        isRequest: item.isRequest,
  
        requestItems: item.requestItems || [],
        requestQty: item.requestQty || []
      }))
    };
  };


const requestsave = async (values) => {

  const cleanPayload = buildCleanPayload(values);

console.log("values  po Id====>", values?.poId)
  const formData = new FormData();


  console.log("Non Stringify ====>", values)

  // PO JSON
  // formData.append(
  //   "poRequest",
  //   new Blob([JSON.stringify(values)], { type: "application/json" })
  // );
  /* formData.append(
    "poRequest",
    new Blob([JSON.stringify(cleanPayload)], { type: "application/json" })
  );
  console.log("CLEAN PAYLOAD ===> ", JSON.stringify(cleanPayload, null, 2));

  // Optional file
  if (values?.file?.length) {
    formData.append("file", values.file[0]);
  }
  console.log("FINAL JSON ===>", JSON.stringify(values)); */
  const poApi = values?.poId
    ? "/poMaster/updatePoDetails"
    : "/poMaster/create";

    console.log("update api ====>", poApi)
  const newPo = values?.poId
  ? await post(api + poApi, values)   
  : await post(api + poApi, values);   


  console.log("retValues porder po Id ====>",newPo?.poId)

const localUserId = Number(localStorage.getItem("userId"));

// Step 1: Count occurrences of each materialName
const nameCounts = selectedItems.reduce((acc, item) => {
  const name = item.material.materialName;
  acc[name] = (acc[name] || 0) + 1;
  return acc;
}, {});

// Step 2: Check if any materialName is duplicated
const hasDuplicates = Object.values(nameCounts).some(count => count > 1);

// Step 3: If duplicates exist and poId is valid, send full selectedItems
if (hasDuplicates && newPo && Number(newPo?.retValues?.poOrder?.poId) > 0) {
  const formatted = selectedItems.map(item => ({
    itemName: item.material.materialName,
    materialId: item.materialId,
    userId: localUserId,
    updatedType: poApi,
    orderId: newPo?.retValues?.poOrder?.poId
  }));

    const formattedlog = await post(api + "/bugUpdate/log", formatted);
    console.log("Log submitted:", formattedlog);
  
}

  
  if (response.ok) {

    AlertHandler("Purchase Order Saved Successfully", "success");


    if(values?.poId){

      history.push("/purchase/posearch")
      
    }else{
     if(pathName === "/purchase/ceoMatprEntry"){
      history.push("/purchase/ceoMatprsearch")
     }else{
      history.push("/purchase/matprsearch")
     }
    }
    console.log("retValues porder",newPo)
   
          
      
  } else {
  
    AlertHandler(newPo?.error || "Purchase Order Failed To Save", "danger");

    if(values?.poId){

      history.push("/purchase/posearch")
      
    }else{
     
      history.push("/purchase/matprsearch")
    }
  }
   setFinalSubmit({})
  setFooterreset(true)
  setSelectedItems([])
  setDiscTotal(0)
  setSuppAdd("")
  setGstTotal(0)
  setGross(0)
  setNet(0)
  setIgstAmt(0)
  setState("")
  setGstSupp("")
  setDefaultValues({})
  
};


  const updateItemsSearch = (item, action) => {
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

  
  const actions = ["edit", "productForm", "approvalForm", "materialForm", "add", "remove"];
  const showFormHandlerSearch = (item, action) => () => {
    console.log("action =====>ab", action)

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

      console.log("length ====>",selectedItems)
      console.log("slected  ====>",selectedChecks)
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '92%',
          modalLeft: '6.5%',
          selectedForm: (
            <>
              {poType == "PO" &&
                <PoEntry
                  selectedItems={[...selectedItems]}
                  saveFunction={requestsave}
                  updateItems={updateItemsSearch} 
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
                ></PoEntry>}
                {poType == "Service_Purchase_Order" &&
                <ServicePoEntry
                  selectedItems={[...selectedItems]}
                  saveFunction={requestsave}
                  updateItems={updateItemsSearch} 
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
                  updateItems={updateItemsSearch} 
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
    }else if(action == "add"){
      console.log(item.unit, "company ====>", company)
     const companylist=company.filter(com => com.label.includes(item.unit))
                 const unitsList = units.filter(uni=>uni.value==item.unit)
                 const costCenterList=costCenter.filter(cost=>cost.value==item.costCenter)
setCompany(companylist)
setUnits(unitsList)
setCostCenter(costCenterList)
      onCheckBoxEvent(item, action)
    }else if(action == "remove"){
      onCheckBoxEvent(item, action)
    }
  };

  function formatToIndianRupees(value) {
    return value.toString().replace(/\B(?=(\d{2})+(?!\d))/g, ",");
}

  const searchDetails = async (values) => {
    setWaiting(true);
    console.log("clicked",values.clicked)
    console.log("clicked",values)
    //  procMaps
   
   if(values.clicked=="excel"){
    const orderapi = selectedChecks>=1 ? `/matrialPrItems/selectedExcelItemsReport`:`/matrialPrItems/excelItemsReport`;
      console.log(orderapi)
      console.log(excelItems)
      const returnObject = await post(api + orderapi,selectedChecks>=1 ? [...excelItems] :values);
      if (returnObject) {     
        setWaiting(false);
        const blob = await response.blob();
        const now = new Date();
        const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;
  
        // Generate the file name with the date
        const fileName = `Purchase_Indents_${formattedDate}.xlsx`;
        console.log("genereatedfile",fileName)
         saveAs(blob, fileName)
     
    }else{
      setWaiting(false);
    }
  }else{

    if(pathName == "/purchase/ceoMatprEntry"){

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

    }else{

    const orderapi =  "/matrialPrItems/searchPrItemsExclude";
    console.log(orderapi);
    
    const returnObject = await post(api + orderapi, values);

    
    console.log("returnObject",returnObject);
    if(returnObject.length>0){
      setWaiting(false);


      const newLoadedProds = returnObject.map((intialProd)=>(Number(intialProd.purchaseRequestId)>0
      ? {...intialProd,
       remainingQty:intialProd.materialQty-intialProd.poQty,
       oldPoQty:intialProd.poQty, highlight:( Number(intialProd.amendPrice) || 0) > 0} : 
       {...intialProd, highlight:( Number(intialProd.amendPrice) || 0) > 0}))
    setRequests(newLoadedProds)

    
console.log("inside array ==========>",returnObject)
   /*    setRequests((intialProd)=>(Number(intialProd.purchaseRequestId)>0
      ? {...intialProd,
       remainingQty:intialProd.materialQty-intialProd.poQty,
       oldPoQty:intialProd.poQty} : 
       {...intialProd})); */
     }else{
      setWaiting(false);
      setRequests([]);
    }}
  }
  }

  const validateSearchValues = async (unit) => {
    if(unit){
      setSelectedChecks(0);
      setSelectedReqs([])
      setExcelItems([])
      setSelectedItems([])
    }
  }
   function validateSearch(watchValues, errorMethods) {
     let { errors, setError, clearErrors } = errorMethods;

     if (
       watchValues.some(
         (value, index) =>
           value !== prevSearchWatchValues[index] &&
           value !== "" &&
           value !== undefined
       )
     ) {
       validateSearchValues(watchValues[0]);
       setPrevSearchWatchValues([...watchValues]);
     }
   }
   const onCancel =()=>{

   }
   
   const exportExcel = () => {
  

   
    searchDetails({ ...searchDefValues, clicked: "excel" });
  };

//   const  onSearch = async (values) => {
//     if(pathName == "/purchase/ceoMatprEntry"){
//       values.statusIn=["Approved","PO_Partially_Generated"]
//       values.random = Math.random();
//     }else{

//       values.statusIn=["Approved","PO_Partially_Generated"]
//     values.random = Math.random();
//     values.requestType= pathName === "/purchase/prEntry" ? "Raw_Materials" : pathName === '/purchase/joprsearch'? "JO": "Service"



//     }
//     console.log(values);
    
//     console.log("path",values.requestType)
//     // const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
//     // values.fromDate = fromDate
//     await searchDetails(values);

//     setSelectedChecks(0);
//     setSelectedReqs([])
//     setExcelItems([])
//     setSelectedItems([])
// setSearchDefValues(values)
//   }

const onSearch = async (values) => {
  const searchValues = {
    ...values,
    statusIn: ["Approved", "PO_Partially_Generated"],
    random: Math.random(),
    requestType:
      pathName === "/purchase/prEntry"
        ? "Raw_Materials"
        : pathName === "/purchase/joprsearch"
        ? "JO"
        : pathName === "/purchase/ceoMatprEntry"
        ? undefined
        : "Service",
  };

  console.log(searchValues);
  console.log("path", searchValues.requestType);

  await searchDetails(searchValues);

  // setSelectedChecks(0);
  // setSelectedReqs([]);
  // setExcelItems([]);
  // setSelectedItems([]);
  setSearchDefValues(searchValues);
};



  // Entry screen function 

  const [showFormParams,setShowformparams]=useState({
    showForm:false,
    selectedForm:<></>,
    selectedItem:{ id:0,
        productName: "",
        cusName: "",
        part: "",
        quantity: "",
        cost: ""
        }
})

const hideFormHandler=()=>{
  setShowformparams({...showFormParams,
      showForm:false,
      selectedForm:"",
      selectedItem:{...showFormParams.selectedItem,...{ id:0,
          productName: "",
          cusName: "",
          part: "",
          quantity: "",
          cost: "",
          }}
  })
 
  }


  
  function onSubmit (values){
    setDefaultValues(values)
setStep(3)
setSaveClicked(false);
  }

  const isSubmittingRef = useRef(false);


  const handleFinalSubmit = async (action) => {
  // Block double click immediately
  if (isSubmittingRef.current) return;

  isSubmittingRef.current = true;
  setShowButtons(false);


  const ab = { ...defaultValues };
  console.log("ab ==>", ab)

  try {
    const values = { ...defaultValues };
  console.log("values ==>", finalSubmit.notes)
    setShowButtons(false)
    values.poItems = selectedItems
    values.notes = finalSubmit.notes
    values.grossAmt = Number(gross)
    values.discTotal=Number(discTotal)
    
      values.netAmt =(parseFloat(gross) + 
      parseFloat(gstTotal) 
    ).toFixed(2)
    values.roundOff = (Math.round(parseFloat(gross) + 
    parseFloat(gstTotal) 
  )-parseFloat(gross) -
  parseFloat(gstTotal)).toFixed(2);
  //  console.log(values.roundOff,values.netAmt)
    values.gstAmt = gstTotal
    if(!iGst){
      values.iGst = 0
      values.cGst = gstTotal/2
      values.sGst = gstTotal/2
    }else{
      values.iGst = gstTotal
      values.cGst = 0
      values.sGst = 0
    }    
    values.totalGst = gstTotal+igstAmt
    values.poType = 1
    // values.isAmendment= isAmendmentWiz==="Yes" ? "Yes" : "No"
    values.isAmendment =(isAmendmentWiz === "Yes" || selectedItemsWiz?.isAmendment === "Yes") 
    ? "Yes" 
    : "No";
  

    values.isEdit = isEditWiz === "Yes" ? "Yes" : "No"
   if(action=="save"){
      values.isDraft="No"
    }else if(action=="draft"){
      values.isDraft="Yes"
    }
    if(values.companyId === 1 || values.companyId ===2){
      values.termsAndConId =1
    }else{
      values.termsAndConId =2
    }
   // props.saveFunction(finalSubmit);
    console.log(values);
   /*  if (isEditWiz === "Yes") {
      //props.poSave(values);
      console.log("edit")
  } */
  if (isAmendmentWiz === "Yes") {
    if (values.invoicedAmt === 0) {
        await requestsave(values);
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(
        "Unable to Create Amendment To Invoiced Entry",
        "danger"
      );
      isSubmittingRef.current = false;
      setShowButtons(true);
      return;
    }
  } else {
      await requestsave(values);
  }
    
} catch (err) {
    console.error( " Something", err);
    // AlertHandler("Something went wrong", "danger");
    isSubmittingRef.current = false;
    setShowButtons(true);
  }
};

    
  const getGstDetails = (supplier, setValue)=>async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
  
    let loadedprods = await post(api + "/supplier/getById",{"supplierId":supplier,"random":Math.random()} );
    
    console.log(loadedprods)
    if(response.ok){

      console.log("loading Products",loadedprods)
      setState(loadedprods?.state?.stateName)
      setGstSupp(loadedprods?.gst)
      setSuppAdd(loadedprods?.supplierAddress)
    //  setCurrencyId(loadedprods?.country?.currencyId)
      setExchangeRate(loadedprods?.country?.currency?.conversionRate)
      setSelectedCountryId(loadedprods?.countryId)
      setSelectedCountry(loadedprods?.country?.countryName)


      setValue("currencyId", loadedprods?.country?.currencyId, {
        shouldDirty: false,
        shouldTouch: false,
      });


      setValue("supplierId", supplier, {
        shouldDirty: false,
        shouldTouch: false,
      });

      //  setDefaultValues(prevState=>({...prevState,
      //    currencyId:loadedprods?.country?.currencyId,supplierId:supplier}))

      if(loadedprods.stateId===33){ 
        if(iGst){
          setIGst(!iGst)
        }
       // setIGst(false)
      }else{
        if(iGst){
          setIGst(true)
        }else{
          setIGst(!iGst)
        }
      }
 
    }    

    
    console.log(iGst)
   };

 


  const updateItems = (action, item) => {
    if (action === "update") {
      const updatedMatReq = selectedItems.map((matReq) =>
      matReq.uniqueId === item.uniqueId ? item : matReq)

      const hasEarlierDueDate = updatedMatReq.some((item) => {
        const dueDate = new Date(item.dueDate); // Assuming dueDate is in a valid date string format
        return dueDate < new Date(poWatchDate); // Compare dueDate with selectedDate
      });
      /* const dueDate = new Date(values);
      const poDate = new Date(poWatchDate)
     const isError = dueDate < poDate ? true : false */
     setDueError(hasEarlierDueDate)

      setSelectedItems((matReqs) =>
        matReqs.map((matReq) =>
          matReq.uniqueId === item.uniqueId ? item : matReq
        )
      );
        setGstTotal(
          selectedItems
            .map((item) => item.gstAmt)
            .reduce((prev, next) => Number(prev) + Number(next))
        );
      setDiscTotal(selectedItems
        .map((item) => item.discPrice)
        .reduce((prev, next) => Number(prev) + Number(next)))
      setGross(
        selectedItems
          .map((item) => item.amount)
          .reduce((prev, next) => Number(prev) + Number(next))
      );
      setNet((Number(gstTotal) + Number(gross)+ Number(igstAmt)).toFixed(2));
      
    } else if(action==="SpecsEdit"){
      setSelectedItems((matReqs) =>
      matReqs.map((matReq) =>
        matReq.uniqueId === item.uniqueId ? item : matReq
      )
    );
    }
    else if(action==="delete"){
      console.log("delete")
      console.log(item)
      item.gstAmt=0;
      item.unitPrice=0;
      item.poQty=0;
      item.amount =0;
      setSelectedItems(matReqs=>(matReqs.filter(function (obj){
        return obj.uniqueId !== item.uniqueId
      })) 
    );
   
    setRequests(prev =>
      prev.map(req =>
        req.materialRequestId === item.materialRequestId
          ? { ...req, isChecked: false }
          : req
      )
    );
    
      setGstTotal(
        selectedItems
          .map((obj) => obj.gstAmt)
          .reduce((prev, next) => Number(prev) + Number(next))
      );
      setDiscTotal(selectedItems
        .map((item) => item.discPrice)
        .reduce((prev, next) => Number(prev) + Number(next)))
    setGross(
      selectedItems
        .map((obj) => obj.amount)
        .reduce((prev, next) => Number(prev) + Number(next))
    );  
    setNet((Number(gstTotal) + Number(gross)+ Number(igstAmt)).toFixed(2));
    }else{

    }
    
  };

  //useEffect(()=>{saveDeliveries()},[])

  const handleChange= (action, values, rowData)=> {
    if (action === "unitPrice") {
      if(!isNaN(values) && values.trim() !== '' && Number(values)>0){
        rowData.unitPrice = values
      }else{
        AlertHandler("Please enter valid number", "danger");
      }
    }else if(action === "qty"){
      if(!isNaN(values) && values.trim() !== '' && Number(values)>0){
        rowData.poQty =values
        console.log("Po Qty ============>",values)
      }else{
        AlertHandler("Please enter valid number", "danger");
      }
    }else if(action === "discPrice"){
      if(!isNaN(values) && values.trim() !== '' && Number(values)>=0){
        rowData.discPrice = values
      }else{
        AlertHandler("Please enter valid number", "danger");
      }
      
    }else if(action === "discPerc"){
      if(!isNaN(values) && values.trim() !== '' && Number(values)>=0){
        rowData.discPerc = values
      }else{
        AlertHandler("Please enter valid number", "danger");
      }
    }
    // setSelectedItems((matReqs) =>
    //     matReqs.map((matReq) =>
    //       matReq.uniqueId === rowData.uniqueId ? rowData : matReq
    //     )
    //   );
  }

 // Function to update GST and other calculated values
const updateGst = async (action, values, rowData) => {
  // Update rowData with new values
  rowData.poQty = values;

  const discPrice = ((values * rowData.unitPrice) * rowData.discPerc) / 100;
  const amount = values * rowData.unitPrice - discPrice;
  const gstAmt = (amount * rowData.gst) / 100;

  // Update rowData with calculated values
  rowData.discPrice = discPrice.toFixed(2);
  rowData.amount = amount.toFixed(2);
  rowData.gstAmt = gstAmt.toFixed(2);

  console.log(
    `Updated rowData: poQty=${rowData.poQty}, requestQty=${rowData.requestQty}, gstAmt=${rowData.gstAmt}`
  );

  // Update the material requests array
  // const updatedItems = selectedItems.map((matReq) =>
  //   matReq.uniqueId === rowData.uniqueId ? rowData : matReq
  // );
  const updatedItems = selectedItems.map(matReq => {
    console.log(
      "COMPARE ?",
      "current:", matReq.uniqueId,
      "row:", rowData.uniqueId,
      "match:", matReq.uniqueId === rowData.uniqueId
    );
  
    return matReq.uniqueId === rowData.uniqueId ? rowData : matReq;
  });
  

  // Call update functions
  await updateMaterialRequests(updatedItems);
};

// Function to update material requests and update totals
const updateMaterialRequests = async (updatedItems) => {
  setSelectedItems(updatedItems);

  const totals = updatedItems.reduce(
    (acc, matReq) => {
      acc.gstTotal += Number(matReq.gstAmt);
      acc.discTotal += Number(matReq.discPrice);
      acc.grossTotal += Number(matReq.amount);
      return acc;
    },
    { gstTotal: 0, discTotal: 0, grossTotal: 0 }
  );

  // Update totals
  setGstTotal(totals.gstTotal.toFixed(2));
  setDiscTotal(totals.discTotal.toFixed(2));
  setGross(totals.grossTotal.toFixed(2));
};

  const handleEdit = (action, values, rowData)=> {
    console.log(values)
    if (action === "unitPrice") {
      console.log(rowData);
      
      rowData.unitPrice=values;
      const discPrice = ((values * rowData.poQty)*rowData.discPerc)/100
      const amount = (values * rowData.poQty)-discPrice
      const gstAmt = amount*.01*rowData.gst
      rowData.discPrice = discPrice.toFixed(2);
      rowData.amount =amount.toFixed(2);
      rowData.gstAmt = gstAmt.toFixed(2);
      updateItems("update", rowData);
    } else if (action === "qty") {
      rowData.poQty = values;
      const discPrice = ((values * rowData.unitPrice)*rowData.discPerc)/100
      const amount = (values * rowData.unitPrice)-discPrice
      const gstAmt = amount*0.01*rowData.gst
      rowData.discPrice = discPrice.toFixed(2);
      rowData.amount =amount.toFixed(2);
      rowData.gstAmt = gstAmt.toFixed(2);
      console.log(rowData.poQty," row data req qty    =====>",rowData.requestQty,rowData.gstAmt)
      updateItems("update", rowData);
    }else if (action === "gst") {
     rowData.gst = Number(values);
     rowData.gstAmt = (
        ((rowData.unitPrice *
        rowData.poQty)-rowData.discPrice) *
        0.01 *
        rowData.gst
      ).toFixed(2);
      updateItems("update", rowData);
    } else if (action === "dueDate") {

     
      rowData.dueDate = values;
      updateItems("update", rowData);
    }else if (action === "discPrice") {
      // rowData.discPrice = Number(values).toFixed(2);
      rowData.discPrice = values;
      const discPerc = Number(values)*100/(rowData.unitPrice*rowData.poQty)
      const amount = (rowData.poQty * rowData.unitPrice)-values
      const gstAmt = amount*0.01*rowData.gst
      rowData.discPerc = discPerc.toFixed(2);
      rowData.amount =amount.toFixed(2);
      rowData.gstAmt = gstAmt.toFixed(2);
      updateItems("update", rowData);
    }else if (action === "discPerc") {
      // rowData.discPerc = Number(values);
      rowData.discPerc = values;
      const discPrice = ((rowData.poQty * rowData.unitPrice)*values)/100
      const amount = (rowData.poQty * rowData.unitPrice)-discPrice
      const gstAmt = amount*0.01*rowData.gst
      rowData.discPrice = discPrice.toFixed(2);
      rowData.amount =amount.toFixed(2);
      rowData.gstAmt = gstAmt.toFixed(2);
      updateItems("update", rowData);
    }else {
      updateItems(action, rowData);
    }
  };

 

  
    const getDeliveryDetails = (supplier, setValue)=>async ()=> {
    let loadedprods = await post(api + "/company/getById",{"companyId":supplier,"random":Math.random()} );
    const newDefaultValues = {...defaultValues,
      deliveryAddress:loadedprods.companyAddress,companyId:supplier}
   
      setValue("deliveryAddress", loadedprods?.companyAddress, {
        shouldDirty: false,
        shouldTouch: false,
      });
      setValue("companyId", supplier, {
        shouldDirty: false,
        shouldTouch: false,
      });

    // setDefaultValues(prevState=>({...prevState,
    //   deliveryAddress:loadedprods.companyAddress,companyId:supplier}))
   
   
  };

  // const getDeliveryDetails = (supplier, setValue) => async () => {

  //   let loadedprods = await post(api + "/company/getById", {
  //     companyId: supplier,
  //     random: Math.random()
  //   });
  
  //   const address = loadedprods?.companyAddress || "";
  //   // const currentAddress = methods.getValues("deliveryAddress");
  
  //   // ? ONLY set if empty
  //   if (!currentAddress || currentAddress.trim() === "") {
  //     setValue("deliveryAddress", address, {
  //       shouldDirty: false,
  //       shouldTouch: false,
  //     });
  //   }
  
  //   setValue("companyId", supplier, {
  //     shouldDirty: false,
  //     shouldTouch: false,
  //   });
  // };

  const getCurrencyDetails = (currId)=>async () => {
    const  loadedprods = await post(api + "/currencyMaster/getById",{"currencyId":currId,"random":Math.random()} );
     if(response.ok){
    setCurrencyId(loadedprods.currencyId)
    setDefaultValues(prevState=>({...prevState,"conversionRate":loadedprods.conversionRate,"currencyId":currId}))
    setExchangeRate(loadedprods.conversionRate)
  }
  };
  const getConversionRate = (currenId)=>async () => {
   
    const  loadedprods = await post(api + "/currencyMaster/getById",{"currencyId":currenId,"random":Math.random()} );
   
    if(response.ok){
   // setCurrencyId(currenId)
    setDefaultValues(prevState=>({...prevState,conversionRate:loadedprods.conversionRate}))
  }
  };

  // const saveExchangeRate = (currencyId,conversionRate)=>async () => {
const saveExchangeRate = (currencyId,conversionRate)=>async ()=> {
    console.log("loading Products")
    let loadedprods = await post(api + "/currencyMaster/saveRate",{"currencyId":currencyId,"conversionRate":conversionRate,"random":Math.random()} );
//setDefaultValues(defaultvalues=>({...defaultValues,conversionRate:conversionRate}))
   
  };
  const  saveFunction = async (terms)=>{

    const saveTerms = await post(api+"/patmentTerms/create"  , terms)
   
   if (response.ok) {
    console.log("terms ====>",terms)
     if(terms.paymentTermsId > 0){
      console.log("if ====>",terms)
      console.log("if ====>",terms.paymentTermsId)
      
       dispatch(modalActions.hideModalHandler())
       AlertHandler("Payment Terms Updated Successfully","success")
     }else{
      console.log("else ====>",saveTerms.paymentTermsId)
      setPayment([...payment,{ value: saveTerms.paymentTermsId, label: saveTerms.paymentTermsName}])
      // dispatch(modalActions.hideModalHandler())
       AlertHandler("Payment Terms Created Succesfully","success")
     }
   }else{
     dispatch(modalActions.hideModalHandler())
     AlertHandler("Payment Terms Failed To Save","danger")
   } 
  }

  const  saveTermsFunction = async (terms)=>{

    const saveTerms = await post(api+"/deliveryTerms/create"  , terms)
   
    if (response.ok) {
   
      if(terms.deliveryTermsId > 0){
       
       console.log("if ====>",terms.deliveryTermsId)
      
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Delivery Terms Updated Successfully","success")
      }else{
       console.log("else ====>",terms.deliveryTermsId)
       setDelivery([...delivery,{ value: saveTerms.deliveryTermsId, label: saveTerms.deliveryTermsName}])
      //  dispatch(modalActions.hideModalHandler())
    //  setDelivery([...payment,{ value: saveTerms.paymentTermsId, label: saveTerms.paymentTermsName}])
        AlertHandler("Delivery Terms Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Delivery Terms Failed To Save","danger")
    } 
   }
  
  function validate(watchValues, methods) {
    const { setValue, getValues } = methods;
    const currentAddress = methods.getValues("deliveryAddress");

const isCurrentAddressEmpty =
  !currentAddress || currentAddress.trim() === "";
  console.log("check ", isCurrentAddressEmpty)
    // let { errors, setError, clearErrors } = errorMethods;
    console.log('logged')
   if(watchValues[0]!="" && Number(watchValues[0])!==Number(suppId) && watchValues[0]!== null && watchValues[0]!== undefined){
    console.log('logged on one')
    console.log(watchValues[0])
    setSuppId(Number(watchValues[0]))
    getGstDetails(Number(watchValues[0]), setValue)()
  /*  }else if(watchValues[1]!=undefined && (Number(watchValues[1])!=companyId) && watchValues[1]!== null && watchValues[1]!="" &&
   (
     Number(watchValues[1]) !== companyId || 
     !methods.getValues("deliveryAddress") // IMPORTANT FIX
   )){
    console.log('logged on 2')
    console.log(watchValues[1])
    setCompanyId(watchValues[1])
    getDeliveryDetails(watchValues[1], setValue)()
   } */
  }else if (
    watchValues[1] !== undefined &&
    watchValues[1] !== null &&
    watchValues[1] !== ""
  ){
    const newCompanyId = Number(watchValues[1]);
    const currentAddress = methods.getValues("deliveryAddress");
  
    const isCurrentAddressEmpty =
      !currentAddress || String(currentAddress).trim() === "";
  
    // ? Only call API when REALLY needed
    if (newCompanyId !== companyId || isCurrentAddressEmpty) {
      setCompanyId(newCompanyId);
  
      // ?? Prevent unnecessary overwrite if user already typed
      if (isCurrentAddressEmpty) {
        getDeliveryDetails(newCompanyId, setValue)();
      }
    }
  }else if(watchValues[2]!=undefined && (Number(watchValues[2])!=currencyId && watchValues[2]!== null 
   && watchValues[2]!="")){
    console.log('logged on 3')
    setCurrencyId(watchValues[2])
    
    getCurrencyDetails(watchValues[2])()
   }else if(watchValues[3]!=undefined && (Number(watchValues[3])!=exchangeRate)&& (Number(watchValues[3])!=1)){
    console.log('logged on 4')
    setExchangeRate(Number(watchValues[3]))
    if(watchValues[2]!="1" && watchValues!="1"){
    saveExchangeRate(watchValues[2],watchValues[3])()
}   }else if(watchValues[4]!=undefined && watchValues[4]!=paymentTermsId && watchValues[4]!== null 
&& watchValues[4]!=""){
  setPaymentTermsId(watchValues[4])
  if (watchValues[4] === "AddNew") {
    let newState={
      showForm:true,
      selectedForm:<PaymentTermsMaster 
      savePayment = {saveFunction}
      onCancel={hideFormHandler}
      ></PaymentTermsMaster>,
      selectedItem:{}
  }
  
  setShowformparams({...showFormParams,...newState})
}
  
}else if(watchValues[5]!=undefined && (watchValues[5])!=deliveryTermsId && watchValues[5]!== null 
&& watchValues[5]!=""){

  setDeliverytermsId(watchValues[5])

  if (watchValues[5] === "AddNew") {
    let newState={
      showForm:true,
      selectedForm:<DeliveryMaster
      savePayment = {saveTermsFunction}
      onCancel={hideFormHandler}
      ></DeliveryMaster>,
      selectedItem:{}
  }
  
  setShowformparams({...showFormParams,...newState})
}
  
}else if(watchValues[6]!=undefined && (watchValues[6])!=poWatchDate && watchValues[6]!== null 
&& watchValues[6]!="" && selectedItems.length > 0){
console.log("poDate =====>",watchValues[6])
// validateDate(watchValues[6])
setPoWatchDate(watchValues[6])
console.log("Selected Date:",  selectedItems.length);
  
// Check if any due date in the selectedItems array is earlier than the selected date
const hasEarlierDueDate = selectedItems.some((item) => {
  const dueDate = new Date(item.dueDate); // Assuming dueDate is in a valid date string format
  return dueDate < new Date(watchValues[6]); // Compare dueDate with selectedDate
});

// Update the state based on the result
setDueError(hasEarlierDueDate);
}
  }


  const showFormHandlerItem=(rowData,action)=>()=>{
    if(action==="delete"){
      handleEdit(action,"",rowData)
    }else if(action=="FurnanceForm"){
      loadMultiReqs(rowData.requestItems,rowData)
    }else{
      showFormHandler(rowData, action)
    }
  }

const finalSubmitHandler =(values)=>{
   setFinalSubmit({...finalSubmit,roundOff:values[0],notes:values[1]})
  console.log(finalSubmit)
}

  const saveMatPRChanges =async(action,changedValue,mulReq,rowData)=>{
    if(action==="QuantityEdit"){
    mulReq.poQty = changedValue
  //  const loadedprods = await post(api + "/matrialPrItems/updatePoQty",mulReq);
  console.log(multipleReqs)
  setMultipleReqs((multipleReqs) =>
   multipleReqs.map((multiReq) =>
          multiReq.uniqueId === mulReq.uniqueId ? mulReq : multiReq
        )
      );
      console.log(multipleReqs)
      rowData.requestQty[rowData.requestItems.findIndex(uniqueId=> uniqueId===mulReq.uniqueId)]=changedValue
      rowData.poQty=rowData.requestQty.map(qty=>qty).reduce((prev,next)=>Number(prev)+Number(next))
      rowData.amount = rowData.unitPrice * rowData.poQty;
      rowData.gstAmt = (
        rowData.unitPrice *
        rowData.poQty *
        0.01 *
        rowData.gst
      ).toFixed(2);
      updateItems("update",rowData)
    }
    else if(action ==="SpecsEdit") {
      rowData.specs = changedValue
      updateItems("SpecsEdit",rowData)
    }else{

    }
  }


  const showFormHandler = (item,action) => {
    if(action=="FurnanceForm"){
      loadMultiReqs(item.requestItems,item)
      
         }else if(action=="EditEntry"){
          const newState={
            showForm:true,
            selectedForm:<EditSpecs 
            handleEditRequests={saveMatPRChanges}
            rowData = {item}
            onCancel={hideFormHandler}
             ></EditSpecs>,
            selectedItem:{...item}
        }
        setShowformparams({...showFormParams,...newState})    
        }
}



const loadMultiReqs = async (multiReqIds,item) => {
  let newState={
    showForm:true,
    selectedForm:<PurchaseRequests 
    multiReqIds= {multiReqIds}
    item={item}
    handleEditRequests={saveMatPRChanges}
    handleEdit={handleEdit}
    updateGst={updateGst}
    handleChange={handleChange}
    updateItems={updateItems}
    matReqs={[...multipleReqs]}
    rowData = {item}
    onCancel={hideFormHandler}
    ></PurchaseRequests>,
    selectedItem:{...item}
}

setShowformparams({...showFormParams,...newState})
};



const showFormHandlerService = (item,action) => {
  if(action=="FurnanceForm"){
    loadMultiReqs(item.requestItems,item)
  //   const newState={
  //     showForm:true,
  //     selectedForm:<PurchaseRequests 
  //     handleEditRequests={saveMatPRChanges}
  //     matReqs={[...multipleReqs]}
  //     rowData = {item}
  //     handleEdit={handleEdit}
  //     onCancel={hideFormHandler}
  //     ></PurchaseRequests>,
  //     selectedItem:{...item}
  // }
 // setShowformparams({...showFormParams,...newState}) 
       }else if(action=="EditEntry"){
        const newState={
          showForm:true,
          selectedForm:<EditSpecsService 
          handleEditRequests={saveMatPRChanges}
          rowData = {item}
          onCancel={hideFormHandler}
           ></EditSpecsService>,
          selectedItem:{...item}
      }
      setShowformparams({...showFormParams,...newState})    
      }
}


const handleApprove = async (action) => {

  const poApi = "/poMaster/updateApprove";
  const newPo = await post(api + poApi, {poId : selectedItemsWiz?.poId}); 
  if(response.ok){

    AlertHandler("Purchase Order successfully sent for approval", "success");
    history.push("/purchase/posearch")
    
  }else{
    AlertHandler("Approval Failed", "danger");
    history.push("/purchase/posearch")
  }


}
const isSubmittingRefService = useRef(false);

const handleFinalSubmitService = async (action) => {
  // Block double click immediately
  if (isSubmittingRefService.current) return;
  
  isSubmittingRefService.current = true;
  setShowButtons(false);
  
  try {
    const values = { ...defaultValues };
  console.log("po Id ==>", values.poId)
    setShowButtons(false)
   values.poItems = selectedItems
  
  // values.poItems = selectedItems.map(item => ({
  //   ...item,
  //   materialRequestId: "7054"
  // }));
  
  
  console.log("pr notes ========>",values.notes)
    values.notes = finalSubmit.notes
    console.log("pr notes ========>",values.notes)
  values.grossAmt = Number(gross)
  values.discTotal=Number(discTotal)
  //  values.notes= "test ab"
  console.log(values.roundOff,values.netAmt)
  // values.netAmt = Number(gross) + Number(gstTotal) + ((finalSubmit.roundOff !== "" && !isNaN(Number(finalSubmit.roundOff)) && finalSubmit.roundOff !== null) ? Number(finalSubmit.roundOff) : 0)
  
  values.netAmt =(parseFloat(gross) + 
    parseFloat(gstTotal) 
  ).toFixed(2)
  values.roundOff = (Math.round(parseFloat(gross) + 
  parseFloat(gstTotal) 
  )-parseFloat(gross) -
  parseFloat(gstTotal)).toFixed(2);
  //  console.log(values.roundOff,values.netAmt)
  values.gstAmt = gstTotal
  if(!iGst){
    values.iGst = 0
    values.cGst = gstTotal/2
    values.sGst = gstTotal/2
  }else{
    values.iGst = gstTotal
    values.cGst = 0
    values.sGst = 0
  }    
  values.totalGst = gstTotal+igstAmt
  values.poType = 2
  // values.isAmendment= isAmendmentWiz==="Yes" ? "Yes" : "No"
  values.isAmendment =(isAmendmentWiz === "Yes" || selectedItemsWiz?.isAmendment === "Yes") 
  ? "Yes" 
  : "No";
  values.isEdit = isEditWiz === "Yes" ? "Yes" : "No"
  console.log("isedit ==>", values.isEdit)
  if(action=="save"){
    values.isDraft="No"
  }else if(action=="draft"){
    values.isDraft="Yes"
  }
  if(values.companyId === 1 || values.companyId ===2){
    values.termsAndConId =1
  }else{
    values.termsAndConId =2
  }
  // props.saveFunction(finalSubmit);
  console.log(values);
  /*  if (isEditWiz === "Yes") {
    //props.poSave(values);
    console.log("edit")
  } */
  
  console.log("values  ==>",values)
  console.log("po Item ==>",values.poItems)
  if (isAmendmentWiz === "Yes") {
  
  if(values.invoicedAmt === 0){
   await requestServicesave(values);
  
  }else{
    dispatch(modalActions.hideModalHandler());
    AlertHandler("Unable to Create Ammendment To Invoiced Entry", "danger");
    isSubmittingRefService.current = false;
    setShowButtons(true);
    return;
  }
  }else{
  await requestServicesave(values);
  }
  
  } catch (err) {
    console.error(err);
    // AlertHandler("Something went wrong", "danger");
    isSubmittingRefService.current = false;
    setShowButtons(true);
  }
  };
  

const showFormHandlerItemService=(rowData,action)=>()=>{
  if(action==="delete"){
    handleEditService(action,"",rowData)
  }else{
    showFormHandlerService(rowData, action)
  }
  
  
}


const requestServicesave = async (values) => {
  console.log(" pono =>",values.poNo)
  // const poApi = values.poId ? "/poMaster/editServicePo" :  "/poMaster/createService";
  const poApi = values.poId ? "/poMaster/updatePoervice" :  "/poMaster/createService";
  const newPo = await post(api + poApi, values);  
  const company = values?.company
  const supplier = values?.supplier
  // const generateDoc = "/jasperReports/report"
  console.log(" poApi ====>",newPo)
  if (response.ok) {
    dispatch(modalActions.hideModalHandler())
       AlertHandler(newPo?.error || "Purchase Order Saved Successfully", "success");
       setShowButtons(true)


    if(values?.poId){

      history.push("/purchase/posearch")
      
    }else{
     
      history.push("/purchase/serviceprsearch")
    }
  } else {
   // dispatch(modalActions.hideModalHandler());
   dispatch(modalActions.hideModalHandler())
    AlertHandler(newPo?.error || "Purchase Order Failed To Save", "danger");


    if(values?.poId){

      history.push("/purchase/posearch")
      
    }else{
     
      history.push("/purchase/serviceprsearch")
    }

  }
   setFinalSubmit({})
  setSelectedItems([])
  setGstTotal(0)
  setGross(0)
  setNet(0)
  setIgstAmt(0)
  setState("")
  setGstSupp("")
  setSuppAdd("")
  setFooterreset(true)

};


const handleEditService = (action, values, rowData)=> {
  if (action === "unitPrice") {
    console.log(rowData);
    rowData.unitPrice=values;
    const discPrice = ((values * rowData.poQty)*rowData.discPerc)/100
    const amount = (values * rowData.poQty)-discPrice
    const gstAmt = amount*.01*rowData.gst
    rowData.discPrice = discPrice.toFixed(2);
    rowData.amount =amount.toFixed(2);
    rowData.gstAmt = gstAmt.toFixed(2);
    updateItems("update", rowData);
  } else if (action === "qty") {
    rowData.poQty = values;
    const discPrice = ((values * rowData.unitPrice)*rowData.discPerc)/100
    const amount = (values * rowData.unitPrice)-discPrice
    const gstAmt = amount*0.01*rowData.gst
    rowData.discPrice = discPrice.toFixed(2);
    rowData.amount =amount.toFixed(2);
    rowData.gstAmt = gstAmt.toFixed(2);
    updateItems("update", rowData);
  }else if (action === "dueDate") {
    // setRowData(rowData=>({...rowData,poQty:values}))
    // setRowData(rowData=>({...rowData,amount:values*rowData.unitPrice}))
    // setRowData(rowData=>({...rowData,gstAmt:(rowData.unitPrice*values*.01*rowData.gst).toFixed(2)}))
  
    const dueDate = new Date(values);
    const poDate = new Date(poWatchDate)
   const isError = dueDate < poDate ? true : false
   setDueError(isError)
   
    rowData.dueDate = values;
   
    updateItems("update", rowData);
  }else if (action === "gst") {
    rowData.gst = Number(values);
    rowData.gstAmt = (
       ((rowData.unitPrice *
       rowData.poQty)-rowData.discPrice) *
       0.01 *
       rowData.gst
     ).toFixed(2);
    updateItems("update", rowData);
  }else if (action === "discPrice") {
    // rowData.discPrice = Number(values).toFixed(2);
    rowData.discPrice = values;
    const discPerc = Number(values)*100/(rowData.unitPrice*rowData.poQty)
    const amount = (rowData.poQty * rowData.unitPrice)-values
    const gstAmt = amount*0.01*rowData.gst
    rowData.discPerc = discPerc.toFixed(2);
    rowData.amount =amount.toFixed(2);
    rowData.gstAmt = gstAmt.toFixed(2);
    updateItems("update", rowData);
  }else if (action === "discPerc") {
   // rowData.discPerc = Number(values).toFixed(2);
   rowData.discPerc = values;
    const discPrice = ((rowData.poQty * rowData.unitPrice)*values)/100
    const amount = (rowData.poQty * rowData.unitPrice)-discPrice
    const gstAmt = amount*0.01*rowData.gst
    rowData.discPrice = discPrice.toFixed(2);
    rowData.amount =amount.toFixed(2);
    rowData.gstAmt = gstAmt.toFixed(2);
    updateItems("update", rowData);
  } else {
    updateItems(action, rowData);
  }
};


const handleChangeService= (action, values, rowData)=> {
  if (action === "unitPrice") {
    if(!isNaN(values) && values.trim() !== '' && Number(values)>0){
      rowData.unitPrice = values
    }else{
      AlertHandler("Please enter valid number", "danger");
    }
  }else if(action === "qty"){
    if(!isNaN(values) && values.trim() !== '' && Number(values)>0){
      rowData.poQty =values
    }else{
      AlertHandler("Please enter valid number", "danger");
    }
  }else if(action === "discPrice"){
    if(!isNaN(values) && values.trim() !== '' && Number(values)>=0){
      rowData.discPrice = values
    }else{
      AlertHandler("Please enter valid number", "danger");
    }
    
  }else if(action === "discPerc"){
    if(!isNaN(values) && values.trim() !== '' && Number(values)>=0){
      rowData.discPerc = values
    }else{
      AlertHandler("Please enter valid number", "danger");
    }
  }

}


const isSubmittingRefCeo = useRef(false);


const onSubmitCeo = async (action) => {
// Block double click immediately
if (isSubmittingRefCeo.current) return;

isSubmittingRefCeo.current = true;
setShowButtons(false);

try {
  const values = { ...defaultValues };
console.log("po Id ==>", values.poId)
  setShowButtons(false)
  values.poItems = selectedItems

  // values.approvalType = "CEO Purchase Order"

  values.approvalType = "PO RM CHM PAK"
  values.notes = finalSubmit.notes
  values.grossAmt = Number(gross)
  values.discTotal=Number(discTotal)
  console.log(values.roundOff,values.netAmt)
  // values.netAmt = Number(gross) + Number(gstTotal) + ((finalSubmit.roundOff !== "" && !isNaN(Number(finalSubmit.roundOff)) && finalSubmit.roundOff !== null) ? Number(finalSubmit.roundOff) : 0)

  values.netAmt =(parseFloat(gross) + 
    parseFloat(gstTotal) 
  ).toFixed(2)
  values.roundOff = (Math.round(parseFloat(gross) + 
  parseFloat(gstTotal) 
)-parseFloat(gross) -
parseFloat(gstTotal)).toFixed(2);
//  console.log(values.roundOff,values.netAmt)
  values.gstAmt = gstTotal
  if(!iGst){
    values.iGst = 0
    values.cGst = gstTotal/2
    values.sGst = gstTotal/2
  }else{
    values.iGst = gstTotal
    values.cGst = 0
    values.sGst = 0
  }    
  values.totalGst = gstTotal+igstAmt
  values.poType = 1
  values.isAmendment= isAmendmentWiz==="Yes" ? "Yes" : "No"
  values.isEdit = isEditWiz === "Yes" ? "Yes" : "No"
 if(action=="save"){
    values.isDraft="No"
  }else if(action=="draft"){
    values.isDraft="Yes"
  }
  if(values.companyId === 1 || values.companyId ===2){
    values.termsAndConId =1
  }else{
    values.termsAndConId =2
  }
 // props.saveFunction(finalSubmit);
  console.log(values);
 /*  if (isEditWiz === "Yes") {
    //props.poSave(values);
    console.log("edit")
} */
console.log("invoicedAmt Out",values.invoicedAmt)
if (isAmendmentWiz === "Yes") {
  
  if(values.invoicedAmt === 0){
  requestsave(values);
  
  }else{
    dispatch(modalActions.hideModalHandler());
    AlertHandler("Unable to Create Ammendment To Invoiced Entry", "danger");
  }
}else{
  requestsave(values);
}
  
// props?.resetItem?.();

   
} catch (err) {
  console.error( " Something", err);
  // AlertHandler("Something went wrong", "danger");
  isSubmittingRefCeo.current = false;
  setShowButtons(true);
}
};

  const renderContent = () => {
    switch (step) {
      case 1:
        return (
          <NewTable
            cols={PurchaseRequestTable(showFormHandlerSearch, actions, false, true)}
            data={requests}
            rows={10000}
            checkBoxEvent={onCheckBoxEvent}
            showPlusCircle={false}
            handleAddClick={showFormHandlerSearch({}, "supplierForm", [0, 10, 2])}
            template={searchTemplate}
            rowwise={rowWiseFields}
            validate={validateSearch}
            onSubmit={onSearch}
            onCancel={onCancel}
            buttonName="Search"
            showExcelIcon={false}
            handleExcelIcon={exportExcel}
            // includeCheck={1}
            striped
          />
        );

      case 2:
        return (
          <>
          {pathName === "/purchase/prEntry" ? (
          <CreateForm
            template={template}
            rowwise={rowWiseFieldsWiz}
            rowColors={rowColors}
           //,"currencyId","conversionRate"
            watchFields={["supplierId","companyId","currencyId","conversionRate","paymentTermsId","deliveryTermsId","poDate"]}
            validate={validate}
            onSubmit={onSubmit}
            onCancel={props.onCancel}
            defaultValues={defaultValues}
            buttonName="Save"
            /> ) 
            : pathName === "/purchase/ceoMatprEntry" ? ( <CreateForm
            template={template}
            rowwise={rowWiseFieldsWiz}
            rowColors={rowColors}
           //,"currencyId","conversionRate"
            watchFields={["supplierId","companyId","currencyId","conversionRate","paymentTermsId","deliveryTermsId","poDate"]}
            validate={validate}
            onSubmit={onSubmit}
            onCancel={props.onCancel}
            defaultValues={defaultValues}
            buttonName="Save"
            /> ) 
            :
             (
            <CreateForm
            template={templateService}
            rowwise={rowWiseFieldsWiz}
            rowColors={rowColors}
            watchFields={["supplierId","companyId","currencyId","conversionRate","paymentTermsId","deliveryTermsId","poDate"]}
            validate={validate}
            onSubmit={onSubmit}
            onCancel={props.onCancel}
            defaultValues={defaultValues}
            buttonName="Save"
            /> 
            )}
          </>
          

          
      );

      case 3:
        return( 
          <>

          {pathName === "/purchase/prEntry" ? (

            <div style={{padding:"1rem .5rem"}}>
            { dueError && ( <div> 
             <p style={{color:"red"}}> All Due Dates Should be Greater than PO Date</p>
           </div>) }
                  {<Table
           data={selectedItems}
           cols={POItemsTable(showFormHandlerItem,handleEdit, "",handleChange)}
           rows={50}
         ></Table>}

<PoFooter
        defValues = {finalSubmit}
        gstAmt={gstTotal}
        gross={gross}
        net={net}
        iGst={iGst}
        igstAmt ={igstAmt}
        terms = {terms}
        saveValues = {finalSubmitHandler}
        footerreset={footerreset}
        discTotal={discTotal}
      ></PoFooter>

{showButtons && !dueError && (
  <Row className="col-12 d-flex align-items-center">
    
    {/* Left side message */}
    <div className="me-auto">
    {saveClicked && (
        <p style={{ color: "red", marginBottom: 0 }}>
          Please click the Save button before clicking Save All
        </p>
      )}
    </div>

    <div className="d-flex justify-content-end">

              <Button type="button" name="save" disabled={saveClicked} variant="primary" className={classes.btnEx}
              onClick={() => handleFinalSubmit("save")}>
                Save All
              </Button>
              { (!(isAmendmentWiz =="Yes" || isEditWiz=="Yes" )
               || selectedItemsWiz.status=="Draft_Po" ) 
              && <Button  type="button" name="draft" disabled={saveClicked} variant="secondary" className={classes.btnEx}
              onClick={() => handleFinalSubmit("draft")}>
                Save Draft
              </Button>
             }
             </div>

</Row>
)}
         </div>
          ) : pathName === "/purchase/ceoMatprEntry" ? (
          
          
            <div style={{padding:"1rem .5rem"}}>
            { dueError && ( <div> 
             <p style={{color:"red"}}> All Due Dates Should be Greater than PO Date</p>
           </div>) }
                  {<Table
           data={selectedItems}
           cols={POItemsTable(showFormHandlerItem,handleEdit, "",handleChange)}
           rows={50}
         ></Table>}

<PoFooter
        defValues = {finalSubmit}
        gstAmt={gstTotal}
        gross={gross}
        net={net}
        iGst={iGst}
        igstAmt ={igstAmt}
        terms = {terms}
        saveValues = {finalSubmitHandler}
        footerreset={footerreset}
        discTotal={discTotal}
      ></PoFooter>

{showButtons && !dueError &&(
  <Row className="col-12 d-flex align-items-center">
    
    {/* Left side message */}
    <div className="me-auto">
    {saveClicked && (
        <p style={{ color: "red", marginBottom: 0 }}>
          Please click the Save button before clicking Save All
        </p>
      )}
    </div>

    <div className="d-flex justify-content-end">

              <Button type="button" name="save" variant="primary" disabled={saveClicked} className={classes.btnEx}
              onClick={() => onSubmitCeo("save")}>
                Submit
              </Button>
              { (!(isAmendmentWiz =="Yes" || isEditWiz=="Yes" )
               || selectedItemsWiz.status=="Draft_Po" ) 
              && <Button  type="button" name="draft" variant="secondary" disabled={saveClicked} className={classes.btnEx}
              onClick={() => onSubmitCeo("draft")}>
                Save Draft
              </Button>
             } {/* <Button variant="danger" name="clear"  type="button" className={classes.btnEx} 
             onClick={props.onCancel}>
                Cancel
              </Button> */}
             </div>

</Row>
)}
       
         </div>
           ) : (
           
            <div style={{padding:"1rem .5rem"}}>
            { dueError && ( <div> 
         <p style={{color:"red"}}> All Due Dates Should be Greater than PO Date</p>
       </div>) }
      {<Table
      rows={50}
     data={selectedItems}
     cols={POItemsTableService(showFormHandlerItemService,handleEditService, "",handleChangeService)}
   ></Table>}
 
 <PoFooterService
         defValues = {finalSubmit}
         gstAmt={gstTotal}
         gross={gross}
         net={net}
         iGst={iGst}
         igstAmt ={igstAmt}
         terms = {terms}
         saveValues = {finalSubmitHandler}
         footerreset={footerreset}
         discTotal={discTotal}
       ></PoFooterService>
 
 
 

 {showButtons && !dueError && (
  <Row className="col-12 d-flex align-items-center">
    
    {/* Left side message */}
    <div className="me-auto">
    {saveClicked && (
        <p style={{ color: "red", marginBottom: 0 }}>
          Please click the Save button before clicking Save All
        </p>
      )}
    </div>

    <div className="d-flex justify-content-end">
      
               <Button type="button" name="save" variant="primary" disabled={saveClicked} className={classes.btnEx}
                onClick={() => handleFinalSubmitService("save")}>
                 Save All
               </Button>
               { (!(isAmendmentWiz =="Yes" || isEditWiz =="Yes") 
               || selectedItemsWiz.status=="Draft_Po" ) && <Button  type="button" name="draft" variant="secondary" disabled={saveClicked} className={classes.btnEx} onClick={() => handleFinalSubmitService("draft")}>
                 Save Draft
               </Button>
              }
               <Button variant="danger" name="clear"  type="button" disabled={saveClicked} className={classes.btnEx}
               onClick={props.onCancel}>
                 Cancel
               </Button>
               </div>

</Row>
)}
          </div>
          )}
          </>
        );
        
        case 4:
  return (
    <>

     
    {pathName === "/purchase/prEntry" ? (
      <>
       <table className={classes.table}>
      <tbody>
        <tr>
          <td><b>Po Date</b></td>
          <td>{defaultValues.poDate}</td>

          <td><b>Company</b></td>
          <td>{selectedCompany || defaultValues?.company?.companyName || "-"}</td>

          <td><b>Supplier</b></td>
          <td>{defaultValues?.supplier?.supplierName || "-"}</td>
        </tr>

        <tr>
          <td><b>State</b></td>
          <td>{state || "-"}</td>

          <td><b>GST</b></td>
          <td>{gstSupp || "-"}</td>

	  <td><b>Address</b></td>
          <td>{suppAdd || "-"}</td>
        </tr>

        <tr>
          <td><b>Country</b></td>
          <td>{selectedCountry || "-"}</td>

          <td><b>Quote</b></td>
          <td>{defaultValues?.supplierQuoteNo || "-"}</td>

	 <td><b>Delivery</b></td>
          <td>{defaultValues?.deliveryAddress || "-"}</td>
        </tr>




 <tr>
          <td><b>Pay Terms</b></td>
          <td>{defaultValues?.paymentTerms?.paymentTermsName || "-"}</td>

          <td><b>Deli Terms</b></td>
          <td>{defaultValues?.deliveryTerms?.deliveryTermsName || "-"}</td>

	 <td><b>Unit</b></td>
          <td>{defaultValues?.unit || "-"}</td>
        </tr>

 <tr>
          <td><b>Cost Cen.</b></td>
          <td>{defaultValues?.costCenterDetails?.costName || "-"}</td>

          <td><b>Terms Cond.</b></td>
          <td>{defaultValues?.termsAndCondition?.termsName || "-"}</td>

	 <td><b>Dispatch.</b></td>
          <td>{defaultValues?.dispatchThrough || "-"}</td>
        </tr>



      </tbody>
    </table>




<table className={classes.table}>
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Due Date</th>
                  <th>Unit Price</th>
                  <th>Quantity</th>
                  <th>Disc Perc(%)</th>
                  <th>Disc Price</th>
                  <th>Uom</th>
                  <th>Gst (%)</th>
                  <th>Gst</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {selectedItems.map((r) => (
                  <tr key={r.id}>
                    <td>{r.specs === "" ? <span>{r.material?.materialName}(<a>{"specs"}</a>)</span> 
    : <span>{r.material?.materialName}<a >({r.specs})</a></span>
          } </td>
                    <td>{r.dueDate}</td>
                    <td>{r.unitPrice}</td>
                    <td>{r.poQty}</td>
                    <td>{r.discPerc}</td>
                    <td>{r.discPrice}</td>
                    <td>{r?.material?.uomDetails?.uomName}</td>
                    <td>{r.gst}</td>
                    <td>{Number(r.gstAmt).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</td>
                    <td>{r.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>

          
            </>
    ) : (

<>

<>
       <table className={classes.table}>
      <tbody>
        <tr>
          <td><b>Po Date</b></td>
          <td>{defaultValues.poDate}</td>

          <td><b>Company</b></td>
          <td>{selectedCompany || defaultValues?.company?.companyName || "-"}</td>

          <td><b>Supplier</b></td>
          <td>{defaultValues?.supplier?.supplierName || "-"}</td>
        </tr>

        <tr>
          <td><b>State</b></td>
          <td>{state || "-"}</td>

          <td><b>GST</b></td>
          <td>{gstSupp || "-"}</td>

	  <td><b>Address</b></td>
          <td>{suppAdd || "-"}</td>
        </tr>

        <tr>
          <td><b>Country</b></td>
          <td>{selectedCountry || "-"}</td>

          <td><b>Quote</b></td>
          <td>{defaultValues?.supplierQuoteNo || "-"}</td>

	 <td><b>Delivery</b></td>
          <td>{defaultValues?.deliveryAddress || "-"}</td>
        </tr>




 <tr>
          <td><b>Pay Terms</b></td>
          <td>{defaultValues?.paymentTerms?.paymentTermsName || "-"}</td>

          <td><b>Deli Terms</b></td>
          <td>{defaultValues?.deliveryTerms?.deliveryTermsName || "-"}</td>

	 <td><b>Unit</b></td>
          <td>{defaultValues?.unit || "-"}</td>
        </tr>

 <tr>
          <td><b>Cost Cen.</b></td>
          <td>{defaultValues?.costCenterDetails?.costName || "-"}</td>

          <td><b>Terms Cond.</b></td>
          <td>{defaultValues?.termsAndCondition?.termsName || "-"}</td>

	 
        </tr>



      </tbody>
    </table>




<table className={classes.table}>
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Due Date</th>
                  <th>Due Date</th>
                  <th>Unit Price</th>
                  <th>Quantity</th>
                  <th>Disc Perc(%)</th>
                  <th>Disc Price</th>
                  <th>Uom</th>
                  <th>Gst (%)</th>
                  <th>Gst</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {selectedItems.map((r) => (
                  <tr key={r.id}>
                    <td>{r.specs === "" ? <span>{r.itemName}</span> 
    : <span>{r.itemName}({r.specs})</span>
                 } </td>
                    <td>{r.dueDate}</td>
                    <td>{r.unitPrice}</td>
                    <td>{r.poQty}</td>
                    <td>{r.discPerc}</td>
                    <td>{r.discPrice}</td>
                    <td>{r?.material?.uomDetails?.uomName}</td>
                    <td>{r.gst}</td>
                    <td>{Number(r.gstAmt).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}</td>
                    <td>{r.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </>
            </>
      )}
{/* {selectedItemsWiz &&
  selectedItemsWiz?.status === "Created" &&
  selectedItemsWiz?.sentForApproval === false && (

<Row className="col-12 d-flex justify-content-end" style={{ marginTop: '5px' }}>
               <Button type="button" name="save" variant="success" className={classes.btnEx}
                onClick={() => handleApprove("save")}>
                 Sent Approval
               </Button>
               
             </Row>
)} */}
       </>
  );
        
      default:
        return null;
    }
  };

  /* -------------------- JSX -------------------- */
  return (
    <div className={classes.wizardContainer}>
       { <Modal size="xl" show={showFormParams.showForm} style={{position:"fixed",zIndex:1200} }onHide={hideFormHandler} >
       { <Modal.Header /* closeButton */ >
          <Modal.Title style={{textAlign:"center"}}>Enter PO Details</Modal.Title>
        </Modal.Header>}
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>}
      {/* ---------- STEPPER ---------- */}
      {SHOW_STEPPER && steps.length > 0 && (
      <div className={classes.stepper}>
        <div className={classes.stepLineTrack} />
        <div
          className={classes.stepLineOverlay}
          style={{ width: `${progress}%` }}
        />

{steps.map((s, i) => {
  const stepNumber = i + 1;

  return (
    <div
      key={i}
      className={classes.stepItem}
      onClick={() => handleStepClick(stepNumber)}

      style={{ cursor: "pointer" }}         // optional UX
    >
      <div
        className={`${classes.stepIcon} ${
          step === stepNumber ? classes.activeIcon : ""
        }`}
      >
        {s.icon}
      </div>

      <div
        className={`${classes.stepLabel} ${
          step === stepNumber ? classes.activeLabel : ""
        }`}
      >
        {s.title}
      </div>
    </div>
  );
})}

      </div>
      )}
      {/* ---------- CARD ---------- */}
      <div className={classes.wizardCard}>
        <div className={classes.greenHeader}>
          <div className={classes.headerTitle}>
            {steps[step - 1].title}
          </div>

          {/* Icon only for Step 1 */}
          {/* {step === 1 && (
            <FaIcons.FaCogs
              className={classes.generateIconInside}
              title="Generate"
              onClick={handleGenerate}
            />
          )} */}
        </div>

        {/* ---------- STEP CONTENT ---------- */}
        <div className={classes.stepContent}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default MaterialWiz;