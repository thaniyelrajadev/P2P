import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm
} from '../../../../Components/CommonImports/CommonImports'
import BulkUploadForBudgetAmount from './BulkUploadForBudgetAmount';

function NewBudgetAmount(props) {

    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [budgetName, setBudgetName] = useState([{ value: "", label: "Select" }])
    const rowWiseFields = props?.selectedItem?.budgetAmountId ? 1 : 2;
    const { get, post, cache, response, loading, error } = useFetch({});

    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
        state.alertProps.showAlert,
        state.alertProps.alertMessage,
        state.alertProps.alertVariant,
    ]);

    const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
        state.modalProps.showModal,
        state.modalProps.selectedForm,
        state.modalProps.selectedData,
        state.modalProps.modalWidth,
        state.modalProps.modalLeft,
    ]);

    const dispatch = useDispatch();
    const AlertHandler = (alertContent, alertType) => {
        dispatch(
            alertActions.showAlertHandler({
                showAlert: !showAlert,
                alertMessage: alertContent,
                alertVariant: alertType,
            })
        );
    };

    const template = {
        fields: props?.selectedItem?.budgetAmountId ? [
            {
                // legend: "Add Budget Amount",
                title: "Amount",
                type: "text",
                name: "budgetAmount",
                contains: "text",
                inpprops: {
                    // min:props?.selectedItem?.utilized
                    min:(props?.selectedItem?.budgetAmount + props?.selectedItem?.carryForward ) >= props?.selectedItem?.utilized  ? 1 : props?.selectedItem?.utilized
                },
                validationProps: "Amount is Required"
            },
        ] : [
            {
                // legend: "Add Budget Amount",
                title: "Unit",
                type: "select",
                name: "unit",
                contains: "select",
                options: props?.units,
                validationProps: "Unit is Required"
            },
            {
                // legend: "Add Budget Amount",
                title: "Budget Name",
                type: "select",
                name: "budgetId",
                contains: "select",
                options: budgetName,
                validationProps: "Budget Name is Required"
            },
           
            // {
            //     // legend: "Add Budget Amount",
            //     title: "Financial Year (choose 1st April of the year)",
            //     type: "date",
            //     name: "financialYear",
            //     contains: "date",
            //     inpprops: {
            //     },
            //      validationProps: "Financial Year is Required"
            // },
            {
                title: "Financial Year",
                type: "select",
                name: "financialYear",
                contains: "select",
                options: generateFinancialYears()
            },
            {
                // legend: "Add Budget Amount",
                title: "Month",
                type: "select",
                name: "budgetMonth",
                contains: "select",
                options: [
                    { value: "APRIL", label: "APRIL" },
                    { value: "MAY", label: "MAY" },
                    { value: "JUNE", label: "JUNE" },
                    { value: "JULY", label: "JULY" },
                    { value: "AUGUST", label: "AUGUST" },
                    { value: "SEPTEMBER", label: "SEPTEMBER" },
                    { value: "OCTOBER", label: "OCTOBER" },
                    { value: "NOVEMBER", label: "NOVEMBER" },
                    { value: "DECEMBER", label: "DECEMBER" },
                    { value: "JANUARY", label: "JANUARY" },
                    { value: "FEBRUARY", label: "FEBRUARY" },
                    { value: "MARCH", label: "MARCH" },
                ],
            },
            {
                // legend: "Add Budget Amount",
                title: "Amount",
                type: "text",
                name: "budgetAmount",
                contains: "text",
                inpprops: {
                    min:1
                },
                 validationProps:"Budget Amount is Required",
            },],
    };


    function generateFinancialYears() {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth() + 1;
        const startYear = (month >= 4) ? year : year - 1;
        const previous = `${String(startYear - 1).slice(-2)}/${String(startYear).slice(-2)}`;
        const current = `${String(startYear).slice(-2)}/${String(startYear + 1).slice(-2)}`;
        const next = `${String(startYear + 1).slice(-2)}/${String(startYear + 2).slice(-2)}`;
        return [{ value: "", label: "Select" },{ value: previous, label: previous }, { value: current, label: current }, { value: next, label: next }];
    }

       const ValidateValues = async(units) =>{
           if (units) {
              const unit = units
               const budgetMasters = await post(api + `/budgetMaster/getAllBudgetsByUnit/${unit}`, { "id": Math.random() })
               if (response.ok) {
                   const mappedData = budgetMasters.filter(p => p.isActive == "Yes").map(({ budgetId, budgetName }) => ({
                       value: budgetId,
                       label: budgetName
                   }))
                   setBudgetName([{value:"",label:"Select"}, ...mappedData])
               }
           }
       }
   
       function validate(watchValues, errorMethods) {
           let { errors, setError, clearErrors } = errorMethods;
           if (
               watchValues.some(
                   (value, index) =>
                       value !== prevWatchValues[index] &&
                       value !== "" &&
                       value !== undefined
               )
           ) {
               ValidateValues(watchValues[0]);
               setPrevWatchValues([...watchValues]);
           }
       }

    function onSubmit(values) {
        props.saveDetails({ ...values });
    }

    function onSubmit1(values) {
        props.saveAllDetails({ ...values });
    }

    const showFormHandler = (item, action) => () => {
        if (action == "upload") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: "28%",
                    modalLeft: "39%",
                    selectedForm: (
                        <BulkUploadForBudgetAmount
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            saveDetails={onSubmit1}
                        />
                    ),
                    showModal: true,
                })
            );
        }
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Budget Amount"
            >
                {!props?.selectedItem?.budgetAmountId ? <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    watchFields={["unit"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props?.selectedItem}
                    buttonName=""
                    btButtons={
                        <Row className="col-12 d-flex justify-content-end">
                            <Button type="submit" name="Save" variant="primary" className={classes.btn}>
                                Save
                            </Button>
                            <Button onClick={showFormHandler("", "upload")} name="excel" variant="secondary" className={classes.btn}>
                                Excel Upload
                            </Button>
                            <Button onClick={props?.onCancel} variant="danger" className={classes.btn}>
                                Cancel
                            </Button>
                        </Row>
                    }
                /> :
                    <CreateForm
                        template={template}
                        rowwise={rowWiseFields}
                        validate={validate}
                        onSubmit={onSubmit}
                        onCancel={props.onCancel}
                        defaultValues={props?.selectedItem}
                        buttonName="Save" />}
            </Popupcard>
        </div>
    );
}

export default NewBudgetAmount;


