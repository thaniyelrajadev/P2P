import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'



const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];

function NewRGP(props) {

const {selctType} = props;
console.log("select",selctType)
  
    const [selectedType, setSelectedType] = useState("");
    const [Purpose,setPurpose]=useState("");
    const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.id ? props.selectedItem : {});
    
   
  



    const template = {
      fields: [
        {
          title: "Unit",
          type: "select",
          name: "unitId",
          contains: "select",
        options:props.units
        },
        {
            title: "Date",
            type: "date",
            name: "entryDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
          },
          },
          {
            title: "Type ",
            type: "select",
            name: "typeId",
            contains: "select",
           options:props.type,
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
              title: "Vendor Contact Person",
              type: "text",
              name: "vendorContactPerson",
              contains: "text",
              inpprops: {
              },
            },    
            {
              title: "Mobile ",
              type: "text",
              name: "mobileNo",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "Vendor Email ",
              type: "text",
              name: "vedorEmail",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "Department",
              type: "text",
              name: "department",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "Employee",
              type: "text",
              name: "employee",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "EMP Mobile ",
              type: "text",
              name: "empMobile",
              contains: "text",
              inpprops: {
              },
            },
            {
              title: "EMP Email",
              type: "text",
              name: "empEmail",
              contains: "text",
              inpprops: {
              },
            },              
              ...(Purpose === "RGP"|| selctType==="RGP"
              ?[{
                title:'Return Date',
                type:"date",
                name:"returnDate",
                contains:'date',
                inpprops:{
                },
              },
            ]
            :[]),
      ],
    };
  
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
         
        if (watchValues[0] != ""  && watchValues[0] != Purpose) {
          setPurpose(watchValues[0]);
                 }
    }
   
    async function onSubmit(values) {
        props.saveDetails({...values});
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="RGP/NRGP"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   watchFields={["typeId"]}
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

export default NewRGP;


