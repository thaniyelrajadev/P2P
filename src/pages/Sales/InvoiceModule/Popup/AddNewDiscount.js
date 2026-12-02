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
import InvoiceDetailsTable from '../Table/InvoiceDetailsTable';

const rowColors = ["#fff"];
const rowWiseFields = 1;
function AddNewDiscount(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [orderItems, setOrderItems] = useState(props?.orderItems2 ? props?.orderItems2 : [])
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [selectedUser, setSelectedUser] = useState(false);
    const [discountType, setDiscountType] = useState("Overall")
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

    const template = {
        fields: [
            {
                title: "Discount Name",
                type: "text",
                name: "discountName",
                contains: "text",
                inpprops: {
                },
                validationProps: "Discount Name is Required"
            },
            {
                title: "Discount Rate Per MT",
                type: "text",
                name: "discountPerMt",
                contains: "text",
                inpprops: {
                    min: 1
                },
                validationProps: "Discount Rate Per MT is Required"
            },
            {
                title: "Discount Type",
                type: "select",
                name: "discountType",
                contains: "select",
                inpprops: {
                },
                options: [{ value: "Overall", label: "Overall" }, { value: "Line Item Wise", label: "Line Item Wise" }]
            },
            ...(discountType !== "Overall" ? [
                {
                    title: "Line Item (Product - GSM - SIZEA - SIZEB)",
                    type: "mulitioptions",
                    name: "ids",
                    contains: "mulitioptions",
                    options: orderItems?.map(p => ({ value: `${p.productQuality}-${p.gsm}-${p.sizeA}-${p.sizeB}`, label: `${p.productQuality} - ${p.gsm} - ${p.sizeA} - ${p.sizeB}` })),
                    inpprops: {
                        isAvailable: selectedUser,
                        errorMsg: "This Product is already Selected"
                    },
                    validationProps: "Line Item is Required"
                },
            ] : [])
        ]
    }

    const validateValues = async (discountTypes) => {
        setDiscountType(discountTypes)
    };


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
            validateValues(watchValues[0]);
            setPrevWatchValues([...watchValues]);
        }
    }

    function onSubmit(values) {
        props?.setDiscountItems(item => [...item,{...values,isApplicable:"Yes"}])
        AlertHandler("New Discount Created Successfully","success");
        props?.onCancel()
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Add New Discount"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    watchFields={["discountType"]}
                    rowColors={rowColors}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    // btButtons={
                    //     <div>
                    //         <NewTable cols={InvoiceDetailsTable(showFormHandler, false, false)}
                    //             data={orderItems} striped
                    //             rows={10} />
                    //     </div>
                    // }
                    buttonName={"Save"}
                />


            </Popupcard>

        </div>
    );
}

export default AddNewDiscount;


