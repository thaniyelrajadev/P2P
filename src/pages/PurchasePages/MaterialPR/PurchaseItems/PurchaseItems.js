import React, { useState, useEffect, useCallback ,useContext} from "react";
import ItemsForm from "./ItemsForm";
import Table from "../../../../Components/tables/Table";
import { deliveryData } from "./DeliveryData";
import PurchaseItemsTable from "./PurchaseItemsTable";
import api from "../../../../Api";
import useFetch, { Provider } from "use-http";
import { alertActions } from "../../../../store/alert-slice";
import { useSelector, useDispatch } from "react-redux";

function PurchaseItems(props) {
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
  const dataintial = props.data ? props.data : [];
  const [prItems, setPrItems] = useState(dataintial);
  const [disabledValues,setDisabledValues]=useState({"materialName":"","uom":"","lastPurchasePrice":0,"uomDetails":{"uomName":""}});
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [materials,setMaterials] = useState([{ value: "", label: "Select" }])
  const [defValues, setDefValues] = useState({});
  const [maxQty, setMaxQty] = useState(
    prItems.length > 0
      ? props.maxQty -
          prItems
            .map((item) => item.quantity)
            .reduce((prev, next) => prev + next)
      : props.maxQty
  );

  //useEffect(()=>{saveprItems()},[])
  const saveprItems = (values) => {
    //setMaxQty(maxQty - values.quantity);
    //values.revisedDate = values.deliveryDate;
    // setPrItems(oldDeli=>[...oldDeli,values])
    // setPrItems((state) => {
    //   console.log({...state})
    //   return state
    // });
    values.material ={}
    values.material.materialName =  disabledValues.materialName
    values.material.lastPurchasePrice =  disabledValues.lastPurchasePrice
    values.material.uomDetails = disabledValues.uomDetails
    values.uom = disabledValues.uom
   // values.materialRequestPRId = Math.random()
   //setMaterials([{ value: "", label: "Select" }])
    props.onPrItemsUpdate(values, "add");

    //  {prItems ? setPrItems([...prItems,values])};
  };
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
       console.log({action,newValue,values})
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
  }
//   }else if(action == "unitPriceUpdate"){
//     // if(newValue == "0"){
//     //   AlertHandler("Unit Price Should Greater than 0", "danger");
//     // }else{

//     const enteredPrice = Number(newValue);
//   const lastPurchasePrice = Number(values?.material?.lastPurchasePrice || 0);

//   if (isNaN(enteredPrice) || enteredPrice <= 0) {
//     AlertHandler("Unit Price must be greater than 0", "danger");
//     return;
//   }

//   if (lastPurchasePrice > 0 && enteredPrice < lastPurchasePrice) {
//     AlertHandler(
//       `Unit Price cannot be less than Last Purchase Price (${lastPurchasePrice})`,
//       "danger"
//     );
//     return;
//   }

//     // values.unitPrice = newValue
//     // values.requestPrice = newValue
//     // values.verifiedPrice = newValue
//     values.unitPrice = enteredPrice;
// values.requestPrice = enteredPrice;
// values.verifiedPrice = enteredPrice;

//     values.totalCost = (parseFloat(values.reqQty) * parseFloat(newValue)).toFixed(2);

//     setPrItems((prItems) =>
//    prItems.map((prItem) =>
//           prItem.keyId === values.keyId ? values : prItem
//    ));

//    props.onPrItemsUpdate(values, "update");
  
//   }
else if (action === "unitPriceUpdate") {
  const enteredPrice = Number(newValue);
  const lastPurchasePrice = Number(values?.material?.lastPurchasePrice || 0);

  if (isNaN(enteredPrice) || enteredPrice <= 0) {
    AlertHandler("Unit Price must be greater than 0", "danger");
    
    props?.resetEditValues(values)
    return;
  }

  if (lastPurchasePrice > 0 && enteredPrice < lastPurchasePrice) {
    AlertHandler(
      `Unit Price cannot be less than Last Purchase Price (${lastPurchasePrice})`,
      "danger"
    );
    props?.resetEditValues(values)
    return;
  }

  setPrItems(prev =>
    prev.map(item =>
      item.keyId === values.keyId
        ? {
            ...item,
            unitPrice: enteredPrice,
            requestPrice: enteredPrice,
            verifiedPrice: enteredPrice,
            totalCost: (
              Number(item.reqQty) * enteredPrice
            ).toFixed(2),
            editingUnitPrice: undefined
          }
        : item
    )
  );

  props.onPrItemsUpdate(
    {
      ...values,
      unitPrice: enteredPrice,
      requestPrice: enteredPrice,
      verifiedPrice: enteredPrice,
      totalCost: (
        Number(values.reqQty) * enteredPrice
      ).toFixed(2)
    },
    "update"
  );
}

  };
  const loadCatMaterials = async (category) => {
    // console.log(materialId);
     const material = await post(api + "/material/loadOptionsByCategory", {
       category: category,
     });
     if (response.ok) {
       setMaterials([{ value: "", label: "Select" },...material])
     } 
     };
  const loadUomDeatils = async(materialId)=>{
    console.log(materialId);
    if(materialId=="" || materialId == null){
      return 
    }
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

  const handleChange= (action, values, rowData)=> {

    if(action == "unitpriceQty"){
      rowData.unitPrice =values

    }else if(action == "qty" && !isNaN(values) && values.trim() !== '' && Number(values)>0){
     rowData.reqQty =values

  // setPrItems((prItems) =>
  // prItems.map((prItem) =>
  //        prItem.keyId === values.keyId ? values : prItem
  //      ));
      }else if (action === "unitPriceTyping") {
      
        
        props?.updateitemTyping(values,rowData)
      }
      else{
        AlertHandler("Please enter valid number", "danger");
      }
}
 
  const filterFields = [
    "material.materialName",
  ];

   const resetDisabled = ()=>{
     setDisabledValues({"materialName":"","uom":"","lastPurchasePrice":0,"uomDetails":{"uomName":""}});
     setMaterials([{ value: "", label: "Select" }])
     //  props.onPrItemsUpdate(values)
 }


 /* const loadInitialmaterial = useCallback(async () => {
  // const { ok } = response // BAD, DO NOT DO THIS
  const loadedmaterials = await get(api + "/material/loadOptions");
  
  if(response.ok){

  setMaterials([...materials, ...loadedmaterials]);
  
  }
}, [get, response]);

useEffect(() => {
  loadInitialmaterial();
  
}, []); */
  return (
    <div style={{padding: '0'}}>
      <ItemsForm
      loadedMaterial = {disabledValues}
        saveprItems={props.onPrItemsUpdate}
        resetDisabled = {resetDisabled}
        defaultValues={defValues}
        maxQty={maxQty}
        // materials={materials}
        materials={props.materials}
        unitPrice = {disabledValues.lastPurchasePrice}
        loadMaterials = {loadUomDeatils}
        uom ={disabledValues.uomDetails}
        loadCatMaterials={loadCatMaterials}
        matcategory={props.matcategory}
        costCenter={props.costCenter}
        data={props.data}
        department={props.department}
      ></ItemsForm>
       <div style={{padding:".5rem .5rem"}}>
      <Table
        data={props.data}
        cols={PurchaseItemsTable(handleEdit,deleteSelected,"", [6, 5],handleChange, props?.setIsRowEditing)}
        rows={10}
        filterFields={filterFields}
      ></Table>
      </div>
    </div>
  );
}

export default PurchaseItems;
