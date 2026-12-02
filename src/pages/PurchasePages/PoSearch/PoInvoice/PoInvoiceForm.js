import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../../Components/Forms/CreateForm";
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';
import api, {downloadLink} from '../../../../Api';

const rowWiseFields = 4;

function PoInvoice(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [formData, setFormData] = useState({
    CGST: "",
    SGST: "",
    
  });
  const [tdsAmt,setTdsAmt]=useState(0)
  const [pos,setPos]=useState(/* props.initialPos ? [...props.initialPos ] : */ props.initialPo ? props.initialPo : [{ value: "", label: "Select" }])
  const[balPay,setBalPay]=useState(0)
  const [suppliers,setSuppliers]=useState(props.suppliers ? [...props.suppliers ] : [{ value: "", label: "Select" }])
  const [tdsOptions,setTdsOptions]=useState(props.tdsSlabOption ? props.tdsSlabOption : [{ value: "", label: "Select" }])
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [poSelected, setPOSelected] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const[poInitialAmount,setPoInitialAmount]=useState(props.selectedPoList ? props.selectedPoList.netAmt : 0)
  const[poInvoiceAmount,setPoInvoicedAmount]=useState(props.selectedPoList ? props.selectedPoList.invoicedAmt : 0)
  const[netAmountValue,setNetAmountValue]=useState(0)
  const[maxAmount,setMaxAmt]=useState(0)
  // const[invoiceId,setInvoiceId]=useState(0)
  const [defaultValues,setDefaultValues] = useState({...props?.defaultValues})
  const[companyName,setCompanyName]=useState(props.selectedPoList ? props.selectedPoList.company.companyName : "")
  const[supplierName,setSupplierNmae]=useState(props.selectedPoList ? props.selectedPoList.supplier.supplierName : "")
  const[poName,setPoName]=useState(props.selectedPoList ? props.selectedPoList.poNo : "")
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    
    // If the field being changed is CGST, update SGST as well
    if (name === "CGST") {
      setFormData((prevData) => ({
        ...prevData,
        SGST: value,
        
      }));
    }
  };

 
  
  useEffect(() => {
    setDefaultValues(props.defaultValues);
  
    const initialAmount = parseFloat(poInitialAmount) || 0;
    const invoiceAmount = parseFloat(poInvoiceAmount) || 0;
    const netAmt = parseFloat(props.defaultValues.netAmt) || 0;
  
    const max = initialAmount - (invoiceAmount - netAmt);
    
    setMaxAmt(max);
    
  
  
  }, [props.defaultValues]);
   // componentDidMount */

