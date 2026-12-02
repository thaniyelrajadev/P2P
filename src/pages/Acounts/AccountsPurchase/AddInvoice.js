import React, { useState, useEffect, useCallback } from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';
import PopupSimpleCard from "../../../UI/cards/PopupSimpleCard";
import Table from "../../../Components/tables/Table";
import InvoiceTable from "./Table/InvoiceTable";
const rowWiseFields = 4;

function AddInvoice(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data, setData]=useState([
    {
      "invoiceFromDate": "2024-04-01",
      "supplierName": "Supplier A",
      "invoiceAmountGross": 1000,
      "cgst": 50,
      "sgst": 50,
      "igst": 0,
      "totalInvoicedAmount": 1100,
      "tdsSlab": "10%",
      "payableAmount": 990,
      "category": "Expense Category 1",
      "remarks": "Lorem ipsum"
    },
    {
      "invoiceFromDate": "2024-04-02",
      "supplierName": "Supplier A",
      "invoiceAmountGross": 1500,
      "cgst": 75,
      "sgst": 75,
      "igst": 0,
      "totalInvoicedAmount": 1650,
      "tdsSlab": "15%",
      "payableAmount": 1485,
      "category": "Expense Category 2",
      "remarks": "Sed do eiusmod"
    }
  ]
  )
  const [formData, setFormData] = useState({
    CGST: "",
    SGST: "",
    
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    
    // If the field being changed is CGST, update SGST as well
    if (name === "CGST") {
      setFormData((prevData) => ({
        ...prevData,
        SGST: value,
        
      }));
    }
  };

 
  
  const [defaultValues,setDefaultValues] = useState({})
  
    
  const template = {
    
    fields: [
      
      {
        title: "Invoice Date From",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },
     
      {
        title: "Supplier name",
          type: "text",
          name: "invocieamountgross",
          contains: "text",
         inpprops:{},
        
        },
    
      {
        title: "Invocie Amount Gross",
        type: "text",
        name: "invocieamountgross",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "CGST",
        type: "text",
        name: "CGST",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "SGST",
        type: "text",
        name: "SGST",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "IGST",
        type: "text",
        name: "IGST",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "Total Invoiced Amount",
        type: "text",
        name: "totalinvoicedamount",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "TDS Slab",
        type: "select",
        name: "suppliername",
        contains: "Select",
        options: [
            { value: "", label: "^0.0%" },
            { value: "", label: "10%" }, 
            { value: "", label: "1%" }, 
            { value: "", label: "2%" }, 
                          ],
      },
      {
        title: "TDS Amount",
        type: "text",
        name: "invocieamountgross",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "Payable Amount", //invoice amount - tds amount
        type: "text",
        name: "invocieamountgross",
        contains: "text",
       inpprops:{},
      
      },
      {
        title: "Expenses Category",
        type: "select",
        name: "suppliername",
        contains: "Select",
        options: [
            { value: "", label: "Select" },
            { value: "", label: "Catergory 1" },
            { value: "", label: "Catergory 1" },
            
                          ],
      },
      {
        title: "Remarks",
        type: "text",
        name: "Remarks",
        contains: "text",
       inpprops:{},
      
      },



    ],
  };



  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log("values", watchValues[0])


  

  }
 

  function onSubmit(values) {
    props.saveDetails(values);
    
    
    
   
  }

  

  
  return (<>
<Popupcard
  title={props.poNo ? `Add Invoice - ${props.poNo}` : "Add Invoice"}
>


          <CreateForm
            template={template}
            rowwise={rowWiseFields}
            validate={validate}
           
            onSubmit={onSubmit}
            
            onCancel={props.onCancel}
            formData={formData}
            onChange={handleChange}
           
            buttonName="Save"

          ></CreateForm>
          <PopupSimpleCard>

          <Table cols={InvoiceTable()} 
          data={data}   striped
                  rows={10} />
          </PopupSimpleCard>
</Popupcard>
        
</>
    
  );
}

export default AddInvoice;
