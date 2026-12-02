import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import Popupcard from '../../../UI/cards/Popupcard';
import { useState } from 'react';
import api from '../../../Api';
import useFetch from 'use-http';


const rowWiseFields = 4;
function AddDiscountMaster(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const someValidation = true;
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [customer, setCustomer] = useState([{ value: "", label: "Select" }]);
    const [product, setProduct] = useState([{ value: "", label: "Select" }]);
    const [discountBasis, setDiscountBasis] = useState(true)
    const [discountType, setDiscountType] = useState("Standard Discount")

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
                title: "Dealer Name",
                type: 'searchSingleSelect',
                name: 'dealerDirectCustomer',
                contains: 'searchSingleSelect',
                options: props?.consigneName,
                validationProps: "Dealer is required",
            },
             {
                title: "Bill To",
                type: 'select',
                name: 'billTo',
                contains: 'select',
                options: [
                    { value: "Self", label: 'Self' },
                    { value: "Customer", label: 'Customer' },
                ],
            },
            {
                title: "Customer",
                type: 'searchSingleSelect',
                name: 'customer',
                contains: 'searchSingleSelect',
                options: customer,
                validationProps: "Customer is required",
            },
            {
                title: "Product Category",
                type: 'select',
                name: 'productCategoryId',
                contains: 'select',
                options: props?.productCategory,
                validationProps: "Product Category is required",
            },
            {
                title: "Product",
                type: 'searchSingleSelect',
                name: 'productId',
                contains: 'searchSingleSelect',
                options: product,
                validationProps: "Product is required",
            },
            // {
            //     title: "GSM",
            //     type: 'select',
            //     name: 'gsm',
            //     contains: 'select',
            //     options: props?.gsm,
            //     validationProps: "GSM is required",
            // },
            {
                title: "Discount Name",
                type: "text",
                name: "discountName",
                contains: "text",
                inpprops: {},
                validationProps: "Discount Name is Required"
            },
            {
                title: "Discount Basis",
                type: 'select',
                name: 'discountBasis',
                contains: 'select',
                options: [
                    { value: "Percentage Based Discount", label: 'Percentage Based Discount' },
                    { value: "Per MT Based Discount", label: 'Per MT Based Discount' },
                ],
            },
            {
                title: "Discount Type",
                type: 'select',
                name: 'discountType',
                contains: 'select',
                options: [
                    // ...(discountBasis ? [
                    { value: "Standard Discount", label: 'Standard Discount' },
                    { value: "Qty Based Discount", label: 'Qty Based Discount' },
                    // ] : [
                    ...(!discountBasis ? [{ value: "Slab Based Discount", label: 'Slab Based Discount' }] : [])
                    // ]),
                ],
            },
            ...((discountType === "Slab Based Discount"
                //  && !discountBasis
            ) ? [{
                title: "Slab Type",
                type: 'select',
                name: 'slabType',
                contains: 'select',
                options: [
                    { value: "Cumulative", label: 'Cumulative' },
                    { value: "Incremental", label: 'Incremental' },
                ],
            }] : []),
            ...((discountBasis && (["Standard Discount", "Qty Based Discount"].includes(discountType))) ? [{
                title: "Discount %",
                type: 'text',
                name: 'discountPercentage',
                contains: 'text',
                inpprops: {},
                validationProps: "Discount % is Required"
            }] : (!discountBasis && (["Standard Discount", "Qty Based Discount"].includes(discountType))) ? [
                {
                    title: "Discount Per MT",
                    type: 'text',
                    name: 'discountPerMt',
                    contains: 'text',
                    inpprops: {},
                    validationProps: "Discount Per MT is Required"
                }
            ] : []),
            ...((["Standard Discount", "Qty Based Discount"].includes(discountType)) ? [{
                title: "Specific Volume Limit",
                type: 'text',
                name: 'specificVolumeLimit',
                contains: 'text',
                inpprops: {},
            }] : []),
            ...((["Slab Based Discount", "Qty Based Discount"].includes(discountType)) ? [{
                title: "Minimum Monthly Qty",
                type: 'text',
                name: 'minimumMonthlyQty',
                contains: 'text',
                inpprops: {},
                validationProps: "Minimum Monthly Qty is Required"
            }] : []),
            {
                title: "Discount Mode",
                type: 'select',
                name: 'discountMode',
                contains: 'select',
                options: [
                    { value: "Invoice", label: 'Invoice' },
                    { value: "Credit Note", label: 'Credit Note' },
                ],
            },
            {
                title: "Applicable From Date",
                type: 'date',
                name: 'applicableFromDate',
                contains: 'date',
                validationProps: "Applicable From Date is Required",
                inpprops: {},
            },
            {
                title: "Applicable To Date",
                type: 'date',
                name: 'applicableToDate',
                contains: 'date',
                inpprops: {},
                validationProps: "Applicable To Date is Required"
            },
            {
                title: "Next Review Date",
                type: 'date',
                name: 'nextReviewDate',
                contains: 'date',
                inpprops: {},
                validationProps: "Next Review Date is Required"
            },
            {
        title: "Req. Date",
        type: "date",
        name: "requestDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy"
        },
        validationProps: "Req. Date is Required"
      },
      {
        title: "Req. Remarks",
        type: "textarea",
        name: "requestRemarks",
        contains: "textarea",
        inpprops: {},
        validationProps: "Req. Remarks is Required"
      },
      {
        title: "Target Qty",
        type: "text",
        name: "targetQty",
        contains: "text",
        inpprops: {},
        validationProps: "Target Qty is Required"
      }
        ],
    };

    const loadCust = async (dealer, productCategoryIds, discountBasiss, discountTypes) => {
        if (dealer) {
            const obj = await post(api + `customerMaster/listByDearlerAndDirectIdForPriceList/${dealer}`, { "rand": Math.random() })
            if (obj.length > 0) {
                setCustomer(obj)
            } else {
                setCustomer([{ value: "", label: "Select" }])
            }
        } else {
            setCustomer([{ value: "", label: "Select" }])
        }

        if (productCategoryIds) {
            const obj = await post(api + `/productMaster/listQualityByProductCategoryId/${productCategoryIds}`, { "rand": Math.random() })
            if (obj.length > 0)
                setProduct([...obj, { value: 100, label: "All Products" }])
            else {
                setProduct([{ value: "", label: "Select" }])
            }
        } else {
            setProduct([{ value: "", label: "Select" }])
        }

        setDiscountBasis(discountBasiss === "Percentage Based Discount")
        setDiscountType(discountTypes)
    }

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
        if (
            watchValues
                .some((value, index) =>
                    value !== prevWatchValues[index] &&
                    value !== "" &&
                    value !== undefined
                )
        ) {
            loadCust(watchValues[0], watchValues[1], watchValues[2], watchValues[3]);
            setPrevWatchValues([...watchValues]);
        }
    }

    async function onSubmit(values) {
        props?.ProductSave({ ...values, "rand": Math.random() })
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title={props?.selectedItem?.id ? "Edit Discount Master" : "Add Discount Master"}
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    watchFields={["dealerDirectCustomer", "productCategoryId", "discountBasis", "discountType"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props.selectedItem}
                    buttonName={"Save"}
                ></CreateForm>
            </Popupcard>
        </div>
    );
}

export default AddDiscountMaster;


