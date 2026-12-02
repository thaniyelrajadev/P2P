import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm,
    PopupSimpleCard
} from '../../../../Components/CommonImports/CommonImports'
import BudgetDepartmentTable from '../Table/BudgetDepartmentTable';


const rowWiseFields = 2;

function BudgetDepartment(props) {

    const { get, post, cache, response, loading, error } = useFetch({});
    const [data, setData] = useState([])
    const [defaultValues, setDefaultValues] = useState({})

    useEffect(() => {
        loadInitialData()
    }, []);

    const loadInitialData = useCallback(async () => {
        const initialData = await post(api + `/budgetDepartmentMapping/getAllBudgetDepartmentMapping/${props?.selectedItem?.budgetId}`, { "id": Math.random() })
        if (response.ok)
            setData(initialData)
    }, [])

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
        fields: [
            {
                title: "Department Name",
                type: "select",
                name: "departmentId",
                contains: "select",
                options: props?.department,
                validationProps: "Department is Required"
            },
            {
                title: "Display Order",
                type: "text",
                name: "displayOrder",
                contains: "text",
                inpprops: {
                },
            },
        ],
    };

    const showFormHandler = (item, action) => () => {
        if (action == "Edit")
            setDefaultValues(item)
    }

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
        values.budgetId = props?.selectedItem?.budgetId
        const obj = await post(api + `/budgetDepartmentMapping/create`, values)
        if (response.ok) {
            if (values?.budgetDepartmentMappingId) {
                const updatedData = data.map(p => p.budgetDepartmentMappingId == obj.budgetDepartmentMappingId ? obj : p)
                setData(updatedData)
                AlertHandler("Edited Successfully", "success")
            } else {
                setData([...data, obj])
                AlertHandler("Saved Successfully", "success")
            }
        }
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Add Department"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName={defaultValues?.budgetDepartmentMappingId ? "Save":"Add"}

                ></CreateForm>

                <PopupSimpleCard>
                    <Table cols={BudgetDepartmentTable(showFormHandler)}
                        data={data} striped
                        rows={10} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default BudgetDepartment;


