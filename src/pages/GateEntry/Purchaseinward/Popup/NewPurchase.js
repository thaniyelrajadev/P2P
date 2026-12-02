import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 4;
const rowcolumns = [2, 2, 3, 3, 3];

function NewPurchase(props) {

const {selctType} = props;
console.log("select",selctType)
    const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.gateEntryid ? props.selectedItem : {});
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
          title: "Date ",
          type: "date",
          name: "entryDate",
          contains: "date",
          inpprops: {
            format: "dd/mm/yy",
        },
        },
        {
          title: "Type",
          type: "select",
          name: "purchaseTypeId",
          contains: "select",
        options:props.type
        },
        {
          title: "Mode",
          type: "select",
          name: "modeId",
          contains: "select",
        options:props.mode, 
        },
        ...(Purpose == 3|| selctType==3
        ?[{
          
            title: "Vehicel Number",
            type: "text",
            name: "vechileNo",
            contains: "text",
            inpprops: {
            },
          },
          {
            title: "Transport Name",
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
              title: "Po Number",
              type: "text",
              name: "poNo",
              contains: "text",
              inpprops: {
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
              title: "Empty Wight",
              type: "text",
              name: "emptyWgt",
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
        
      ]
      :[]),

      ...(Purpose == 4|| selctType==4
      ?[{
        
          title: "Courier Reference Number",
          type: "text",
          name: "courierRefNo",
          contains: "text",
          inpprops: {
            className: 'disabled-field',
          },
        },
       
        {
          title: "Transport Name",
          type: "text",
          name: "transportName",
          contains: "text",
          inpprops: {
          },
        },
          
          
          {
            title: "Po Number",
            type: "text",
            name: "poNo",
            contains: "text",
            inpprops: {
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
            title: "Empty Wight",
            type: "text",
            name: "emptyWgt",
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
    ]
    :[]),

    ...(Purpose == 5|| selctType==5
    ?[{
      
        title: "Person Name",
        type: "text",
        name: "personName",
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
          
        title: "Vehicel Number",
        type: "text",
        name: "vechileNo",
        contains: "text",
        inpprops: {
        },
      },
      {
        title: "Transport Name",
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
          title: "Po Number",
          type: "text",
          name: "poNo",
          contains: "text",
          inpprops: {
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
          title: "Empty Wight",
          type: "text",
          name: "emptyWgt",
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
                title="Purchase Inward"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   watchFields={["modeId"]}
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

export default NewPurchase;