/* useEffect(() => {

 console.log("props.selectedPoList",props.selectedPoList.invoicedAmt,props.selectedPoList.netAmt,props.selectedPoList.poId)
  //setInvoiceId(props.defaultValues.invoiceId)
 }, [props.selectedPoList]); // componentDidMount */ 
 
  
    
  const template = {
    
    fields: [
     
      {
        title: "Invoice Date",
        type: "date",
        name: "invoiceDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },
      {
        title: "Invocie No",
        type: "text",
        name: "invoiceNo",
        contains: "text",
       inpprops:{},
      
      },
 {
        title: "Company name",
        type: 'disabled',
        name: "companyName",
        contains: 'text',
           value:companyName,
          inpprops:{},
      },  {
        title: "Supplier name",
        type: 'disabled',
        name: "supplierName",
        contains: 'text',
           value:supplierName,
          inpprops:{},
      },
      {
        title: "Po Number",
        type: 'disabled',
        name: "poName",
        contains: 'text',
           value:poName,
          inpprops:{},
      },
      {   
        title: 'PO Net Amount',
        type: 'disabled',
        name: 'poNetAmt',
        contains: 'text',
         value:poInitialAmount,
        inpprops:{},
      },
      {   
        title: 'PO Total Invoiced Amount',
        type: 'disabled',
        name: 'invoicedAmt',
        contains: 'text',
        value:poInvoiceAmount,
        inpprops:{},
      },
    
       {
        title: "Invocie Amount Gross",
        type: "text",
        name: "grossAmt",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "CGST",
        type: "text",
        name: "centGst",
        contains: "text",
        defaultValues:0,
       inpprops:{},
      
      },
      {
        title: "SGST",
        type: "text",
        name: "stateGst",
        contains: "text",
        defaultValues:0,
       inpprops:{},
      
      },
      {
        title: "IGST",
        type: "text",
        name: "intGst",
        contains: "text",
        defaultValues:0,
       inpprops:{},
      
      },
      {
        title: "Invoice Net Amount",
        type: "text",
        name: "netAmt",
        contains: "text",
        //defaultValue:0,
        value:netAmountValue,
       inpprops:{
        max: maxAmount > 0 ? maxAmount : Number(netAmountValue)+Number(poInvoiceAmount) > poInitialAmount ? poInitialAmount-poInvoiceAmount : poInvoiceAmount+netAmountValue
     //  max:10
      },
      
      },
      {
        title: "TDS Slab",
        type: "select",
        name: "tdsSlabId",
        contains: "Select",
        options: props.tdsSlabOption,
      },
      {
        title: "TDS Amount",
        type: "disabled",
        name: "tdsAmt",
        contains: "disabled",
       value:tdsAmt,
      
      },
      {
        title: "Payable Amount", //invoice amount - tds amount
        type: "disabled",
        name: "payableAmt",
        contains: "disabled",
        value:balPay,
       inpprops:{},
      
      }, 
       {
        title: "Expenses Category",
        type: "select",
        name: "expenseCat",
        contains: "Select",
        options: props.costCenter,
      },  
      {
        title: "Due Date",
        type: "date",
        name: "dueDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },
      {
        title: "Remarks",
        type: "text",
        name: "remarks",
        contains: "text",
       inpprops:{},
      
      },{
        type: "hidden",
         name: 'userId',
         contains:"hidden",
         value:localStorage.userId,
          },
    ],
  };

  const changeTdsAmt = (gross,tdsSlabId,netAmt)=>{
   /*  var percentage =0 ;
    if(Number(tdsSlabId)==2){
        percentage=5
    }else if(Number(tdsSlabId)==3){
        percentage=12
    }else if(Number(tdsSlabId)==4){
      percentage=18
    }else{
      percentage=28
    } */
    var percentage =0 ;
    if(Number(tdsSlabId)==1){
        percentage=1
    }else if(Number(tdsSlabId)==2){
        percentage=2
    }else{
      percentage=10
    }
    setTdsAmt((gross/100)*percentage)
    setBalPay(netAmt-((gross/100)*percentage))
  }


 /*  function validate(watchValues, errorMethods) {
    if(Number(watchValues[0])!=0){
        if(Number(watchValues[1])!=1){
          changeTdsAmt(Number(watchValues[0]),Number(watchValues[1]),Number(watchValues[2]))
        }else{
          setTdsAmt(0)
          setBalPay(watchValues[2])
        }
    }else{
      setTdsAmt(0)
      setBalPay(0)
    }
    
  } */
 
 /*  const validatepo = async (poId) => {
    setDefaultValues(props.selectedItem)
  } */
  const validateValues = async (grossAmt, tdsSlabId,centGst,stateGst,intGst,netAmt) => {
   
  
  
    if(Number(grossAmt)!=0){
      if(Number(tdsSlabId)> 0){
        changeTdsAmt(Number(grossAmt),Number(tdsSlabId),Number(netAmt))
      }else{
        setTdsAmt(0)
        setBalPay(netAmt)
      }
  }else{
    setTdsAmt(0)
    setBalPay(0)
  }
  /* if(Number(poId)>0){
    setPOSelected(true)
  } */
  if(grossAmt){
   // console.log(centGst, stateGst, intGst)
    const netValue = (grossAmt > 0 ? parseFloat(grossAmt) : 0) + (centGst > 0 ? parseFloat(centGst) : 0)+ (stateGst > 0 ? parseFloat(stateGst) : 0) + (intGst > 0 ? parseFloat(intGst) : 0)
    setNetAmountValue(netValue)
    const netAndInvoiceId = defaultValues.invoiceId > 0
    ? { netAmt: netValue, invoiceId: defaultValues.invoiceId }
    : { netAmt: netValue };
  
  setDefaultValues(netAndInvoiceId);
  
    
  }
 /*  if(poId){ 
    const requestApi = "/poMaster/getById"
    let loadedprods = await post(api + requestApi,{"poId":poId,"random":Math.random()} );
    if(response.ok){
      setPoInitialAmount(loadedprods.netAmt)
      setPoInvoicedAmount(loadedprods.invoicedAmt) 
    const max = props.selectedItem.netAmt ? Number(loadedprods.netAmt) - (Number(loadedprods.invoicedAmt) - Number(props.selectedItem.netAmt)) : 0
    
  setMaxAmt(max)
  }
  } */
};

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
   
    validateValues(watchValues[0], watchValues[1],watchValues[2],watchValues[3],watchValues[4],watchValues[5]);
    console.log("watch two")
    setPrevWatchValues([...watchValues]);
  
    
  }
}

  async function onSubmit(values) {
    console.log("values",values.invoiceId,values.netAmt)
   
    values.tdsAmt=tdsAmt
    values.payableAmt=balPay
  
    values.companyId=props.selectedPoList.companyId
    values.supplierId=props.selectedPoList.supplierId
    values.poId=props.selectedPoList.poId
    /* const  max = maxAmount > 0 ? maxAmount : Number(netAmountValue)+Number(poInvoiceAmount) > poInitialAmount ? poInitialAmount-poInvoiceAmount : poInvoiceAmount+netAmountValue
   */
    await props.saveDetails({ ...values });
  }


  

  return (<>

          <CreateForm
            template={template}
            rowwise={rowWiseFields}
            watchFields={["grossAmt","tdsSlabId","centGst","stateGst","intGst","netAmt"]}
            validate={validate}
           
            onSubmit={onSubmit}
            defaultValues={defaultValues
            }
            onCancel={props.onCancel}
            formData={formData}
            onChange={handleChange}
           
            buttonName="Save"

          ></CreateForm>

        
</>
    
  );
}

export default PoInvoice;
