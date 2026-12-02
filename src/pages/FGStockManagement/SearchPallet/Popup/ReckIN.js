import React, { useState, useEffect, useCallback } from 'react';
import {

  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 2;
const rowcolumns = [2, 2, 3, 3, 3];

function ReckIN(props) {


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
          title: "Location",
          type: "select",
          name: "location",
          contains: "select",
        options:[
          {value: "",label:"select"},
              {value:"Location 1",label:"Location 1"},
              {value:"Location 2",label:"Location 2"},
              {value:"Location 3",label:"Location 3"},
              {value:"Location 4",label:"Location 4"},
              
        ]
        },
        {
            title: "Reck Number",
            type: "select",
            name: "recknumber",
            contains: "select",
          options:[
            {value: "",label:"select"},
                {value:"R1_A",label:"R1_A"},
                {value:"R2_B",label:"R2_B"},
                {value:"R3_C",label:"R3_C"},
                {value:"R4_D",label:"R4_D"},
                
          ]
          },
        {
            title: "Updated By",
            type: "disabled",
            name: "updatedby",
            val: defaultValues.updatedby || 'praveen',
            contains: "text",
            inpprops: {
              format: "dd/mm/yy",
            },
          }, 
          {
            title: "Updated Date ",
            type: "disabled",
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
                title="Reck IN"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   watchFields={["purpose"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={{
                      'updatedby':'praveen',
                                'updateddate':'29-05-2024',
                    }}
                    buttonName="Save"
                ></CreateForm>
            </Popupcard>
        </div>
    );
}

export default ReckIN;


