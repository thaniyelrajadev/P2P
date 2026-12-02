  import React, { useState, useEffect, useCallback } from 'react';
  import {

    SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
    } from '../../../../Components/CommonImports/CommonImports'
  import Popupcard from '../../../../UI/cards/Popupcard';


  
  const rowWiseFields = 2;
  const rowcolumns = [2, 2, 3, 3, 3];
  
  function NewWorkPermit(props) {

    const {selctType} = props;
console.log("select",selctType) 
    const [defaultValues,setDefaultValues] = useState(props.selectedItem ? props.selectedItem : {})
    const [selectedType, setSelectedType] = useState("");
    const [Purpose,setPurpose]=useState("");

      const template = {
        fields: [
          {
            title: "Unit",
            type: "select",
            name: "unit",
            contains: "select",
          options:props.units
          },
          {
            title: "Entry Date",
            type: "text",
            name: "entryDate",
            contains: "text",
            inpprops: {
            },
          },
          {
              title: "Start Date ",
              type: "date",
              name: "validFrom",
              contains: "date",
              inpprops: {
                format: "dd/mm/yy",
            },
            },  {
              title: "End Date ",
              type: "date",
              name: "validTo",
              contains: "date",
              inpprops: {
                format: "dd/mm/yy",
            },
            },
            {
              title: "Type",
              type: "select",
              name: "type",
              contains: "select",
            options:props.type 
            },
            {
              title: "Vendor Name",
              type: "text",
              name: "vendorName",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "Contact Number",
              type: "text",
              name: "contactNo",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "Email Id",
              type: "text",
              name: "emailId",
              contains: "text",
              inpprops: {
              },
            }, {
              title: "Department",
              type: "text",
              name: "department",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "Nature Of Work",
              type: "text",
              name: "natureOfWork",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "Location Of Work",
              type: "text",
              name: "locationOfWork",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "Number of Person",
              type: "text",
              name: "noOfPersons",
              contains: "text",
              inpprops: {
              },
            },
           
            {
              title: "Primary Contact Name",
              type: "text",
              name: "contactPerson",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "Mobile",
              type: "text",
              name: "mobile",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "Number Of Vehicle",
              type: "text",
              name: "vehicles",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "Vehicle Number",
              type: "text",
              name: "vehicleNumber",
              contains: "text",
              inpprops: {
              },
            },
        ],
      };
    
      function validate(watchValues, errorMethods) {
          let { errors, setError, clearErrors } = errorMethods;
      }
      
      async function onSubmit(values) {
          props.customerSave({...values});
        }
      
      return (
          <div className={classes.container}>
              <Popupcard
                  title="Work Permit"
              >
                  <CreateForm
                      template={template}
                      rowwise={rowWiseFields}
                  
                    watchFields={["mode"]}
                      validate={validate}
                      onSubmit={onSubmit}
                      onCancel={props.onCancel}
                      defaultValues={props.selectedItem}
                      buttonName="Save"
                  ></CreateForm>
              </Popupcard>
          </div>
      );
  }

  export default NewWorkPermit;


