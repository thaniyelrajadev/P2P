import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  AuthContext,
  CreateForm,
  PopupSimpleCard, Popupcard,
  Table,
  alertActions, api,
  axios,
  downloadLink,
  saveAs,
  useDispatch, useFetch,
  useHistory,
  useSelector
} from '../../../../Components/CommonImports/CommonImports';
import ApprovalTable from "./AdvanceTable";

const rowWiseFields = 3;
const prods =[];
const custs = [];
const actions = [];
function ViewQuotes(props) {
  const [formData,setFormData] = useState(new FormData())
  const { get, post,  cache,response, loading, error } = useFetch({ data: [] });
  const[defValues,setDefValues]=useState({advanceAmt:0});
  const authCtx = useContext(AuthContext); 
  let token =  authCtx.token;
  let [deliveries, setDeliveries] = useState(props.selectedItem.deliveries
    ? props.selectedItem.deliveries
    : []);

  const [maxQty,setMaxQty] = useState(props.selectedItem ? props.selectedItem.quantity : 1);
  const addDeliveriesHandler = (values,action) => {
    if(action==="add"){
      setDeliveries(oldDeli=>[...oldDeli,values])
    }else{
      console.log({...values})
      setDeliveries(deliveries.filter(function( obj ) {
             return obj.lineNo !== values.lineNo;
         }))
    }
  };

  const handleAxiosDownload = (documentName) => {
    const filename = 'example.pdf'; // Replace with the actual filename
    const config = {
      headers: { Authorization: `Bearer ${token}` }
  };

    axios({
      url: `http://localhost:5555/${api}/poQuotes/download/${documentName}`,
      headers:{Authorization : `Bearer ${token}`} ,
      method: 'GET',
      responseType: 'blob',
    //  config:config // Set the response type to 'blob' for file download
    })
      .then((response) => {
        const downloadUrl = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        link.remove();
      })
      .catch((error) => {
        console.error('Failed to download the document:', error);
      });
  };
  const handleFetchDownload = (documentName) => {
    // Fetch the file from the API or any other source
    const headers = { 'Authorization': `Bearer ${token}` }
    fetch(`http://localhost:5555/${api}/poQuotes/download/${documentName}`,{
      headers : headers
    })
      .then((response) => response.blob())
      .then((blob) => {
        // Save the file using the saveAs function from file-saver
        saveAs(blob, documentName);
      })
      .catch((error) => {
        console.error('Failed to download the file:', error);
      });
  };
  const handleFileDownload = async (documentName) => {
    try {
      const response = await axios.get(`${api}/poQuotes/download/${documentName}`, {
        responseType: 'blob',
      });
      saveAs(response.body, 'quote.txt'); 
    } catch (error) {
      alert('Failed to download the file.');
    }
  };
  const history =useHistory()
  const handleDownload = async (item) => {

    const orderapi = "/poAdvance/accountsReport";

    const returnObject = await post(api + orderapi, {...item,random:Math.random()});   
    console.log(returnObject)

    if(response.ok){
      window.open(`${downloadLink}Payments/${returnObject}`,'_blank', 'noreferrer')
    }
  };


  const handleEdit = (rowData,action)=>()=>{
    if(action==="Edit"){
      setDefValues(rowData)
    }else{
      handleDownload(rowData)
    }
  
  }
  const [poAdvances, setPoAdvances] = useState([]);
  const [suppliers, setSuppliers] = useState([{}]);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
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


  const saveDetails = async (poQuotes) => {
    //  procMaps
    const orderapi = "/poQuotes/uploadFile"
    setFormData(new FormData());
    setFormData(formData.append("random",Math.random()))
    setFormData(formData.append("file", poQuotes.file[0]));
    setFormData(formData.append("poId",poQuotes.poId))
    setFormData(formData.append("supplierId",poQuotes.supplierId))
    setFormData(formData.append("remarks",poQuotes.remarks))
    console.log(orderapi);
    const returnObject = await post(api + orderapi, formData);
    cache.clear()
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      if (returnObject.retValues.poQuotes.PoQuotesId) {
        setPoAdvances([returnObject.retValues.poQuotes,...poAdvances])
        AlertHandler(returnObject.retValues.message, "success");
      }
    } else {
      AlertHandler(returnObject.retValues.message, "danger");
    }
  };


  const loadInitialOptions1 = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
   const loadedQuotes = await post(api + "/poAdvance/advances",{poId:props.selectedItem.poId,rand:Math.random()});
   console.log(loadedQuotes)
   if(loadedQuotes.length>0){
    setPoAdvances([...loadedQuotes]);
   } else{
    setPoAdvances([])
   }
   
    // console.log({...props.selectedItem})
  }, [get, response]);

  useEffect(() => {
    loadInitialOptions1();
  }, []); // componentDidMount

  function onSubmit(values) {
    console.log(values)
      props.saveDetails(values);
  }

  const template = {
   // heading: "Vendor Quotes",
    fields: [
        {
            title: "Payment Date",
            type: "date",
            name: "paymentDate",
           contains: "date",
           inpprops: {
            md:4,
          },
         
          },
    {
        title: "Payment Mode",
        type: "select",
        name: "paymentMode",
        contains: "select",
        options: [
          { value: '', label: 'Select' },
          { value: 'NIFT', label: 'NIFT' },
          { value: 'IMPS', label: 'IMPS' },
          { value: 'CHEQUE', label: 'CHEQUE' },
          { value: 'DD', label: 'DD' },
          { value: 'UPI', label: 'UPI' },
       ],
        inpprops: {
            md:4,
          },
      }, {   
        title: 'Bank Account No(form)',
        type: 'select',
        name: 'fromBankId',
        contains: 'select',
        options: props.banks
      },
    /*   {   
        title: 'Bank Account No(form)',
        type: 'disabled',
        name: 'fromBankId',
        contains: 'disabled',
        value: `${props.selectedItem.supplier.accNo}`,
        inpprops: {},
      }, */{   
        title: 'Vendor Bank Details',
        type: 'disabled',
        name: 'vendorbankDetails',
        contains: 'textarea',
        value:`${props.selectedItem.supplier.accNo}---${props.selectedItem.supplier.bankName}---${props.selectedItem.supplier.branchLocation}`,
        inpprops: {},
        
      },{   
        title: 'Po Amt',
        type: 'disabled',
        name: 'poAmt',
        contains: 'disabled',
        value:props.selectedItem.netAmt,
        inpprops: {
          max:props.selectedItem.netAmount - props.selectedItem.advanceAmt,
        },
      },{   
        title: 'Advance Given',
        type: 'disabled',
        name: 'advanceGiven',
        contains: 'disabled',
        value:props.selectedItem.advanceAmt,
        inpprops: {
          max:props.selectedItem.netAmount - props.selectedItem.advanceAmt,
        },
      },{   
        title: 'Advance Amount',
        type: 'number',
        name: 'advanceAmt',
        contains: 'number',
        inpprops: {step:1,
          max:Number(defValues.advanceAmt) >0 ? 
          Number(props.selectedItem.netAmt) - Number(props.selectedItem.advanceAmt)
          +Number(defValues.advanceAmt) 
          :Number(props.selectedItem.netAmt) - Number(props.selectedItem.advanceAmt),
          min:0
        },
      },{
        title: "Remarks",
        type: "textarea",
        name: "remarks",
        contains: "textarea",
        inpprops: {
          md:4,
        },
      },
      {
        type: "hidden",
        name: "poId",
        value : props.selectedItem.poId
      },
    ],
  };
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  
    // Firstname validation
    if (watchValues[0] > 0) {
        console.log(watchValues[0]);
        setMaxQty(watchValues[0]);
      }
  }
  const title =`Vendor Advance : ${props.selectedItem.poNo} 
    (${props.selectedItem.supplier.supplierName})`
  return (
    
    <>
     <Popupcard title={title }
     >
    <CreateForm
      template={template}
      rowwise={rowWiseFields}
      watchFields={["quantity"]}
      validate={validate}
      onSubmit={onSubmit}
      onCancel={props.onCancel}
      defaultValues={defValues}
      buttonName="Submit"
      ></CreateForm>
     <PopupSimpleCard>
    <Table cols={ApprovalTable(handleEdit,props.selectedItem)} data ={poAdvances}></Table>
    </PopupSimpleCard>
    </Popupcard>
    </>
  );
}

export default ViewQuotes;


