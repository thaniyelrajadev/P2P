import react,{useEffect, useState,useCallback} from 'react'
import Table from '../../../../../Components/tables/Table'
import SimpleCard from '../../../../../UI/cards/SimpleCard'
import PORequestsTable from './PoRequestsTable'
import {
    useFetch,api, Popupcard
} from '../../../../../Components/CommonImports/CommonImports';

import { alertActions } from "../../../../../store/alert-slice";
import { useSelector, useDispatch } from "react-redux";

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
      Number(changedvalue)>=0 
      && Number(changedvalue)<=(Number(mulReq.poInit))){
        saveMatPRChanges("QuantityEdit",changedvalue,mulReq)
      }else{
     //   AlertHandler("Enter Value Should be less than Approved Qty ", "danger");
     AlertHandler(`New PO Qty Should be between 0 to  ${mulReq.poInit} `, "danger");
     
        
      }
    }

    const handleChange= (values, rowData)=> {
    console.log("values",values,"reqQty =====>",rowData.reqQty ,"poInit ===>", rowData.poInit)
// values + 26 
const initpoQt = rowData.reqQty
const balancePoQty = rowData.reqQty - rowData.poInit

console.log(" balance qty",balancePoQty)
// const totalQty = balancePoQty + values
if(values > rowData.poInit){
  console.log(" Max  qty Reaced",values,balancePoQty)
}
      if(!isNaN(values) && values.trim() !== '' && Number(values)>=0 
      &&  Number(values)<=Number(rowData.poInit)){
          rowData.poQty =values;
          setMultiReqs((multiReqs) =>
          multiReqs.map((multiReq) =>
          multiReq.materialRequestId == rowData.materialRequestId ? rowData : multiReq
       ))
        }else{
          
          AlertHandler(`New PO Qty Should be between 0 to  ${rowData.poInit} `, "danger");
      //     rowData.poQty=0;
      //     setMultiReqs((multiReqs) =>
      //     multiReqs.map((multiReq) =>
      //     multiReq.materialRequestId == rowData.materialRequestId ? rowData : multiReq
      //  ))
          
        }
  }

    const { get, post, response, loading, error } = useFetch({ data: [] });
 
    const[multiReqs,setMultiReqs]=useState([]);
    const[poItem,setPoItem]=useState(JSON.parse(JSON.stringify(props.item)))

    const loadInitialRequests = useCallback(async () => {
        const loadApi = props.item.poItemsId > 0 ? "/matrialPrItems/requests":"/matrialPrItems/multipleRequests"
console.log("api ====>",loadApi)
  const multiReqsLoaded = await post(api + loadApi, {
    ids: props.multiReqIds,
    id:props.item.poItemsId,
    random:Math.random()*50000
  });
  console.log(multiReqsLoaded)
  if (response.ok) {
    console.log("multiReqsLoaded ====>",multiReqsLoaded)
    if(poItem.poItemsId > 0 && poItem.requestQty.length==0){
      const idArray = multiReqsLoaded.map(obj => obj.materialRequestId);
      const qtyArray = multiReqsLoaded.map(obj => obj.poQty);
      setPoItem({...poItem,requestQty:qtyArray,requestItems:idArray})
     }
     if(poItem.requestQty.length>=1){
        const newArray = multiReqsLoaded.map(item => {
            const index = poItem.requestItems.indexOf(item.materialRequestId); 
            const poInit = parseFloat(item.totalPoQty || 0) > 0 
            ? parseFloat(item.materialQty || 0) - (parseFloat(item.totalPoQty || 0) - parseFloat(item.poQty || 0))
            : parseFloat(item.poQty || 0);
          
          item.poInit = parseFloat(poInit.toFixed(2));
          
            
            if (index !== -1) { 
                item.poQty = poItem.requestQty[index];
            }
            return item;  // Return the updated item
        });
        setMultiReqs([...newArray])
 }else{
  const testArray = multiReqsLoaded.map(item => {
    const index = poItem.requestItems.indexOf(item.materialRequestId); 
    const poInit = parseFloat(item.totalPoQty || 0) > 0 
    ? parseFloat(item.materialQty || 0) - (parseFloat(item.totalPoQty || 0) - parseFloat(item.poQty || 0))
    : parseFloat(item.poQty || 0);
  
  item.poInit = parseFloat(poInit.toFixed(2));
  
    
    
    return item;  // Return the updated item
});

    setMultiReqs([...testArray]);
 }
  }
    }, [get, response]);
    
      useEffect(() => {
        loadInitialRequests();
      }, [loadInitialRequests]);

    console.log(props.matReqs)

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
          // await props.handleChange("qty",rowData.poQty,{...props.rowData,...props.rowData.requestQty[rowData.requestItems.findIndex(materialRequestId=> materialRequestId==mulReq.materialRequestId)]=changedValue,...props.rowData.poQty=rowData.requestQty.map(qty=>qty).reduce((prev,next)=>Number(prev)+Number(next))})
        //  await props.updateGst("qty",rowData.poQty,{...props.rowData,requestQty:rowData.requestQty,gstAmt:rowData.gstAmt})
        console.log(rowData.poQty,"rowData.requestItems =====>",rowData.requestItems)
        console.log(rowData.poQty,rowData.requestQty,"row requestQty qty =====>")
        
        await props.updateGst("qty",rowData.poQty,rowData)
        //  props.updateItems("update",rowData)
        }
      }

    const [table,setTable] = useState()
    return(
      <>
        <SimpleCard>
            <Table data={multiReqs} cols={PORequestsTable(handleEdit,props.isDefault,handleChange)}/>
         </SimpleCard>
         </>
    )
}

export default PurchaseRequests