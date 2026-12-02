import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];

function NewOfficevehicle(props) {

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
          name: "unitId",
          contains: "select",
        options:props.units
        },
        {
            title: "Date",
            type: "date",
            name: "passDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
          },
          },
          {
            title: "Vechicle Type",
            type: "select",
            name: "passTypeId",
            contains: "select",
          options:props.offVecType 
          },
          ...(Purpose === "6"|| selctType==="6"
        ?[ {
          title: "Vehicle Number",
          type: "select",
          name: "vechicleId",
          contains: "select",
        options:props.vechicles
        },
        {
          title: "Driver Name",
          type: "select",
          name: "driverId",
          contains: "select",
          options:props.drivers
        },
        {
          title: "To Location",
          type: "text",
          name: "destination",
          contains: "text",
          inpprops: {
          },
        },
        {
          title: "KM Reading Start",
          type: "text",
          name: "kmStart",
          contains: "text",
          inpprops: {
          },
        },
        {
          title: "KM Reading Ending",
          type: "text",
          name: "kmEnd",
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
        {
          title: "Type",
          type: "select",
          name: "tripId",
          contains: "select",
          options:props.returnType
        },
        {
          title: "Available Fuel",
          type: "text",
          name: "availableFuel",
          contains: "text",
          inpprops: {
          },
        },
        
      ]
      :[]),


      ...(Purpose === "7"|| selctType==="7"
      ?[ {
        title: "Vehicle Number",
        type: "text",
        name: "vechicleId",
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
        title: "Driver Number",
        type: "text",
        name: "driverName",
        contains: "text",
        inpprops: {
        },
      },
      
    ]
    :[]),


    ...(Purpose === "8"|| selctType==="8"
    ?[ 
      {
        title: "Vehicle Number",
        type: "select",
        name: "vehicleId",
        contains: "select",
      options:props.vechicles
      },

    {
      title: "Driver Name",
      type: "text",
      name: "driverName",
      contains: "text",
      inpprops: {
      },
    },
    {
      title: "Driver Number",
      type: "text",
      name: "mobileNo",
      contains: "text",
      inpprops: {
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
                title="Office Vehicel"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   watchFields={["passTypeId"]}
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

export default NewOfficevehicle;


