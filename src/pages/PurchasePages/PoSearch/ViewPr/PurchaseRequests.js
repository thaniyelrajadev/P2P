import react,{useEffect, useState,useCallback} from 'react'
import Table from '../../../../Components/tables/Table'
import SimpleCard from '../../../../UI/cards/SimpleCard'
import PORequestsTable from './PoRequestsTable'
import {
    useFetch,api
} from '../../../../Components/CommonImports/CommonImports';
import {Row,Col} from 'react-bootstrap'
import { alertActions } from "../../../../store/alert-slice";
import { useSelector, useDispatch } from "react-redux";
import PrItems from './PrItems';
import PoPrSplitUp from './PrView/PoPrSplitUp';
import RequestView from './PrView/RequestView'
import { padding } from '@mui/system';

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
    const handleEdit = (changedvalue,mulReq)=>{
      if(!isNaN(changedvalue) && changedvalue.trim() !== '' && 
      Number(changedvalue)>0 
      && Number(changedvalue)<=(Number(mulReq.materialQty))){
        saveMatPRChanges("QuantityEdit",changedvalue,mulReq)
      }else{
        AlertHandler("Please enter valid number", "danger");
     
        
      }
    }
    const[selectedPrItem,setSelectedPrItem]=useState({});
    const[selectedRequest,setSelectedRequest]=useState({});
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
    const[poItem,setPoItem]=useState(JSON.parse(JSON.stringify(props.item)))
    const[poItemsId,setPoItemsId]=useState(0)
    const[showPrSplitUp,setShowPrSplitUp] = useState(false);
    const[showPrDetails,setShowPrDetails] = useState(false);
    const[showReqDetails,setShowReqDetails] = useState(false);
    const loadInitialRequests = useCallback(async () => {
    }, [get, response]);
    
      useEffect(() => {
        loadInitialRequests();
      }, [loadInitialRequests]);

    console.log(props.matReqs)

    

    const showFormHandler = (item, action,poType) => () => {
      if (action === "prItems") {
            setShowPrDetails(true)
            setShowPrSplitUp(false)      
            setShowReqDetails(false)
             setPoItemsId(item.poItemsId)
            }else if(action==="prPoItems"){
            setShowPrSplitUp(true)      
            setShowReqDetails(false)
            setSelectedPrItem(item)
                }else if(action==="prDetails"){
                  setShowPrSplitUp(false)      
                  setShowReqDetails(true)
              //    setSelectedPrItem(item)
                  setSelectedRequest(item)
            }
          }

    const saveMatPRChanges =async(action,changedValue,mulReq)=>{
      if(action==="QuantityEdit"){
        mulReq.poQty = changedValue
      //  const loadedprods = await post(api + "/matrialPrItems/updatePoQty",mulReq);
      setMultiReqs((multiReqs) =>
       multiReqs.map((multiReq) =>
              multiReq.materialRequestId == mulReq.materialRequestId ? mulReq : multiReq
            )
          );
         const rowData = {...poItem}
          rowData.requestQty[rowData.requestItems.findIndex(materialRequestId=> materialRequestId==mulReq.materialRequestId)]=changedValue
          rowData.poQty=rowData.requestQty.map(qty=>qty).reduce((prev,next)=>Number(prev)+Number(next))
          rowData.amount = rowData.unitPrice * rowData.poQty;
          rowData.gstAmt = (
            rowData.unitPrice *
            rowData.poQty *
            0.01 *
            rowData.gst
          ).toFixed(2);
          //setPoItem()
          props.handleEdit("qty",rowData.poQty,rowData)
        //  props.updateItems("update",rowData)
        }
      }

    const [table,setTable] = useState()
    return(
        <SimpleCard>
          <h4 style={{  display: "flex", 
  justifyContent: "center", 
  alignItems: "center",     
  textAlign: "center", 
  fontSize: "20px", 
  gap: "20px",              
  margin: "10px 0" }}>
  <span>{`PO No : `}</span>
  <span style={{ color: "green" }}>{props.item.poNo}</span>
  <br />
  <span>{`Total : `}</span>
  <span style={{ color: "green" }}>
    {props.item.netAmt}
  </span>
</h4>
          <Row>
          <Col>
          <Table data={props.selectedItems} cols={PORequestsTable(showFormHandler,props.item)}/>
          </Col>
          {showPrDetails && <Col>
          <PrItems poItemsId={poItemsId} showFormHandler={showFormHandler}></PrItems>
          </Col>}
        </Row>
        <Row style={{"padding":"2px"}}>
          {showPrSplitUp && <Col><h5>Po Qty Split Up</h5>
          <PoPrSplitUp rowData={selectedPrItem}></PoPrSplitUp></Col>
          }
          {showReqDetails && <Col><h5>Purchase Request Details(Req No :{selectedRequest.purchaseRequest.requestNo})</h5><RequestView selected={selectedRequest}>
             </RequestView></Col>}
        </Row>
         
         </SimpleCard>
    )
}

export default PurchaseRequests