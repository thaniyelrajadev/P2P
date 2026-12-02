import React, { useCallback, useEffect, useState } from "react";
import classes from "../AddOrder/Wizard.module.css";
import styles from '../AddOrder/Preview.module.css'
import * as FaIcons from "react-icons/fa";
import useFetch from "use-http";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { alertActions } from "../../../store/alert-slice";
import { useLocation } from "react-router-dom/cjs/react-router-dom.min";
import { api, Button, CreateForm, modalActions, NewTable, useHistory } from "../../../Components/CommonImports/CommonImports";
import InvoiceDetailsTable from "./Table/InvoiceDetailsTable";
import AddNewDiscount from "./Popup/AddNewDiscount";
import DiscountDetailsTable from "./Table/DiscountDetailsTable";
import Specification from "./Popup/Specification";
import InvoiceAppHistoryTable from "./Table/InvoiceAppHistoryTable";
import ShowInvoiceApprovalHistory from "./Popup/ShowInvoiceApprovalHistory";

const rowColors = ["#fff"];
const rowWiseFields = 4;
const rowWiseFields1 = 2;
const AddNewInvoice = (props) => {

    const location = useLocation();
    const { MoveToPage, showApproval = false, showPreview = false, selectedItem, invoiceDetails, reset } = location.state || props || {};
    const userType = localStorage.getItem("userType")
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const { get, post, response, put } = useFetch({ data: [] });
    const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
    const [defaultValues, setDefaultValues] = useState(reset ? reset : {})
    const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }]);
    const [enableOrderItems, setEnableOrderItems] = useState(reset?.invoiceId ? true : false)
    const [enable4Thwizard, setEnable4Thwizard] = useState(reset?.invoiceId ? true : false)
    const [enableDiscounts, setEnableDiscounts] = useState(reset?.invoiceId ? true : false)
    const [enableFreight, setEnableFreight] = useState(reset?.invoiceId ? true : false)
    const [selectedDevPath, setSelectedDevPath] = useState(null);
    const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
    const [payTerms, setPayTerms] = useState([{ value: "", label: "Select" }]);
    const [company, setCompany] = useState([{ value: "", label: "Select" }]);
    const [companyLocation, setCompanyLocation] = useState([{ value: "", label: "Select" }]);
    const [showCustomer, setShowCustomer] = useState(defaultValues ? defaultValues.billTo === "Customer" : false)
    const [deliveryAdd, setDeliveryAdd] = useState([{ value: "", label: "Select" }, { value: "Others", label: "Others" }]);
    const [orderItems1, setOrderItems1] = useState([]);
    const [orderItems2, setOrderItems2] = useState(invoiceDetails?.map((item, index) => ({
        ...item,
        uniqueId: index + 1,
        specStatus: "Completed"
    })) || []);
    const [discountItems, setDiscountItems] = useState([]);
    const [companyName, setCompanyName] = useState(reset ? reset?.company?.companyName : "")
    const [dealersName, setDealersName] = useState(reset ? reset?.dealers?.customerName : "")
    const [customersName, setCustomersName] = useState(reset ? reset?.customers?.customerName : "")
    const [approvalHist, setAppHist] = useState([])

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

        const obj = await post(`${api}/customerMaster/getDealersByCustomerCategory/Domestic`, { rand: Math.random() })
        if (obj.length > 0) {
            setConsigneName([{ value: "", label: "Select" }, ...obj]);
        }

        const company = await get(`${api}/invoice-company/loadOptions?rand=${Math.random()}`)
        if (company.length > 0) {
            setCompany([{ value: "", label: "Select" }, ...company]);
        }

        const payment = await post(`${api}/paymentTermsForCO/getPaymentTermsByOrderType/Domestic`, { rand: Math.random() });
        if (payment.length > 0) {
            setPayTerms([
                { value: "", label: "Select" },
                ...(payment || []).map(({ paymentTerms }) => ({
                    value: paymentTerms,
                    label: paymentTerms,
                })),
            ])
        }

        const products = await post(api + `/productGroup/getAllProductGroupsDTO`, { "rand": Math.random() })
        if (products.length > 0) {
            setProductCategory([...productCategory, ...products])
        }

        if (defaultValues && defaultValues?.invoiceId) {
            const params = new URLSearchParams({
                dealerDirectCustomer: defaultValues.dealerDirectCustomer,
                customer: defaultValues.customer,
                productCategoryId: defaultValues.productCategoryId,
                rand: Math.random()
            }).toString();
            const obj = await post(api + "/orderInvoice/getCoHdrsByCustomer?" + params);
            if (obj.length > 0) {
                const mappedData = obj.map((item, index) => ({
                    ...item,
                    uniqueId: index + 1,
                    specStatus: "Pending"
                }))
                setOrderItems1(mappedData)
            }
            const invoiceIds = invoiceDetails?.map(item => item.invoiceItemId);
            const discountStruct = await post(api + `/orderInvoice/getInvoiceDiscountsByInvoiceItemIds/${invoiceIds}`, { rand: Math.random() });
            if (discountStruct.length > 0) {
                const mappedData = discountStruct.map((item, index) => ({
                    ...item,
                    uniqueId: index + 1,
                }))
                setDiscountItems(mappedData);
            }

        }

    }, []);

    useEffect(() => { loadInitialCustomers() }, [])

    useEffect(() => {
        loadAppHist()
    }, [])

    const loadAppHist = useCallback(async () => {
        if (defaultValues && defaultValues?.invoiceId) {
            const loadedcusts = await post(api + "/approvalHist/listApprovals", { processName: "InvoiceProcess", approvalProcessId: defaultValues.invoiceId, random: Math.random() });
            if (loadedcusts.length > 0) {
                setAppHist(loadedcusts)
            }
        }
    }, [])

    const template = {
        fields:
            [
                {
                    title: 'Company Name',
                    type: 'searchSingleSelect',
                    name: 'companyId',
                    contains: 'searchSingleSelect',
                    options: company,
                    validationProps: "Company Name is Required"
                },
                {
                    title: 'Company Location',
                    type: 'searchSingleSelect',
                    name: 'companyLocation',
                    contains: 'searchSingleSelect',
                    options: companyLocation,
                    validationProps: "Company Location is Required"
                },
                {
                    title: 'Product Category',
                    type: 'searchSingleSelect',
                    name: 'productCategoryId',
                    contains: 'searchSingleSelect',
                    options: productCategory,
                    validationProps: "Product Category is Required"
                },
                {
                    title: "Dealer Name / Direct Customer",
                    type: 'searchSingleSelect',
                    name: 'dealerDirectCustomer',
                    contains: 'searchSingleSelect',
                    options: consigneName,
                    validationProps: "Value is required",
                },
                {
                    title: "Bill To",
                    type: "select",
                    name: "billTo",
                    contains: "select",
                    inpprops: {
                    },
                    options: [{ value: "Self", label: "Self" }, { value: "Customer", label: "Customer" }]
                },
                ...(showCustomer ? [{
                    title: "Customer Name",
                    type: 'searchSingleSelect',
                    name: 'customer',
                    contains: 'searchSingleSelect',
                    options: customerName,
                    validationProps: "Value is required",
                }] : []),
                {
                    title: "Payment Terms",
                    type: 'searchSingleSelect',
                    name: 'paymentTerms',
                    contains: 'searchSingleSelect',
                    options: payTerms,
                },
                {
                    title: "Delivery Address",
                    type: "searchSingleSelect",
                    name: "deliveryAddress1",
                    contains: "searchSingleSelect",
                    options: deliveryAdd,
                    validationProps: "Delivery Address is Required"
                },
                {
                    title: "Enter Your Delivery Address",
                    type: "textarea1",
                    name: "deliveryAddress",
                    contains: "textarea",
                    inpprops: { md: 12 },
                    validationProps: "Delivery Address is Required"
                },
            ]
    }

    const template1 = {
        fields: [
            {
                title: "Freight Amount",
                type: "text",
                name: "freightAmount",
                contains: "text",
                inpprops: {
                    min: 1
                },
                validationProps: "Freight Amount is Required"
            },
            {
                title: "Insurance Amount",
                type: "text",
                name: "insuranceAmount",
                contains: "text",
                inpprops: {
                    min: 1
                },
                validationProps: "Insurance Amount is Required"
            },
            {
                title: "Vehicle No",
                type: "text",
                name: "vehicleNo",
                contains: "text",
                inpprops: {
                },
                validationProps: "Vehicle No is Required"
            },
            {
                title: "Insurance",
                type: "text",
                name: "insurance",
                contains: "text",
                inpprops: {
                },
            },
            {
                title: "FSC Certificate No",
                type: "text",
                name: "fscCertificateNo",
                contains: "text",
                inpprops: {
                },
            },
        ]
    }

    function validate1(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    function onSubmit1(values) {
        setEnableFreight(true);
        setStep(6);
        setDefaultValues({ ...defaultValues, ...values })
    }

    const handleSaveInvoice = async (status) => {

        const invoiceHdr = {
            ...defaultValues,
            statusId: status === "Draft" ? 10 : 20,
            invoiceType:"Order Invoice",
            invoiceDetails: orderItems2,
            invoiceDiscount: discountItems?.map(item => {
                if (item.requestDiscountDetailId) {
                    if (defaultValues?.invoiceId) {
                        return {
                            discountName: item?.requestDiscountDetail?.requestDiscountHeader?.discountName === "Others" ? item?.requestDiscountDetail?.requestDiscountHeader?.discountName1 : item?.requestDiscountDetail?.requestDiscountHeader?.discountName,
                            discountPercentage: item?.discountPercentage,
                            discountPerMt: item?.discountPerMt,
                            isApplicable: item?.isApplicable,
                            requestDiscountDetailId: item?.requestDiscountDetailId,
                            invoiceItemId: '',
                            discountType: item?.discountType,
                            lineItems: []
                        };
                    } else {
                        return {
                            discountName: item?.requestDiscountHeader?.discountName === "Others" ? item?.requestDiscountHeader?.discountName1 : item?.requestDiscountHeader?.discountName,
                            discountPercentage: item?.discountPercentage,
                            discountPerMt: item?.discountPerMt,
                            isApplicable: item?.isApplicable,
                            requestDiscountDetailId: item?.requestDiscountDetailId,
                            invoiceItemId: '',
                            discountType: item?.discountType,
                            lineItems: []
                        };
                    }
                } else {
                    return {
                        discountName: item.discountName,
                        discountPercentage: item?.discountPercentage,
                        discountPerMt: item?.discountPerMt,
                        isApplicable: item?.isApplicable,
                        invoiceItemId: '',
                        requestDiscountDetailId: '',
                        discountType: item?.discountType,
                        lineItems: item?.discountType === "Overall" ? [] : item?.ids
                    };
                }
            })
        }
        console.log("data============>", invoiceHdr, discountItems)
        const orderApi = defaultValues?.invoiceId ? "/orderInvoice/update" : "/orderInvoice/create"
        const obj = await post(api + orderApi, invoiceHdr);
        if (response.ok) {
            if (defaultValues?.invoiceId) {
                AlertHandler("Invoice Updated Successfully", "success");
            } else
                AlertHandler("Invoice Saved Successfully", "success");
            history.push("/sales/searchInvoice")
        } else {
            AlertHandler("Failed to Save Invoice", "danger")
        }
    }

    const loadCust = async (ids, bill, dealerIds, customerIds, loc, categoryId, deliveryAdds, payTerms) => {
        const updatedValues = {
            companyId: ids,
            companyLocation: loc,
            productCategoryId: categoryId,
            dealerDirectCustomer: dealerIds,
            customer: customerIds,
            billTo: bill,
            paymentTerms: payTerms,
            deliveryAddress1: deliveryAdds
        };

        if (ids) {
            const companyLoc = await post(`${api}/invoice-company/getLocationByCompanyId/${ids}`)
            if (companyLoc.length > 0) {
                setCompanyLocation([{ value: "", label: "Select" }, ...companyLoc]);
            }
        }
        setShowCustomer(bill === "Customer");
        if (dealerIds) {
            const consigneeResponse = await get(`${api}/customerMaster/${dealerIds}?rand=${Math.random()}`);
            if (consigneeResponse) {
                const addr = consigneeResponse.customerAddress;
                const obj = await post(`${api}/customerMaster/listByDearlerAndDirectId`, { dealerId: dealerIds, customerCategory: "Domestic" })
                if (obj.length > 0) {
                    setCustomerName([{ value: "", label: "Select" }, ...obj])
                }

                if (bill === "Self") {
                    const deliveryAdd = await post(`${api}/customerMaster/getAllDeliveryAddressByCustomerId/${dealerIds}`, { rand: Math.random() })
                    const formatted = (deliveryAdd || []).map(({ deliveryAddress }) => ({
                        value: deliveryAddress,
                        label: deliveryAddress,
                    }));
                    // if (deliveryAdds !== "Others") {
                    //     updatedValues.deliveryAddress = deliveryAdds || addr;
                    //     updatedValues.deliveryAddress1 = deliveryAdds || addr;
                    // } else {
                    //     updatedValues.deliveryAddress = "";
                    //     updatedValues.deliveryAddress1 = deliveryAdds || addr;
                    // }

                    setDeliveryAdd([
                        { value: addr, label: addr },
                        ...formatted,
                        { value: "Others", label: "Others" },
                    ]);

                } else {
                    // updatedValues.deliveryAddress = "";
                    // updatedValues.deliveryAddress1 = "";
                    // setDeliveryAdd([{ value: "", label: "Select" }]);
                }
                if (customerIds) {
                    const customerResponse = await get(`${api}/customerMaster/${customerIds}?rand=${Math.random()}`);
                    if (customerResponse) {
                        const addr = customerResponse.customerAddress;
                        if (bill === "Customer") {
                            const deliveryAdd = await post(`${api}/customerMaster/getAllDeliveryAddressByCustomerId/${dealerIds}`, { rand: Math.random() })
                            // if (deliveryAdds !== "Others") {
                            //     updatedValues.deliveryAddress = deliveryAdds || addr;
                            //     updatedValues.deliveryAddress1 = deliveryAdds || addr;
                            // } else {
                            //     updatedValues.deliveryAddress = "";
                            //     updatedValues.deliveryAddress1 = deliveryAdds || addr;
                            // }
                            const formatted = (deliveryAdd || []).map(({ deliveryAddress }) => ({
                                value: deliveryAddress,
                                label: deliveryAddress,
                            }));
                            setDefaultValues({ deliveryAddress: addr })
                            setDeliveryAdd([
                                { value: addr, label: addr },
                                ...formatted,
                                { value: "Others", label: "Others" },
                            ]);
                        } else {
                            // updatedValues.deliveryAddress = "";
                            // updatedValues.deliveryAddress1 = "";
                            // setDeliveryAdd([{ value: "", label: "Select" }]);
                        }
                    }
                }
            }
        }
        setDefaultValues((prev) => ({
            ...prev,
            ...updatedValues,
        }));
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
            loadCust(watchValues[0], watchValues[1], watchValues[2], watchValues[3], watchValues[4], watchValues[5], watchValues[6], watchValues[7]);
            setPrevWatchValues([...watchValues]);
        }
    }


    const steps =
        [
            ...(showPreview ? [
                { title: `Preview Invoice`, icon: <FaIcons.FaEye color="#474746" /> }
            ] : showApproval ? [
                { title: `Approve Invoice`, icon: <FaIcons.FaUser color="#474746" /> }
            ] : [{ title: "Invoice Details", icon: <FaIcons.FaUser color="#474746" /> },
            { title: `Invoice Item`, icon: <FaIcons.FaPlus color="#474746" /> },
            { title: `Selected Invoice Item`, icon: <FaIcons.FaListAlt color="#474746" /> },
            { title: `Discount Structure`, icon: <FaIcons.FaMoneyBillWave color="#474746" /> },
            { title: `Add. Charges`, icon: <FaIcons.FaMoneyBillWave color="#474746" /> },
            { title: `Confirm Invoice`, icon: <FaIcons.FaEye color="#474746" /> }]),
        ]

    const history = useHistory()
    const [step, setStep] = useState(MoveToPage ? MoveToPage : 1);

    if (selectedDevPath && props?.componentMap[selectedDevPath]) {
        const SelectedComponent = props?.componentMap[selectedDevPath];
        return (
            <SelectedComponent selectedDevPath={selectedDevPath} componentMap={props?.componentMap} setSelectedDevPath={setSelectedDevPath} />
        );
    }

    const saveApprovalStatus = async (pr) => {
        const orderapi = "/approvalHist/updateInvoiceApproval";
        const returnObject = await post(api + orderapi, { ...pr, "rand": Math.random() });
        console.log(returnObject);
        if (returnObject) {
            await loadAppHist()
            dispatch(modalActions.hideModalHandler());
            AlertHandler("Updated Successfully", "success");
        } else {
            dispatch(modalActions.hideModalHandler());
            AlertHandler(returnObject?.error || "Failed to Save", "danger");
        }
    };

    const showFormHandler = (item, action) => () => {
        if (action === "Add") {
            setOrderItems2(prev => ([...prev, item]));
            setOrderItems1(prev => prev.map(p => p.uniqueId == item.uniqueId ? { ...p, isSaved: true } : p))
        }
        else if (action === "addDiscount") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '30%',
                    modalLeft: '33%',
                    selectedForm: (
                        <AddNewDiscount
                            selectedItem={item}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            orderItems2={orderItems2}
                            discountItems={discountItems}
                            setDiscountItems={setDiscountItems}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action === "specs") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '40%',
                    modalLeft: '33%',
                    selectedForm: (
                        <Specification
                            selectedItem={item}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            setOrderItems2={setOrderItems2}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action === "showHistory") {

            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...selectedItem },
                    selectedForm: (
                        <ShowInvoiceApprovalHistory
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            processName={"InvoiceProcess"}
                            processId={item.invoiceId}
                            saveApprovalStatus={saveApprovalStatus}
                        />
                    ),
                    showModal: true,
                })
            );

        }
        // else if(action === "delete"){
        //     setOrderItems(prev=>([...prev,item]))
        //     setOrderItems1(prev=>prev.filter(p=>p.id != item.id));
        // }
        else if (action === "Delete") {
            setOrderItems2(prev => prev.filter(p => p.uniqueId != item.uniqueId))
            setOrderItems1(prev => prev.map(p => p.uniqueId == item.uniqueId ? { ...p, isSaved: false } : p))
        }
    }

    async function onSubmit(values) {
        if (!showCustomer) {
            values.customer = values.dealerDirectCustomer;
            setCustomersName(consigneName?.find(p => p.value == values?.customer)?.label)
        } else {
            setCustomersName(customerName?.find(p => p.value == values?.customer)?.label)
        }
        setDefaultValues({ ...defaultValues, ...values });
        setCompanyName(company?.find(p => p.value == values?.companyId)?.label)
        setDealersName(consigneName?.find(p => p.value == values?.dealerDirectCustomer)?.label)

        if (!defaultValues?.invoiceId) {
            const params = new URLSearchParams({
                dealerDirectCustomer: values.dealerDirectCustomer,
                customer: values.customer,
                productCategoryId: values.productCategoryId,
                rand: Math.random()
            }).toString();
            const obj = await post(api + "/orderInvoice/getCoHdrsByCustomer?" + params);
            if (obj.length > 0) {
                const mappedData = obj.map((item, index) => ({
                    ...item,
                    uniqueId: index + 1,
                    specStatus: "Pending"
                }))
                setOrderItems1(mappedData)
                setEnableOrderItems(true);
                setStep(2);
            }
        } else {
            setEnableOrderItems(true);
            setStep(2);
        }

        if (!defaultValues?.invoiceId) {
            const body = {
                dealerDirectCustomer: values.dealerDirectCustomer,
                customer: values.customer,
                productCategoryId: values.productCategoryId,
                requestDiscountStatusId: 10,
                requestDiscountApprovalStatusId: 60,
                applicableToDate: new Date().toISOString().split('T')[0],
                rand: Math.random()
            };
            const discountStruct = await post(api + `/requestDiscountHdr/getDiscountByCustomers`, body);
            if (discountStruct.length > 0) {
                const mappedData = discountStruct.map((item, index) => ({
                    ...item,
                    uniqueId: index + 1,
                }))
                setDiscountItems(mappedData);
            }
        }
    }

    const handleSubmit = async () => {

        if (orderItems2.length > 0) {
            const hasPending = orderItems2?.some(p => p.specStatus === "Pending");
            if (hasPending) {
                AlertHandler("All Order Item Specification, must be Verified (Should be in Green Color)", "danger")
                return;
            }
            setEnable4Thwizard(true);
            setStep(4);
        } else {
            AlertHandler("Please Select the Line Items", "danger")
        }
    }

    const handleSubmitDiscount = async () => {

        setEnableDiscounts(true);
        setStep(5);
    }

    const handleNext = () => step < steps.length && setStep(step + 1);
    const handleBack = () => step > 1 && setStep(step - 1);

    const handleEdit = async (action, newVal, rowdata) => {
        setDiscountItems(prev =>
            prev.map(p => p.uniqueId == rowdata?.uniqueId ? { ...p, [action]: newVal } : p)
        )
    }

    const renderContent = () => {
        if (showApproval) {
            switch (step) {
                case 1:
                    const previewData = [
                        { label: "Company Name", value: companyName },
                        { label: "Dealer Name", value: dealersName },
                        { label: "Customer Name", value: customersName },
                        { label: "Invoice No", value: defaultValues?.invoiceNo },
                        { label: "Invoice Date", value: new Date(defaultValues?.invoiceDate)?.toLocaleDateString("en-GB") },
                        { label: "Payment Terms", value: defaultValues?.paymentTerms || '' },
                        { label: "Freight Amount", value: defaultValues?.freightAmount || '' },
                        { label: "Insurance Amount", value: defaultValues?.insuranceAmount || '' },
                        { label: "Insurance", value: defaultValues?.insurance || '' },
                        { label: "FSC Certification No", value: defaultValues?.fscCertificateNo || '' },
                        { label: "Vehicle No", value: defaultValues?.vehicleNo || '' },
                    ];
                    const filteredPreivewData = previewData.filter(item => item.value);
                    const isEven = filteredPreivewData.length % 2 === 0;
                    const lastRow = { label: "Delivery Address", value: defaultValues?.deliveryAddress };
                    return <>
                        <div className={styles.tableWrapper}>
                            {filteredPreivewData
                                .map((item, index) => (
                                    <React.Fragment key={index}>
                                        <div className={`${styles.tableCell} ${styles.labelCell}`}>{item.label}</div>
                                        <div className={`${styles.tableCell} ${styles.valueCell}`}>
                                            {item.value || <em>Not Provided</em>}
                                        </div>
                                    </React.Fragment>
                                ))}
                            {lastRow.value && isEven && (<>
                                <div className={styles.fullWidthLabel}>{lastRow.label}</div>
                                <div className={styles.fullWidthValue}>
                                    {lastRow.value || <em>Not Provided</em>}
                                </div></>)}
                            {lastRow.value && !isEven && (<>
                                <div className={`${styles.tableCell} ${styles.labelCell}`}>{lastRow.label}</div>
                                <div className={`${styles.tableCell} ${styles.valueCell}`}>
                                    {lastRow.value || <em>Not Provided</em>}
                                </div></>)}
                        </div>
                        <NewTable data={orderItems2} cols={InvoiceDetailsTable(showFormHandler, false, false, "delete", false, true)} rows={100} ></NewTable>
                        <NewTable data={approvalHist} cols={InvoiceAppHistoryTable(showFormHandler, localStorage.userId, localStorage.roleId, localStorage.departmentIds)} rows={100} ></NewTable>
                    </>
            }
        }
        else if (showPreview) {
            switch (step) {
                case 1:
                    const previewData = [
                        { label: "Company Name", value: companyName },
                        { label: "Dealer Name", value: dealersName },
                        { label: "Customer Name", value: customersName },
                        { label: "Invoice No", value: defaultValues?.invoiceNo },
                        { label: "Invoice Date", value: new Date(defaultValues?.invoiceDate)?.toLocaleDateString("en-GB") },
                        { label: "Payment Terms", value: defaultValues?.paymentTerms || '' },
                        { label: "Freight Amount", value: defaultValues?.freightAmount || '' },
                        { label: "Insurance Amount", value: defaultValues?.insuranceAmount || '' },
                        { label: "Insurance", value: defaultValues?.insurance || '' },
                        { label: "FSC Certification No", value: defaultValues?.fscCertificateNo || '' },
                        { label: "Vehicle No", value: defaultValues?.vehicleNo || '' },
                    ];
                    const filteredPreivewData = previewData.filter(item => item.value);
                    const isEven = filteredPreivewData.length % 2 === 0;
                    const lastRow = { label: "Delivery Address", value: defaultValues?.deliveryAddress };
                    return <>
                        <div className={styles.tableWrapper}>
                            {filteredPreivewData
                                .map((item, index) => (
                                    <React.Fragment key={index}>
                                        <div className={`${styles.tableCell} ${styles.labelCell}`}>{item.label}</div>
                                        <div className={`${styles.tableCell} ${styles.valueCell}`}>
                                            {item.value || <em>Not Provided</em>}
                                        </div>
                                    </React.Fragment>
                                ))}
                            {lastRow.value && isEven && (<>
                                <div className={styles.fullWidthLabel}>{lastRow.label}</div>
                                <div className={styles.fullWidthValue}>
                                    {lastRow.value || <em>Not Provided</em>}
                                </div></>)}
                            {lastRow.value && !isEven && (<>
                                <div className={`${styles.tableCell} ${styles.labelCell}`}>{lastRow.label}</div>
                                <div className={`${styles.tableCell} ${styles.valueCell}`}>
                                    {lastRow.value || <em>Not Provided</em>}
                                </div></>)}
                        </div>
                        <NewTable data={orderItems2} cols={InvoiceDetailsTable(showFormHandler, false, false, "delete", false, true)} rows={100} ></NewTable>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                            {defaultValues.approvalRequired &&
                                defaultValues?.statusId === 40 &&
                                defaultValues?.approvedBy ? (
                                <div style={{ margin: "15px 0 15px 15px", fontWeight: "bold" }}>
                                    <span>
                                        Approved By : {defaultValues?.approvedBy} || Approved Date :{" "}
                                        {defaultValues?.approvedDate
                                            ? new Date(defaultValues?.approvedDate).toLocaleDateString("en-GB")
                                            : ""}
                                    </span>
                                </div>
                            ) : defaultValues?.statusId === 50 ? (
                                <div style={{ margin: "15px 0 15px 15px", fontWeight: "bold" }}>
                                    <span>
                                        Cancelled By : {defaultValues?.cancelledBy} || Cancelled Date :{" "}
                                        {defaultValues?.cancelledDate
                                            ? new Date(defaultValues?.cancelledDate).toLocaleDateString("en-GB")
                                            : ""}
                                    </span>
                                </div>
                            ) : (
                                <div></div>
                            )}
                        </div>

                    </>
            }
        } else {
            switch (step) {

                case 1:
                    return <>
                        <CreateForm
                            template={template}
                            rowwise={rowWiseFields}
                            rowColors={rowColors}
                            watchFields={["companyId", "billTo", "dealerDirectCustomer", "customer", "companyLocation", "productCategoryId", "deliveryAddress1", "paymentTerms"]}
                            validate={validate}
                            onSubmit={onSubmit}
                            onCancel={props.onCancel}
                            defaultValues={defaultValues}
                            buttonName={"Save"}
                        />
                    </>;
                case 2:
                    return <NewTable data={orderItems1} cols={InvoiceDetailsTable(showFormHandler, true, false, "delete", false, false)} rows={100} ></NewTable>
                case 3:
                    return <>
                        <NewTable data={orderItems2} cols={InvoiceDetailsTable(showFormHandler, false, true, "Delete", true, false)} rows={100} ></NewTable>
                        <div style={{ display: 'flex', justifyContent: "flex-end" }}>
                            <Button style={{ margin: "15px" }} onClick={handleSubmit} >Save</Button>
                            <Button variant="danger" style={{ margin: "15px" }}>Cancel</Button>
                        </div>
                    </>
                case 4:
                    return <><NewTable data={discountItems} cols={DiscountDetailsTable(handleEdit)} rows={100} ></NewTable>
                        <div style={{ display: 'flex', justifyContent: "flex-end" }}>
                            <Button style={{ margin: "15px" }} onClick={handleSubmitDiscount} >Save</Button>
                            <Button variant="danger" style={{ margin: "15px" }}>Cancel</Button>
                        </div></>
                case 5:
                    return <><CreateForm
                        template={template1}
                        rowwise={rowWiseFields1}
                        rowColors={rowColors}
                        validate={validate1}
                        onSubmit={onSubmit1}
                        onCancel={props.onCancel}
                        defaultValues={defaultValues}
                        buttonName={"Save"}
                    /> </>

                case 6:
                    const previewData = [
                        { label: "Company Name", value: companyName },
                        { label: "Dealer Name", value: dealersName },
                        { label: "Customer Name", value: customersName },
                        { label: "Payment Terms", value: defaultValues?.paymentTerms || '' },
                        { label: "Freight Amount", value: defaultValues?.freightAmount || '' },
                        { label: "Insurance Amount", value: defaultValues?.insuranceAmount || '' },
                        { label: "Insurance", value: defaultValues?.insurance || '' },
                        { label: "FSC Certification No", value: defaultValues?.fscCertificateNo || '' },
                        { label: "Vehicle No", value: defaultValues?.vehicleNo || '' },
                    ];
                    const filteredPreivewData = previewData.filter(item => item.value);
                    const isEven = filteredPreivewData.length % 2 === 0;
                    const lastRow = { label: "Delivery Address", value: defaultValues?.deliveryAddress };
                    return <>
                        <div className={styles.tableWrapper}>
                            {filteredPreivewData
                                .map((item, index) => (
                                    <React.Fragment key={index}>
                                        <div className={`${styles.tableCell} ${styles.labelCell}`}>{item.label}</div>
                                        <div className={`${styles.tableCell} ${styles.valueCell}`}>
                                            {item.value || <em>Not Provided</em>}
                                        </div>
                                    </React.Fragment>
                                ))}
                            {lastRow.value && isEven && (<>
                                <div className={styles.fullWidthLabel}>{lastRow.label}</div>
                                <div className={styles.fullWidthValue}>
                                    {lastRow.value || <em>Not Provided</em>}
                                </div></>)}
                            {lastRow.value && !isEven && (<>
                                <div className={`${styles.tableCell} ${styles.labelCell}`}>{lastRow.label}</div>
                                <div className={`${styles.tableCell} ${styles.valueCell}`}>
                                    {lastRow.value || <em>Not Provided</em>}
                                </div></>)}
                        </div>
                        <NewTable data={orderItems2} cols={InvoiceDetailsTable(showFormHandler, false, false, "delete")} rows={100} ></NewTable>
                        <div style={{ display: 'flex', justifyContent: "flex-end" }}>
                            <Button style={{ margin: "15px" }} variant="secondary" onClick={() => handleSaveInvoice("Draft")} >Save As Draft</Button>
                            <Button variant="primary" style={{ margin: "15px" }} onClick={() => handleSaveInvoice("Invoice")}>Save As Invoice</Button>
                        </div>
                    </>

                default:
                    return null;
            }
        }
    };

    const totalSteps = steps.length;
    const completedPercent = ((step - 1) / (totalSteps - 1)) * 100;
    const disabledSteps = [];
    const isNextDisabled = disabledSteps.includes(step + 1);
    if (!enableOrderItems) {
        disabledSteps.push(2, 3, 4, 5, 6);
    } else if (!enable4Thwizard) {
        disabledSteps.push(4, 5, 6);
    } else if (!enableDiscounts) {
        disabledSteps.push(5, 6);
    } else if (!enableFreight) {
        disabledSteps.push(6);
    }

    return (
        <div className={classes.wizardContainer}>
            {(!showPreview && !showApproval) && (
                <div className={classes.stepper} style={{ "--stepper-width": "1300px" }}>
                    <div className={classes.stepLineTrack}></div>
                    <div
                        className={classes.stepLineOverlay}
                        style={{ width: `${completedPercent}%` }}
                    ></div>

                    {steps.map((s, index) => {
                        const current = index + 1;
                        const isActive = step === current;
                        const isDisabled = disabledSteps.includes(current);
                        return (
                            <div
                                className={`${classes.stepItem} ${isDisabled ? classes.disabledStep : ""}`}
                                key={current}
                                onClick={!isDisabled ? () => setStep(current) : undefined}
                                style={{
                                    cursor: isDisabled ? "not-allowed" : "pointer",
                                    pointerEvents: isDisabled ? "none" : "auto",
                                    color: isDisabled && "grey"
                                }}
                            >
                                <div
                                    className={`${classes.stepIcon} ${isActive ? classes.activeIcon : ""} ${isDisabled ? classes.disabledIcon : ""
                                        }`}
                                >
                                    {s.icon}
                                </div>
                                <div
                                    className={`${classes.stepLabel} ${isActive ? classes.activeLabel : ""} ${isDisabled ? classes.disabledLabel : ""
                                        }`}
                                >
                                    {s.title}
                                </div>
                            </div>
                        );
                    })}
                </div>)}

            {/* Wizard Card */}
            <div className={classes.wizardCard} style={(step !== 5) ? { maxWidth: "1150px" } : {}}>
                <div className={classes.greenHeader} style={(step !== 5) ? { maxWidth: "1150px" } : {}}>
                    {
                        steps[step - 1].title
                    }
                    {(step === 4) && (
                        <FaIcons.FaPlusCircle
                            className={classes.addIconInside}
                            onClick={showFormHandler({}, "addDiscount")}
                        />
                    )}
                </div>

                <div className={classes.stepContent} style={(step !== 5) ? { maxWidth: "1150px", backgroundColor: "white" } : {}}>
                    {renderContent()}
                </div>
            </div>

            {(!showPreview && !showApproval) && (<div className={classes.stepButtons}>
                <button onClick={handleBack} disabled={step === 1}>
                    Back
                </button>
                <button onClick={handleNext} disabled={step === totalSteps || isNextDisabled}>
                    Next
                </button>
            </div>)}
        </div>
    );
};

export default AddNewInvoice;