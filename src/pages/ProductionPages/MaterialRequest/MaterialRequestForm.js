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
import PurchaseItems from "./MaterialItems/PurchaseItems";

const rowWiseFields = 3;

function PurchaseRequestForm(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [unit, setUnit] = useState([{ value: '', label: 'Select' }]);
  
     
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
      const [storeOptions, setStoreOptions] = useState([ { value: "", label: "Select" }]);
    const authCtx = useContext(AuthContext);
    let userId =authCtx.userId;
    console.log(userId);
  const [maxQty,setMaxQty] = useState(props.selectedItem ? props.selectedItem.quantity : 1);
  const [prevWatchValues, setPrevWatchValues] = useState([]);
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

    const machineNames = localStorage.getItem('machineName');
    const depart = localStorage.getItem('departmentIds');
    const departmentArray = depart.split(',')
    const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
        value: machine,
        label: machine,
    })) : [];
    
    setUnit([{ value: '', label: 'Select' }, ...machineNamesArray]);
     
    console.log("departmentArray",departmentArray)
    const loadedmaterials = await get(api + "/material/loadOptions");
    const loadedcusts = await post(api+"/department/loadSpecificDepartments", {"departmentIds":departmentArray});
    const loadCat =await get(api + "/materialCategory/loadOptions")
    console.log(" 1 depart =====>", depart)
    console.log(" 2 departmentArray =====>", departmentArray)
    console.log(" 3 =====>", loadedmaterials)
    console.log(" 4 =====>", loadedcusts)
    console.log(" 5 =====>", loadCat)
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
    console.log("values",values);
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
      title: "Req Date",
      type: "date",
      name: "requestDate",
      contains: "date",
      validationProps: "Internal Part No is required",
      inpprops: {
        format: "dd/mm/yyyy",
      },
    },
    {
      title: 'Purpose',
      type: 'textarea',
      name: 'purpose',
      contains:"textarea",
      inpprops:{
        maxlength:128,
        md:4
      },
       },{
        title: 'Total Value',
        type: "disabled",
        name: 'totalValue',
        contains:"text",
        value : totalValue,
        inpprops:{
          maxlength:128,
          md:4
        },
         },{
          title: "Depatment",
          type: "select",
          name: "departmentId",
          validationProps: "Please select Department",
          contains: "Select",
          options: departments,
        },{
          title: 'Unit',
          type: 'select',
          name: 'unitName',
          contains: 'Select',
          options: unit
        },{
          title: 'Store',
          type: 'select',
          name: 'storeId',
          contains: 'Select',
          options: storeOptions,
        },
       {
        type: "hidden",
        name: 'status',
        contains:"hidden",
        value:"Requested"
        
         },
         {
         type: "hidden",
          name: 'userId',
          contains:"hidden",
          value:localStorage.userId,
           },{
             type: "hidden",
            name: "requestNo",
            contains: "hidden",
            value:defaultValues.requestNo,
            inpprops: {
              
            },
          }],
  };
  
 
   console.log(template)
  /* function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  
    // Firstname validation
    if (watchValues[0] > 0) {
        console.log(watchValues[0]);
        setMaxQty(watchValues[0]);
      }
  } */

  const validateValues = async (unit) => {

    if(unit){

      const loadOptions = await post(api + "/storesMaster/loadOptions", [unit]);
      if (loadOptions) {
    
        setStoreOptions([ { value: "", label: "Select" },...loadOptions])
       
      }

    }
  }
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
      validateValues(watchValues[0]);
      setPrevWatchValues([...watchValues]);
    }
  }

  return (
    <Popupcard
    title="Stores Request Entry"

>
    <CreateForm
      template={template}
      rowwise={rowWiseFields}
      watchFields={["unitName"]}
      onSubmit={onSubmit}
      validate={validate}
      onCancel={props.onCancel}
      buttonName=""
      defaultValues={defaultValues}
      btButtons={<><PurchaseItems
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

export default PurchaseRequestForm;


