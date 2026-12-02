import React, { useState, useEffect, useCallback } from 'react';
import {SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes, Row, Button} from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 4;







function MaterialMasterForm(props) {
  
  const template = {
    fields: [
      {
        title: "Material Name",
        type: "text",
        name: "materialName",
        contains: "text",
        inpprops: {
          minlength: 2,
          maxlength: 80,
        },
      },
      {
        title: "Material Code",
        type: "text",
        name: "materialCode",
        contains: "text",
        inpprops: {
          minlength: 3,
          maxlength: 80,
        },
      },
      {
        title: 'Material Desc',
        type: 'textarea',
        name: 'materialDescription',
        contains:"textarea",
        inpprops:{
          maxlength:256,
          md:3
        }
      },
      {
        title: "Supplier Part No",
        type: "text",
        name: "supplierPartNo",
        contains: "text",
        inpprops: {
         // minlength: 2,
          maxlength: 80,
        },
      },
      {
        title: "Internal Part No",
        type: "text",
        name: "internalPartNo",
        contains: "text",
        inpprops: {
        //  minlength: 2,
          maxlength: 80,
        },
      },
      {
        title: "Material Category",
        type: "select",
        name: "category",
        contains: "Select",
        options:props.category,
        /* options: [
          { value: "Select", label: "Select" },
          { value: "Consumables", label: "Consumables" },
          { value: "Raw_Materials", label: "Raw Materials" },
          { value: "Quality", label: "Quality" },
          { value: "Child_Part", label: "Child Part" },
          { value: "Hr", label: "Hr" },
          { value: "Packing", label: "Packing" },
          { value: "NPD", label: "NPD" },
          { value: "ToolRoom", label: "ToolRoom" },
          { value: "Maintainence", label: "Maintainence" },
          { value: "Print_And_Stationery", label: "Print And Stationery" },
          { value: "Sand_Casting", label: "SandCasting" },
          { value: "Stores", label: "Stores" },
          { value: "Mr", label: "Mr" },
          { value: "IT", label: "IT" },
          { value: "Machine_Shop", label: "Machine Shop" },
          { value: "Tool_Crib", label: "Tool Crib" },
          { value: "NDT", label: "NDT" },
       
        ], */
      },
      {
        title: "Minimum Stock",
        type: "number",
        name: "minimumStock",
        contains: "number",
        inpprops: {
        },
      },
      {
        title: "Uom",
        type: "select",
        name: "uom",
        contains: "Select",
        options:props.uom,
        /* options: [
          { value: "Select", label: "Select" },
          { value: "Ltr", label: "Ltr" },
          { value: "Kgs", label: "Kgs" },
          { value: "Meter", label: "Meter" },
          { value: "c-mtr", label: "c-mtr" },
          { value: "Nos", label: "Nos" },
          { value: "Set", label: "Set" },
          { value: "sq-ft", label: "sq-ft" },
          { value: "sq-mtr", label: "sq-mtr" },
          { value: "month", label: "month" },
          { value: "load", label: "load" },
          { value: "rmt", label: "rmt" },
          { value: "lab", label: "lab" },
          { value: "unit", label: "unit" },
          { value: "days", label: "days" },
          { value: "hours", label: "hours" },
          { value: "ltr", label: "ltr" },
          { value: "trip", label: "trip" },
          { value: "year", label: "year" },
          { value: "Gallon Kit", label: "Gallon Kit" },
          { value: "Quart Kit", label: "Quart Kit" },
          { value: "roll", label: "roll" },
          { value: "Rem", label: "Rem" },
          { value: "Barell", label: "Barell" },
          { value: "Pack", label: "Pack" },
        ], */
      },
      {
        title: "Unit Price",
        type: "text",
        name: "lastPurchasePrice",
        contains: "text",
        inpprops: {
        },
      },{
        title: "HSN Code",
        type: "text",
        name: "hsnCode",
        contains: "text",
        inpprops: {
        //  minlength: 3,
          maxlength: 80,
        },
      }, {
        title: "Gst %",
        type: "select",
        name: "gst",
        contains: "Select",
/*         options: [
          { value: 0, label: "Select" },
          { value: 1, label: "0" },
          { value: 5, label: "5" },
          { value: 12, label: "12" },
          { value: 18, label: "18" },
          { value: 28, label: "28" },
        ], */
        options:props.gstPercentage,
      }, {
        title: "Approval Required",
        type: "select",
        name: "approvalRequored",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Yes", label: "Yes" },
          { value: "No", label: "No" },
        ],
      },
      {
        title: "Is Active",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Yes", label: "Yes" },
          { value: "No", label: "No" },
        ],
      },
      {
        type: "hidden",
        name: "materialId",
        contains: "text"
      },
      
    ],
  };
  async function onSubmit(values) {
    props.customerSave({...values});
  }

  return (
    <>
     <Popupcard
    title="New Materials"

> 
    <CreateForm
      template={template}
      rowwise={rowWiseFields}
      validate={validate}
      onSubmit={onSubmit}
      onCancel={props.onCancel}
      buttonName="Submit"
      defaultValues={props.selectedItem}
    
    ></CreateForm>
        </Popupcard>
    </>
  );
}

export default MaterialMasterForm;



function validate(watchValues, errorMethods) {
  let { errors, setError, clearErrors } = errorMethods;

  // Firstname validation
  if (watchValues["firstname"] === "Admin") {
    if (!errors["firstname"]) {
      setError("firstname", {
        type: "manual",
        message: "You cannot use this first name",
      });
    }
  } else {
    if (errors["firstname"] && errors["firstname"]["type"] === "manual") {
      clearErrors("firstname");
    }
  }
}
