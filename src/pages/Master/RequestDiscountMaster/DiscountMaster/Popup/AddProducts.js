import React, { useState, useEffect, useCallback } from 'react';

import {

    Alert, CommonApprovalForm, AuthContext, Button, Col, CreateForm, Form, MaterialItemForm, Modal, NavCreateForm, PopupSimpleCard, Popupcard, Provider, Row, SearchCard, SimpleCard, Table, CommonUploadForm, alertActions, api, classes, downloadLink, modalActions, useDispatch, useFetch, useForm, useSelector, saveAs, axios, useHistory, ApprovalForm, UploadForm
} from '../../../../../Components/CommonImports/CommonImports'
import ProductTable from '../Table/ProductTable';

const rowWiseFields = 1;
function AddProduct(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState([])
    const [product, setProduct] = useState([{ value: "", label: "Select" }]);
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [selectedProduct1, setSelectedProduct1] = useState(false)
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


    const loadInitialCustomers = useCallback(async () => {
        const obj1 = await get(api + `/productMaster/listQualityByUnit/${props?.selectedItem?.unit}?rand=${Math.random()}`)
        if (obj1.length > 0)
            setProduct([...obj1, { value: 100, label: "All Products" }])
        else {
            setProduct([{ value: "", label: "Select" }])
        }
    }, [post, response]);

    useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount

    const handleDelete = async (values) => {

    }

    const showFormHandler = (item, action) => () => {
        if (action === "delete") {
            handleDelete(item)
        }
    };


    const template = {
        fields: [
            {
                title: "Product",
                type: 'mulitioptions',
                name: 'productIds',
                contains: 'mulitioptions',
                inpprops: {
                    isAvailable: selectedProduct1,
                    errorMsg: "This Product Already available."
                },
                options: product,
                validationProps: "Product is required",
            },
        ]
    };

    const loadCust = async (productIds) => {
        if (productIds) {
            const isInvalidSelection = data.some((p) => productIds.includes(p.productId));
            setSelectedProduct1(isInvalidSelection ? true : false)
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
            loadCust(watchValues[0]);
            setPrevWatchValues([...watchValues]);
        }
    }

    async function onSubmit(values) {

    }


    return (
        <div className={classes.container}>
            <Popupcard
                title={"Slab Range"}

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    watchFields={["productIds"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Save"

                ></CreateForm>

                <PopupSimpleCard>
                    <Table cols={ProductTable(showFormHandler)}
                        data={data} striped
                        rows={10} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default AddProduct;


