import React, { useEffect, useCallback,useState} from 'react';
import CreateForm from '../../../Components/Forms/CreateForm';
import useFetch, { Provider } from "use-http";
import { useForm } from 'react-hook-form';
import Simplcard from '../../../UI/cards/SimpleCard'
import Table from '../../../Components/tables/Table'
import Popupcard from '../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import api from "../../../Api";
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";
import IndentApprovalTable from './IndentApprovalTable';
import CloseForm from '../PurchaseRequest/Cancel Po/ApprovalForm';
import { Modal } from 'react-bootstrap'
import IndentItemApprovalTable from './IndentItemApprovalTable';
import { generateToken } from '../../../Components/GenerateToken';



const rowWiseFields = 5;
const actions = ["acceptedEdit"];

function IndentApproval(props) {
  const { register, setValue, getValues } = useForm();
  const [data, setData] = useState('');
  const [statusOptions, setStatusOptions] = useState([
    {value:'Approved', label:'Approve'},
    {value:'Reject', label:'Reject'}
  ]);
  const [selectedData,setSelectedData] = useState("")
  const { get, post, response, loading, error } = useFetch();
  const [appHist,setAppHist]=useState([])
  const[showApproval,setShowApproval] = useState(false)
  const[approval,setApproval]=useState({})
  const [defaultValues,setDefaultValues]= useState({})
  const [budgetAmount,setBudgetAmount]= useState({})
  
  const[prItems,setPrItems]=useState([]);
  const [totalValue,setTotalValue]=useState(0)
  const [totalIndentAmount, setIndentTotalAmount]=useState(0)
  const [balanceAmount, setBalanceAmount]=useState(0)
  const [tempIndentAmt, setTempIndentAmt]=useState(0)
  const [displayBalAmt, setDisplayBalAmt]=useState(0)

  const [showFormParams,setShowformparams]=useState({
    showForm:false,
    selectedForm:<></>,
    selectedItem:{ id:0,
        productName: "",
        cusName: "",  
        part: "",
        quantity: "",
        cost: ""
        },
        selectedFormType: null,
  })


/*  const intialLoadFuntion = useCallback(async()=>{
    console.log(props.loadState)
    let loadedData = await post(api + "/matrialPrItems/prItems",{"id":props.selected.purchaseRequestId,"loadState":generateToken()})
   console.log("loadedData 11===>",loadedData)
    if (response.ok) {
      console.log("item  ===>",loadedData)
     //  setPrItems(loadedData.map((prItem) => {return {...prItem,totalCost:Number(prItem.materialQty)*Number(prItem.material.lastPurchasePrice)}}));
      const totalVal = prItems.reduce((acc, obj) => acc + Number(obj.totalCost), 0)
      console.log(totalVal)
      setTotalValue(totalValue => prItems.reduce((acc, obj) => acc + Number(obj.materialQty)*Number(obj.material.lastPurchasePrice), 0))

      const updatedItem = loadedData.map((prItem) => {return {...prItem,totalCost:Number(prItem.materialQty)*Number(prItem.material.lastPurchasePrice), reqVerifiedQty:prItem.verifiedQty, verificationAppQty:prItem.materialQty, reqVerifiedUnitPrice:prItem.verifiedPrice, verificationUnitPrice:prItem.unitPrice}})
      console.log("updated item ", updatedItem)
      const status = props.selected.status?.toLowerCase();
      setPrItems(updatedItem)
  const filteredList = updatedItem.filter(
    item => item.status?.toLowerCase() === status
  );

  //  const qtyField =
  //   status === "requested" ? "reqVerifiedQty" :
  //   status === "verified" ? "materialQty" :
  //   status === "approved" ? "materialQty" : null;

  // const totalAmount = qtyField
  //   ? filteredList.reduce((sum, item) => sum + (item[qtyField] * item.unitPrice), 0)
  //   : 0;

  //   setIndentTotalAmount(totalAmount)
   

  //   const balanceAmount = props?.selected?.status == "Requested" ? (Number(defaultValues.balanceAmount) || 0) : (Number(totalAmount) || 0) + (Number(defaultValues.balanceAmount) || 0)

    
  //   const isAvailableBudget = balanceAmount >= Number(totalAmount || 0);
  //   console.log(" is available ==>",isAvailableBudget)
  //  setBalanceAmount(balanceAmount);
  //   if (isAvailableBudget) {
  //      console.log(" is available 1==>",isAvailableBudget)
  //     setStatusOptions([
  //       { value: 'Approved', label: 'Approve' },
  //       { value: 'Reject', label: 'Reject' }
  //     ]);
  //   } else {
  //      console.log(" is available 2==>",isAvailableBudget)
  //     setStatusOptions([
  //       { value: "", label: 'Select' },
  //       { value: 'Reject', label: 'Reject' }
  //     ]);
  //   } 
    
  
    }
  },[post,props.loadState])

  useEffect(()=>{
    
    // fetchData();
    
      intialLoadFuntion()
    
  }, [intialLoadFuntion]);  // componentDidMount


  */
  const loadInitialCustomers = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS

    let loadedData = await post(api + "/matrialPrItems/prItems",{"id":props.selected.purchaseRequestId,"loadState":generateToken()})

    const loadedcusts = await post(api+"/approvalHist/listApprovals",{processName:props.processName,approvalProcessId:props.processId,random:generateToken()});
    if(props.selected.status == "Requested" || props.selected.status == "Verified"){
    const budgetamt = await post(api+"/materialPr/findBudget",{"unit":props?.selected?.unit,"budgetId":props?.selected?.budgetId,"purchaseRequestId":props.processId,random:generateToken()});
    //const loadedinputSheets = await get(api+"/inputSheet/sheets");
    console.log("budgetamt",budgetamt)
    console.log("status",budgetAmount.length)
    const budgetId = Number(props?.selected?.budgetId) || 0;
    if(!budgetId > 0 && loadedData){
      // PR Item 
      console.log(" budget not available")

      const totalVal = prItems.reduce((acc, obj) => acc + Number(obj.totalCost), 0)
      console.log(totalVal)
      setTotalValue(totalValue => prItems.reduce((acc, obj) => acc + Number(obj.materialQty)*Number(obj.material.lastPurchasePrice), 0))

      const updatedItem = loadedData.map((prItem) => {return {...prItem,totalCost:Number(prItem.materialQty)*Number(prItem.material.lastPurchasePrice), reqVerifiedQty:prItem.verifiedQty, verificationAppQty:prItem.materialQty, reqVerifiedUnitPrice:prItem.verifiedPrice, verificationUnitPrice:prItem.unitPrice}})
      console.log("updated item 1", updatedItem)
      const status = props.selected.status?.toLowerCase();
      setPrItems(updatedItem)
    }
    console.log(budgetamt, " status budgetAmount",budgetAmount.length)
    if(budgetamt && loadedData && budgetId >0){
      console.log("status budgetAmount 1",budgetAmount.length)
      console.log(" budget available")
      // PR Item 

      const totalVal = prItems.reduce((acc, obj) => acc + Number(obj.totalCost), 0)
      console.log(totalVal)
      setTotalValue(totalValue => prItems.reduce((acc, obj) => acc + Number(obj.materialQty)*Number(obj.material.lastPurchasePrice), 0))

      const updatedItem = loadedData.map((prItem) => {return {...prItem,totalCost:Number(prItem.materialQty)*Number(prItem.material.lastPurchasePrice), reqVerifiedQty:prItem.verifiedQty, verificationAppQty:prItem.materialQty, reqVerifiedUnitPrice:prItem.verifiedPrice, verificationUnitPrice:prItem.unitPrice}})
      console.log("updated item ", updatedItem)
      const status = props.selected.status?.toLowerCase();
      setPrItems(updatedItem)




      
         const filteredList = updatedItem.filter(
           item => item.status?.toLowerCase() === status
         );
         const grandReqTotal = filteredList.reduce((sum, item) => {
          const price = Number(item.unitPrice);
          const qty =  Number(item.verifiedQty) 
        
          if (isNaN(price) || isNaN(qty)) return sum;
        
          return sum + qty * price;
        }, 0);

        const grandVerTotal = filteredList.reduce((sum, item) => {
          const price = Number(item.unitPrice);
          const qty = Number(item.materialQty);
        
          if (isNaN(price) || isNaN(qty)) return sum;
        
          return sum + qty * price;
        }, 0);

        const requiredExtra = grandVerTotal > grandReqTotal ? grandVerTotal - grandReqTotal : 0;
        

        // const balanceAmt = props?.selected?.status == "Requested"
        // ? Number(budgetamt.balanceAmount || 0)
        // : Number(budgetamt.balanceAmount || 0) + Number(budgetamt.totalItemAmt || 0);
      
        
      // const isAvailableBudget = balanceAmt >= Number(budgetamt.totalItemAmt || 0);

      const balanceAmt = Number(budgetamt.balanceAmount || 0);
console.log(" db balanceAmount amt ====>", balanceAmt)
      
      const tempAmt = Number(budgetamt.totalItemAmt || 0);

      console.log(" db indent amt ====>", tempAmt)
      
      
      const isAvailableBudget = props?.selected?.status === "Requested"
        ? balanceAmt >= tempAmt
        : balanceAmt >= (requiredExtra); // which is 0   tempAmt - tempAmt

        console.log(" isAvailableBudget ====>", isAvailableBudget)

        
        console.log(" totalPipeItemAmount ====>", budgetamt?.totalPipeItemAmount)

      setTempIndentAmt(tempAmt)
      setBalanceAmount(balanceAmt);

      const tempDisplay = (Number(balanceAmt) || 0) - (Number(budgetamt?.totalPipeItemAmount) || 0)

      console.log(" balanceAmt - pipeline amt ====>", tempDisplay)

      setDisplayBalAmt(tempDisplay)
      setIndentTotalAmount(Number(budgetamt.totalItemAmt || 0))
      

if (isAvailableBudget) {
  
  setStatusOptions([
    { value: 'Approved', label: 'Approve' },
    { value: 'Reject', label: 'Reject' }
  ]);
} else {
   
  setStatusOptions([
    { value: "", label: 'Select' },
    { value: 'Reject', label: 'Reject' }
  ]);
}

console.log("indent amt ==>", budgetamt)

      const userId =localStorage.getItem("userId")
      setBudgetAmount({...budgetamt,"status": isAvailableBudget ? "Approved" : "","approvedBy":userId})
      setDefaultValues({...budgetamt,"status": isAvailableBudget ? "Approved" : "","approvedBy":userId})
    }

    if(loadedcusts.length > 0){

      console.log("loadedcusts =================>",loadedcusts)

    setAppHist(loadedcusts);
   
    }
  }
    console.log(loadedcusts)
   
    console.log({...props.selectedItem})
  }, []);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData1] = useSelector((state) => [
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

   useEffect(() => { loadInitialCustomers() }, [])
  const template = {
   // heading: props.title,
     fields: [
     ...(((props.selected.status == "Requested" || props.selected.status == "Verified")&&
     (Number(props?.selected?.budgetId) || 0) > 0) ? [ {
      title: 'Budget Name',
      type: "disabled",
      name: 'totalBudget',
      contains:"text",
      value : budgetAmount?.budgetMaster?.budgetName,
      inpprops:{
       
      },
       },  {   
        
        
      title: "Opening Amt",
      type: "disabled",
      name: "budgetAmount",
      contains: "text",
      value : Number(budgetAmount?.budgetAmount).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,}),
      inpprops: {},
  }, {   
        
        
    title: "Utilized Amt",
    type: "disabled",
    name: "utilized",
    contains: "text",
    value : Number(budgetAmount?.utilized).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,}),
  
    inpprops: {},
}, {   
        
        
  title: "Balance Amt",
  type: "disabled",
  name: "balanceAmountIndent",
  contains: "text",
  // value : displayBalAmt,
  value : Number(displayBalAmt).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,}),
         
  inpprops: {},
},/* {   
        
        
    title: "Indent Amt",
    type: "disabled",
    name: "totalItemAmt",
    contains: "text",
    inpprops: {},
} */{
    title: 'Indent Amt',
    type: "disabled",
    name: 'totalCalculatedIndentItem',
    contains:"text",
    // value : totalIndentAmount,
    value : Number(totalIndentAmount).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,}),
  
    inpprops:{
     
    },
     },{   
        
        
  title: "Pipe Line Indent Amt",
  type: "disabled",
  name: "totalPipeItemAmount",
  contains: "text",
  value : Number(budgetAmount?.totalPipeItemAmount).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,}),
  inpprops: {},
}]:[]),{
            title: "Status",
            type: "select",
            name: "status",
            contains: "select",
            validationProps: "Status is required",
            options:statusOptions
        },{
        title: 'Remarks',
        type: 'textarea',
        name: 'approverRemarks',
        contains:"textarea",
        inpprops:{
          maxlength:128,
          md:6
        },
         },{
          type: 'hidden',
          name: 'approvedBy',
          contains:"hidden",
          value:localStorage.userId,
          inpprops:{
            maxlength:128,
            md:6
          },
           }
      ],
};
function validate(watchValues, errorMethods) {
  let { errors, setError, clearErrors } = errorMethods;
//[2,5]
   // Firstname validation
   if(watchValues[0] != "" && watchValues[0] !=selectedData){
    
     
     // console.log("demo",watchValues[0]);
  }
 
}


