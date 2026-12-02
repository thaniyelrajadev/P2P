import React, { useState, useEffect, useCallback } from 'react';
import {
    Popupcard,PopupSimpleCard,Table,CreateForm,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes
  } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 2;

function WorkPersonForm(props) {


    
   const[data,setData]=useState([])
    


    const template = {
        fields: [
                 {
                title: "All Person Name",
                type: "textarea",
                name: "allpersonname",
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

export default WorkPersonForm;


