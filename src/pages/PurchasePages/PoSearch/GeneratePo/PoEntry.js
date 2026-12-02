import React, { useCallback, useContext, useEffect, useState } from "react";
import { Modal } from 'react-bootstrap';
import {
    AuthContext,
    Button,
    CreateForm,
    Popupcard,
    Row,
    alertActions,
    api,
    classes,
    modalActions,
    useDispatch,
    useFetch,
    useSelector
} from '../../../../Components/CommonImports/CommonImports';
import EditSpecs from './POItems/EditSpecs';
import POItems from "./POItems/POItems";
import PurchaseRequests from "./POItems/PurchaseRequests";
import PaymentTermsMaster from "../../../Master/PaymentTerms/PaymentTermsMaster";
import DeliveryMaster from "../../../Master/PaymentTerms/DeliveryMaster";
import { format, compareAsc } from "date-fns";

const rowWiseFields = 3;
const suppliers =[];
const custs = [];
const rowColors = ["#f0f0f0"];

function PoEntry(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [requestNo,setRequestNo]= useState(props.reqNo);
  //const[rowData,setRowData]=useState({});
  
  const [companyId,setCompanyId]=useState(props.selectedItem?.companyId ? props.selectedItem?.companyId : "" )
  const [selectedCompany, setSelectedCompany]=useState(props.selectedItem?.companyId ? 
    props.selectedItem?.company.companyName : "")
  const [currencyId,setCurrencyId]=useState(props.selectedItem?.currencyId ? props.selectedItem?.currencyId :"1")
  const [suppId,setSuppId]=useState(props.selectedItem?.supplierId ? props.selectedItem?.supplierId : "")
  // Commanded By Sakthi
 const [exchangeRate,setExchangeRate] = useState(props?.selectedItem?.conversionRate ? props.selectedItem.conversionRate : 1) 
 

 // slectedCountry and slectedCountryId Added By sakthi
 const [selectedCountry, setSelectedCountry]=useState(props.selectedItem?.supplierId ? 
  props.selectedItem?.supplier.country.countryName : "")
 const [selectedCountryId, setSelectedCountryId]=useState(props.selectedItem?.supplierId ? 
  props.selectedItem?.supplier.country.countryId : 1)

 
  const [state,setState]=useState("")
  const[gstSupp,setGstSupp]=useState(props.selectedItem?.supplierId ? props.selectedItem?.supplier.gst : "")
  const[suppAdd,setSuppAdd]=useState(props.selectedItem?.supplierId ? props.selectedItem?.supplier.supplierAddress : "")
  const[paymentTermsId,setPaymentTermsId]=useState("");
  const[deliveryTermsId,setDeliverytermsId]=useState("");
  
  const dispatch = useDispatch();
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  // const [matReqs, setMatReqs] = useState(props.selectedItems ? props.selectedItems.map(a => {return {...a,uniqueId: (Math.random()*10000).toFixed(0)}}) : []);

  const [matReqs, setMatReqs] = useState(props?.selectedItems ? props?.selectedItems ?.map((item, index) => ({
    ...item,
    uniqueId: index + 1, // Adding uniqueID starting from 1
  })) : []);
  const [multipleReqs,setMultipleReqs] = useState([])
  const [currency,setCurrency] = useState(props?.currencies ? [...props?.currencies] :[] ) 
  
  const[defaultValues,setDefaultValues]=useState(props.selectedItem ? {...props.selectedItem,currencyId:currencyId,poDate: props?.isAmendment === "Yes" 
          ? new Date().toISOString().split('T')[0] 
          : props?.selectedItem?.poDate } : {conversionRate:1,currencyId:"1",poDate:new Date().toISOString().split('T')[0]})
  const [suppliers,setSuppliers]=useState(props?.suppliers ? [{ value: "", label: "Select" },...props?.suppliers] : [{ value: "", label: "Select" }])
  const [company,setCompany] = useState(props?.company ? [...props?.company] :[{ value: "", label: "Select" }] ) 
  const [delivery,setDelivery] = useState(props?.delivery ? [{ value: 'AddNew', label: 'Add New' },...props?.delivery] :[{ value: 'AddNew', label: 'Add New' }] ) 
  const [payment,setPayment] = useState(props?.payment ? [{ value: 'AddNew', label: 'Add New' },...props?.payment,] :[{ value: 'AddNew', label: 'Add New' }] ) 
  
  const [department,setDepartment] = useState(props?.departments ? [{ value: "", label: "Select" },...props?.departments ] :[{ value: "", label: "Select" }])
  const [materialCat,setMaterialCat] = useState(props?.matcategory ? [{ value: "", label: "Select" },...props?.matcategory] :[{ value: "", label: "Select" }] ) 
  const [costCenter,setCostCenter] = useState(props?.costCenter ? [...props?.costCenter ] :[])
  
  const [agents,setAgents] = useState([...props?.agents])
  const [countryOrgins,setCountryOrgins] = useState([...props?.countryOrgins])
  const [deliPorts,setDeliPorts] = useState([...props?.deliveryPorts ]) 
  const [loadPorts,setLoadPorts] = useState([...props?.loadingPorts])

  const[terms,setTerms] = useState([{ value: "", label: "Select" }])
  const[termsAndConds,setTermsAndConds] = useState(props?.termsAndConds ? [...props?.termsAndConds] : [])
  const [iGst,setIGst]=useState(false)
  const[igstAmt,setIgstAmt]=useState(0)
  const[finalSubmit,setFinalSubmit]= useState(props.selectedItem ? {roundOff:props.selectedItem.roundOff,notes:props.selectedItem.notes} :{roundOff:0,notes:""});
  const [materials,setMaterials] = useState([{ value: "", label: "Select" }])
  const [uom,setUom] = useState(props?.uom ? [{ value: "", label: "Select" },...props?.uom ] :[{ value: "", label: "Select" }])
  const [footerreset, setFooterreset] = useState(false);
  const[showButtons,setShowButtons]=useState(true);
  const [units,setUnits] = useState(props?.units ? [...props?.units ] :[]);
  const [dueError,setDueError]=useState(false);
  const [poWatchDate,setPoWatchDate]=useState(false)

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
const [prevWatchValues, setPrevWatchValues] = useState([]);

const AlertHandler = (alertContent, alertType) => {
  dispatch(
    alertActions.showAlertHandler({
      showAlert: !showAlert,
      alertMessage: alertContent,
      alertVariant: alertType,
    })
  );
};

const requestsave = async (values) => {
  // const poApi = values?.poId ? "/poMaster/updatePo" :"/poMaster/create"
  const poApi = values?.poId ? "/poMaster/updatePoDetails" :"/poMaster/create"
  const newPo = await post(api + poApi, values);  


  
//   const localUserId = localStorage.getItem("userId")
//   // Step 1: Count occurrences of each materialName
// const nameCounts = matReqs.reduce((acc, item) => {
//   const name = item.material.materialName;
//   acc[name] = (acc[name] || 0) + 1;
//   return acc;
// }, {});

// // Step 2: Get only items whose materialName occurs more than once
// const duplicates = matReqs.filter(item =>
//   nameCounts[item.material.materialName] > 1
// );

// // Step 3: Format each item for backend

// console.log("newPo =>", newPo)

// if(duplicates && newPo && Number(newPo?.retValues?.poOrder?.poId) > 0){
//   const formatted = matReqs.map(item => ({
//     itemName: item.material.materialName,
//     materialId: item.materialId,
//     userId: localUserId,
//     updatedType: poApi,
//     orderId : newPo?.retValues?.poOrder?.poId
//   }));

//   const formattedlog = await post(api + "/bugUpdate/log", formatted); 

// }

const localUserId = Number(localStorage.getItem("userId"));

// Step 1: Count occurrences of each materialName
const nameCounts = matReqs.reduce((acc, item) => {
  const name = item.material.materialName;
  acc[name] = (acc[name] || 0) + 1;
  return acc;
}, {});

// Step 2: Check if any materialName is duplicated
const hasDuplicates = Object.values(nameCounts).some(count => count > 1);

// Step 3: If duplicates exist and poId is valid, send full matReqs
if (hasDuplicates && newPo && Number(newPo?.retValues?.poOrder?.poId) > 0) {
  const formatted = matReqs.map(item => ({
    itemName: item.material.materialName,
    materialId: item.materialId,
    userId: localUserId,
    updatedType: poApi,
    orderId: newPo?.retValues?.poOrder?.poId
  }));

    const formattedlog = await post(api + "/bugUpdate/log", formatted);
    console.log("Log submitted:", formattedlog);
  
}

// console.log("formattedlog", formattedlog);


  // const company = values?.company
  // const supplier = values?.supplier
  // const generateDoc = "/jasperReports/report"
  
  if (response.ok) {
    console.log("retValues porder",newPo)
    if(values.poId>0){
      //  const returnPo= newPo.retValues.poOrder
      //  returnPo.company = company
      //  returnPo.supplier = supplier 
       props.amendChanges(values,newPo)
    }
    props.popClass &&  dispatch(modalActions.hideModalHandler())
       AlertHandler("Purchase Order Saved Successfully", "success");
       if(!props.selectedItem){
        setShowButtons(true);
       }

       if(!(Number(values?.poId) > 0)){
        props.afterSave()

       }
      
  } else {
   // dispatch(modalActions.hideModalHandler());
   props.popClass && dispatch(modalActions.hideModalHandler())
    AlertHandler(newPo?.error || "Purchase Order Failed To Save", "danger");
  }
  setFinalSubmit({})
  setFooterreset(true)
  setMatReqs([])
  setDiscTotal(0)
  setSuppAdd("")
  setGstTotal(0)
  setGross(0)
  setNet(0)
  setIgstAmt(0)
  setState("")
  setGstSupp("")
};

const loadInitialData = useCallback(async () => {
  
  // const { ok } = response // BAD, DO NOT DO THIS
  //const initialOrders = await post(api + "/poMaster/listAll" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
  const loadedsuppliers = await get(api + "/supplier/loadOptions");
  const loadedCompany =await get(api + "/company/loadOptions")
  const loadeddepts = await get(api+"/department/loadOptions");
  const reqNo = await post(api + "/poMaster/loadReqNo",{"random":Math.random()});
  const currentYear = new Date().getFullYear()-2000;
  const currentMonth = new Date().getMonth()+1; 
  const loadCat =await get(api + "/materialCategory/loadOptions")
  const loadCostCenter =await get(api + "/costCenter/loadOptions")
  const loadedDelivery =await post(api + "/deliveryTerms/initialTerms",{"random":Math.random()})
  const loadedPayment =await post(api + "/patmentTerms/initialTerms",{"random":Math.random()})
  const loaduom =await get(api + "/uomMaster/loadOptions")
  const loadCurrency =await get(api + "/currencyMaster/loadOptions")
  const loadedunits = await get(api+"/unitmaster/loadOptions");
  const loadedAgents = await post(api + "/loadCategories/loadOptions",{catName:"Agent Name"});
  const loadedCOI = await post(api + "/loadCategories/loadOptions",{catName:"Country Of Orgin"});
  const loadedLoadPorts = await post(api + "/loadCategories/loadOptions",{catName:"Loading Ports"});
  const loadedDelPorts = await post(api + "/loadCategories/loadOptions",{catName:"Port Of Delivery"});
  const loadTerms =await get(api + "/terms/loadOptions")
 
  console.log(loadedCOI)
  if (response.ok){
    !props?.suppliers && setSuppliers([...suppliers,...loadedsuppliers])
    !props?.company && setCompany([...company,...loadedCompany])
    !props?.departments && setDepartment([...department,...loadeddepts])
    !props?.matcategory && setMaterialCat([...materialCat,...loadCat ])
    !props?.costCenter && setCostCenter([...costCenter,...loadCostCenter])
    !props?.uom &&  setUom([...uom,...loaduom])
    !props?.currencies && setCurrency([...loadCurrency]) 
    !props?.units && setUnits([...loadedunits])
    !props?.termsAndConds && setTermsAndConds([...loadTerms])
    // setLoadPorts([...loadPorts,...loadedLoadPorts ])
    // setCountryOrgins([...countryOrgins,...loadedCOI])
    // setAgents([...agents,...loadedAgents])
    // setDeliPorts([...deliPorts,...loadedDelPorts])
    if (!props?.delivery && Array.isArray(loadedDelivery)) {
      const deliveryTerms = [
        { value: 'AddNew', label: 'Add New' },
        ...loadedDelivery.map(delivery => ({
          value: delivery.deliveryTermsId,
          label: delivery.deliveryTermsName,
        })),
      ];
      setDelivery([...deliveryTerms]);
    } 
    if (!props?.payment && Array.isArray(loadedPayment)) {
      const paymentTerms = [
        { value: 'AddNew', label: 'Add New' }, 
        ...loadedPayment.map(payment => ({
          value: payment.paymentTermsId,
          label: payment.paymentTermsName,
        })),
      ];
      setPayment([...paymentTerms]);
    } 
  }
  
      //  console.log(initialCusts)
}, [get, response]);

useEffect(() => {
     loadInitialData();
  
}, []); // componentDidMount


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


const savePo = (values,action) => {
    if(action==="add"){
      values.isRequest = 'No'
      setMatReqs(matReqs=>[...matReqs,values])
      setGross(Number(gross)+Number(values.amount))
      setDiscTotal(Number(discTotal)+Number(values.discPrice))
      if(iGst){
        setGstTotal(Number(gstTotal)+Number(values.gstAmt))
        setNet(Number(gstTotal)+Number(gross))
      }else{
        setGstTotal((Number(gstTotal)+Number(values.gstAmt)))
       setNet(Number(gstTotal)+Number(gross))
      }

    }else{
      console.log({...values})
      setMatReqs(matReqs.filter(function( obj ) {
             return obj.uniqueId !== values.uniqueId;
         }))
    }
  };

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

  

  const finalSubmitHandler =(values)=>{
    setFinalSubmit({...finalSubmit,roundOff:Math.round(net)-net,notes:values[1]})
   // setRoundOffVal(values[0])
    //console.log(finalSubmit)
  }

  const [gstTotal, setGstTotal] = useState(
    matReqs.length>0
      ? matReqs
          .map((item) => item.gstAmt)
          .reduce((prev, next) => Number(prev) + Number(next))
      : 0
  );
  const [discTotal,setDiscTotal] = useState(0)
  const [gross, setGross] = useState(
    matReqs.length>0
      ? matReqs
          .map((item) => item.amount)
          .reduce((prev, next) => Number(prev) + Number(next))
      : 0
  );
  const [net, setNet] = useState(gstTotal + gross); 
  const authCtx = useContext(AuthContext);
  let userId =authCtx.userId;
  
//   const loadInitialOptions1 = useCallback(async () => {
//      const loadedmaterials = await get(api + "/material/loadOptions");
//       const loadedterms = await get(api + "/terms/loadOptions");
//    // setSupplier([...suppliers, ...loadedsuppliers]);
//  // By sakthi   setMaterials([...materials,...loadedmaterials])
//    // By sakthi  setTerms([...terms,...loadedterms])
//     // console.log({...props.selectedItem})
//   }, [get, response]);

//   useEffect(() => {
//     loadInitialOptions1();
//   }, []); // componentDidMount

  function onSubmit(values) {
    setShowButtons(false)
    values.poItems = matReqs
console.log("values =====>",values.poItems)
console.log("values =====>",values.poItems.requestItems)
console.log("req qty updateGst =====>",values.poItems.requestQty)
console.log("req requestItems qtyupdateGst  =====>",values.poItems.requestItems)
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
    // values.isAmendment= props?.isAmendment==="Yes" ? "Yes" : "No"
    values.isAmendment =(props?.isAmendment === "Yes" || props?.selectedItem?.isAmendment === "Yes") 
    ? "Yes" 
    : "No";
  

    values.isEdit = props?.isEdit === "Yes" ? "Yes" : "No"
   if(values.clicked=="save"){
      values.isDraft="No"
    }else if(values.clicked=="draft"){
      values.isDraft="Yes"
    }
    if(values.companyId === 1 || values.companyId ===2){
      values.termsAndConId =1
    }else{
      values.termsAndConId =2
    }
   // props.saveFunction(finalSubmit);
    console.log(values);
   /*  if (props?.isEdit === "Yes") {
      //props.poSave(values);
      console.log("edit")
  } */
  console.log("invoicedAmt Out",values.invoicedAmt)
  if (props?.isAmendment === "Yes") {
    
    if(values.invoicedAmt === 0){
    requestsave(values);
    
    }else{
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Unable to Create Ammendment To Invoiced Entry", "danger");
    }
  }else{
    requestsave(values);
  }
    
  props?.resetItem?.();

  }

  const validateDate = (selectedDate) => {
    console.log("Selected Date:", selectedDate);
  
    // Check if any due date in the selectedItems array is earlier than the selected date
    const hasEarlierDueDate = props.selectedItems.some((item) => {
      const dueDate = new Date(item.dueDate); // Assuming dueDate is in a valid date string format
      return dueDate < new Date(selectedDate); // Compare dueDate with selectedDate
    });
  
    // Update the state based on the result
    setDueError(true);
  };
  
  
  const template = {
    fields: [
    //   props?.isAmendment === "Yes" ? {
    //     title: "Po Date",
    //     type: "disabled",
    //     name: "poDateT",
    //     contains: "disabled",
    //     value:format(new Date(props?.selectedItem?.poDate), "dd/mm/yyyy") 
    //  //   validationProps: "Amendment Date is required",
    //     // inpprops: {
    //     //   format: "dd/mm/yyyy",
    //     // },
    //   } : 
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
      },  */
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
      ...(props.selectedItem ? [ {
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
  
// IF Country is india dont show dollar and euro else dont show rupee
 // const getGstDetails = (supplier)=>async () => {
  const getGstDetails = (supplier)=>async () => {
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

       setDefaultValues(prevState=>({...prevState,
         currencyId:loadedprods?.country?.currencyId,supplierId:supplier}))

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
      const updatedMatReq = matReqs.map((matReq) =>
      matReq.uniqueId === item.uniqueId ? item : matReq)

      const hasEarlierDueDate = updatedMatReq.some((item) => {
        const dueDate = new Date(item.dueDate); // Assuming dueDate is in a valid date string format
        return dueDate < new Date(poWatchDate); // Compare dueDate with selectedDate
      });
      /* const dueDate = new Date(values);
      const poDate = new Date(poWatchDate)
     const isError = dueDate < poDate ? true : false */
     setDueError(hasEarlierDueDate)

      setMatReqs((matReqs) =>
        matReqs.map((matReq) =>
          matReq.uniqueId === item.uniqueId ? item : matReq
        )
      );
        setGstTotal(
          matReqs
            .map((item) => item.gstAmt)
            .reduce((prev, next) => Number(prev) + Number(next))
        );
      setDiscTotal(matReqs
        .map((item) => item.discPrice)
        .reduce((prev, next) => Number(prev) + Number(next)))
      setGross(
        matReqs
          .map((item) => item.amount)
          .reduce((prev, next) => Number(prev) + Number(next))
      );
      setNet((Number(gstTotal) + Number(gross)+ Number(igstAmt)).toFixed(2));
      
    } else if(action==="SpecsEdit"){
      setMatReqs((matReqs) =>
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
      setMatReqs(matReqs=>(matReqs.filter(function (obj){
        return obj.uniqueId !== item.uniqueId
      })) 
    );
    console.log(matReqs)
      setGstTotal(
        matReqs
          .map((obj) => obj.gstAmt)
          .reduce((prev, next) => Number(prev) + Number(next))
      );
      setDiscTotal(matReqs
        .map((item) => item.discPrice)
        .reduce((prev, next) => Number(prev) + Number(next)))
    setGross(
      matReqs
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
    // setMatReqs((matReqs) =>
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
  const updatedItems = matReqs.map((matReq) =>
    matReq.uniqueId === rowData.uniqueId ? rowData : matReq
  );

  // Call update functions
  await updateMaterialRequests(updatedItems);
};

// Function to update material requests and update totals
const updateMaterialRequests = async (updatedItems) => {
  setMatReqs(updatedItems);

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

  // const handleEdit = (action, values, rowData)=> {
  //   console.log(values)
  //   if (action === "unitPrice") {
  //     console.log(rowData);
      
  //     const unitPrice = parseFloat(values);
  // const poQty = parseFloat(rowData.poQty);
  // const discPerc = parseFloat(rowData.discPerc);
  // const gst = parseFloat(rowData.gst);

  //  // Calculate discount price
  //  const discPrice = ((unitPrice * poQty) * discPerc) / 100;

  //  // Calculate amount after discount
  //  const amount = (unitPrice * poQty) - discPrice;
 
  //  // Calculate GST amount
  //  const gstAmt = (amount * gst) / 100;
 
  //  // Assign calculated values to rowData with two decimal places
  //  rowData.unitPrice = unitPrice.toFixed(2);
  //  rowData.discPrice = discPrice.toFixed(2);
  //  rowData.amount = amount.toFixed(2);
  //  rowData.gstAmt = gstAmt.toFixed(2);
     
     
  //     updateItems("update", rowData);
  //   } else if (action === "qty") {
  //     rowData.poQty = values;
  //     const qty = parseFloat(values);
  //     const unitPrice = parseFloat(rowData.unitPrice);
  //     const discPerc = parseFloat(rowData.discPerc);
  //     const gst = parseFloat(rowData.gst);
    
  //     // Calculate discount price
  //     const discPrice = ((qty * unitPrice) * discPerc) / 100;
    
  //     // Calculate amount after discount
  //     const amount = (qty * unitPrice) - discPrice;
    
  //     // Calculate GST amount
  //     const gstAmt = (amount * gst) / 100;
    
  //     // Assign calculated values to rowData with two decimal places
  //   //  rowData.poQty = qty;
  //     rowData.discPrice = discPrice.toFixed(2);
  //     rowData.amount = amount.toFixed(2);
  //     rowData.gstAmt = gstAmt.toFixed(2);
  //     updateItems("update", rowData);
  //   }else if (action === "gst") {
   
  //    const gst = parseFloat(values);
  //    const unitPrice = parseFloat(rowData.unitPrice);
  //    const poQty = parseFloat(rowData.poQty);
  //    const discPrice = parseFloat(rowData.discPrice);
  //    rowData.gst = gst;
    
  //    rowData.gstAmt = (((unitPrice * poQty) - discPrice) * 0.01 * gst).toFixed(2);


  //     updateItems("update", rowData);
  //   } else if (action === "dueDate") {

     
  //     rowData.dueDate = values;
  //     updateItems("update", rowData);
  //   }else if (action === "discPrice") {
  //     rowData.discPrice = Number(values).toFixed(2);
  //     const discPerc = Number(values)*100/(rowData.unitPrice*rowData.poQty)
  //     const amount = (rowData.poQty * rowData.unitPrice)-values
  //     const gstAmt = amount*0.01*rowData.gst
  //     rowData.discPerc = discPerc.toFixed(2);
  //     rowData.amount =amount.toFixed(2);
  //     rowData.gstAmt = gstAmt.toFixed(2);
  //     updateItems("update", rowData);
  //   }else if (action === "discPerc") {
  //     rowData.discPerc = Number(values);
  //     const discPrice = ((rowData.poQty * rowData.unitPrice)*values)/100
  //     const amount = (rowData.poQty * rowData.unitPrice)-discPrice
  //     const gstAmt = amount*0.01*rowData.gst
  //     rowData.discPrice = discPrice.toFixed(2);
  //     rowData.amount =amount.toFixed(2);
  //     rowData.gstAmt = gstAmt.toFixed(2);
  //     updateItems("update", rowData);
  //   }else {
  //     updateItems(action, rowData);
  //   }
  // };

  
    const getDeliveryDetails = (supplier)=>async ()=> {
    let loadedprods = await post(api + "/company/getById",{"companyId":supplier,"random":Math.random()} );
    const newDefaultValues = {...defaultValues,
      deliveryAddress:loadedprods.companyAddress,companyId:supplier}
   
    setDefaultValues(prevState=>({...prevState,
      deliveryAddress:loadedprods.companyAddress,companyId:supplier}))
   
   
  };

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
  
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log('logged')
   if(watchValues[0]!="" && Number(watchValues[0])!==Number(suppId) && watchValues[0]!== null && watchValues[0]!== undefined){
    console.log('logged on one')
    console.log(watchValues[0])
    setSuppId(Number(watchValues[0]))
    getGstDetails(Number(watchValues[0]))()
   }else if(watchValues[1]!=undefined && (Number(watchValues[1])!=companyId) && watchValues[1]!== null && watchValues[1]!=""){
    console.log('logged on 2')
    console.log(watchValues[1])
    setCompanyId(watchValues[1])
    getDeliveryDetails(watchValues[1])()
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
&& watchValues[6]!="" && matReqs.length > 0){
console.log("poDate =====>",watchValues[6])
// validateDate(watchValues[6])
setPoWatchDate(watchValues[6])
console.log("Selected Date:",  matReqs.length);
  
// Check if any due date in the selectedItems array is earlier than the selected date
const hasEarlierDueDate = matReqs.some((item) => {
  const dueDate = new Date(item.dueDate); // Assuming dueDate is in a valid date string format
  return dueDate < new Date(watchValues[6]); // Compare dueDate with selectedDate
});

// Update the state based on the result
setDueError(hasEarlierDueDate);
}
  }

 

// IF Country is india dont show dollar and euro else dont show rupee
  // const validateValues = async (supplierId,selectedCompId,currId,exchangeRate
  //   ) => {
  //   console.log("Out side ====> ",supplierId,selectedCompId,currId,parseFloat(selectedCompId),parseFloat(supplierId),parseFloat(currId))
  //  console.log(supplierId==parseFloat(supplierId))
  //   if (supplierId!=undefined && parseFloat(supplierId)!==parseFloat(suppId)) {
  //   console.log("called ====> 1",supplierId,selectedCompId,currId)
  //   setSuppId(parseFloat(supplierId))
  //   await getGstDetails(parseFloat(supplierId)); // No need to call function twice
  //   } 
  //     if (selectedCompId!=undefined && parseFloat(selectedCompId )!== companyId) {
  //     setCompanyId(parseFloat(selectedCompId))
  //     console.log("called ====> 2",supplierId,selectedCompId,currId)
  //     await getDeliveryDetails(parseFloat(selectedCompId)); // No need to call function twice
  //   } 
  //    if(currId!=undefined && parseFloat(currId) !== currencyId){
  //     setCurrencyId(parseFloat(currId))
     
  //     await getConversionRate(parseFloat(currId))
  
  //     console.log("called ====> 3",currId)
  //   } 
  //   if(exchangeRate){
  //     if(parseFloat(currId)!=1){
  //     await saveExchangeRate(currId,exchangeRate)
  // }   }

  // }

 



  // function validate(watchValues, errorMethods) {
  //   let { errors, setError, clearErrors } = errorMethods;

  //   if (
  //     watchValues.some(
  //       (value, index) =>
  //         value !== prevWatchValues[index] &&
  //         value !== "" &&
  //         value !== undefined
  //     )
  //   ) {
  //     validateValues(watchValues[0],watchValues[1],watchValues[2],watchValues[3]);
  //     setPrevWatchValues([...watchValues]);
  //   }
  // }


//   const PopUpDiv = (props) => {
//     return props.popClass ? (
//         <Popupcard title={props?.isAmendment === "Yes" ? "Po Entry (Amendment)" : "Po Entry"}>
//             {props.children}
//         </Popupcard>
//     ) : (
//         <>
//             {props.children}
//         </>
//     );
// };
  return (
    <>
   { <Modal size="xl" show={showFormParams.showForm} style={{position:"fixed",zIndex:1200} }onHide={hideFormHandler} >
       { <Modal.Header /* closeButton */ >
          <Modal.Title style={{textAlign:"center"}}>Enter PO Details</Modal.Title>
        </Modal.Header>}
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>}
      <div className={!props.popClass &&  classes.entryMaincontainer} >
        <div className={!props.popClass && classes.bookingContainer}>

        < Popupcard title={props?.isAmendment === "Yes" ? "PO Entry (Amendment)" : "PO Entry"}>
  <CreateForm
      template={template}
      rowwise={rowWiseFields}
      rowColors={rowColors}
     //,"currencyId","conversionRate"
      watchFields={["supplierId","companyId","currencyId","conversionRate","paymentTermsId","deliveryTermsId","poDate"]}
      validate={validate}
      onSubmit={onSubmit}
      onCancel={props.onCancel}
      defaultValues={defaultValues}
      
      btButtons={<><POItems
        finalSubmitValues = {finalSubmit}
        finalSubmit = {finalSubmitHandler}  
           gstAmt={gstTotal}
          gross={gross} 
          net={net}
          igstAmt ={igstAmt}
          discTotal={discTotal}
          isIgst={iGst}
        showFormHandler = {showFormHandler}
        hideFormHandler = {hideFormHandler}
        loadMultiReqs={loadMultiReqs}
        handleEdit={handleEdit}
        handleChange={handleChange}
          materials ={materials}
          terms={terms}
          data={[...matReqs]}
          savePo={savePo}
          updateItems = {updateItems}
          matcategory={materialCat}
        costCenter={costCenter}
        selectedItem={props.selectedItem}
        uom={uom}
        footerreset={footerreset}
        dueError={dueError}
        />
       {showButtons && <Row className="col-12 d-flex justify-content-end">
              <Button type="submit" name="save" variant="primary" className={classes.btnEx}>
                Submit
              </Button>
              { (!(props?.isAmendment =="Yes" || props?.isEdit=="Yes" )
               || props?.selectedItem.status=="Draft_Po" ) 
              && <Button  type="submit" name="draft" variant="secondary" className={classes.btnEx}>
                Save Draft
              </Button>
             } <Button variant="danger" name="clear"  type="button" className={classes.btnEx} 
             onClick={props.onCancel}>
                Cancel
              </Button>
            </Row>
       } </>}
    ></CreateForm>   
    </Popupcard>
    </div>
    </div>
    </>
  );
}




export default PoEntry;


