import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';
import api, {downloadLink} from '../../../Api';

const rowWiseFields = 2;

function AddInvoice(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [formData, setFormData] = useState({
    CGST: "",
    SGST: "",
    
  });
  const [tdsAmt,setTdsAmt]=useState(0)
  const [pos,setPos]=useState(/* props.initialPos ? [...props.initialPos ] : */ props?.initialPo ? props.initialPo : [{ value: "", label: "Select" }])
  const[balPay,setBalPay]=useState(0)
  const [suppliers,setSuppliers]=useState(props.suppliers ? [...props.suppliers ] : [{ value: "", label: "Select" }])
  const [tdsOptions,setTdsOptions]=useState(props.tdsSlabOption ? [...props.tdsSlabOption ] : [{ value: "", label: "Select" }])
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [poSelected, setPOSelected] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const[poInitialAmount,setPoInitialAmount]=useState(0)
  const[poInvoiceAmount,setPoInvoicedAmount]=useState("")
  const[netAmountValue,setNetAmountValue]=useState(0)
  const[maxAmount,setMaxAmt]=useState(0)
  const [defaultValues,setDefaultValues] = useState(props.selectedItem)
  const[companyName,setCompanyName]=useState("")
  const[supplierName,setSupplierNmae]=useState("")
  const[poName,setPoName]=useState("")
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

 
  
 /*  useEffect(() => {
   
 setDefaultValues({"poid":props.selectedItem.poId})
}, [props.initialPo]); // componentDidMount */

 
    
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
      props?.isEdit === "Yes" ? {
        title: "Company name",
        type: 'disabled',
        name: "companyName",
        contains: 'text',
           value:companyName,
          inpprops:{},
      }: {
        title: "Company name",
        type: "select",
        name: "companyId",

        contains: "Select",
        options: props.company,
      },
      props?.isEdit === "Yes" ? {
        title: "Supplier name",
        type: 'disabled',
        name: "supplierName",
        contains: 'text',
           value:supplierName,
          inpprops:{},
      }:{
        title: "Supplier name",
        type: "select",
        name: "supplierId",
        contains: "Select",
        options: suppliers,
      },
      ...(props?.isEdit === "Yes" && props?.selectedItem.poId ? [{
        title: "Po Number",
        type: 'disabled',
        name: "poName",
        contains: 'text',
           value:poName,
          inpprops:{},
      }, {   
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
      },] :[]),
     
      /* {
        title: "Po Number",
        type: "select",
        name: "poId",
        contains: "select",
        validationProps:"Value is Required",
       options:pos,
      
      }, */
    /*   ...(poSelected ? [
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
        }, */
    /*   {
        title: "Total Mapped amount(For the Po)",
        type: "number",
        name: "poAmtPaid",
        contains: "number",
        validationProps:"Value is Required",
       inpprops:{
       max: Number(netAmountValue)+Number(poInvoiceAmount) >poInitialAmount ? poInitialAmount-poInvoiceAmount : poInvoiceAmount+netAmountValue
         },
      
      }, *//* {
        title: "Advance Amount(From the Po)",
        type: "number",
        name: "poAdvanceAmtTaken",
        contains: "number",
       inpprops:{
         max: poAdvance-invoicedAdvance+defValues.poAdvanceAmtTaken
       },
       //value:0,
      }, */
   /*  ] : []),  */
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
        // defaultValue: 0,
        value: netAmountValue,
        inpprops: {
          ...(props?.isEdit === "Yes" && props.selectedItem.poId > 0
            ? {
              max: maxAmount > 0 ? maxAmount : Number(netAmountValue)+Number(poInvoiceAmount) > poInitialAmount ? poInitialAmount-poInvoiceAmount : poInvoiceAmount+netAmountValue
              }
            : {})
        }
      },
      {
        title: "TDS Slab",
        type: "select",
        name: "tdsSlabId",
        contains: "Select",
        options: tdsOptions,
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
  const validateValues = async (grossAmt, tdsSlabId,centGst,stateGst,intGst,netAmt,companyId,supplierId) => {
   
   /*  if (props.isEdit === "Yes" && poId) {
      const selectedPo = props.initialPo.find(po => po.value === poId);
    
      if (selectedPo) {
        setPos([selectedPo]);
        setPoName(selectedPo.label)
        console.log("Edit")
      }
    }
    else  */if(supplierId){
      console.log("loadedpos","loadedpos")
    const loadedpos = await post(api + "/poMaster/listPoForInvoice",{supplierId:supplierId,companyId:companyId,random:Math.random()});
    if(response.ok){
      console.log("loadedpos",loadedpos)
      console.log("Add")
      setPos([{ value: "", label: "Select" },...loadedpos])
    /*   if(initialLoad){
        validatepo(poId)
      } */
    }
  }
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
    setDefaultValues({"netAmt":netValue,"poId":props?.selectedItem.poId})
    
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
   /*  if( (props.selectedItem.supplierId === watchValues[3]) && initialLoad){
      console.log("watch one init")
      
    setPrevWatchValues([...watchValues]);
  
      setInitialLoad(false);
      
      
  
    console.log("watch one")
  } else{ */
    validateValues(watchValues[0], watchValues[1],watchValues[2],watchValues[3],watchValues[4],watchValues[5],watchValues[6],watchValues[7]);
    console.log("watch two")
    setPrevWatchValues([...watchValues]);
  // }

    
  }
}

  async function onSubmit(values) {
    console.log("values.poId",values.poId)
    values.tdsAmt=tdsAmt
    values.payableAmt=balPay
  //  values.poAdvanceAmtTaken=0
     props.saveDetails({...values});
  }


  

  useEffect(() => {
    if (props?.isEdit === "Yes") {
      const selectedCompany = props.company.find(company => company.value === props.selectedItem.companyId);
      const selectedSupplier = props.suppliers.find(supplier => supplier.value === props.selectedItem.supplierId);
  
      if (selectedCompany) {
        setCompanyName(selectedCompany.label);
      }
  
      if (selectedSupplier) {
        setSupplierNmae(selectedSupplier.label);
      }
    }
  
    if (props.selectedItem && props.selectedItem.poId) {
      const selectedPo = props.initialPo.find(po => po.value === props.selectedItem.poId);
  console.log("indise",selectedPo)
      const changemax = async () => {
        try {
          const requestApi = "/poMaster/getById"
          let loadedprods = await post(api + requestApi,{"poId":props.selectedItem.poId,"random":Math.random()} );
          if(response.ok){
            setPoInitialAmount(loadedprods.netAmt)
            setPoInvoicedAmount(loadedprods.invoicedAmt) 
            
            
            const max = props.selectedItem.netAmt 
              ? parseFloat(loadedprods.netAmt) - (parseFloat(loadedprods.invoicedAmt) - parseFloat(props.selectedItem.netAmt)) 
              : 0;
            
            setMaxAmt(max);
          }
        } catch (error) {
          console.error("Failed to fetch PO details:", error);
        }
      };
  
      if (selectedPo) {
        setPoName(selectedPo.label);
      }
  
      changemax();
    }
  }, [props?.isEdit, props?.company, props?.suppliers, props?.selectedItem, props?.initialPo]);
  

  return (<>
<Popupcard
title="Add Invoice"
>
          <CreateForm
            template={template}
            rowwise={rowWiseFields}
            watchFields={["grossAmt","tdsSlabId","centGst","stateGst","intGst","netAmt","companyId","supplierId"]}
            validate={validate}
           
            onSubmit={onSubmit}
            defaultValues={defaultValues
            }
            onCancel={props.onCancel}
            formData={formData}
            onChange={handleChange}
           
            buttonName="Save"

          ></CreateForm>
</Popupcard>
        
</>
    
  );
}

export default AddInvoice;
