import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import PurchaseItems from "./PurchaseItems/PurchaseItems";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import Popupcard from "../../../UI/cards/Popupcard";

const rowWiseFields = 3;

function MaterialRequestForm(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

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
    values.deliveries = deliveries;
    props.saveFunction(values);
    console.log(values);
    //props.saveFunction(values);
  }

  const template = {
  //  heading: "Damaged Goods Form",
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
        title: "Material",
        type: "select",
        name: "materialId",
        validationProps: "Please select Shift",
        contains: "Select",
        options: props.materials,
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
      }, {
        title: "Type of Damage",
        type: "select",
        name: "damageType",
        validationProps: "Please select Shift",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "DisCard", label: "DisCard" },
          { value: "Scrap", label: "Scrap" },
          { value: "Serviceable", label: "Serviceable" }
        ],
      },
      {
        title: "Reason For Damage",
        type: "textarea",
        name: "remarks",
        contains: "textarea",
        validationProps: "Internal Part No is required",
        inpprops: {
          md: 4,
        },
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
  return (
    <Popupcard
    title="Damaged Goods Form"

> 
    <CreateForm
      template={template}
      rowwise={rowWiseFields}
      watchFields={["quantity"]}
      validate={validate}
      onSubmit={onSubmit}
      onCancel={props.onCancel}
      buttonName="Submit"
      defaultValues={props.selectedItem}
    ></CreateForm>
    </Popupcard>
  );
}

export default MaterialRequestForm;