const showFormHandler = (item) => () => {
        setShowApproval(true)
        setApproval(item)
}
function onSubmit(values) {

  if (displayBalAmt < 0) {
    AlertHandler("Insufficient budget. Cannot save.", "danger");
    return;
  }

        if(values.status==='Approved'){
          values.approvalHistoryId = approval.approvalHistoryId
          values.isApproved =1
          values.id=approval.id
      }else{
        values.approvalHistoryId = approval.approvalHistoryId
        values.isCancelled =1
        values.id=approval.id
      }
      console.log("approval.appType",values)
        props.saveApprovalStatus(values)  // 
      
    //  props.saveFunction(values)
    }
console.log(localStorage.userId,localStorage.roleId,localStorage.departmentIds)

// indent

const savePrItem = async (prItems) => {
    // console.log("called 2 =======================>")
     // const { ok } = response // BAD, DO NOT DO THIS
     // console.log(prItems)
     const loadedprods = await post(api + "/matrialPrItems/updateQty",{...prItems,"random":generateToken()});
     if(response.ok){
      console.log("{...props.selectedItem}",loadedprods)
     }
   };
   

   const handleChange= (action, values, rowData)=> {

    if(action == "materialQty"){
      rowData.materialQty =values

      rowData.totalCost = Number(rowData.unitPrice)*Number(values)

    }else if(action == "verifiedQty" ){
      rowData.verifiedQty=values;
      rowData.materialQty=values;
      rowData.totalCost = Number(rowData.unitPrice)*Number(values)
      }else if(action == "verifiedPrice"){
      
      rowData.verifiedPrice=values;
      rowData.unitPrice=values;
       
        
        rowData.totalCost = Number(rowData.verifiedQty)*Number(values)
        }else if(action == "approvedPrice"){
      
          
          rowData.unitPrice=values;
          rowData.totalCost = Number(rowData.materialQty)*Number(values)
            }else{
        AlertHandler("Please enter valid number", "danger");
      }
}
 

   const handleEdit=(saveValue,value,rowData)=>{
     
   if(saveValue==="materialQty" /* && !isNaN(value) && value.trim() !== '' && Number(value)>=0 */){
    // console.log("called 1 =======================>")
     rowData.materialQty=value;
     rowData.totalCost = Number(rowData.unitPrice)*Number(value)
     const updatedItem = prItems.map((item)=> item.materialRequestId === rowData.materialRequestId ? {...rowData,materialQty:value, verificationAppQty:value} : item )
    //  setPrItems(updatedItem)
    //  console.log("updatedItem",updatedItem)
   
    //   savePrItem(rowData);
     setTotalValue(prItems.reduce((acc,prItem)=>acc+Number(prItem.totalCost),0))
   
     if((Number(props?.selected?.budgetId) || 0) > 0){
   
     const filteredList = updatedItem.filter(
       item => item.status?.toLowerCase() === "verified"
     );
     const grandTotal = filteredList.reduce((sum, item) => {
     
       if (item.unitPrice == null) return sum;
   
      //  console.log("verifiedQty",item.verifiedQty,"materialQty ", item.materialQty, "Unit Price:", item.unitPrice, "Verified Price:", item.verifiedPrice);


       return sum + Number(item.materialQty) * Number(item.unitPrice);
     }, 0);


     const tempInitTotal = filteredList.reduce((sum, item) => {
      
      if (item.unitPrice == null) return sum;
      

      return sum + Number(item.verifiedQty)  * Number(item.verifiedPrice);
    }, 0);
     

    //  props?.updateIndentGross(grandTotal)
    const balanceAmt = (Number(balanceAmount) || 0);

    const differenceAmt = grandTotal - tempIndentAmt;
     setIndentTotalAmount(grandTotal)
     
 const displayDifAmt = (balanceAmount + tempInitTotal) - grandTotal;

 console.log("(balanceAmount",balanceAmount, "tempInitTotal"  , tempInitTotal, "grandTotal",grandTotal, "displayDifAmt", displayDifAmt)
// const displayDifAmt = balanceAmount -  grandTotal;
         
    //  const isAvailableBudget = balanceAmt >= differenceAmt;
    const isAvailableBudget = displayDifAmt >= 0;
     


    // setBalanceAmount(balanceAmount);
    setDisplayBalAmt(displayDifAmt-Number(budgetAmount?.totalPipeItemAmount))
    const userId =localStorage.getItem("userId")
    setDefaultValues({...defaultValues,"status": isAvailableBudget ? "Approved" : "","approvedBy":userId})
     if (isAvailableBudget) {
        console.log(" is available 1==>",isAvailableBudget)
       setStatusOptions([
         { value: 'Approved', label: 'Approve' },
         { value: 'Reject', label: 'Reject' }
       ]);
     } else {
        console.log(" is available 2==>",isAvailableBudget)
       setStatusOptions([
         { value: "", label: 'Select' },
         { value: 'Reject', label: 'Reject' }
       ]);
     }
    }

     savePrItem(rowData);
     setPrItems(updatedItem)
     console.log("updatedItem",updatedItem)
   
      
   }else if(saveValue==="verifiedQty"  /* && !isNaN(value) && value.trim() !== '' && Number(value)>=0 */){
     // console.log("called 1 =======================>")
      rowData.verifiedQty=value;
      rowData.materialQty=value;
      rowData.totalCost = Number(rowData.unitPrice)*Number(value)
      // savePrItem(rowData);
      setTotalValue(prItems.reduce((acc,prItem)=>acc+Number(prItem.totalCost),0))
      const updatedItem = prItems.map((item)=> item.materialRequestId === rowData.materialRequestId ? {...rowData, reqVerifiedQty:value} : item )
    //  setPrItems(updatedItem)
    if((Number(props?.selected?.budgetId) || 0) > 0){
     const filteredList = updatedItem.filter(
       item => item.status?.toLowerCase() === "requested"
     );
     const grandTotal = filteredList.reduce((sum, item) => {
     
       if (item.unitPrice == null) return sum;
   
       

       return sum + Number(item.verifiedQty) * Number(item.unitPrice);
     }, 0);

     

     setIndentTotalAmount(grandTotal)
    //  props?.updateIndentGross(grandTotal)

    // const balanceAmt = (Number(defaultValues.balanceAmount) || 0)
    const displayDifAmt = balanceAmount  - grandTotal;
         
    setDisplayBalAmt(displayDifAmt - Number(budgetAmount?.totalPipeItemAmount))
    //  const isAvailableBudget = balanceAmount >= Number(grandTotal || 0);
    const isAvailableBudget = displayDifAmt >= 0;

    

     const userId =localStorage.getItem("userId")
    setDefaultValues({...defaultValues,"status": isAvailableBudget ? "Approved" : "","approvedBy":userId})

     console.log(" is available ==>",isAvailableBudget)
    // setBalanceAmount(balanceAmount);
     if (isAvailableBudget) {
        console.log(" is available 1==>",isAvailableBudget)
       setStatusOptions([
         { value: 'Approved', label: 'Approve' },
         { value: 'Reject', label: 'Reject' }
       ]);
     } else {
        console.log(" is available 2==>",isAvailableBudget)
       setStatusOptions([
         { value: "", label: 'Select' },
         { value: 'Reject', label: 'Reject' }
       ]);
     }
    }
     
     savePrItem(rowData);
     setPrItems(updatedItem)
    }else if(saveValue==="verifiedPrice" /* && !isNaN(value) && value.trim() !== '' && Number(value)>=0 */){
      

      rowData.verifiedPrice = value;
rowData.unitPrice = value;
rowData.totalCost = Number(value) * Number(rowData.verifiedQty);

      const updatedItem = prItems.map((item)=> item.materialRequestId === rowData.materialRequestId ? {...rowData, reqVerifiedUnitPrice:value} : item )
      // setPrItems(updatedItem)
      // console.log("updatedItem",updatedItem)
    
      //  savePrItem(rowData);
      setTotalValue(prItems.reduce((acc,prItem)=>acc+Number(prItem.totalCost),0))

      if((Number(props?.selected?.budgetId) || 0) > 0){
    
      const status = props?.selected?.status?.toLowerCase();
      const filteredList = updatedItem.filter(
        item => item.status?.toLowerCase() === status
      );
      // const grandTotal = filteredList.reduce((sum, item) => {
      
      //   if (item.unitPrice == null) return sum;
    
      //   return sum + Number(item.verifiedQty)  * Number(item.unitPrice);
      // }, 0);
      const grandTotal = filteredList.reduce((sum, item) => {
        if (item.unitPrice == null) return sum;
      
        
      
        return sum + Number(item.verifiedQty) * Number(item.unitPrice);
      }, 0);
      console.log("balance amt ====>", balanceAmount)
     console.log("grand total indent====>", grandTotal)
      
     //  props?.updateIndentGross(grandTotal)
     const balanceAmt = (Number(balanceAmount) || 0);
 
     const differenceAmt = grandTotal - tempIndentAmt;
      setIndentTotalAmount(grandTotal)
      
//  const displayDifAmt = status == "requested" ? balanceAmount  - grandTotal : balanceAmount + (tempIndentAmt - grandTotal);
const displayDifAmt = balanceAmount  - grandTotal;


console.log("(balanceAmount ====>)", displayDifAmt)
      // const isAvailableBudget = balanceAmt >= differenceAmt;
      // console.log(" is available ==>",isAvailableBudget)

      const isAvailableBudget = displayDifAmt >= 0;
 
      console.log("(balanceAmount  - grandTotal ===>)",displayDifAmt, "totalPipeItemAmount",budgetAmount?.totalPipeItemAmount, "(balanceAmount  - grandTotal - totalPipeItemAmount)====>", displayDifAmt - Number(budgetAmount?.totalPipeItemAmount))

 
     // setBalanceAmount(balanceAmount);
     setDisplayBalAmt(displayDifAmt - Number(budgetAmount?.totalPipeItemAmount))
     const userId =localStorage.getItem("userId")
     setDefaultValues({...defaultValues,"status": isAvailableBudget ? "Approved" : "","approvedBy":userId})
      if (isAvailableBudget) {
         console.log(" is available 1==>",isAvailableBudget)
        setStatusOptions([
          { value: 'Approved', label: 'Approve' },
          { value: 'Reject', label: 'Reject' }
        ]);
      } else {
         console.log(" is available 2==>",isAvailableBudget)
        setStatusOptions([
          { value: "", label: 'Select' },
          { value: 'Reject', label: 'Reject' }
        ]);
      }

    }

      savePrItem(rowData);

      setPrItems(updatedItem)
      console.log("updatedItem",updatedItem)
    
       

    }else if(saveValue==="approvedPrice" /* && !isNaN(value) && value.trim() !== '' && Number(value)>=0 */){
      

     
rowData.unitPrice = value;
rowData.totalCost = Number(value) * Number(rowData.materialQty);

      const updatedItem = prItems.map((item)=> item.materialRequestId === rowData.materialRequestId ? {...rowData,verificationUnitPrice:value} : item )
      // setPrItems(updatedItem)
      // console.log("updatedItem",updatedItem)
    
      //  savePrItem(rowData);
      setTotalValue(prItems.reduce((acc,prItem)=>acc+Number(prItem.totalCost),0))
    
      if((Number(props?.selected?.budgetId) || 0) > 0){
      const status = props?.selected?.status?.toLowerCase();
      const filteredList = updatedItem.filter(
        item => item.status?.toLowerCase() === status
      );
      const grandTotal = filteredList.reduce((sum, item) => {
      
        if (item.unitPrice == null) return sum;
        
        console.log("verifiedQty",item.verifiedQty, "materialQty ", item.materialQty, "Unit Price:", item.unitPrice, "Verified Price:", item.verifiedPrice);
        return sum + Number(item.materialQty)  * Number(item.unitPrice);
      }, 0);
      const tempInitTotal = filteredList.reduce((sum, item) => {
      
        if (item.unitPrice == null) return sum;
        

        return sum + Number(item.verifiedQty)  * Number(item.verifiedPrice);
      }, 0);
     //  props?.updateIndentGross(grandTotal)

     console.log("grandTotal Qty ",grandTotal);

     const balanceAmt = (Number(balanceAmount) || 0);
 
     const differenceAmt = grandTotal - tempIndentAmt;
      setIndentTotalAmount(grandTotal)
      
  const displayDifAmt = (balanceAmount + tempInitTotal) - grandTotal;

  console.log("(balanceAmount",balanceAmount, "tempInitTotal"  , tempInitTotal, "grandTotal",grandTotal, "displayDifAmt", displayDifAmt)
//  const displayDifAmt = balanceAmount  - grandTotal;
      const isAvailableBudget = displayDifAmt >= 0;
      
 
      
 
     // setBalanceAmount(balanceAmount);
     setDisplayBalAmt(displayDifAmt - Number(budgetAmount?.totalPipeItemAmount))
     const userId =localStorage.getItem("userId")
     setDefaultValues({...defaultValues,"status": isAvailableBudget ? "Approved" : "","approvedBy":userId})
      if (isAvailableBudget) {
         console.log(" is available 1==>",isAvailableBudget)
        setStatusOptions([
          { value: 'Approved', label: 'Approve' },
          { value: 'Reject', label: 'Reject' }
        ]);
      } else {
         console.log(" is available 2==>",isAvailableBudget)
        setStatusOptions([
          { value: "", label: 'Select' },
          { value: 'Reject', label: 'Reject' }
        ]);
      }

    }
      
      // console.log("updatedItem",updatedItem)
    
       savePrItem(rowData);

       setPrItems(updatedItem)
    }
    }
   
    
   
     
   
       const requestClose =  async(prItem)=>{
         console.log(prItem)
         prItem.poQty = prItem.oldPoQty
         console.log(prItem)
         const loadedprods = await post(api + "/matrialPrItems/rejectItemStatus",prItem);
         if(response.ok){
           const updatePrItems = prItems.map((item) =>
           item.materialRequestId === prItem.materialRequestId
             ? { ...item,closingRemarks:prItem.closingRemarks, status: "Rejected",closingUserId:localStorage.userId,closingUser: {
               
               personName: localStorage.userName
             }}
             : item
         );
         setPrItems(updatePrItems)


         const status = props?.selected?.status?.toLowerCase();
         const filteredList = updatePrItems.filter(
           item => item.status?.toLowerCase() === status
         );
         const grandTotal = filteredList.reduce((sum, item) => {
          const price = Number(item.unitPrice);
          const qty = status === "requested" 
            ? Number(item.verifiedQty) 
            : Number(item.materialQty);
        
          if (isNaN(price) || isNaN(qty)) return sum;
        
          return sum + qty * price;
        }, 0);
        const qty = status === "requested"
        ? Number(prItem.verifiedQty)
        : Number(prItem.materialQty);
      
        const toNum = (val) => isNaN(Number(val)) ? 0 : Number(val);

      const price = toNum(prItem.unitPrice);
      
      const rejItemTotal = toNum(qty) * price;
      
       
        const balanceAmt = (Number(balanceAmount) || 0);
    
        const differenceAmt = grandTotal - tempIndentAmt;
         setIndentTotalAmount(grandTotal)
         
         

         const displayDifAmt = status === "requested"
           ? (toNum(balanceAmount) - toNum(grandTotal))
           : (toNum(balanceAmount) + ((toNum(tempIndentAmt) - toNum(rejItemTotal)) - toNum(grandTotal)));
         
             
         const isAvailableBudget = balanceAmt >= differenceAmt;
         console.log(" is available ==>",isAvailableBudget)
    
    
        // setBalanceAmount(balanceAmount);
        setDisplayBalAmt(displayDifAmt - Number(budgetAmount?.totalPipeItemAmount))
        const userId =localStorage.getItem("userId")
        setDefaultValues({...defaultValues,"status": isAvailableBudget ? "Approved" : "","approvedBy":userId})
         if (isAvailableBudget) {
            console.log(" is available 1==>",isAvailableBudget)
           setStatusOptions([
             { value: 'Approved', label: 'Approve' },
             { value: 'Reject', label: 'Reject' }
           ]);
         } else {
            console.log(" is available 2==>",isAvailableBudget)
           setStatusOptions([
             { value: "", label: 'Select' },
             { value: 'Reject', label: 'Reject' }
           ]);
         }

          console.log("{...props.selectedItem}",loadedprods)
       //   setPrItems(prItems.filter((request)=>(request.materialRequestId != prItems.materialRequestId)))
      // dispatch(modalActions.hideModalHandler());
          AlertHandler("Indent Item Rejected Successfully", "success");   
         // 
         hideFormHandler()
          }
       
       };

       
       const showFormHandlerApproval = (item, action) => {
        // Prepare the initial state for showing the modal
        const newState = {
          showForm: true, // Show the modal
          selectedFormType: action, // Store the action type to determine modal size
          selectedItem: { ...item }, // Save the selected item details
        };
      
        // Conditionally set the form content based on the action
       if (action === "close") {
          newState.selectedForm = (
            <CloseForm
              selectedItem={item}
              selected={item} // Pass the selected item details
              saveFunction={requestClose} // Function to handle the "close" action
              onCancel={hideFormHandler} // Callback to close the modal
            ></CloseForm>
          );
        } else {
          console.warn("Unhandled action type:", action); // Handle unexpected actions
        }
      
        // Update the state with the new modal configuration
        setShowformparams((prevState) => ({
          ...prevState, // Retain the existing state
          ...newState, // Merge with the new state values
        }));
      };
      
  const hideFormHandler=()=>{
  setShowformparams({...showFormParams,
      showForm:false,
      selectedForm:"",
      title:"",
      selectedItem:{...showFormParams.selectedItem,...{ id:0,
          productName: "",
          cusName: "",
          part: "",
          quantity: "",
          cost: "",
          }}
  })
  
  }
  
        const totalVal =  prItems.reduce((acc, obj) => acc + Number(obj.materialQty)*Number(obj.unitPrice), 0).toFixed(2)
  return (
  <>
    
    {showApproval && 
    <Popupcard title={`Approval`}>
    <>
    { <Modal size={showFormParams.selectedFormType === "FurnanceForm" ? "xl" : "m"}
 show={showFormParams.showForm} style={{position:"fixed",zIndex:1200} }onHide={hideFormHandler} >
       { <Modal.Header /* closeButton */ >
        <Modal.Title style={{textAlign:"center"}}>{showFormParams.selectedFormType === "FurnanceForm" ? "Po Split Up" : "Reject PR Item"}</Modal.Title>
        </Modal.Header>}
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>}
    
      <PopupSimpleCard  >
      {/* <h4 style={{"align":"center",'textAlign':"center",'fontSize':"20px"}}>{`Request No : ${props.selected.requestNo}`}<br></br> 
      {`Request value : ${Number(totalVal).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}`}
      </h4> */}
      <h4 style={{ display: "flex", 
  justifyContent: "center", // Horizontally center
  alignItems: "center",     // Vertically center
  textAlign: "center", 
  fontSize: "20px", 
  gap: "20px",              // Adds space between elements
  margin: "10px 0", }}>
  <span>{`Request No : `}</span>
  <span style={{ color: "green" }}>{props.selected.requestNo}</span>
  <br />
  <span>{`Indent value : `}</span>
  <span style={{ color: "green" }}>
    {Number(totalIndentAmount).toLocaleString("en-IN", {
      style: "decimal",
      maximumFractionDigits: 2,
    })}
  </span>
</h4>
    <Table  rows = {10} cols={IndentItemApprovalTable(handleEdit,actions,props.selected.status,props.selected.department,showFormHandlerApproval, handleChange)} data={prItems} >
    </Table>
    </PopupSimpleCard>
    
   
     </>
    <CreateForm  
    template={template}
    defaultValues={defaultValues}
    rowwise={rowWiseFields}
    watchFields={[]}
    validate={validate}
    onSubmit={onSubmit} 
    onCancel={props.onCancel}
    buttonName="Save"
   
    
    >
    </CreateForm>
    </Popupcard>
    } 
      { !showApproval && 

<Popupcard title="Approval">
       <PopupSimpleCard md={12}>
        <Table
          cols={IndentApprovalTable(showFormHandler,localStorage.userId,localStorage.roleId,localStorage.departmentIds)}
          data={appHist}
          rows={10}
         
        />
        </PopupSimpleCard>
        </Popupcard>}
      
      </> 
  )
}

export default IndentApproval

  
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  
    // Firstname validation
    if(watchValues['firstname'] === 'Admin'){
        if(!errors['firstname']){
            setError('firstname', {
                type: 'manual',
                message: 'You cannot use this first name'
            })
        }
    }else{
        if(errors['firstname'] && errors['firstname']['type'] === 'manual'){
            clearErrors('firstname');
        }
    }
  }
  
