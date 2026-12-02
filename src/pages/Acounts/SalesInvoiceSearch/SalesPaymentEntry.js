import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm"
import api, { downloadLink } from "../../../Api";
import useFetch, { Provider } from "use-http";
import Popupcard from "../../../UI/cards/Popupcard";
import SalesPaymentTable from "./Table/SalesPaymentTable";
import SimpleCard from "../../../UI/cards/SimpleCard";
import Table from "../../../Components/tables/Table";
import { dataone } from "../Invoice/Table/dataone";
import PopupSimpleCard from "../../../UI/cards/PopupSimpleCard";

const rowWiseFields = 4;

function SalesPaymentEntry(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });

  const [data, setData] = useState(dataone);
  
  const [defaultValues,setDefaultValues] = useState({})
  const actions = ["print"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "print") {}}



  const template = {
    fields: [
       
      {
        title: "Voucher Date",
        type: "date",
        name: "voucherDate",
        contains: "date",
        inpprops: {
            format: "dd/mm/yy",
                  },
      },
      {
        title: "Voucher No",
        type: "text",
        name: "voucherNo",
        contains: "text",
        inpprops: {},
        
      },
      {
        title: "Invoice No",
        type: "text",
        name: "invoiceNo",
        contains: "text",
        inpprops: {},
        
      },
      {
        title: "Invoice Amount Total",
        type: "text",
        name: "invoiceAmountTotal",
        contains: "text",
        inpprops: {},
        
      },
      {
        title: "Tds Amount",
        type: "text",
        name: "tdsAmount",
        contains: "text",
        inpprops: {},
        
      },
      {
        title: "Balance To Pay",
        type: "text",
        name: "balanceToPay",
        contains: "text",
        inpprops: {},
        
      },
      {
        title: "Available Advance",
        type: "text",
        name: "availableAdvance",
        contains: "text",
        inpprops: {},
        
      },
      {
        title: "Deduct from Advance",
        type: "select",
        name: "deductFromAdvance",
       contains: "Select",
        options: [
          { value: "No", label: "No" },
            { value: "Yes", label: "Yes" },
           
                                     ],
        
      },
      {
        title: "Current Payment",
        type: "text",
        name: "currentPayment",
        contains: "text",
        inpprops: {},
        
      },
      {
        title: "New Balance To Pay",
        type: "text",
        name: "newBalanceToPay",
        contains: "text",
        inpprops: {},
        
      },
      {
        title: "Advance Balance",
        type: "text",
        name: "advanceBalance",
        contains: "text",
        inpprops: {},
        
      },
      {
        title: "Expense Type",
        type: "text",
        name: "expenseType",
        contains: "text",
        inpprops: {},
        
      },
      {
        title: "Reference",
        type: "text",
        name: "reference",
        contains: "text",
        inpprops: {},
        
      },
      {
        title: "Narration",
        type: "text",
        name: "narration",
        contains: "text",
        inpprops: {},
        
      },
    ],
  };
  


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log("values", watchValues[0])


  

  }
 

  function onSubmit(values) {
    console.log(values)
    setData([values,...data])
    
    
    
   
  }

  
  useEffect(() => {
    
    console.log("propselece",{...props.selectedItem})
  }, []);
  
  return (
    <Popupcard
    title="Payment Entry">
          <CreateForm
            template={template}
            rowwise={rowWiseFields}
            validate={validate}
           
            onSubmit={onSubmit}
            
            onCancel={props.onCancel}
            
           
            buttonName="Save"

          ></CreateForm>
         
  <PopupSimpleCard>
  <Table cols={SalesPaymentTable(showFormHandler, actions)} 
data={data}  striped
     rows={10} />
</PopupSimpleCard>

      </Popupcard>
  );
}

export default SalesPaymentEntry;
