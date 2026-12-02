import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../../Components/Forms/CreateForm";
import useFetch, { Provider } from "use-http";
import { useSelector,useDispatch } from "react-redux";
import { alertActions } from "../../../../store/alert-slice";
import {PoTable }from './PoTable';
import Popupcard from '../../../../UI/cards/Popupcard';
import PopupSimpleCard from "../../../../UI/cards/PopupSimpleCard";
import Table from "../../../../Components/tables/Table";
import api, {downloadLink} from '../../../../Api';

const rowWiseFields = 3;

function PoForm(props) {
    const [data,setData]=useState ([])
    //const [customer,setCustomer]=useState([]);
    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [pos,setPos]=useState([{ value: "", label: "Select" }])
    const [poMap,setPoMap]=useState([{"poId": "", "poAmtPaid": "",
    "invoiceId": "", "updatedBy": "1"}])
    const [maps,setMaps]=useState([])
    const [poId,setPoId]=useState(0)
    const [poItem,setPoItem]=useState({grossAmt:0,invoicedAmt:0})
    const [grossAmt,setGrossAmt]=useState(0)
    const [advance,setAdvance]=useState(0)
    const [alInAmt,setAlInAmt]=useState(0)
    const [poAdvance,setPoAdvance]=useState(0)
    const[invoicedAdvance,setInvoicedAdvance]=useState(0)
    const[defValues,setDefValues]=useState({"poAdvanceAmtTaken":0,"poAmtPaid":0})
    const [maxPoMapAmt,setMaxPoMapAmt] = useState(0)
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
        state.alertProps.showAlert,
        state.alertProps.alertMessage,
        state.alertProps.alertVariant,
    ]);

    const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
        state.modalProps.showModal,
        state.modalProps.selectedForm,
        state.modalProps.selectedData,
        state.modalProps.modalWidth,
        state.modalProps.modalLeft,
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
    // const  customerSave = (entry)=>{

    //     setData([entry])
    //     AlertHandler("Region Created Succesfully","success")
    //   }

    const loadInitialData = useCallback(async () => {
      // const { ok } = response // BAD, DO NOT DO THIS
      const loadedpos = await post(api + "/poMaster/listPoForInvoice",{id:props.selectedItem.supplierId,random:Math.random()});
      const loadedMaps = await post(api + "/invoicePo/invoicePoMaps",{invoiceId:props.selectedItem.invoiceId,random:Math.random()});
    console.log(loadedMaps)
     if (response.ok){
        setPos([...pos,...loadedpos])
        setMaps([...loadedMaps])
       }
      
          //  console.log(initialCusts)
    }, [get, response]);
  
    useEffect(() => {
         loadInitialData();
      
    }, []); // componentDidMount


    
  const template = {
    
    fields: [
        {
            title: "Po Number",
            type: "select",
            name: "poId",
            contains: "select",
           options:pos,
          
          },
          {
            title: "Po Amount",
            type: "disabled",
            name: "poamount",
            contains: "disabled",
            value :grossAmt,
           inpprops:{},
          
          },
          {
            title: "Invoiced Amount(Po)",
            type: "disabled",
            name: "alreadyinvoiceamount",
            contains: "disabled",
            value : alInAmt ,
           inpprops:{},
          
          },
          {
            title: "Total Advance Given",
            type: "disabled",
            name: "poAdvance",
            contains: "disabled",
            value : poAdvance ,
           inpprops:{},
          
          }, {
            title: "Advance Not Invoiced",
            type: "disabled",
            name: "invoicedAdvance",
            contains: "disabled",
            value : poAdvance-invoicedAdvance ,
           inpprops:{},
          
          },
          {
            title: "Remaining Amt(Po)",
            type: "disabled",
            name: "balancedtobeinvoiced",
            contains: "disabled",
            value : grossAmt-alInAmt,
          
          },{
            title: "Invoice amount(Unmapped)",
            type: "disabled",
            name: "invoiceAmt",
            contains: "disabled",
            value:props.selectedItem.grossAmt-props.selectedItem.poMappedAmt,
           inpprops:{},
          
          }, {
            title: "Total Mapped amount(For the Po)",
            type: "number",
            name: "poAmtPaid",
            contains: "number",
           inpprops:{
            max:grossAmt-alInAmt >= props.selectedItem.grossAmt-props.selectedItem.poMappedAmt ? 
            props.selectedItem.grossAmt-props.selectedItem.poMappedAmt+defValues.poAmtPaid : grossAmt-alInAmt+defValues.poAmtPaid
           },
          
          },{
            title: "Advance Amount(From the Po)",
            type: "number",
            name: "poAdvanceAmtTaken",
            contains: "number",
           inpprops:{
            max: poAdvance-invoicedAdvance+defValues.poAdvanceAmtTaken
          },
          
          },{
            type: "hidden",
            name: "invoiceId",
            value : props.selectedItem.invoiceId
          },
    ],
  };

  const getProdQty = async (poItemId) => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const requestApi = "/poMaster/getById"
    let loadedprods = await post(api + requestApi,{"poId":poItemId,"random":Math.random()} );
    console.log(loadedprods)
    if(response.ok){
      setGrossAmt(loadedprods.grossAmt)
      setAlInAmt(loadedprods.invoicedAmt) 
      setPoAdvance(loadedprods.advanceAmt)
      setInvoicedAdvance(loadedprods.invoicedAdvance)
      setMaxPoMapAmt(grossAmt-alInAmt >= props.selectedItem.grossAmt-props.selectedItem.poMappedAmt ? 
        props.selectedItem.grossAmt-props.selectedItem.poMappedAmt+defValues.poAmtPaid : grossAmt-alInAmt+defValues.poAmtPaid)
    }else{
      setGrossAmt(0)
      setAlInAmt(0)
      setPoAdvance(0)
      setInvoicedAdvance(0)
      setMaxPoMapAmt(0)
        }
  };


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log(watchValues)
    // Firstname validation
    if ((Number(watchValues[0]) != poId) && (watchValues[0]!="") ) {
      setPoId(Number(watchValues[0]))
      getProdQty(watchValues[0]);
    } 


  

  }
 

   async function onSubmit(values) {

    props.saveFunction(values)
    
   
  }

  
  const handleEdit = (rowData)=>()=>{
    setDefValues(rowData)
  }
  
  return (<>
<Popupcard
title="Po Details"
>
          <CreateForm
            template={template}
            rowwise={rowWiseFields}
            watchFields={["poId"]}
            validate={validate}
           defaultValues={defValues}
            onSubmit={onSubmit}
            
            onCancel={props.onCancel}
          
           
            buttonName="Save"

          ></CreateForm>
          <PopupSimpleCard>
    
    <Table cols={PoTable(handleEdit)} 
data={maps}   striped
       rows={10} /> </PopupSimpleCard>

</Popupcard>
        
</>
    
  );
}

export default PoForm;


