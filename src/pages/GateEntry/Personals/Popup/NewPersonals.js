import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];

function NewPersonals(props) {

const {selctType} = props;
console.log("select",selctType)
   
    const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.id ? props.selectedItem : {});
    const [selectedType, setSelectedType] = useState("");
    const [Purpose,setPurpose]=useState("");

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
            title: "Person Name",
            type: "text",
            name: "personName",
            contains: "text",
            inpprops: {
             
          } ,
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
            title: "Company",
            type: "text",
            name: "companyName",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "Address",
            type: "text",
            name: "address",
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
            title: "Emp Name",
            type: "text",
            name: "employeeName",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "Vehicle Number",
            type: "text",
            name: "vechileNo",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "Purpose",
            type: "text",
            name: "purpose",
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
        props.saveDetails({...values});
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Personals"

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

export default NewPersonals;


