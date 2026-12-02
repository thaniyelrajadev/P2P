import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm
} from '../../../../Components/CommonImports/CommonImports'

const rowWiseFields = 1;
function BulkUploadForBudgetAmount(props) {
    
    const template = {
        fields: [
            {
                title: "Financial Year",
                type: "select",
                name: "financialYear",
                contains: "select",
                options: generateFinancialYears(),
                validationProps:"Financial Year is Requird"
            },
            {
                title: "File",
                type: "Document",
                name: "file",
                contains: "Document",
                inpprops: {
                },
                validationProps: "File is Required"
            },
        ],
    };


    function generateFinancialYears() {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth() + 1;
        const startYear = (month >= 4) ? year : year - 1;
        const current = `${String(startYear).slice(-2)}/${String(startYear + 1).slice(-2)}`;
        const next = `${String(startYear + 1).slice(-2)}/${String(startYear + 2).slice(-2)}`;
        return [{ value: "", label: "Select" },{ value: current, label: current }, { value: next, label: next }];
    }


    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    function onSubmit(values) {
       values.random=Math.random();
        props.saveDetails({ ...values });
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Bulk Upload"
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

export default BulkUploadForBudgetAmount;


