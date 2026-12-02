import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'

const rowWiseFields = 4;
const rowcolumns = [2, 2, 3, 3, 3];
function DispathslipForm(props) {

const {selctType} = props;
console.log("select",selctType)
    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.id ? props.selectedItem : {});
    const [selectedType, setSelectedType] = useState("");
    const [Purpose,setPurpose]=useState("");



    const template = {
      fields: [
        {
          title: "Unit",
          type: "select",
          name: "unit",
          contains: "select",
        options:[
          {value: "",label:"select"},
              {value:"PM 1",label:"PM 1"},
              {value:"PM 2",label:"PM 2"},
              {value:"PM 3",label:"PM 3"},
              {value:"PM 4",label:"PM 4"},
              {value:"PM 5",label:"PM 5"},
        ]
         
        },
        {
            title: "Pass Date ",
            type: "date",
            name: "passDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
          }
            ,
          },
          
        {
            title: "Vehicel Number",
            type: "text",
            name: "vehicelnumber",
            contains: "text",
            inpprops: {
             
            },
           
          },
        {
          title: "Transport",
          type: "text",
          name: "transport",
          contains: "text",
          inpprops: {
           
          },
         
        },
        {
            title: "Driver Name",
            type: "text",
            name: "drivername",
            contains: "text",
            inpprops: {
             
            },
          },  
          {
            title: "Mobile ",
            type: "text",
            name: "mobile",
            contains: "text",
            inpprops: {
             
            },
           
          },
          {
            title: "Pick Up Date",
            type: "text",
            name: "pickupdate",
            contains: "text",
            inpprops: {
             
            },
           
          },
          {
            title: "Customer Name",
            type: "text",
            name: "customername",
            contains: "text",
            inpprops: {
             
            },
           
          },
          {
            title: "Destination",
            type: "text",
            name: "destination",
            contains: "text",
            inpprops: {
             
            },
           
          },
          {
            title: "Invoice No",
            type: "text",
            name: "invoiceno",
            contains: "text",
            inpprops: {
             
            },
           
          },
          {
            title: "DC No",
            type: "text",
            name: "dcno",
            contains: "text",
            inpprops: {
             
            },
           
          },
          {
            title: "Weight Bridge Number",
            type: "text",
            name: "weightbridgenumber",
            contains: "text",
            inpprops: {
             
            },
           
          },
          {
            title: "Full Weight(kgs)",
            type: "text",
            name: "Full Weight",
            contains: "text",
            inpprops: {
             
            },
           
          },
          {
            title: "Empty Weight",
            type: "text",
            name: "Full Weight",
            contains: "text",
            inpprops: {
             
            },
           
          },
          {
            title: "Remarks",
            type: "text",
            name: "Remarks",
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
                title="Dispatch Slip"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   watchFields={["purpose"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName="Save"

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default DispathslipForm;


