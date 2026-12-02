import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import Popupcard from "../../../UI/cards/Popupcard";

const rowWiseFields = 3;

function StockInwardForm(props) {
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
   // heading: "GRN Entry",
    fields: [
      {
        title: "Inward Date",
        type: "date",
        name: "inwardDate",
        contains: "date",
        validationProps: "Inward Date is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },
      {
        title: "Po/Jo Number",
        type: "text",
        name: "poNumber",
        contains: "text",
        validationProps: "Po No is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      }, 
      {
        title: "Invoice No",
        type: "text",
        name: "invoiceNo",
        contains: "text",
        validationProps: "Invoice No is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },     
      {
        title: "Invoice Value",
        type: "text",
        name: "invoiceValue",
        contains: "text",
        validationProps: "Invoice Value No is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },{
        title: "Vechicle No",
        type: "text",
        name: "vechicleNo",
        contains: "text",
        validationProps: "Vechicle No is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },
     {
        title: "Supplier Name",
        type: "text",
        name: "supplierName",
        contains: "disabled",
         inpprops: {
          format: "dd/mm/yyyy",
        },
      },{
        title: "Remarks",
        type: "textarea",
        name: "remarks",
        contains: "textarea",
        validationProps: "Remarks is required",
        inpprops: {
          md: 4,
        },
      },{
        type: "hidden",
        name: "gateEntryNo",
        contains: "hidden",
        value:"",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },
    ],
  };
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  
    // Firstname validation
    if ((watchValues[0] !="undefined")&&(watchValues[0]!="")) {
        console.log(watchValues[0]);
        setMaxQty(watchValues[0]);
      }
  }
  return (
    <Popupcard
    title="GRN Entry"

>
    <CreateForm
      template={template}
      rowwise={rowWiseFields}
      watchFields={[]}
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


