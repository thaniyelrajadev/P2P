import React, { useState, useEffect, useCallback } from 'react';
import {
    CreateForm,
    NewTable,
    Popupcard,
    Table, alertActions,
    classes,
    modalActions,
    useDispatch,
    useFetch,
    useSelector
} from '../../../../Components/CommonImports/CommonImports';

const rowColors = ["#fff"];
const rowWiseFields = 2;
function Specification(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [defaultValues, setDefaultValues] = useState(props?.selectedItem || {})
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

    }, [get, post, response]);

    useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers])

    const template = {
        fields: [
            ...(props?.selectedItem?.sizeB <= 0? [{
                title: "No Of Reels",
                type: "text",
                name: "noOfreels",
                contains: "text",
                inpprops: {
                },
                validationProps: "No Of Reels is Required"
            },
            ] : [
                {
                    title: "No Of Reams",
                    type: "text",
                    name: "noOfReams",
                    contains: "text",
                    inpprops: {
                    },
                    validationProps: "No Of Reams is Required"
                },
                {
                    title: "No Of Bundles",
                    type: "text",
                    name: "noOfBundles",
                    contains: "text",
                    inpprops: {
                    },
                    validationProps: "No Of Bundles is Required"
                },
            ]),
            {
                title: "Weight",
                type: "text",
                name: "quantity",
                contains: "text",
                inpprops: {
                    min:0.1,
                    max:defaultValues?.quantity
                },
            },
            {
                title: "Total Weight (Consumed)",
                type: "disabled",
                name: "invoicedQty",
                contains: "text",
                inpprops: {
                },
                value: defaultValues?.invoicedQty ? defaultValues?.invoicedQty : 0
            },
            {
                title: "Basic Price",
                type: "text",
                name: "stdPrice",
                contains: "text",
                inpprops: {
                },
            },
            {
                title: "GST %",
                type: "select",
                name: "gst",
                contains: "select",
                inpprops: {
                },
                options: [{ value: 18, label: "18 %" }, { value: 5, label: "5 %" }]
            }
        ]
    }

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
        props?.setOrderItems2(prev => prev.map(p => p.uniqueId == defaultValues?.uniqueId ? { ...defaultValues, ...values, stdPrice: values.stdPrice, newPrice: defaultValues?.stdPrice, specStatus: "Completed" } : p));
        AlertHandler("Invoice Item was Updated Successfully", "success")
        dispatch(modalActions.hideModalHandler());
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Specification"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    rowColors={rowColors}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName={"Save"}
                />


            </Popupcard>

        </div>
    );
}

export default Specification;


