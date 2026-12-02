import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
    } from '../../../../Components/CommonImports/CommonImports'

const rowWiseFields = 1;
const rowcolumns = [2, 2, 3, 3, 3];

function Returndatefrom(props) {

const {selctType} = props;
console.log("select",selctType)
    const [defaultValues, setDefaultValues] = useState(props.selectedItem);
    const [selectedType, setSelectedType] = useState("");
    const [Purpose,setPurpose]=useState("");

    const template = {
      fields: [
        {
          title: "Return Date",
          type: "date",
          name: "returnTime",
          contains: "date",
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
                title="Return Date"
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

export default Returndatefrom;


