import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Uploaded.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
//import AddUnitItems from './AddUnitItems';
import Popupcard from '../../../UI/cards/Popupcard';
import PaymentTable from './Table/PaymentTable';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import Table from '../../../Components/tables/Table';


const rowWiseFields = 3;
const rowcolumns=[3,3,3,1,1]
const rowColors = ["#f2f2f0", "#f2f2f0", "#f2f2f0"];
function PaymentEntry(props) {

const[payments,setPayments]=useState([]);
const [pos,setPos]=useState([{ value: "", label: "Select" }])
const [prevWatchValues, setPrevWatchValues] = useState([]);
const [availAdvance, setAvailAdvance] = useState("");
const [maxAmount, setMaxAmount] = useState(false);
const [defaultValues,setDefaultValues] = useState({})
// const [bankAccounts,setBankAccounts]=useState(props.banks ? props.banks : [{ value: "", label: "Select" }])
const [bankAccounts,setBankAccounts]=useState([{ value: "", label: "Select" }])
  
//const[poName,setPoName]=useState(props.selectedPoList ? props.selectedPoList.poNo : "")

  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedPayments = await post(api + "/payments/payments", {invoiceId:props.selectedItem.invoiceId,random:Math.random()});
   /*  const initialPoDrop =await post(api + "/invoicePo/getDetailsByInvoiceId",{"invoiceId":props.selectedItem.invoiceId,random:Math.random()}); */
   const initialPoDrop =await post(api + "/poMaster/getById",{"poId":props.selectedItem.poId,random:Math.random()});
  
    

    console.log("props.selectedItem.poId",props.selectedItem.poId)
    if (response.ok && initialPoDrop.poId > 0){
      setPayments([...loadedPayments])
   //  setPos([{ value: "", label: "Select" },...initialPoDrop])
   console.log("initialPoDrop po",initialPoDrop)
   if (typeof initialPoDrop === 'object' && initialPoDrop !== null) {
    const clients = [
      { value: '', label: 'Select' },
      {
        value: initialPoDrop.poId,
        label: initialPoDrop.poNo,
      }
    ];
    setPos(clients);
  }

 


  }
     
    
        //  console.log(initialCusts)
  }, []);
  const loadBanks = useCallback(async () => {
    const bankAccByCompanyId =await post(api + "/bankAccs/getByCompanyId",{"companyId":props.selectedItem.companyId,random:Math.random()});
 if(response.ok){

    if (Array.isArray(bankAccByCompanyId)) {
      const banks = [
        { value: '', label: 'Select' },
        ...bankAccByCompanyId.map(bank => ({
          value: bank.bankAccId,
          label: `${bank.bankName} - ${bank.accNo}`,
          
        })),
      ];
      setBankAccounts(banks);
    } 
  }
  }, []); 
  useEffect(() => {
       loadInitialData();
    
  }, []); 
   
  useEffect(() => {
    loadBanks();
 
}, [props.selectedItem]); 

const [data, setData]=useState([
  {
    "voucherDate": "2024-04-01",
    "voucherNo": "VO123",
    "invoiceNo": "INV123",
    "invoiceAmountTotal": 1000
  },
  {
    "voucherDate": "2024-04-02",
    "voucherNo": "VO124",
    "invoiceNo": "INV124",
    "invoiceAmountTotal": 1500
  }
]
)
    const { get, post, response, loading, error } = useFetch({ data: [] });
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
    const actions = ["Add","statusUpdate","payment","upload","approval","po"];
    const handleDownload = async (item) => {

      const orderapi = "/payments/accountsReport";
  
      const returnObject = await post(api + orderapi, {...item,random:Math.random()});   
      console.log(returnObject)
  
      if(response.ok){
        window.open(`${downloadLink}Payments/${returnObject}`,'_blank', 'noreferrer')
      }
    };
    const showFormHandler = (item, action) => () => {
      handleDownload(item)
    }

const [startDate, setStartDate]=useState(null);

