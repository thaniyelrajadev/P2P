import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm
} from '../../../../Components/CommonImports/CommonImports'

const rowWiseFields = 1;
function BudgetAmountStatus(props) {
    
    const template = {
        fields: [
            {
                title: "Status",
                type: "select",
                name: "status",
                contains: "select",
                options: [{value:"Created",label:"Created"},{value:"Closed",label:"Closed"}],
                validationProps:"Budget Status is Required"
            },
        ],
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    function onSubmit(values) {
        props.saveDetails({ ...values });
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Budget Status"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props?.selectedItem}
                    buttonName="Save"
                ></CreateForm>
            </Popupcard>
        </div>
    );
}

export default BudgetAmountStatus;


