import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  AuthContext,
  Button,
  CreateForm,
  Popupcard,
  Row,
  api,
  classes,
  useFetch
} from '../../../Components/CommonImports/CommonImports';
import StockItem from "./StockItem";


const rowWiseFields = 3;

function StockTransferForm(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [defaultValues,setDefaultValues]= useState(props.selectedItem.storesRequestId ?  props.selectedItem : {requestNo:props.reqNo,requestDate:new Date().toISOString().split('T')[0]}  )
  const [materialCat,setMaterialCat] = useState(props?.matcategory ? [{ value: "", label: "Select" },...props?.matcategory] :[{ value: "", label: "Select" }] ) 
  let [prItems, setprItems] = useState(props.selectedItem.storesRequestId ?
     props.selectedItem.storesRequestItems.map(a => {return {...a,keyId:Math.floor(Math.random() * 10000)
      ,totalCost:Number(a.material.lastPurchasePrice)*Number(a.reqQty)}}) 
     : []
     )
     const [totalValue,setTotalValue] = useState(props.selectedItem.storesRequestId ? 
      props.selectedItem.storesRequestItems.reduce((acc,reqItem)=>acc+Number(reqItem.totalCost) ,0)
      : 0)
    const authCtx = useContext(AuthContext);
    let userId =authCtx.userId;
    console.log(userId);
  const [maxQty,setMaxQty] = useState(props.selectedItem ? props.selectedItem.quantity : 1);
  const addprItemsHandler = (values,action) => {
    if(action==="add"){
      setprItems(oldItems=>[values,...oldItems])
      setTotalValue(Number(prItems.reduce((acc, obj) => acc + Number(obj.totalCost), 0) + Number(values.totalCost)).toFixed(2));
      console.log(Number(prItems.reduce((acc, obj) => acc + Number(obj.totalCost), 0)),values.totalCost)
    }else if(action==="update"){
      
      setprItems((prItems) =>
   prItems.map((prItem) =>
          prItem.keyId === values.keyId ? values : prItem
        )
      );
      setTotalValue(prItems.reduce((acc, obj) => acc + Number(obj.totalCost), 0));
    }
    else if(action==="deleted"){
      console.log({...values})
      setprItems(prItems.filter(function( obj ) {
             return obj.keyId !== values.keyId;
         }))
         setTotalValue(Number(prItems.reduce((acc, obj) => acc + Number(obj.totalCost), 0) - Number(values.totalCost)).toFixed(2));
     
    }
  };

  const [materials, setMaterials] = useState([{ value: "", label: "Select" }]);
  const [departments,setDepartments] = useState([]);

  const loadInitialOptions1 = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedmaterials = await get(api + "/material/loadOptions");
    const loadedcusts = await post(api+"/department/loadSpecificDepartments", {"departmentIds":localStorage.departments.split(",")});
    const loadCat =await get(api + "/materialCategory/loadOptions")
    if(response.ok){
    setMaterials([...materials, ...loadedmaterials]);
    setDepartments([...loadedcusts])
    !props?.matcategory && setMaterialCat([...materialCat,...loadCat ])

    }
    // console.log({...props.selectedItem})
  }, [get, response]);

  useEffect(() => {
    loadInitialOptions1();
  }, []); // componentDidMount

  function onSubmit(values) {
    values.storesRequestItems = prItems;
    //values.userId = userId;
    console.log(values);
    props.saveFunction(values);
    //props.saveFunction(values);
  }

  const [fields,setFields]=useState([
 ])

       

  const template = {
   // heading: "Stores Request Entry",
    fields: [   {
      title: "Transfer Date",
      type: "date",
      name: "transferDate",
      contains: "date",
    //  validationProps: "Internal Part No is required",
      inpprops: {
        format: "dd/mm/yyyy",
      },
    },{
        title: 'Type',
        type: 'select',
        name: 'stockType',
        contains: 'Select',
        options: [
            { value: '', label: 'Select' },
          { value: 'Type 1', label: 'Type 1' },
          { value: 'Type 2', label: 'Type 2' }
         
        ]
      },{
        title: 'Unit',
        type: 'select',
        name: 'unit',
        contains: 'Select',
        options: [
            { value: '', label: 'Select' },
          { value: 'PM 1', label: 'PM 1' },
          { value: 'PM 2', label: 'PM 2' }
         
        ]
      },{
        title: 'Store',
        type: 'select',
        name: 'store',
        contains: 'Select',
        options: [
            { value: '', label: 'Select' },
          { value: 'Store 1', label: 'Store 1' },
          { value: 'Store 2', label: 'Store 2' }
         
        ]
      },
    {
      title: 'remarks',
      type: 'textarea',
      name: 'purpose',
      contains:"textarea",
      inpprops:{
        maxlength:128,
        md:4
      },
       },{
             type: "hidden",
            name: "transferId",
            contains: "hidden",
            inpprops: {
              
            },
          }],
  };
  
 
   console.log(template)
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  
    // Firstname validation
    if (watchValues[0] > 0) {
        console.log(watchValues[0]);
        setMaxQty(watchValues[0]);
      }
  }
  return (
    <Popupcard
    title="Stock Transfer"

>
    <CreateForm
      template={template}
      rowwise={rowWiseFields}
      onSubmit={onSubmit}
      validate={validate}
      onCancel={props.onCancel}
      buttonName=""
      defaultValues={defaultValues}
      btButtons={<><StockItem
        matcategory={materialCat}
        materials={materials}
        data={prItems}
        onPrItemsUpdate={addprItemsHandler}
        maxQty = {maxQty}
      />{prItems.length >0 && <Row className="col-12 d-flex justify-content-end">
      <Button type="submit" name="save" variant="primary" className={classes.btnEx}>
        Submit
      </Button>
      <Button variant="danger" name="clear"  type="button" onClick = {props.onCancel} className={classes.btnEx}>
        Cancel
      </Button>
    </Row>
}</>}
    ></CreateForm>
     </Popupcard>
  );
}

export default StockTransferForm;



