import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, SimpleCard, CreateForm, ApprovalForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm
} from '../../../Components/CommonImports/CommonImports'
import AddNewCheckList from './AddNewCheckList';
import OrderCheckListTable from './Table/OrderCheckListTable';

const rowWiseFields = 4;

function OrderCheckList(props) {
    const [checkLists, setCheckLists] = useState([]);

    const { get, post, response, loading, error } = useFetch({ data: [] });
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

    const loadInitialData = useCallback(async () => {
        const initialdata = await post(api + "/orderCheckList/listAll", { "id": Math.random(), "loadTime": Date().toLocaleString() });
        if (response.ok) {
            setCheckLists(initialdata);
        }
    }, [get, response]);

    useEffect(() => {
        loadInitialData();
    }, []);

    const template = {
        fields: [
            {

                title: "Check List Name",
                type: "text",
                name: "checkList",
                contains: "text",
                inpprops: {
                },
            },
            {

                title: "Order Type",
                type: "select",
                name: "orderType",
                contains: "Select",
                options: [{ value: "", label: "Select" }, { value: "Domestic", label: "Domestic" },
                { value: "Export", label: "Export" },],
            },

        ],
    };

    const actions = ["Add", "Edit", "Rejection"];
    const showFormHandler = (item, action) => () => {
        console.log(action);
        if (action === "Add") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '45%',
                    modalLeft: '28%',
                    selectedForm: (
                        <AddNewCheckList
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            ProductSave={saveDetails}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action === "Edit") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '45%',
                    modalLeft: '28%',
                    selectedForm: (
                        <AddNewCheckList
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            ProductSave={saveDetails}
                        />
                    ),
                    showModal: true,
                })
            );
        }
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }


    const saveDetails = async (entry) => {
        //  procMaps
        const gateEntryapi = "/orderCheckList/create";
        const returnObject = await post(api + gateEntryapi, entry);
        if (returnObject) {
            if (entry.id) {
                setCheckLists(
                    checkLists.map((purchase) =>
                        purchase.id == returnObject.id
                            ? returnObject
                            : purchase
                    )
                );
                dispatch(modalActions.hideModalHandler());
                AlertHandler("Check List Saved Successfully", "success");
            } else {
                setCheckLists([returnObject, ...checkLists]);
                dispatch(modalActions.hideModalHandler());
                AlertHandler("Check List Saved Successfully", "success");
            }
        } else {
            dispatch(modalActions.hideModalHandler());
            AlertHandler("Failed to Save the Details", "danger");
        }
    };


    async function onSubmit(values) {
        const obj = await post(api + "/orderCheckList/search", { ...values, rand: Math.random() })
        if (obj.length > 0) {
            setCheckLists(obj)
        } else {
            setCheckLists([])
        }
    }

    return (
        <div className={classes.container}>
            <SearchCard
                title="Order Check List"
                buttonName="Add"
                onHeaderClick={showFormHandler({}, "Add")}
                bottonShow={showModal}

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Search"
                /> </SearchCard>
            <SimpleCard md={12}>


                <Table cols={OrderCheckListTable(showFormHandler, actions)}
                    data={checkLists}
                    striped
                    rows={10} />
            </SimpleCard>
        </div>
    );
}

export default OrderCheckList;
