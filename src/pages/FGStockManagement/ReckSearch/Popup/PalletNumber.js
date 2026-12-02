import React, { useState, useEffect, useCallback } from 'react';
import {

  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];

function PalletNumber(props) {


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
            title: "Grade",
            type: "disabled",
            name: "grade",
            contains: "disabled",
            inpprops: {
              
            },
          }, 
          {
            title: "Type",
            type: "disabled",
            name: "type",
            contains: "text",
            inpprops: {
              
            },
          }, 
          {
            title: "GSM",
            type: "disabled",
            name: "gsm",
            contains: "text",
            inpprops: {
              
            },
          }, 
          {
            title: "Qty",
            type: "disabled",
            name: "qty",
            contains: "disabled",
            inpprops: {
              
            },
          }, 
          {
            title: "T.Weight",
            type: "disabled",
            name: "tweight",
            contains: "disabled",
            inpprops: {
              
            },
          }, 
          {
            title: "Actual Weight",
            type: "disabled",
            name: "actualweight",
            contains: "disabled",
            inpprops: {
              
            },
          }, 
          {
            title: "Order Number",
            type: "select",
            name: "ordernumber",
            contains: "select",
          options:[
            {value: "",label:"select"},
                {value:"689",label:"689"},
                {value:"346",label:"346"},
                {value:"908",label:"908"},
                {value:"789",label:"789"},
               
          ]
          },
          
        {
            title: "Updated By",
            type: "text",
            name: "updatedby",
            contains: "text",
            inpprops: {
              format: "dd/mm/yy",
            },
          }, 
          {
            title: "Updated Date ",
            type: "date",
            name: "updateddate",
            contains: "text",
            inpprops: {
              format: "dd/mm/yy",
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
                title="Pallet Number-P1"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   watchFields={["purpose"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={{"qty":"praveen",
                                     "grade":"Nano Regular",
                                    "gsm":"945",
                                  "tweight":"94",
                                "actualweight":'455',
                                'updatedby':'praveen',
                                'updateddate':'29-05-2024',
                                'type':'Good Stock',
                                    }}
                    buttonName="Check Out"
                ></CreateForm>
            </Popupcard>
        </div>
    );
}

export default PalletNumber;


