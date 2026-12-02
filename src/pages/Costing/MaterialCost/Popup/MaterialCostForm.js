import React, { useState, useEffect, useCallback } from 'react';
import {

  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];

function MaterialCostForm(props) {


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
              name: "unit",
              contains: "select",
            options:[
              {value: "",label:"select"},
                  {value:"PM 1",label:"PM 1"},
                  {value:"PM 2",label:"PM 2"},
                  {value:"PM 3",label:"PM 3"},
                  {value:"PM 4",label:"PM 4"},
                  {value:"PM 5",label:"PM 5"},
            ], },   
            {
              title: "Production Date",
              type: "date",
              name: "productionDate",
              contains: "date",
              inpprops: {
                  format: "dd/mm/yy",
              },},
              {
                title: "Material Name",
                type: "text",
                name: "materialname",
                contains: "text",
                inpprops: {
                    
                },},
                {
                  title: "Quantity Price",
                  type: "text",
                  name: "quantityprize",
                  contains: "text",
                  inpprops: {
                    
                  },},
                  {
                    title: "Unit Price",
                    type: "text",
                    name: "unitprice",
                    contains: "text",
                    inpprops: {
                       
                    },},
                    {
                      title: "Total Price",
                      type: "text",
                      name: "totalprice",
                      contains: "text",
                      inpprops: {
                         
                      },}, 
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
                title="Material Cost Form"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   watchFields={["purpose"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props.selectedItem}
                    buttonName="Add"
                ></CreateForm>
            </Popupcard>
        </div>
    );
}

export default MaterialCostForm;


