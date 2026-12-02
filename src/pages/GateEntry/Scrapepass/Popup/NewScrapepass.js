import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'

const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];

function NewScrape(props) {

const {selctType} = props;
console.log("select",selctType)
    const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.scrapPassid ? props.selectedItem : {});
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
          title: "Pass Date ",
          type: "date",
          name: "passDate",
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
          title: "Vendor Name",
          type: "text",
          name: "vendorName",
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
            title: "Pick Up Date",
            type: "date",
            name: "pickUpDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
          },
          },
          {
            title: "Description",
            type: "text",
            name: "description",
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
                title="Scrape Pass"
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

export default NewScrape;


