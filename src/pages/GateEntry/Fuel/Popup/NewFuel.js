import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];

function Newfuel(props) {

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
          } ,
          },
          {
            title: "Type",
            type: "select",
            name: "fuelTypeId",
            contains: "select",
           options:props.type,
          },
          {
            title: "Vehicle Number",
            type: "text",
            name: "vechicleNo",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "Driver Name",
            type: "select",
            name: "driverId",
            contains: "select",
            options:props.drivers
          },
          {
            title: "Quantity",
            type: "text",
            name: "qty",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "Amount",
            type: "text",
            name: "amount",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "KM Readings",
            type: "text",
            name: "kmReadings",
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
                title="Fuel"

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

export default Newfuel;


