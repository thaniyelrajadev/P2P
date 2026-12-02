import React, { useEffect, useState } from "react";
import ItemsForm from "./ItemsForm";
import Table from "../../../../Components/tables/Table";
import { deliveryData } from "./DeliveryData";
import PurchaseItemsTable from "./PurchaseItemsTable";
import api from "../../../../Api";
import useFetch, { Provider } from "use-http";
import { alertActions } from "../../../../store/alert-slice";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";



const styles = { 
  table: {
  padding: ".5rem",
  
  },
  upper: {
    padding:'1rem',
  }
};
function PurchaseItems(props) {
  const dataintial = props.data ? props.data : [];
  const [prItems, setPrItems] = useState(dataintial);
  const [disabledValues,setDisabledValues]=useState({"materialName":"","uom":""});
  const { get, post, response, loading, error } = useFetch({ data: [] });
  
  const [defValues, setDefValues] = useState({});
  const [maxQty, setMaxQty] = useState(
    prItems.length > 0
      ? props.maxQty -
          prItems
            .map((item) => item.quantity)
            .reduce((prev, next) => prev + next)
      : props.maxQty
  );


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
  //useEffect(()=>{saveprItems()},[])
  const saveprItems = (values) => {
    //setMaxQty(maxQty - values.quantity);
    //values.revisedDate = values.deliveryDate;
    // setPrItems(oldDeli=>[...oldDeli,values])
    // setPrItems((state) => {
    //   console.log({...state})
    //   return state
    // });
  //   values.material ={}
  //   values.material.materialName =  disabledValues.materialName
  //   values.material.uom = disabledValues.uom
  //  // values.materialRequestPRId = Math.random()
    props.onPrItemsUpdate(values, "add");

    //  {prItems ? setPrItems([...prItems,values])};
  };

  const handleChange= (action, values, rowData)=> {

    if(action == "unitpriceQty"){
      rowData.unitPrice =values

    }else if(action == "qty" && !isNaN(values) && values.trim() !== '' && Number(values)>0){
     rowData.reqQty =values

  // setPrItems((prItems) =>
  // prItems.map((prItem) =>
  //        prItem.keyId === values.keyId ? values : prItem
  //      ));
      }else{
        AlertHandler("Please enter valid number", "danger");
      }
}

const deleteSelected = (action,newValue,values) => () => {
  console.log({action,newValue,values})
//   setDefValues(item)
if(action=="delete"){
   setPrItems(prItems.filter(function( obj ) {
     return obj.keyId !== values.keyId;
}))
// setMaxQty(maxQty+values.quantity)
props.onPrItemsUpdate(values, "deleted");
}
 }
 const handleEdit = (action,newValue,values) => {
    //   console.log({...item})
    //   setDefValues(item)
    if(action=="delete"){
        setPrItems(prItems.filter(function( obj ) {
          return obj.keyId !== values.keyId;
     }))
    // setMaxQty(maxQty+values.quantity)
    props.onPrItemsUpdate(values, "deleted");

    }else if(action==="update"){
      values.reqQty = newValue
      values.verifiedQty = newValue
      values.materialQty = newValue
      values.approvedQty = newValue
      // values.verifiedQty = newValue
    //  values.totalCost = Number(newValue) * Number(values.unitPrice)
    values.totalCost = (parseFloat(newValue) * parseFloat(values.unitPrice)).toFixed(2);
  
      setPrItems((prItems) =>
     prItems.map((prItem) =>
            prItem.keyId === values.keyId ? values : prItem
          )
        );
  
        props.onPrItemsUpdate(values, "update");
    }else if(action == "unitPriceUpdate"){
      if(newValue == "0"){
        AlertHandler("Unit Price Should Greater than", "danger");
      }else{
      values.unitPrice = newValue
      values.requestPrice = newValue
      values.verifiedPrice = newValue
  
      values.totalCost = (parseFloat(values.reqQty) * parseFloat(newValue)).toFixed(2);
  
      setPrItems((prItems) =>
     prItems.map((prItem) =>
            prItem.keyId === values.keyId ? values : prItem
     ));
  
     props.onPrItemsUpdate(values, "update");
    }
    }
  };
  const loadUomDeatils = async(materialId)=>{
    console.log(materialId);
    const material= await post(api + "/material/getById", {
      materialId: materialId,
    });
    if (response.ok) {
      setDisabledValues(disabledValues=>({...material}));
    } else {
      setDisabledValues("Not Available");
    }
    //setProds([...prods,...loadedprods])
  }

  const filterFields = [
    "specification",
  ];


  const resetDisabled = ()=>{
    setDisabledValues({"materialName":"","uom":"","lastPurchasePrice":0,"uomDetails":{"uomName":""}});
   
}

  return (
    <div >
      <ItemsForm
        saveprItems={saveprItems}
        resetDisabled = {resetDisabled}
        defaultValues={defValues}
        maxQty={maxQty}
        materials={props.materials}
        materialChange = {loadUomDeatils}
        uom ={disabledValues.uomDetails}
        loadUom={props.uom}
        costCenter={props.costCenter}
        data={props.data}
        department={props.department}
     //   prType={props.prType}
      ></ItemsForm>
            <div style={{padding:".5rem .5rem"}}>
      <Table
        data={props.data}
        cols={PurchaseItemsTable(handleEdit,deleteSelected, "", [6, 5], handleChange,props?.setIsRowEditing)}
        filterFields={filterFields}
     styles={styles} ></Table>
    </div>
    </div>
  );
}

export default PurchaseItems;
