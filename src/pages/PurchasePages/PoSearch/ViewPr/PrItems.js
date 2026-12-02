import react,{useEffect, useState,useCallback} from 'react'
import Table from '../../../../Components/tables/Table'
import SimpleCard from '../../../../UI/cards/SimpleCard'
import PrTable from './PrTable'
import {
    useFetch,api, modalActions
} from '../../../../Components/CommonImports/CommonImports';
import {Row,Col} from 'react-bootstrap'
import { alertActions } from "../../../../store/alert-slice";
import { useSelector, useDispatch } from "react-redux";
import PdfViewer from '../../../../Components/PdfViewer';
import { Modal } from 'react-bootstrap';
export const PurchaseRequests=(props)=>{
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

  const [showFormParamsState,setShowformparamsState]=useState({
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
    const handleEdit = (changedvalue,mulReq)=>{
      if(!isNaN(changedvalue) && changedvalue.trim() !== '' && 
      Number(changedvalue)>0 
      && Number(changedvalue)<=(Number(mulReq.materialQty))){
        saveMatPRChanges("QuantityEdit",changedvalue,mulReq)
      }else{
        AlertHandler("Please enter valid number", "danger");
     
        
      }
    }

    const handleChange= (values, rowData)=> {
    console.log(values,rowData)
      if(!isNaN(values) && values.trim() !== '' && Number(values)>0 
      &&  Number(values)<=Number(rowData.materialQty)){
          rowData.poQty =values;
          setMultiReqs((multiReqs) =>
          multiReqs.map((multiReq) =>
          multiReq.materialRequestId == rowData.materialRequestId ? rowData : multiReq
       ))
        }else{
        //  AlertHandler("Please enter valid number", "danger");
          rowData.poQty=0;
          setMultiReqs((multiReqs) =>
          multiReqs.map((multiReq) =>
          multiReq.materialRequestId == rowData.materialRequestId ? rowData : multiReq
       ))
          
        }
  }

    const { get, post, response, loading, error } = useFetch({ data: [] });
 
    const[multiReqs,setMultiReqs]=useState([]);
   // const[poItem,setPoItem]=useState(JSON.parse(JSON.stringify(props.item)))

    const loadInitialRequests = useCallback(async () => { console.log(props.loadState)
      let loadedData = await post(api + "/matrialPrItems/requests",{"id":props.poItemsId,"loadState":Math.random()})
     console.log("loadedData",loadedData)
      if (response.ok && loadedData.length>=1) {
        console.log("purchase req id ====>"+loadedData[0].purchaseRequestId)
        setMultiReqs(loadedData);
      }
   
    }, [get, response,props.poItemsId]);
    
      useEffect(() => {
        loadInitialRequests();
      }, [loadInitialRequests]);

    console.log(props.matReqs)

    

    const saveMatPRChanges =async(action,changedValue,mulReq)=>{
       }

    const [table,setTable] = useState()

    const handleDownload = async (item) => {
      try {
        const orderapi = "/materialPr/prPrint";
        const returnObject = await post(api + orderapi, {purchaseRequestId:item.purchaseRequestId,random: Math.random()});  
         
    
        if (returnObject) {
          const blob = await response.blob();
          const url = window.URL.createObjectURL(blob);
          return url; // Return the URL to be used in the modal
        }
      } catch (error) {
        console.error("Error downloading PDF:", error);
        throw error; // Rethrow the error for further handling
      }
    };
    
    const handleViewPdf = async (item) => {
      try {
        // Fetch the PDF URL
        const pdfUrl = await handleDownload({ ...item });
    
        // Dispatch the modal with the fetched PDF URL
        /* dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: "92%",
            modalLeft: "6.5%",
            selectedForm: <PdfViewer pdfUrl={pdfUrl} />,
            showModal: true,
          })
        ); */
        let newState={
          showForm:true,
          selectedForm:<PdfViewer pdfUrl={pdfUrl} />,
          selectedItem:{...item}
      }
      
      setShowformparamsState({...showFormParamsState,...newState})
      } catch (error) {
        alert("Failed to load the PDF. Please try again."); // Notify the user about the failure
      }
    };

    const showFormHandler = (item, action) => () => {

      if(action=="viewPr"){
        handleViewPdf({...item})
      }

    }

    const hideFormHandlerState=()=>{
      setShowformparamsState({...showFormParamsState,
          showForm:false,
          selectedForm:"",
          selectedItem:{...showFormParamsState.selectedItem,...{ id:0,
              productName: "",
              cusName: "",
              part: "",
              quantity: "",
              cost: "",
              }}
      })
     
      }
    return(
      <>{ <Modal size="xl" show={showFormParamsState.showForm} style={{position:"fixed",zIndex:1200} }onHide={hideFormHandlerState} >
      <Modal.Header closeButton >
      {/*   <Modal.Title style={{textAlign:"center"}}>View Po Details</Modal.Title> */}
      </Modal.Header>
      <Modal.Body>{showFormParamsState.selectedForm}</Modal.Body>
    </Modal>}
         
          <Table data={multiReqs} cols={PrTable(props.showFormHandler,showFormHandler,props.item,)}/>
          </>
      
    )
}

export default PurchaseRequests