const handleStartDateChange =(date)=>{
    setStartDate(date);
}

    const template = {
        fields: [
            {   
                title: 'Invoice amount',
                type: 'disabled',
                name: 'grossAmt',
                contains: 'text',
                value:props.selectedItem.netAmt,
                inpprops:{},
              },
              {   
                title: 'Tds Amount',
                type: 'disabled',
                name: 'tdsAmt',
                contains: 'disabled',
                value:props.selectedItem.tdsAmt,
                inpprops:{},
              },
              {   
                title: 'GST Amount',
                type: 'disabled',
                name: 'totalGst',
                contains: 'disabled',
                value:props.selectedItem.intGst+props.selectedItem.stateGst+props.selectedItem.centGst,
                inpprops:{},
              },
              {   
                title: 'Balance to Pay',
                type: 'disabled',
                name: 'remainingAmt',
                contains: 'disabled',
                value:props.selectedItem.remainingAmt,
                inpprops:{},
              },
              {   
                title: 'Mode',
                type: 'select',
                name: 'paymentMode',
                contains: 'select',
                options: [
                  { value: '', label: 'Select' },
                  { value: 'NIFT', label: 'NIFT' },
                  { value: 'IMPS', label: 'IMPS' },
                  { value: 'CHEQUE', label: 'CHEQUE' },
                  { value: 'DD', label: 'DD' },
                  { value: 'UPI', label: 'UPI' },
                  { value: 'Advance', label: 'Advance' },
              ]
              },
           /*    props?.ispoInvoice === "Yes" ?  {
              title: "Po Number",
              type: 'disabled',
              name: "poName",
              contains: 'text',
                 value:poName,
                inpprops:{},
            } :   */{
                title: "Po Number",
                type: "select",
                name: "poId",
                contains: "select",
               options:pos,
              
              },
              {   
                title: 'Available Advance',
                type: 'disabled',
                name: 'availableAdvance',
                contains: 'text',
                 value:availAdvance,
                inpprops:{},
              },
               {   
                title: 'Entry Bank Account No(form)',
                type: 'select',
                name: 'fromBankId',
                contains: 'select',
                options: bankAccounts
              },
              {   
                title: 'Bank Account No(form)',
                type: 'disabled',
                name: 'fromBankId',
                contains: 'disabled',
                value: `${props.selectedItem.supplier.accNo}`,
                inpprops: {},
              },
              {   
                title: 'Vendor Bank Details',
                type: 'disabled',
                name: 'vendorbankDetails',
                contains: 'textarea',
                value:`${props.selectedItem.supplier.accNo}---${props.selectedItem.supplier.bankName}---${props.selectedItem.supplier.branchLocation}`,
                inpprops: {},
                
              },
              {
                title: "Payment Date",
                type: "date",
                name: "paymentDate",
                contains: "date",
                inpprops: {
                  format: "dd/mm/yy",
                        },
              },
              {   
                title: 'Amount Paid',
                type: 'text',
                name: 'amtPaid',
                contains: 'text',
                validationProps: "Amount Paid should be a positive number",
                inpprops: {
                  max:props.selectedItem.remainingAmt,
                  pattern: { 
                    value: /^[0-9]*\.?[0-9]+$/,
                    message: "Amount Paid should be a positive number"
                  },
                 /*  validate: (value) => !isNaN(parseFloat(value)) || " must be a number" */
                }
           
            },
          {   
          title: 'Cheque No/Neft Reference/Remarks(Max 255 character',
          type: 'textarea',
          name: 'chequeNo',
          contains: 'textarea',
          inpprops: {md:12},

        },

        {   
        title: 'Voucher Naration(Max 255 character',
        type: 'textarea',
        name: 'voucherRemarks',
        contains: 'textarea',
        inpprops: {md:12},
      },  {   
        type: 'hidden',
        name: 'invoiceId',
        contains: 'hidden',
        value:props.selectedItem.invoiceId,
        inpprops: {md:12},
      },      {   
        type: 'hidden',
        name: 'voucherNo',
        contains: 'hidden',
        value:"",
        inpprops:{},
      },
              
              ],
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
        validateValues(watchValues[0], watchValues[1], watchValues[2]);
        setPrevWatchValues([...watchValues]);
      }
    }
    
    
    const validateValues = async (paymentMode, poId,amtPaid) => {
      if (paymentMode) {
         
      }
      if (poId) {

        const poDetail =await post(api + "/poMaster/getById",{"poId":poId,"random":Math.random()});

        if(response.ok){

const advanceAmt = Number(poDetail.advanceAmt);
const invoicedAdvance = Number(poDetail.invoicedAdvance);
         
          const available = advanceAmt - invoicedAdvance;
          
         
            setAvailAdvance(available)
        }
          }

          if(amtPaid){
            console.log("props.selectedItem.remainingAmt",props.selectedItem.remainingAmt)
            console.log("amtPaid",amtPaid)
            if(amtPaid>props.selectedItem.remainingAmt){
            //  setMaxAmount(true)
              setDefaultValues({"amtPaid":0})
             /* dispatch(modalActions.hideModalHandler()) */
              AlertHandler("Amount Paid should not be Greater than Balanced to Pay","danger") 
            }
          }
  };
    function onSubmit(values) {
       values.availableAdvance=availAdvance
     //  values.poId = props?.selectedPoList.poId ?? values.poId;

       console.log("values poId",values.poId)
        props.saveDetails(values);
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title={`Payment Entry-${props.selectedItem.supplier.supplierName}/${props.selectedItem.invoiceDate}`}

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    watchFields={['paymentMode',"poId","amtPaid"]}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues
                    }
                   // rowColors = {rowColors}
                   /*  buttonName= {maxAmount ? "":"Save"} */
                   buttonName= "Save"
                   
                ></CreateForm>
           
<PopupSimpleCard>        <Table cols={PaymentTable(showFormHandler, actions)} 
          data={payments}   striped
                  rows={10} /></PopupSimpleCard>
                   </Popupcard>
        </div>
    );
}

export default PaymentEntry;


