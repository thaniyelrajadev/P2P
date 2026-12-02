import React, { useState, useEffect, useCallback } from 'react';
import {

  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 4;
const rowcolumns = [2, 2, 3, 3, 3];

function NewDispatch(props) {


const {selctType} = props;
console.log("select",selctType)   
    const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.id ? props.selectedItem : {});
    const [selectedType, setSelectedType] = useState("");
    const [Purpose,setPurpose]=useState("");

    const [fullWeight, setFullWeight] = useState(defaultValues.fullweight || 0);
  const [emptyWeight, setEmptyWeight] = useState(defaultValues.emptyweight || 0);
  const [actualWeight, setActualWeight] = useState(fullWeight - emptyWeight);
  

  useEffect(() => {
    setActualWeight(fullWeight - emptyWeight);
  }, [fullWeight, emptyWeight]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "fullweight") {
      setFullWeight(Number(value));
    } else if (name === "emptyweight") {
      setEmptyWeight(Number(value));
    }
  };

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
            title: "Entry Date ",
            type: "date",
            name: "entryDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
            },
          }, 
        {
            title: "Vehicel Number",
            type: "text",
            name: "vechileNo",
            contains: "text",
            inpprops: {
            }, 
          },
        {
          title: "Transport",
          type: "text",
          name: "transportName",
          contains: "text",
          inpprops: {
          },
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
            title: "Mobile ",
            type: "text",
            name: "mobileNo",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "Dispatch Date",
            type: "date",
            name: "dispatchDate",
            contains: "date",
            inpprops: {
            },
          },
          {
            title: "Customer Name",
            type: "text",
            name: "customerName",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "Destination",
            type: "text",
            name: "destination",
            contains: "text",
            inpprops:{
            },
          },
          {
            title: "Invoice No",
            type: "text",
            name: "invoiceNo",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "Invoice Weight(Quantity)",
            type: "text",
            name: "invoiceWgt",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "DC No",
            type: "text",
            name: "dcNo",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "Weight Bridge Number",
            type: "text",
            name: "wgtBridgeNo",
            contains: "text",
            inpprops: {

            },
          },
          {
            title: "Full Weight(kgs)",
            type: "text",
            name: "fullWgt",
            contains: "text",
            inpprops: {

    
            },
          },
          {
            title: "Empty Weight",
            type: "text",
            name: "emptyWgt",
            contains: "text",
            inpprops: {
           
            },
          },
          {
            //fullweight-empty weight
            title: "Actual Weight(Received Quantity)",
            type: "text",
            name: "actualWgt",
            contains: "text",
            inpprops: {
           
            },
          },


          {
            title: "Remarks",
            type: "text",
            name: "remarks",
            contains: "text",
            inpprops: {
            },
          }, 
          {
            //invoice weight-actualweight
            title: "Devation ",
            type: "text",
            name: "devation",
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
                title="Dispath Pass"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   watchFields={["purpose"]}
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

export default NewDispatch;


