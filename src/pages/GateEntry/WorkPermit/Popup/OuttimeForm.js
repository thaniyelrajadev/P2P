import React, { useState, useEffect, useCallback } from 'react';
import {
    Popupcard,PopupSimpleCard,Table,CreateForm,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes
  } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 2;

function OuttimeForm(props) {

 const {selctType} = props;
 console.log("select",selctType)
    const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.id ? props.selectedItem : {});
    const [selectedType, setSelectedType] = useState("");
    const[data,setData]=useState([])
   


    const template = {
        fields: [
                 {
                title: "Out Head Count",
                type: "textarea",
                name: "outheadcount",
                contains: "textarea",
                validationProps: "Internal Part No is required",
                inpprops: {
                    md: 5
                },
            },
        ],
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    function onSubmit(values) {
        console.log(values);
    }

    return (
        
            <Popupcard
                title="Person Name"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Save"
                ></CreateForm>
            </Popupcard>     
    );
}

export default OuttimeForm;


