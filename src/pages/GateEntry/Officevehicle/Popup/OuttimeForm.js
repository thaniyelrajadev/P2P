import React, { useState, useEffect, useCallback } from 'react';
import {

    SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
    } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 2;
const rowcolumns = [2, 2, 3, 3, 3];


function OuttimeForm(props) {

const {selctType} = props;
console.log("select",selctType)
    
    const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.id ? props.selectedItem : {});
    const [selectedType, setSelectedType] = useState("");
   
   
    const template = {
      fields: [
        {
          title: "End Km",
          type: "text",
          name: "endkm",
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
                title="End KM"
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

export default OuttimeForm;


