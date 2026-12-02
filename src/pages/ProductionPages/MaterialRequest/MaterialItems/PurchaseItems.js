import React, { useEffect, useState } from "react";
import {
  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard,PopupSimpleCard
  } from '../../../../Components/CommonImports/CommonImports'
import ItemsForm from "./ItemsForm";
import PurchaseItemsTable from "./PurchaseItemsTable";


function PurchaseItems(props) {
  const dataintial = props.data ? props.data : [];
  const [prItems, setPrItems] = useState(dataintial);
  const [disabledValues,setDisabledValues]=useState({"materialName":"","uom":"","lastPurchasePrice":0});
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
    values.material.uom = disabledValues.uom
   // values.materialRequestPRId = Math.random()
    props.onPrItemsUpdate(values, "add");

    //  {prItems ? setPrItems([...prItems,values])};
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
   values.approvedQty = newValue
   values.totalCost = Number(newValue) * Number(values.material.lastPurchasePrice)
   setPrItems((prItems) =>
  prItems.map((prItem) =>
         prItem.keyId === values.keyId ? values : prItem
       )
     );
  props.onPrItemsUpdate(values, "update");
 }
 };
  const loadUomDeatils = async(materialId)=>{
    console.log(materialId);
    const material= await post(api + "/material/getById", {
      materialId: materialId,
    });
    if (response.ok) {
      console.log(material)
      setDisabledValues(disabledValues=>({...material}));
    } else {
      setDisabledValues("Not Available");
    }
    //setProds([...prods,...loadedprods])
  }
  const filterFields = [
    "material.materialName",
  ];

  return (
    <div style={{padding:'0rem 1.5rem'}}>
      <ItemsForm
      matcategory={props.matcategory}
      callOnce = {props.callOnce}
        saveprItems={props.onPrItemsUpdate}
        defaultValues={defValues}
        maxQty={maxQty}
        materials={materials}
        loadedMaterial = {disabledValues}
        loadMaterials = {loadUomDeatils}
        loadCatMaterials={loadCatMaterials}
        uom ={disabledValues.uom}
        unitPrice = {disabledValues.lastPurchasePrice}
      ></ItemsForm>
      <Table
      rows={10}
        data={props.data}
        cols={PurchaseItemsTable(handleEdit,deleteSelected,"", [6, 5])}
        filterFields={filterFields}
      ></Table>
    </div>
  );
}

export default PurchaseItems;
