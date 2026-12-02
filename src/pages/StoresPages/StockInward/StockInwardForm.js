import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import Popupcard from "../../../UI/cards/Popupcard";

const rowWiseFields = 3;

function StockInwardForm(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

  const [materials,setMaterials] = useState(props.materials)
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

  const [prods, setProds] = useState([{ value: "", label: "Select" }]);

  const loadInitialOptions1 = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedprods = await get(api + "/product/loadOptions");
    setProds([...prods, ...loadedprods]);
    // console.log({...props.selectedItem})
  }, [get, response]);

  useEffect(() => {
    loadInitialOptions1();
  }, []); // componentDidMount

  function onSubmit(values) {
   // values.deliveries = deliveries;
    props.saveFunction(values);
    console.log(values);
    //props.saveFunction(values);
  }

  const template = {
   // heading: "Stock Inward Entry",
    fields: [
      {
        title: "Inward Date",
        type: "date",
        name: "inwardDate",
        contains: "date",
        validationProps: "Internal Part No is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },
      {
        title: "Material Category",
        type: "select",
        name: "category",
        contains: "select",
        inpprops: {
          format: "dd/mm/yyyy",
        },
        options:[ { value: "", label: "Select" },
        { value: "Raw_Materials", label: "Raw Materials" },
        { value: "Consumables", label: "Consumables" },
        { value: "Packing", label: "Packing" },
        { value: "Stores", label: "Stores" },
        { value: "Machine_Tool_Shop", label: "Machine Tool Shop" },
        { value: "NPD", label: "NPD" },
        { value: "ToolRoom", label: "ToolRoom" },
        { value: "Maintainence", label: "Maintainence" },
        { value: "Others", label: "Others" }]
      },
      {
        title: "Material",
        type: "autocomplete",
        name: "materialId",
        validationProps: "Please select material",
        contains: "autocomplete",
        options:materials,
      },{
        title: "Inward Type",
        type: "select",
        name: "inwardType",
        contains: "select",
        options:[ { value: "", label: "Select" },
        { value: "Internal_Movement", label: "Internal Stock Movement" },
        { value: "Customer_Returns", label: "Customer Returns" },
        { value: "Bill_Entry", label: "Bill Entry" },
        { value: "Return_Reject", label: "Return Reject" },
        { value: "Return", label: "Return" }]
      },{
        title: "From Department",
        type: "select",
        name: "inwardDepartment",
        contains: "select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Foundry", label: "Foundry" },
          { value: "Machine_Shop", label: "Machine_Shop" },
          { value: "Quality", label: "Quality" },
          { value: "Stores", label: "Stores" },
           { value: "Administration", label: "Administration" },
          { value: "HR", label: "HR" },
          { value: "IT", label: "IT" },
          { value: "Maintainence", label: "Maintainence" },
          { value: "OutSource", label: "OutSource" },
          {value: "Packing", label: "Packing" },
          { value: "NPD", label: "NPD" },
          { value: "ToolRoom", label: "ToolRoom" },
        ],
      },
      {
        title: "Quantity",
        type: "text",
        name: "inwardQty",
        contains: "text",
        validationProps: "Internal Part No is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },{
        title: "Unit Price",
        type: "text",
        name: "unitPrice",
        contains: "text",
        validationProps: "Internal Part No is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },
    ],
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

  const [formsValues, setFormValues] = useState("");
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log(watchValues);
    // Firstname validation
    if (watchValues[0] != formsValues) {
      setFormValues(watchValues[0])
      loadCatMaterials(watchValues[0]);
      
      
    }
    
    console.log(formsValues)
  }

  return (
    <Popupcard
    title="Stock Inward Entry"

>
    <CreateForm
      template={template}
      rowwise={rowWiseFields}
      watchFields={["category","quantity"]}
      validate={validate}
      onSubmit={onSubmit}
      onCancel={props.onCancel}
      buttonName="Submit"
      defaultValues={props.selectedItem}
    ></CreateForm>
    </Popupcard>
  );
}

export default StockInwardForm;


