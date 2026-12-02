import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm,
    PopupSimpleCard
} from '../../../../Components/CommonImports/CommonImports'
import BudgetUserTable from '../Table/BudgetUserTable';



const rowWiseFields = 2;

function AddUser(props) {

    const { get, post, cache, response, loading, error } = useFetch({});
    const [data, setData] = useState([])
    const [defaultValues, setDefaultValues] = useState({})

    useEffect(() => {
        loadInitialData()
    }, []);

    const loadInitialData = useCallback(async () => {
        const initialData = await post(api + `/budgetUserMapping/getBudetUsersByBudgetId/${props?.selectedItem?.budgetId}`, { "id": Math.random() })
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
                title: "User Name",
                type: "select",
                name: "userId",
                contains: "select",
                options: props?.users,
                validationProps: "User Name is Required"
            },
        ],
    };

    const handleDelete = async (values) => {
            const deleteFile = await post(api+ "/budgetUserMapping/delete", values)
            if (response.ok) {
              const deleteRecord = data.filter(item => item.budgetUserMappingId !== values.budgetUserMappingId);
              setData(deleteRecord);
                AlertHandler("Budget User Deleted Successfully","success")
              }else{
              dispatch(modalActions.hideModalHandler())
              AlertHandler("Budget User Details Failed To Delete","danger")
            }   
        }

    const showFormHandler = (item, action) => () => {
        if (action == "Delete")
            handleDelete(item)
    }

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
        values.budgetId = props?.selectedItem?.budgetId
        const obj = await post(api + `/budgetUserMapping/create`, values)
        if (response.ok) {
                setData([...data, obj])
                AlertHandler("Saved Successfully", "success")
        }
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Add Users"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    // defaultValues={defaultValues}
                    buttonName="Save"

                ></CreateForm>

                <PopupSimpleCard>
                    <Table cols={BudgetUserTable(showFormHandler)}
                        data={data} striped
                        rows={10} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default AddUser;


