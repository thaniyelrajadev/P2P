import React, { useCallback, useEffect, useState } from "react";
import classes from "./Wizard.module.css";
import * as FaIcons from "react-icons/fa";
import useFetch from "use-http";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import styles from './Preview.module.css'
import api from "../../../Api";
import CreateForm from "../../../Components/Forms/CreateForm";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";
import OrderItems from "../NewOrder/OrderItems";
import OrderGridTable from "../NewOrder/Table/OrderGridTable";
import { Button } from "react-bootstrap";
import Instruction from "../NewOrder/popup/Instruction";
import OfficeUse from "../NewOrder/OfficeUse";
import CreateSchedule from "./ScheduleQty/CreateSchedule";
import ReviewOrderTable from "./ReviewOrder/ReviewOrderTable";
import ApprovalPage from "../AddOrder/ApprovalUI/ApprovalPage"
import { useLocation } from "react-router-dom/cjs/react-router-dom.min";
import { NewTable, Popupcard, useHistory } from "../../../Components/CommonImports/CommonImports";
import ConfirmedOrder from "../ConfirmedOrder/ConfirmedOrder";
import OrderSpecification from "./Specification/OrderSpecification";
import FileUpload from "./ReviewOrder/FileUpload"
import PreviewOrder from "./PreviewOrder/PreviewOrder";
import OrderCheckList from "./OrderCheckList/OrderCheckList"
import CalculateInches from "./CalculateInches/CalculateInches";
import DiscountDetailsTable from "./DiscountStruct/DiscountDetailsTable";

const rowColors = ["#fff"];
const BookOrderWizard = (props) => {

    const location = useLocation();
    const { orderItems1, reset, orderData, MoveToPage, disabled, showOnlyPrev = false } = location.state || props || {};
    const userType = localStorage.getItem("userType")
    const { get, post, response, put } = useFetch({ data: [] });
    const [clientType, setClientType] = useState("")
    const [clientUserData, setClientUserData] = useState(null)
    const rowWiseFields = (localStorage.getItem("userType") == "ClientUser" && clientType != "Dealer") ? 3 : 4;
    const [data, setData] = useState([]);
    const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }]);
    const [conversionPoints, setConversionPoints] = useState([{ value: "", label: "Select" }]);
    const [defaultValueForOrderItem, setDefaultValueForOrderItem] = useState({})
    const [defaultValues, setDefaultValues] = useState(reset ? reset : { purchaseDate: new Date().toISOString().split('T')[0], insurance: "Sripathi" });
    const [defaultValues1, setDefaultValues1] = useState(reset ? { ...reset, paymentTerms: reset?.paymentTerms ? reset?.paymentTerms : reset?.dealers?.paymentTerms } : {});
    const [disabledSave, setDisabledSave] = useState(userType === "ClientUser" ? false : defaultValues ? (defaultValues?.orderStatusId == 2 || defaultValues?.orderStatusId == 3) : disabled)
    const [orderItems, setOrderItems] = useState(orderItems1 ? orderItems1.map((item, index) => ({
        ...item,
        uniqueId: index + 1, // Adding uniqueID starting from 1
    })) : []);
    const machineNames = localStorage.getItem('machineName');
    const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
        value: machine,
        label: machine,
    })) : [];
    const [showPolicyNo, setShowPolicyNo] = useState(reset ? reset?.insurance == "Yes" ? true : false : true);
    const [shoPaymentNoteField, setShowPaymentNoteField] = useState(reset?.paymentNote ? true : false)
    const [unit, setUnit] = useState([{ value: '', label: 'Select' }, ...machineNamesArray]);
    const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
    const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
    const [quality, setQuality] = useState([{ value: "", label: "Select" }]);
    const [range, setRange] = useState([]);
    const [payTerms, setPayTerms] = useState([{ value: "", label: "Select" }]);
    const [selectedPODate, setSelectedPODate] = useState("");
    const [selectedUnit, setSelectedUnit] = useState("");
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [prevWatchValues1, setPrevWatchValues1] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(defaultValues ? defaultValues?.orderType : "Domestic");
    const [discountError, setDiscountError] = useState({});
    const [enableOrderItems, setEnableOrderItems] = useState(defaultValues?.rowId ? true : false)
    const [customerDetails, setCustomerDetails] = useState({})
    const [consgineeId, setConsigneeId] = useState(reset ? reset?.dealerDirectCustomer : "")
    const [customerId, setcustomerId] = useState(reset ? reset?.customer : "")
    const [orderItemCheckList, setOrderItemCheckList] = useState([])
    const [excelItems, setExcelItems] = useState([])
    const [selectedDevPath, setSelectedDevPath] = useState(null)
    const [showCustomer, setShowCustomer] = useState(defaultValues ? defaultValues.billTo === "Customer" : false)
    const rowWiseFields1 = shoPaymentNoteField ? 4 : 3;
    const [deliveryAdd, setDeliveryAdd] = useState([{ value: "", label: "Select" }, { value: "Others", label: "Others" }]);
    const [enableEdit, setEnableEdit] = useState(reset?.rowId ? true : false)
    const [deliveryTerms, setDeliveryTerms] = useState([{ value: "", label: "Select" }]);
    const [disableDeliveryAddress, setDisableDeliveryAddress] = useState(false)
    const [discountItems, setDiscountItems] = useState([]);

    useEffect(() => {
        if (reset) {
            setDefaultValues(prev => ({ ...prev, ...reset }));
        }
    }, [reset]);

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


    const loadCustomerData = useCallback(async () => {
        if (userType == "ClientUser") {
            const obj = await get(api + `/customerMaster/${localStorage.getItem("userId")}`);
            if (response.ok) {
                setClientUserData(obj)
                setClientType(obj?.customerType)
            }
        }
    }, [])

    useEffect(() => { loadCustomerData() }, [])

    const loadInitialCustomers = useCallback(async () => {
        const products = await post(api + `/productGroup/getAllProductGroupsDTO`, { "rand": Math.random() })
        if (products.length > 0) {
            setProductCategory([...productCategory, ...products])
        }
        const delivery = await post(api + `/deliveryTermsForCo/loadInitialData`, { "rand": Math.random() })
        if (delivery.length > 0) {
            if (!defaultValues1?.deliveryTerms) {
                setDefaultValues1(prev => ({ ...prev, deliveryTerms: delivery?.[0]?.deliveryTerms }))
            }
        }
        const conversionPoint = await post(api + `/conversionPoint/loadOptions`, { "rand": Math.random() })
        if (conversionPoint.length > 0) {
            setConversionPoints([{ value: "", label: "Select" }, ...conversionPoint])
        }

        if (defaultValues && defaultValues?.rowId) {
            const body = {
                dealerDirectCustomer: defaultValues.dealerDirectCustomer,
                customer: defaultValues.customer,
                productCategoryId: defaultValues.productCategoryId,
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
    }, [get, response]);

    useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers])

    //     function generateEmailHTML(defaultValues, orderItems = []) {
    //         const rows = [
    //             { label: "Order Type", value: defaultValues?.orderType },
    //             { label: "Product Category", value: defaultValues?.productGroupMaster?.groupName },
    //             { label: "PO Number", value: defaultValues?.poNumber },
    //             { label: "PO Date", value: defaultValues?.purchaseDate },
    //             { label: "Dealer Name", value: defaultValues?.dealers?.customerName },
    //             { label: "Customer Name", value: defaultValues?.customers?.customerName },
    //             { label: "Bill To", value: defaultValues?.billTo },
    //             { label: "Transport By", value: defaultValues?.transportBy },
    //             { label: "Insurance", value: defaultValues?.insurance },
    //             { label: "Policy No", value: defaultValues?.policyNo },
    //             { label: "Remarks", value: defaultValues1?.remarks },
    //             { label: "Delivery Terms", value: defaultValues1?.deliveryTerms },
    //             { label: "Payment Terms", value: defaultValues1?.paymentTerms },
    //             { label: "Payment Notes", value: defaultValues1?.paymentNote },
    //             { label: "Delivery Address", value: defaultValues?.deliveryAddress },
    //         ].filter(prev => prev.value);

    //         let tableRows = '';
    //         for (let i = 0; i < rows.length; i += 2) {
    //             const row1 = rows[i];
    //             const row2 = rows[i + 1];
    //             tableRows += `
    //       <tr style="background-color:${(i / 2) % 2 === 0 ? '#f9f9f9' : '#f1f3f5'}; border-bottom:1px solid #dee2e6;">
    //         <td style="padding:8px; border-right:1px solid #dee2e6; width:20%;">${row1.label}</td>
    //         <td style="padding:8px; width:30%;">${row1.value}</td>
    //         ${row2 ? `
    //           <td style="padding:8px; border-left:2px solid #dee2e6; border-right:1px solid #dee2e6; width:20%;">${row2.label}</td>
    //           <td style="padding:8px; width:30%;">${row2.value}</td>
    //         ` : '<td colspan="2"></td>'}
    //       </tr>
    //     `;
    //         }
    //         const approvalBlock =
    //             defaultValues?.orderStatusId === 3
    //                 ? `<div style="text-align:right; margin-top:10px;"><strong>Approved By:</strong> ${defaultValues?.approvedBy} || <strong>Date:</strong> ${defaultValues?.approvedDate}</div>`
    //                 : defaultValues?.orderStatusId === 4
    //                     ? `<div style="text-align:right; margin-top:10px;">
    //             <strong>Approved By:</strong> ${defaultValues?.approvedBy} || <strong>Date:</strong> ${defaultValues?.approvedDate}<br /><br />
    //             <strong>Confirmed By:</strong> ${defaultValues?.confirmedBy} || <strong>Date:</strong> ${defaultValues?.confirmedDate}
    //          </div>`
    //                     : '';

    //         const NoteBlock = `<div style="padding:10px;"><strong>NOTES : "All other discounts will be as per our Price List."</strong></div>`;

    //         // Add order items table if any
    //         const orderItemsTable = orderItems.length > 0
    //             ? `
    //       <h3 style="margin-top:30px;text-align:center;">Order Items</h3>
    //       <table style="width:100%; border:1px solid #dee2e6; border-collapse:collapse;">
    //         <thead style="background-color:#e9ecef;">
    //           <tr>
    //             <th style="padding:8px; border:1px solid #dee2e6;">SI NO.</th>
    //             <th style="padding:8px; border:1px solid #dee2e6;">Unit</th>
    //             <th style="padding:8px; border:1px solid #dee2e6;">Product</th>
    //             <th style="padding:8px; border:1px solid #dee2e6;">GSM</th>
    //             <th style="padding:8px; border:1px solid #dee2e6;">SIZEA</th>
    //             <th style="padding:8px; border:1px solid #dee2e6;">SIZEB</th>
    //             <th style="padding:8px; border:1px solid #dee2e6;">Qty</th>
    //             <th style="padding:8px; border:1px solid #dee2e6;">CR Date</th>
    //             <th style="padding:8px; border:1px solid #dee2e6;">CC Date</th>
    //             <th style="padding:8px; border:1px solid #dee2e6; text-wrap:nowrap;">Basic Price (INR)</th>
    //           </tr>
    //         </thead>
    //         <tbody>
    //           ${orderItems.map((item, index) => `
    //             <tr style="background-color:${index % 2 === 0 ? '#f9f9f9' : '#ffffff'};">
    //               <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${index + 1}</td>
    //               <td style="padding:8px; border:1px solid #dee2e6; text-wrap:nowrap;">${item.unit || 'N/A'}</td>
    //               <td style="padding:8px; border:1px solid #dee2e6;">${item.productQuality || 'N/A'}</td>
    //               <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.gsm || 0}</td>
    //               <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.sizeA || 0}</td>
    //               <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.sizeB || 0}</td>
    //                <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.quantity || 'N/A'}</td>
    //               <td style="padding:8px; border:1px solid #dee2e6;">${item.crDate || 'N/A'}</td>
    //               <td style="padding:8px; border:1px solid #dee2e6;">${item.ccDate || 'N/A'}</td>
    //               <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.stdPrice || 0}</td>
    //             </tr>
    //           `).join('')}
    //         </tbody>
    //       </table>
    //     ` : '';

    //         return `
    //     <html>
    //       <body style="font-family: Segoe UI, sans-serif; font-size: 13px; color: #333;">
    //         <h3 style="text-align:center;">Customer Details</h3>
    //         <table style="width:100%; border:2px solid #dee2e6; border-radius:8px; border-collapse:collapse;">
    //           <tbody>
    //             ${tableRows}
    //           </tbody>
    //         </table>
    //         ${orderItemsTable}
    //          ${approvalBlock}
    //          ${NoteBlock}
    //          <p style='margin-top: 25px;'>Regards,<br><strong>Sripathi Paper and Boards Pvt Ltd</strong></p>
    //       </body>
    //     </html>
    //   `;
    //     }

    function generateEmailHTML(defaultValues, orderItems = []) {
        const rows = [
            { label: "Order Type", value: defaultValues?.orderType },
            { label: "Product Category", value: defaultValues?.productGroupMaster?.groupName },
            { label: "PO Number", value: defaultValues?.poNumber },
            { label: "PO Date", value: defaultValues?.purchaseDate ? new Date(defaultValues?.purchaseDate)?.toLocaleDateString("en-GB") : "N/A" },
            { label: "Order Id", value: defaultValues?.orderId },
            { label: "Dealer Name", value: defaultValues?.dealers?.customerName },
            { label: "Customer Name", value: defaultValues?.customers?.customerName },
            { label: "Bill To", value: defaultValues?.billTo },
            { label: "Transport By", value: defaultValues?.transportBy },
            { label: "Insurance", value: defaultValues?.insurance },
            { label: "Policy No", value: defaultValues?.policyNo },
            { label: "Remarks", value: defaultValues1?.remarks },
            { label: "Delivery Terms", value: defaultValues1?.deliveryTerms },
            { label: "Payment Terms", value: defaultValues1?.paymentTerms },
            { label: "Payment Notes", value: defaultValues1?.paymentNote },
            { label: "Delivery Address", value: defaultValues?.deliveryAddress },
        ].filter(prev => prev.value);

        let tableRows = '';
        for (let i = 0; i < rows.length; i += 2) {
            const row1 = rows[i];
            const row2 = rows[i + 1];
            if (row1.label === "Delivery Address" && !row2) {
                tableRows += `
      <tr style="background-color:${(i / 2) % 2 === 0 ? '#f9f9f9' : '#f1f3f5'}; border-bottom:1px solid #dee2e6;">
        <td style="padding:8px; border-right:1px solid #dee2e6; width:20%;">${row1.label}</td>
        <td style="padding:8px;" colspan="3">${row1.value}</td>
      </tr>
    `;
            } else {
                tableRows += `
      <tr style="background-color:${(i / 2) % 2 === 0 ? '#f9f9f9' : '#f1f3f5'}; border-bottom:1px solid #dee2e6;">
        <td style="padding:8px; border-right:1px solid #dee2e6; width:20%;">${row1.label}</td>
        <td style="padding:8px; width:30%;">${row1.value}</td>
        ${row2 ? `
          <td style="padding:8px; border-left:2px solid #dee2e6; border-right:1px solid #dee2e6; width:20%;">${row2.label}</td>
          <td style="padding:8px; width:30%;">${row2.value}</td>
        ` : '<td colspan="2"></td>'}
      </tr>
    `;
            }
            //         tableRows += `
            //   <tr style="background-color:${(i / 2) % 2 === 0 ? '#f9f9f9' : '#f1f3f5'}; border-bottom:1px solid #dee2e6;">
            //     <td style="padding:8px; border-right:1px solid #dee2e6; width:20%;">${row1.label}</td>
            //     <td style="padding:8px; width:30%;">${row1.value}</td>
            //     ${row2 ? `
            //       <td style="padding:8px; border-left:2px solid #dee2e6; border-right:1px solid #dee2e6; width:20%;">${row2.label}</td>
            //       <td style="padding:8px; width:30%;">${row2.value}</td>
            //     ` : '<td colspan="2"></td>'}
            //   </tr>
            // `;
        }
        // const approvalBlock =
        // defaultValues?.orderStatusId === 3
        //     ? `<div style="text-align:right; margin-top:10px;"><strong>Approved By:</strong> ${defaultValues?.approvedBy} || <strong>Date:</strong> ${defaultValues?.approvedDate}</div>`
        //     : defaultValues?.orderStatusId === 4 ?
        //              `
        //             <div style="text-align:right; margin-top:10px;">
        //     <strong>Approved By:</strong> ${defaultValues?.approvedBy} || <strong>Date:</strong> ${defaultValues?.approvedDate}<br /><br />
        //     <strong>Confirmed By:</strong> ${localStorage.getItem("userName")} || <strong>Date:</strong> ${new Date().toLocaleDateString('en-GB').replace(/\//g, '-')}
        //  </div>`
        // : '';

        const NoteBlock = `<div style="padding-top:20px;">
        <p><strong style ="color:red;">NOTES : </strong>All other discounts will be as per our Negotiated Terms.
        </p>
        <p>CRDD - Customer Request Delivery Date.</p>
        <p>CC Date - Customer Commitment Date.</p>
        </div>`;

        // Add order items table if any
        const orderItemsTable = orderItems.length > 0
            ? `
     <div style="margin-top:30px; text-align:center; background-color:#007bff; color:white; padding:10px; border:2px solid #0056b3; border-radius:6px;">
        <h3 style="margin:0;">ORDER ITEMS</h3>
      </div>
      <table style="width:100%; border:1px solid #dee2e6; border-collapse:collapse;">
        <thead style="background-color:#e9ecef;">
          <tr>
            <th style="padding:8px; border:1px solid #dee2e6;text-wrap:nowrap;text-align:center;">SI NO.</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-align:center;">Product</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-align:center;">GSM</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-wrap:nowrap;text-align:center;">SIZE A</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-wrap:nowrap;text-align:center;">SIZE B</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-wrap:nowrap;text-align:center;">Qty (MT)</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-align:center;">CRDD</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-align:center;">CC Date</th>
             <th style="padding:8px; border:1px solid #dee2e6;text-align:center;">Remarks</th>
            <th style="padding:8px; border:1px solid #dee2e6;text-align:center;">Basic Price (INR) /per MT</th>
          </tr>
        </thead>
        <tbody>
          ${orderItems.map((item, index) => `
            <tr style="background-color:${index % 2 === 0 ? '#f9f9f9' : '#ffffff'};">
              <td style="padding:8px; border:1px solid #dee2e6; text-align:center;">${index + 1}</td>
              <td style="padding:8px; border:1px solid #dee2e6;">${item.productQuality || 'N/A'}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.gsm || 0}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.sizeA || 0}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.sizeB || 0}</td>
               <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.quantity || 'N/A'}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:center;">${new Date(item.crDate)?.toLocaleDateString("en-GB") || 'N/A'}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:center;">${new Date(item.ccDate)?.toLocaleDateString("en-GB") || 'N/A'}</td>
               <td style="padding:8px; border:1px solid #dee2e6; text-align:left;">${item.specialInstructions || ''}</td>
              <td style="padding:8px; border:1px solid #dee2e6; text-align:right;">${item.stdPrice || 0}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    ` : '';

        return `
    <html>
      <body style="font-family: Segoe UI, sans-serif; font-size: 13px; color: #333;">
         <div style="text-align:center;background-color:#28a745; color:white; padding:10px;
         border:2px solid #1e7e34;margin-bottom:20px;">
  <h3 style="margin:0;">Thank You For Placing Order with SRIPATHI PAPER AND BOARDS</h3>
</div>

<div style="text-align:center;background-color:#007bff; color:white; padding:10px; border:2px solid #0056b3; border-radius:6px;">
  <h3 style="margin:0;">ORDER DETAILS</h3>
</div>
        
        <table style="width:100%; border:2px solid #dee2e6; border-radius:8px; border-collapse:collapse;">
          <tbody>
            ${tableRows}
          </tbody>
        </table>
        ${orderItemsTable}
         ${NoteBlock}
         <p style='margin-top: 25px;'>Regards,<br><strong>Sripathi Paper and Boards Pvt Ltd</strong></p>
        {{logo}}
      </body>
    </html>
  `;
    }

    const template1 = {
        fields:
            [
                {
                    title: "Remarks",
                    type: "textarea",
                    name: "remarks",
                    contains: "textarea",
                    inpprops: {
                    },
                },
                {
                    title: "Delivery Terms",
                    type: "select",
                    name: "deliveryTerms",
                    contains: "select",
                    options: deliveryTerms
                },
                {
                    title: "Payment Terms",
                    type: "select",
                    name: "paymentTerms",
                    contains: "Select",
                    options: payTerms,
                    // validationProps: "Payment Terms is Required"
                },
                ...(shoPaymentNoteField ? [{
                    title: "Payment Notes",
                    type: "text",
                    name: "paymentNote",
                    contains: "text",
                    validationProps: "Payment Notes is Required",
                    inpprops: {
                    },
                }] : []),
            ]
    }


    const template = {
        fields: [
            {
                title: 'Order Type',
                type: 'select',
                name: 'orderType',
                contains: 'Select',
                options: [{ value: "Domestic", label: "Domestic" }, { value: "Export", label: "Export" }],
                // validationProps: "Order Type is Required"
            },
            ...(orderItems.length > 0 ? [
                {
                    title: 'Product Category',
                    type: 'select',
                    name: 'productCategoryId',
                    contains: 'Select',
                    options: [{ value: defaultValues?.productCategoryId, label: (defaultValues?.productGroupMaster?.groupName || productCategory?.find(p => p.value == defaultValues.productCategoryId).label) }],
                    // validationProps: "Product Category is Required"
                }
            ] : [{
                title: 'Product Category',
                type: 'select',
                name: 'productCategoryId',
                contains: 'Select',
                options: productCategory,
                // validationProps: "Product Category is Required"
            }]),
            {
                title: "PO Number",
                type: "text",
                name: "poNumber",
                contains: "text",
                defaultValue: 100,
                inpprops: {},
                // validationProps: "Po No is Required"
            },
            {
                title: "PO Date",
                type: "date",
                name: "purchaseDate",
                contains: "date",
                inpprops: {
                    format: "dd/mm/yy",
                },
                // validationProps: "PO Date is Required"
            },
            {
                title: "Dealer Name / Direct Customer",
                type: 'searchSingleSelect',
                name: 'dealerDirectCustomer',
                contains: 'searchSingleSelect',
                options: consigneName,
                // validationProps: "Value is required",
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
                title: "Customer",
                type: 'searchSingleSelect', //searchSingleSelect
                name: 'customer',
                contains: 'searchSingleSelect',
                options: customerName,
                // validationProps: "Value is required",
            }] : []),
            {
                title: "Transport By",
                type: "select",
                name: "transportBy",
                contains: "select",
                inpprops: {
                },
                options: [{ value: "Self", label: "Self" }, { value: "Sripathi", label: "Sripathi" }]
            },
            {
                title: "Insurance",
                type: "select",
                name: "insurance",
                contains: "select",
                inpprops: {
                },
                options: [{ value: "Self", label: "Self" }, { value: "Sripathi", label: "Sripathi" }]
            },
            ...(showPolicyNo ? [
                {
                    title: "Policy No",
                    type: "text",
                    name: "policyNo",
                    contains: "text",
                    inpprops: {},
                    // validationProps: "Policy No is Required"
                },
            ] : []),
            // {
            //     title: "GST No",
            //     type: "text",
            //     name: "gstNo",
            //     contains: "text",
            //     inpprops: {},
                // validationProps: "GST No is Required"
            // },
            {
                title: "Delivery Address",
                type: "searchSingleSelect",
                name: "deliveryAddress1",
                contains: "searchSingleSelect",
                options: deliveryAdd,
                // validationProps: "Delivery Address is Required"
            },
            {
                title: "Enter Your Delivery Address",
                type: "textarea1",
                name: "deliveryAddress",
                contains: "textarea",
                inpprops: (showPolicyNo && showCustomer) ?
                    { md: 3, disable: disableDeliveryAddress } : (showPolicyNo || showCustomer) ? { md: 6, disable: disableDeliveryAddress } : { md: 9, disable: disableDeliveryAddress },
                // validationProps: "Delivery Address is Required"
            },

        ],
    };

    const loadCust1 = async (remark, Payment, paymentNotes, deliveryTerm) => {
        if (remark)
            setDefaultValues1((defaultValues1) => ({ ...defaultValues1, remarks: remark }))
        if (deliveryTerm)
            setDefaultValues1((defaultValues1) => ({ ...defaultValues1, deliveryTerms: deliveryTerm }))
        if (Payment) {
            setDefaultValues1((defaultValues1) => ({ ...defaultValues1, paymentTerms: Payment }))
            if (Payment == "Others") {
                setShowPaymentNoteField(true)
                setDefaultValues1((defaultValues1) => ({ ...defaultValues1, paymentNote: paymentNotes }))
            } else {
                setShowPaymentNoteField(false)
                setDefaultValues1((defaultValues1) => ({ ...defaultValues1, paymentNote: "" }))
            }
        }
    }

    // const loadCust = async (
    //     consignee,
    //     customer,
    //     purchaseDate,
    //     product,
    //     insurances,
    //     deliveryAdd1,
    //     bill,
    //     orderTypes,
    //     isEditMode
    // ) => {
    //     const updatedValues = {
    //         productCategoryId: product,
    //         dealerDirectCustomer: consignee,
    //         customer,
    //         deliveryAddress1: deliveryAdd1,
    //         insurance: insurances,
    //         orderType: orderTypes,
    //         billTo: bill,
    //     };

    //     try {
    //         const [
    //             checklistItems,
    //             dealers,
    //             paymentTerms,
    //             qualityByUnit,
    //             consigneeResponse,
    //             customerList,
    //             consigneeDeliveryAddrs,
    //             customerResponse,
    //             customerDeliveryAddrs,
    //         ] = await Promise.all([
    //             orderTypes
    //                 ? post(`${api}/orderCheckList/getCheckListByOrderType/${orderTypes}`, { rand: Math.random() })
    //                 : [],
    //             orderTypes
    //                 ? post(`${api}/customerMaster/getDealersByCustomerCategory/${orderTypes}`, { rand: Math.random() })
    //                 : [],
    //             product
    //                 ? post(`${api}/paymentTermsForCO/getPaymentTermsByProductCategoryId/${product}`, { rand: Math.random() })
    //                 : [],
    //             product
    //                 ? post(`${api}/productMaster/listQualityByProductCategoryId/${product}`)
    //                 : [],
    //             consignee ? get(`${api}/customerMaster/${consignee}`) : null,
    //             consignee
    //                 ? post(`${api}/customerMaster/listByDearlerAndDirectId`, { dealerId: consignee, customerCategory: orderTypes })
    //                 : [],
    //             consignee
    //                 ? post(`${api}/customerMaster/getAllDeliveryAddressByCustomerId/${consignee}`, { rand: Math.random() })
    //                 : [],
    //             customer ? get(`${api}/customerMaster/${customer}`) : null,
    //             customer
    //                 ? post(`${api}/customerMaster/getAllDeliveryAddressByCustomerId/${customer}`, { rand: Math.random() })
    //                 : [],
    //         ]);

    //         // Handle checklist & dealers
    //         setOrderItemCheckList(checklistItems?.length > 0 ? checklistItems : []);
    //         setConsigneName([{ value: "", label: "Select" }, ...(dealers || [])]);

    //         // Handle payment terms
    //         setPayTerms([
    //             { value: "", label: "Select" },
    //             ...(paymentTerms || []).map(({ paymentTerms }) => ({
    //                 value: paymentTerms,
    //                 label: paymentTerms,
    //             })),
    //         ]);

    //         // Handle quality
    //         setQuality([
    //             { value: "", label: "Select" },
    //             ...(qualityByUnit || []),
    //         ]);

    //         // Consignee data
    //         if (consigneeResponse) {
    //             const addr = consigneeResponse.customerAddress;
    //             const gst = consigneeResponse.customerGst;
    //             const name = consigneeResponse.customerName;

    //             updatedValues.address2 = addr;
    //             updatedValues.gstNumber2 = gst;
    //             updatedValues.dealerName = name;

    //             if (bill === "Self") {
    //                 if (!isEditMode) {
    //                     const isOthers = deliveryAdd1 === "Others";
    //                     updatedValues.deliveryAddress1 = customer !== customerId && !isOthers ? addr : deliveryAdd1;
    //                     if (!isOthers) {
    //                         updatedValues.deliveryAddress = deliveryAdd1;
    //                     } else {
    //                         updatedValues.deliveryAddress = defaultValues.deliveryAddress;
    //                     }
    //                 }
    //                 updatedValues.address1 = addr;
    //                 updatedValues.gstNumber1 = gst;
    //                 updatedValues.customerName = name;
    //                 updatedValues.customer = "";

    //                 const formatted = (consigneeDeliveryAddrs || []).map(({ deliveryAddress }) => ({
    //                     value: deliveryAddress,
    //                     label: deliveryAddress,
    //                 }));

    //                 setDeliveryAdd([
    //                     { value: addr, label: addr },
    //                     ...formatted,
    //                     { value: "Others", label: "Others" },
    //                 ]);

    //                 if (!isEditMode) {
    //                     if (deliveryAdd1 !== defaultValues.deliveryAddress1) {
    //                         updatedValues.deliveryAddress = deliveryAdd1 !== "Others" ? deliveryAdd1 : ""
    //                     }
    //                 }

    //             } else {
    //                 if (!isEditMode) {
    //                     updatedValues.deliveryAddress = "";
    //                     updatedValues.deliveryAddress1 = "";
    //                     setDeliveryAdd([{ value: "", label: "Select" }]);
    //                 }
    //             }

    //             if (selectedCategory !== orderTypes) {
    //                 setSelectedCategory(orderTypes);
    //             }

    //             setConsigneeId(consignee);
    //         }

    //         if (customerList?.length) {
    //             setCustomerName([{ value: "", label: "Select" }, ...customerList]);
    //         }

    //         // Customer data
    //         if (customerResponse) {
    //             const addr = customerResponse.customerAddress;
    //             const gst = customerResponse.customerGst;
    //             const name = customerResponse.customerName;

    //             updatedValues.address1 = addr;
    //             updatedValues.gstNumber1 = gst;
    //             updatedValues.customerName = name;

    //             if (bill === "Customer") {
    //                 if (!isEditMode) {
    //                     const isOthers = deliveryAdd1 === "Others";
    //                     updatedValues.deliveryAddress1 = customer !== customerId && !isOthers ? addr : deliveryAdd1;
    //                     if (!isOthers) {
    //                         updatedValues.deliveryAddress = deliveryAdd1;
    //                     } else {
    //                         updatedValues.deliveryAddress = defaultValues.deliveryAddress;
    //                     }
    //                 }

    //                 const formatted = (customerDeliveryAddrs || []).map(({ deliveryAddress }) => ({
    //                     value: deliveryAddress,
    //                     label: deliveryAddress,
    //                 }));

    //                 setDeliveryAdd([
    //                     { value: addr, label: addr },
    //                     ...formatted,
    //                     { value: "Others", label: "Others" },
    //                 ]);
    //                 if (!isEditMode) {
    //                     if (deliveryAdd1 !== defaultValues.deliveryAddress1) {
    //                         updatedValues.deliveryAddress = deliveryAdd1 !== "Others" ? deliveryAdd1 : ""
    //                     }
    //                 }
    //             } else {
    //                 if (!isEditMode) {
    //                     updatedValues.address1 = updatedValues.address2;
    //                     updatedValues.gstNumber1 = updatedValues.gstNumber2;
    //                     updatedValues.customer = "";
    //                     updatedValues.deliveryAddress = updatedValues.address2;
    //                     updatedValues.deliveryAddress1 = updatedValues.address2;
    //                     setcustomerId("");
    //                 }
    //             }

    //             if (selectedCategory !== orderTypes) {
    //                 setSelectedCategory(orderTypes);
    //             }

    //             setcustomerId(customer);
    //         }

    //         setShowPolicyNo(insurances === "Self");
    //         if (purchaseDate) {
    //             setSelectedPODate(purchaseDate);
    //         }

    //         setShowCustomer(bill === "Customer");
    //         setEnableEdit(bill !== defaultValues?.billTo && consignee !== defaultValues?.dealerDirectCustomer && customer !== defaultValues?.customer)

    //         if (defaultValues.orderType && orderTypes !== defaultValues.orderType) {
    //             Object.assign(updatedValues, {
    //                 dealerDirectCustomer: "",
    //                 deliveryAddress: "",
    //                 deliveryAddress1: "",
    //                 customer: "",
    //                 address1: "",
    //                 address2: "",
    //                 gstNumber1: "",
    //                 gstNumber2: "",
    //             });
    //             setDeliveryAdd([{ value: "", label: "Select" }, { value: "Others", label: "Others" }]);
    //             setCustomerName([{ value: "", label: "Select" }])
    //         }

    //         setDefaultValues((prev) => ({
    //             ...prev,
    //             ...updatedValues,
    //         }));

    //     } catch (error) {
    //         console.error("Error loading customer data:", error);
    //     }
    // };

    const loadCust = async (
        consignee,
        customer,
        purchaseDate,
        product,
        insurances,
        deliveryAdd1,
        bill,
        orderTypes,
        isEditMode
    ) => {
        const updatedValues = {
            productCategoryId: product,
            dealerDirectCustomer: consignee,
            customer,
            deliveryAddress1: deliveryAdd1,
            insurance: insurances,
            orderType: orderTypes,
            billTo: bill,
        };

        setDisableDeliveryAddress(deliveryAdd1 !== "Others")

        try {
            const [
                checklistItems,
                dealers,
                paymentTerms,
                deliveryTerm,
                qualityByUnit,
                consigneeResponse,
                customerList,
                consigneeDeliveryAddrs,
                customerResponse,
                customerDeliveryAddrs,
            ] = await Promise.all([
                orderTypes
                    ? post(`${api}/orderCheckList/getCheckListByOrderType/${orderTypes}`, { rand: Math.random() })
                    : [],
                orderTypes
                    ? post(`${api}/customerMaster/getDealersByCustomerCategory/${orderTypes}`, { rand: Math.random() })
                    : [],
                orderTypes
                    ? post(`${api}/paymentTermsForCO/getPaymentTermsByOrderType/${orderTypes}`, { rand: Math.random() })
                    : [],
                orderTypes
                    ? post(api + `/deliveryTermsForCo/getDeliveryTermsByOrderType/${orderTypes}`, { "rand": Math.random() })
                    : [],
                product
                    ? post(`${api}/productMaster/listQualityByProductCategoryId/${product}`)
                    : [],
                consignee ? get(`${api}/customerMaster/${consignee}?rand=${Math.random()}`) : null,
                consignee
                    ? post(`${api}/customerMaster/listByDearlerAndDirectId`, { dealerId: consignee, customerCategory: orderTypes })
                    : [],
                consignee
                    ? post(`${api}/customerMaster/getAllDeliveryAddressByCustomerId/${consignee}`, { rand: Math.random() })
                    : [],
                customer ? get(`${api}/customerMaster/${customer}?rand=${Math.random()}`) : null,
                customer
                    ? post(`${api}/customerMaster/getAllDeliveryAddressByCustomerId/${customer}`, { rand: Math.random() })
                    : [],
            ]);

            // Handle checklist & dealers
            setOrderItemCheckList(checklistItems?.length > 0 ? checklistItems : []);
            setConsigneName([{ value: "", label: "Select" }, ...(dealers || [])]);
            if (userType === "ClientUser" && !consignee) {
                updatedValues.dealerDirectCustomer = dealers[0]?.value;
            }
            // Handle payment terms
            setPayTerms([
                { value: "", label: "Select" },
                ...(paymentTerms || []).map(({ paymentTerms }) => ({
                    value: paymentTerms,
                    label: paymentTerms,
                })),
            ]);

            setDeliveryTerms([{ value: "", label: "Select" }, ...deliveryTerm])

            // Handle quality
            setQuality([
                { value: "", label: "Select" },
                ...(qualityByUnit || []),
            ]);

            // Consignee data
            if (consigneeResponse) {
                const addr = consigneeResponse.customerAddress;
                const gst = consigneeResponse.customerGst;
                const name = consigneeResponse.customerName;

                updatedValues.address2 = addr;
                updatedValues.gstNumber2 = gst;
                updatedValues.dealerName = name;

                if (bill === "Self") {
                    if (consigneeResponse.kycStatus !== "Completed") {
                        AlertHandler("Customer KYC Documents are Mandatory for direct billing to Dealer. Since KYC Verification is pending for this Dealer. Please Send KYC Documents to SRIPATHI Sales Co-Ordinator & get KYC Verfied for this Customer.", "danger")
                        setDisabledSave(true)
                        return;
                    }
                    else if (consigneeResponse.kycStatus === "Completed" && (defaultValues?.orderStatusId != 2 && defaultValues?.orderStatusId != 3)) {
                        setDisabledSave(false)
                    }
                    if (consignee !== consgineeId) {
                        updatedValues.deliveryAddress = addr;
                        updatedValues.deliveryAddress1 = addr;
                    } else {
                        updatedValues.deliveryAddress = defaultValues.deliveryAddress;
                        updatedValues.deliveryAddress1 = deliveryAdd1;
                    }
                    updatedValues.address1 = addr;
                    updatedValues.gstNumber1 = gst;
                    updatedValues.customerName = name;

                    const formatted = (consigneeDeliveryAddrs || []).map(({ deliveryAddress }) => ({
                        value: deliveryAddress,
                        label: deliveryAddress,
                    }));

                    setDeliveryAdd([
                        { value: addr, label: addr },
                        ...formatted,
                        { value: "Others", label: "Others" },
                    ]);

                    if (!isEditMode) {
                        if (deliveryAdd1 !== defaultValues.deliveryAddress1) {
                            //  console.log("======running in delivyeradd1")
                            updatedValues.deliveryAddress = deliveryAdd1 !== "Others" ? deliveryAdd1 : ""
                        }
                    }

                } else {
                    if (!isEditMode) {
                        // console.log("======run")
                        updatedValues.deliveryAddress = "";
                        updatedValues.deliveryAddress1 = "";
                        setDeliveryAdd([{ value: "", label: "Select" }]);
                    }
                }

                if (selectedCategory !== orderTypes) {
                    setSelectedCategory(orderTypes);
                }

                setConsigneeId(consignee);
            }

            if (customerList?.length) {
                setCustomerName([{ value: "", label: "Select" }, ...customerList]);
            }

            // Customer data
            if (customerResponse) {
                const addr = customerResponse.customerAddress;
                const gst = customerResponse.customerGst;
                const name = customerResponse.customerName;

                updatedValues.address1 = addr;
                updatedValues.gstNumber1 = gst;
                updatedValues.customerName = name;

                if (bill === "Customer") {
                    if (customerResponse.kycStatus !== "Completed") {
                        AlertHandler("Customer KYC Documents are Mandatory for direct billing to Customer. Since KYC Verification is pending for this Customer. Please Send KYC Documents to SRIPATHI Sales Co-Ordinator & get KYC Verfied for this Customer.", "danger")
                        setDisabledSave(true)
                        return;
                    }
                    else if (customerResponse.kycStatus === "Completed" && (defaultValues?.orderStatusId != 2 && defaultValues?.orderStatusId != 3)) {
                        setDisabledSave(false)
                    }
                    if (customer !== customerId) {
                        updatedValues.deliveryAddress = addr;
                        updatedValues.deliveryAddress1 = addr;
                    } else {
                        updatedValues.deliveryAddress = defaultValues.deliveryAddress;
                        updatedValues.deliveryAddress1 = deliveryAdd1;
                    }
                    const formatted = (customerDeliveryAddrs || []).map(({ deliveryAddress }) => ({
                        value: deliveryAddress,
                        label: deliveryAddress,
                    }));

                    setDeliveryAdd([
                        { value: addr, label: addr },
                        ...formatted,
                        { value: "Others", label: "Others" },
                    ]);
                    if (!isEditMode) {
                        if (deliveryAdd1 !== defaultValues.deliveryAddress1) {
                            updatedValues.deliveryAddress = deliveryAdd1 !== "Others" ? deliveryAdd1 : ""
                        }
                    }
                } else {
                    if (!isEditMode) {
                        updatedValues.address1 = updatedValues.address2;
                        updatedValues.gstNumber1 = updatedValues.gstNumber2;
                        updatedValues.customer = "";
                        updatedValues.deliveryAddress = updatedValues.address2;
                        updatedValues.deliveryAddress1 = updatedValues.address2;
                        setcustomerId("");
                    }
                }

                if (selectedCategory !== orderTypes) {
                    setSelectedCategory(orderTypes);
                }

                setcustomerId(customer);
            }

            setShowPolicyNo(insurances === "Self");
            if (purchaseDate) {
                setSelectedPODate(purchaseDate);
            }

            setShowCustomer(bill === "Customer");
            setEnableEdit(bill !== defaultValues?.billTo && consignee !== defaultValues?.dealerDirectCustomer && customer !== defaultValues?.customer)

            if (defaultValues.orderType && orderTypes !== defaultValues.orderType) {
                Object.assign(updatedValues, {
                    dealerDirectCustomer: "",
                    deliveryAddress: "",
                    deliveryAddress1: "",
                    customer: "",
                    address1: "",
                    address2: "",
                    gstNumber1: "",
                    gstNumber2: "",
                });
                setDeliveryAdd([{ value: "", label: "Select" }, { value: "Others", label: "Others" }]);
                setCustomerName([{ value: "", label: "Select" }])
            }

            if (bill === "Customer" && consignee != consgineeId) {
                updatedValues.deliveryAddress1 = ""
                updatedValues.deliveryAddress = ""
                updatedValues.address1 = ""
                updatedValues.gstNumber1 = ""
                updatedValues.customer = "";
                setDeliveryAdd([{ value: "", label: "Select" }, { value: "Others", label: "Others" }]);
            }

            setDefaultValues((prev) => ({
                ...prev,
                ...updatedValues,
            }));

        } catch (error) {
            console.error("Error loading customer data:", error);
        }
    };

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
            loadCust(watchValues[0], watchValues[1], watchValues[2], watchValues[3], watchValues[4], watchValues[5], watchValues[6], watchValues[7], enableEdit);
            setPrevWatchValues([...watchValues]);
        }
    }


    function validate1(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;

        if (
            watchValues.some(
                (value, index) =>
                    value !== prevWatchValues1[index] &&
                    value !== "" &&
                    value !== undefined
            )
        ) {
            loadCust1(watchValues[0], watchValues[1], watchValues[2], watchValues[3]);
            setPrevWatchValues1([...watchValues]);
        }
    }

    const steps =
        (userType === "ClientUser" && !showOnlyPrev) ? [
            { title: "Order Details", icon: <FaIcons.FaUser color="#474746" /> },
            { title: `Order Item`, icon: <FaIcons.FaPlus color="#474746" /> },
            { title: "Preview Order", icon: <FaIcons.FaRegEye color="#474746" /> },
        ] : showOnlyPrev ? [{ title: "Preview Order", icon: <FaIcons.FaRegEye color="#474746" /> }] : [
            { title: "Order Details", icon: <FaIcons.FaUser color="#474746" /> },
            { title: `Order Item`, icon: <FaIcons.FaPlus color="#474746" /> },
            { title: "Documents", icon: <FaIcons.FaUpload color="#474746" /> },
            { title: `Check List For - ${defaultValues?.orderType}`, icon: <FaIcons.FaList color="#474746" /> },
            { title: `Review Order ${(defaultValues?.orderStatusId < 2 && defaultValues?.reviewedBy) ? "Modified" : ""}`, icon: <FaIcons.FaEye color="#474746" /> },
            { title: "Preview Order", icon: <FaIcons.FaRegEye color="#474746" /> },
            // { title: `Approve Order ${(defaultValues?.orderStatusId < 3 && defaultValues?.approvedBy) ? "Modified" : ""}`, icon: <FaIcons.FaCheckCircle color="#474746" /> },
            { title: `Order Confirmation ${(defaultValues?.orderStatusId < 4 && defaultValues?.confirmedBy) ? "Modified" : ""}`, icon: <FaIcons.FaUserCheck color="#474746" /> },

        ]

    const history = useHistory()
    const [step, setStep] = useState(MoveToPage ? MoveToPage : 1);

    if (selectedDevPath && props?.componentMap[selectedDevPath]) {
        const SelectedComponent = props?.componentMap[selectedDevPath];
        return (
            <SelectedComponent selectedDevPath={selectedDevPath} componentMap={props?.componentMap} setSelectedDevPath={setSelectedDevPath} />
        );
    }

    const roleSave = async (Role) => {
        if (orderItems.length < 1) {
            AlertHandler("Order Items should have at least one item", "danger");
            return;
        }

        if (Role.rowId) {
            const updatedValues = { ...Role, coDetails: orderItems, "rand": Math.random() };

            const newRole = await put(api + '/api/orders/update', updatedValues);
            if (response.ok) {
                const updatedData = (newRole.orderStatusId == 1 || newRole.orderStatusId === 0) ? orderData.map(p => p.rowId == newRole.rowId ? newRole : p) : [];
                const { coDetails } = newRole;
                console.log("payment===>", coDetails);
                const orderItemsRes = coDetails.map((item, index) => ({
                    ...item,
                    uniqueId: index + 1, // Adding uniqueID starting from 1
                }))
                setOrderItems(orderItemsRes);
                AlertHandler("Order Updated Successfully", 'success');

                if (userType === "Internal" && Role.orderStatusId === 1) {
                    setStep(3)
                } else if (userType === "Internal" && Role.orderStatusId === 4) {
                    history.push("/sales/sendToProduction");
                }
                else {
                    const pathName =
                        // newRole.orderStatusId === 0 ?
                        '/sales/customerOrder'
                    //  : "/sales/reviewOrder"
                    userType === "ClientUser" ? setStep(3) : history.push(pathName);
                }
            } else {
                AlertHandler("Failed To Save", "danger");
            }
        } else {
            const updatedValues = { ...Role, coDetails: orderItems, orderStatusId: 0, "rand": Math.random() };
            setData(updatedValues)
            const newRole = await post(api + '/api/orders/create', updatedValues);
            if (response.ok) {
                const { coDetails } = newRole;
                const orderItemsRes = coDetails.map((item, index) => ({
                    ...item,
                    uniqueId: index + 1, // Adding uniqueID starting from 1
                }))
                setOrderItems(orderItemsRes);
                AlertHandler("Order Saved Successfully", "success");
                userType === "ClientUser" ? setStep(3) : history.push("/sales/customerOrder");
                setDefaultValues({ ...newRole })
            } else {
                AlertHandler("Failed To Save", "danger");
            }
        }

    }

    const saveOrder = (values) => {
        if (values.id) {
            setOrderItems(orderItems.map((ord) => (ord.uniqueId === values.uniqueId ? values : ord)));
        } else {
            const newRowId = orderItems.length + 1;
            const newRow = { ...values, id: newRowId };
            setOrderItems([...orderItems, newRow]);
        }
    };

    const validateOrder = (value) => {
        return orderItems.some(p => p.productQuality == value.productQuality && p.gsm == value.gsm && p.sizeA == value.sizeA && p.sizeB == value.sizeB && p.crDate == value.crDate)
    }

    const validateOrderForEdit = (value) => {
        return orderItems.some(p => p.productQuality == value.productQuality && p.gsm == value.gsm && p.sizeA == value.sizeA && p.sizeB == value.sizeB && p.crDate == value.crDate && p.uniqueId != value.uniqueId)
    }

    const showFormHandler = (item, action, disable) => () => {
        console.log(action);
        if (action === "Instruction") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '68%',
                    modalLeft: '16%',
                    selectedForm: (
                        <Instruction
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={item}
                        />
                    ),
                    showModal: true,
                })
            );
        } else if (action === "calculateInches") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '30%',
                    modalLeft: '36%',
                    selectedForm: (
                        <CalculateInches
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={item}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action == "item") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '65%',
                    modalLeft: '17%',
                    selectedForm: (
                        <OrderItems
                            saveOrder={saveOrder}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            orderItems={orderItems}
                            selectedPODate={selectedPODate}
                            selectedUnit={selectedUnit}
                            handleEdit={handleEdit}
                            quality={quality}
                            range={range}
                            selectedCategory={selectedCategory}
                            defaultValue={defaultValues}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action === "Delete") {
            handleEdit(action, item)
        }
        else if (action == "Edit") {
            setDefaultValueForOrderItem({ ...item })
        }
        else if (action === "Office") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '48%',
                    modalLeft: '26%',
                    selectedForm: (
                        <OfficeUse
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            handleEdit={handleEdit}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action == "Qty") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '40%',
                    modalLeft: '30%',
                    selectedForm: (
                        <CreateSchedule
                            selectedItem={item}
                            onCancel={props.onCancel}
                            handleEdit={handleEdit}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action == "specs") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '60%',
                    modalLeft: '22%',
                    selectedForm: (
                        <OrderSpecification
                            selectedItem={item}
                            orderType={defaultValues?.orderType}
                            productCategoryId={defaultValues?.productCategoryId}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            saveDetails={handleEdit}
                            disabledSave={disabledSave ? disabledSave : false}
                            buttonName={disable} />
                    ),
                    showModal: true,
                })
            );
        } else if (action === "showDiscount") {

            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '80%',
                    modalLeft: '12%',
                    selectedForm: (
                        <Popupcard title="Discount List">
                            <NewTable data={discountItems} cols={DiscountDetailsTable(discountItems)} rows={100} ></NewTable>
                        </Popupcard>
                    ),
                    showModal: true,
                })
            );
        }
    }

    const handleEdit = (action, rowData) => {

        if (action === "Delete") {
            setOrderItems(orderItems => (
                orderItems.filter(obj => obj.uniqueId != rowData.uniqueId)
            ));
        }
        if (action === "Add") {
            const valid = validateOrder(rowData)
            if (!valid) {
                const maxUniqueID = orderItems.reduce((maxID, item) => Math.max(maxID, item.uniqueId), 0);
                const newOrderItem = {
                    ...rowData,
                    specStatus: "Pending",
                    uniqueId: maxUniqueID + 1
                };
                setOrderItems([...orderItems, newOrderItem]);
                AlertHandler("Item Saved Successfully", "success")
            } else {
                AlertHandler("Duplicate Not Allowed", "danger")
            }
            dispatch(modalActions.hideModalHandler())
        }

        if (action === "Edit") {
            const valid = validateOrderForEdit(rowData)
            if (!valid) {
                setOrderItems(orderItems.map((ord) => (ord.uniqueId == rowData.uniqueId ? rowData : ord)));
                AlertHandler("Item Updated Successfully", "success");
                setDefaultValueForOrderItem(null)

            } else {
                AlertHandler("Duplicate Not Allowed", "danger")
            }
            dispatch(modalActions.hideModalHandler())
        }
    }

    const handleFinalSubmit = () => {
        if (orderItems?.some(p => p.specStatus === "Pending")) {
            AlertHandler("All Order Item Specification, must be Verified (Should be in Green Color)", "danger")
            return;
        }
        onSubmit(defaultValues);
    };

    const getValidSalesExeEmail = async (dealerDirectCustomer, productCategoryId, unit) => {

        const params = new URLSearchParams({
            dealerDirectCustomer,
            productCategoryId,
            unit,
            Rand: Math.random()
        });

        const obj = await post(api + "/api/orders/getValidSalesExeMail?" + params.toString());
        return [defaultValues?.dealers?.emailId, obj, "orders@sripathi.net"]?.filter(Boolean)
    }

    const handleFinalSubmit3 = async () => {
        const getHtml = generateEmailHTML(defaultValues, orderItems);
        const recipients = await getValidSalesExeEmail(defaultValues.dealerDirectCustomer, defaultValues.productCategoryId, orderItems?.[0]?.unit);
        const obj = await post(api + `/api/orders/sendEmail`, { html: getHtml, toList: recipients, rand: Math.random() });
        console.log("obj====>send email", obj);
        if (obj) {
            AlertHandler(obj?.message, obj?.status);
            history.push("/sales/confirmOrder")
        }

    }

    const handleEditForReview = (action, newVal, rowdata) => {
        // const calculateAmounts = (item) => {
        //     const stdPrice = parseFloat(item.stdPrice) || 0;
        //     const freightRebate = parseFloat(item.freightRebate) || 0;
        //     const reelRebate = parseFloat(item.reelRebate) || 0;
        //     const dealerDiscount = parseFloat(item.dealerDiscount) || 0;
        //     const addDiscount = parseFloat(item.addDiscount) || 0;

        //     const grossAmount = (stdPrice - (freightRebate + reelRebate + dealerDiscount + addDiscount)) * ((parseFloat(rowdata.quantity)) || 0);
        //     const gstAmount = grossAmount * ((rowdata?.product?.gstPercentage) / 100);
        //     const netAmount = grossAmount + gstAmount;

        //     return {
        //         ...item,
        //         orderPrice: grossAmount.toFixed(2),
        //         netAmt: netAmount.toFixed(2),
        //     };
        // };

        setOrderItems(prev =>
            prev.map(p => p.uniqueId == rowdata?.uniqueId ? { ...p, [action]: newVal } : p)
        )
    };

    const storeValueInState = async (values) => {
        if (values.rowId) {
            if (!showCustomer) {
                values.customer = values.dealerDirectCustomer;
            }
            if (values.billTo === "Customer" && values.dealerDirectCustomer == values.customer) {
                values.billTo = "Self";
            }
            values.policyNo = values.insurance === "Self" ? values.policyNo : ""
            const updatedValues = { ...values, coDetails: orderItems, "rand": Math.random() };
            const newRole = await put(api + '/api/orders/update', updatedValues);
            if (newRole)
                AlertHandler("Order Details Updated Successfully", "success");
            else
                AlertHandler("Order Details Updated UnSuccessfully", "danger");
        }
        setDefaultValues({ ...defaultValues, ...values, policyNo: values.insurance === "Self" ? values.policyNo : "" })
        setEnableOrderItems(true)
        setStep(2)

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


    function onSubmit(values) {
        const updatedValues = { ...values, company: "Sripathi Paper & Boards Pvt Ltd" };
        if (!showCustomer) {
            updatedValues.customer = values.dealerDirectCustomer;
            updatedValues.address1 = values.address2;
            updatedValues.gstNumber1 = values.gstNumber2;
            updatedValues.customerName = values.dealerName;
            updatedValues.orderType = values.orderType;
        }
        roleSave(updatedValues);
    }

    async function onSubmit1(values) {

        if (orderItems?.some(p => !p.ccDate)) {
            setDefaultValues1({ ...values })
            AlertHandler("Customer Confirmation Date is Required");
            return;
        }

        if (orderItems?.some(p => Number(p.stdPrice) <= 0)) {
            const invalidItems = orderItems.filter(p => Number(p.stdPrice) <= 0);
            const invalidDetails = invalidItems.map((p, i) => (
                <li key={i}>{p.productQuality} - {p.gsm}</li>
            ));
            setDefaultValues1({ ...values });
            AlertHandler(<p>
                <strong>Price amount should be greater than zero for:</strong>
                <ol>
                    {invalidDetails}
                </ol>
            </p>, "danger");
            return;
        }

        const obj = await post(api + `/schedule/update`, { ...values, reviewOrders: orderItems, "rand": Math.random() })
        if (response.ok) {
            const { coDetails } = obj;
            setDefaultValues1({ ...obj })
            setDefaultValues({ ...obj })
            setOrderItems(coDetails);
            setDisabledSave((obj?.orderStatusId === 2 || obj?.orderStatusId === 3));
            AlertHandler("Order Reviewed", "success");
            if (values?.orderStatusId === 4) {
                history.push("/sales/sendToProduction");
            } else
                history.push("/sales/reviewOrder");
        } else {
            AlertHandler("Failed To Save", "danger")
        }
    }

    const handleNext = () => step < steps.length && setStep(step + 1);
    const handleBack = () => step > 1 && setStep(step - 1);

    const updateFunction = async (updatedValues) => {
        const statusapi = `/api/orders/updatestatus`;
        console.log("update===>", updatedValues)
        const newOrder = await post(api + statusapi, { ...updatedValues, orderStatusId: 1 });
        if (response.ok) {
            if (newOrder?.orderStatusId == 1) {
                AlertHandler(<p>Thank You for placing the order with Us.<br />Your order will be reviewed and acknowleged within 48hrs.</p>, 'success')
                setTimeout(() => {
                    history.push("/sales/customerOrder");
                }, 2000);
            } else {
                dispatch(modalActions.hideModalHandler())
                AlertHandler("Order Successfully Cancelled", "success")
            }
        } else {
            dispatch(modalActions.hideModalHandler())
            AlertHandler("Order Failed To Cancel", "danger")
        }
    }

    const renderContent = () => {
        if (userType === "ClientUser" && !showOnlyPrev) {
            switch (step) {
                case 1:
                    return <><CreateForm
                        template={template}
                        rowwise={rowWiseFields}
                        rowColors={rowColors}
                        watchFields={["dealerDirectCustomer", "customer", "purchaseDate", "productCategoryId", "insurance", "deliveryAddress1", "billTo", "orderType"]}
                        validate={validate}
                        onSubmit={storeValueInState}
                        onCancel={props.onCancel}
                        defaultValues={defaultValues}
                        btButtons={<table
                            style={{
                                width: '100%',
                                borderSpacing: '0',
                                fontFamily: 'Segoe UI, sans-serif',
                                fontSize: '14px',
                                color: '#333',
                                border: '2px solid #dee2e6',
                                borderRadius: '8px',
                                overflow: 'hidden',
                            }}
                        >
                            <tbody>
                                {[
                                    { label: "Dealer Address", value: defaultValues?.address2 },
                                    { label: "Dealer GST No", value: defaultValues?.gstNumber2 },
                                    { label: "Customer Address", value: defaultValues?.address1 },
                                    { label: "Customer GST No", value: defaultValues?.gstNumber1 }
                                ].map((item, index) => (
                                    <tr
                                        key={index}
                                        style={{
                                            backgroundColor: index % 2 === 0 ? '#f9f9f9' : '#f1f3f5',
                                            borderBottom: '1px solid #dee2e6'
                                        }}
                                    >
                                        <td
                                            style={{
                                                padding: '10px 16px',
                                                fontWeight: '600',
                                                borderRight: '1px solid #dee2e6',
                                                width: '35%',
                                            }}
                                        >
                                            {item.label}
                                        </td>
                                        <td style={{ padding: '10px 16px' }}>
                                            {item.value || <em>Not Provided</em>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>}
                        buttonName={disabledSave ? "" : "Save"}
                    />
                    </>;
                case 2:
                    return <div >
                        {/* {showFormHandler({},"item")()} */}
                        {!disabledSave &&
                            <OrderItems
                                saveOrder={saveOrder}
                                onCancel={() => dispatch(modalActions.hideModalHandler())}
                                orderItems={orderItems}
                                selectedPODate={selectedPODate}
                                selectedUnit={selectedUnit}
                                handleEdit={handleEdit}
                                quality={quality}
                                range={range}
                                selectedCategory={selectedCategory}
                                defaultValue={defaultValues}
                                selectedItem={defaultValueForOrderItem}
                                changedNo={Math.random()}
                            />
                        }
                        <NewTable data={orderItems} cols={OrderGridTable(showFormHandler, disabledSave, defaultValues)} rows={100} ></NewTable>
                        <div style={{ display: 'flex', justifyContent: "space-between" }}>
                            <div>
                                <Button onClick={showFormHandler({}, "Instruction")} style={{ margin: "15px" }}>Instruction</Button>
                            </div>
                            <div>
                                {!disabledSave && (<><Button style={{ margin: "15px" }} onClick={handleFinalSubmit} >Save</Button>
                                    <Button variant="danger" style={{ margin: "15px" }}>Cancel</Button></>)}
                            </div>
                        </div>
                    </div >
                case 3:
                    const previewData = [
                        { label: "Order Type", value: defaultValues?.orderType },
                        { label: "Product Category", value: defaultValues?.productGroupMaster?.groupName },
                        { label: "PO Number", value: defaultValues?.poNumber },
                        { label: "PO Date", value: defaultValues?.purchaseDate ? new Date(defaultValues?.purchaseDate)?.toLocaleDateString("en-GB") : "" },
                        { label: "Order Id", value: defaultValues?.orderId },
                        // { label: "Dealer Name", value: defaultValues?.dealers?.customerName },
                        // { label: "Customer Name", value: defaultValues?.customers?.customerName },
                        { label: "Bill To", value: defaultValues?.billTo },
                        { label: "Transport By", value: defaultValues?.transportBy },
                        ...(defaultValues?.billTo === "Self" ?
                            [{ label: "Dealer Name", value: defaultValues?.dealers?.customerName },
                            { label: "Dealer Address", value: defaultValues?.address2 },
                            { label: "Dealer GST No.", value: defaultValues?.gstNumber2 }]
                            :
                            [{ label: "Dealer Name", value: defaultValues?.dealers?.customerName },
                            { label: "Dealer Address", value: defaultValues?.address2 },
                            { label: "Dealer GST No.", value: defaultValues?.gstNumber2 },
                            { label: "Customer Name", value: defaultValues?.customers?.customerName },
                            { label: "Customer Address", value: defaultValues?.address1 },
                            { label: "Customer GST No.", value: defaultValues?.gstNumber1 }]
                        ),
                        { label: "Insurance", value: defaultValues?.insurance },
                        { label: "Policy No", value: defaultValues?.policyNo },
                        { label: "Remarks", value: defaultValues1?.remarks },
                        { label: "Delivery Terms", value: defaultValues1?.deliveryTerms },
                        { label: "Payment Terms", value: defaultValues1?.paymentTerms },
                        { label: "Payment Notes", value: defaultValues1?.paymentNote },
                        // { label: "Dealer Address", value: defaultValues?.address2 },
                        // { label: "Dealer GST No.", value: defaultValues?.gstNumber2 },
                        // { label: "Customer Address", value: defaultValues?.address1 },
                        // { label: "Customer GST No.", value: defaultValues?.gstNumber1 },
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
                        <PreviewOrder orderItems={orderItems} defaultValues={defaultValues} />
                        {/* {defaultValues?.orderStatusId === 3 ? (
                            <div style={{ display: "flex", justifyContent: "flex-end" }}>
                                <span style={{ margin: "15px 15px 0 15px", fontWeight: "bold" }}>Approved By : {defaultValues?.approvedBy} || Approved Date : {defaultValues?.approvedDate}</span>
                            </div>
                        ) : defaultValues?.orderStatusId === 4 ? (<div style={{ display: "flex", alignItems: "flex-end", flexDirection: "column" }}>
                            <span style={{ margin: "15px", fontWeight: "bold" }}>Approved By : {defaultValues?.approvedBy} || Approved Date : {defaultValues?.approvedDate}</span><br />
                            <span style={{ margin: "0 15px 0 15px", fontWeight: "bold" }}>Confirmed By : {defaultValues?.confirmedBy} || Confirmed Date : {defaultValues?.confirmedDate}</span>
                        </div>) : (<></>)}
                        <div style={{ margin: "15px 0 0 15px" }}><strong style={{ color: "red" }}>Notes : All other discounts will be as per our Price List and All prices mentioned for per MTs basis.</strong></div> */}
                        {/* {(!disabledSave) ? ( */}
                        {defaultValues?.orderStatusId == 0 && (<div style={{ display: "flex", justifyContent: "flex-end" }}>
                            <Button variant="primary" onClick={() => updateFunction(defaultValues)} style={{ margin: "15px 15px 20px 15px" }}>Place Order</Button>
                        </div>)}
                    </>;
                default:
                    return null
            }
        } else if (showOnlyPrev) {

            const previewData = [
                { label: "Order Type", value: defaultValues?.orderType },
                { label: "Product Category", value: defaultValues?.productGroupMaster?.groupName },
                { label: "PO Number", value: defaultValues?.poNumber },
                { label: "PO Date", value: defaultValues?.purchaseDate ? new Date(defaultValues?.purchaseDate)?.toLocaleDateString("en-GB") : "" },
                { label: "Order Id", value: defaultValues?.orderId },
                { label: "Bill To", value: defaultValues?.billTo },
                ...(defaultValues?.billTo === "Self" ?
                    [{ label: "Dealer Name", value: defaultValues?.dealers?.customerName },
                    { label: "Dealer Address", value: defaultValues?.address2 },
                    { label: "Dealer GST No.", value: defaultValues?.gstNumber2 }]
                    :
                    [{ label: "Dealer Name", value: defaultValues?.dealers?.customerName },
                    { label: "Dealer Address", value: defaultValues?.address2 },
                    { label: "Dealer GST No.", value: defaultValues?.gstNumber2 },
                    { label: "Customer Name", value: defaultValues?.customers?.customerName },
                    { label: "Customer Address", value: defaultValues?.address1 },
                    { label: "Customer GST No.", value: defaultValues?.gstNumber1 }]
                ),
                { label: "Transport By", value: defaultValues?.transportBy },
                { label: "Insurance", value: defaultValues?.insurance },
                { label: "Policy No", value: defaultValues?.policyNo },
                { label: "Remarks", value: defaultValues1?.remarks },
                { label: "Delivery Terms", value: defaultValues1?.deliveryTerms },
                { label: "Payment Terms", value: defaultValues1?.paymentTerms },
                { label: "Payment Notes", value: defaultValues1?.paymentNote },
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
                <PreviewOrder orderItems={orderItems} defaultValues={defaultValues} />
                {
                    // defaultValues?.orderStatusId === 3 ? (
                    //     <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    //         <span style={{ margin: "15px 15px 0 15px", fontWeight: "bold" }}>Approved By : {defaultValues?.approvedBy} || Approved Date : {defaultValues?.approvedDate}</span>
                    //     </div>
                    // ) : 
                    defaultValues?.orderStatusId >= 4 ? (<div style={{ display: "flex", alignItems: "flex-end", flexDirection: "column" }}>
                        {/* <span style={{ margin: "15px", fontWeight: "bold" }}>Approved By : {defaultValues?.approvedBy} || Approved Date : {defaultValues?.approvedDate}</span><br /> */}
                        <span style={{ margin: "15px", fontWeight: "bold" }}>Confirmed By : {defaultValues?.confirmedBy} || Confirmed Date : {defaultValues?.confirmedDate ? new Date(defaultValues?.confirmedDate)?.toLocaleDateString("en-GB") : ""}</span>
                    </div>) : (<></>)}
            </>
        }
        else {
            switch (step) {
                case 1:
                    return <><CreateForm
                        template={template}
                        rowwise={rowWiseFields}
                        rowColors={rowColors}
                        watchFields={["dealerDirectCustomer", "customer", "purchaseDate", "productCategoryId", "insurance", "deliveryAddress1", "billTo", "orderType"]}
                        validate={validate}
                        onSubmit={storeValueInState}
                        onCancel={props.onCancel}
                        defaultValues={defaultValues}
                        btButtons={<table
                            style={{
                                width: '100%',
                                borderSpacing: '0',
                                fontFamily: 'Segoe UI, sans-serif',
                                fontSize: '14px',
                                color: '#333',
                                border: '2px solid #dee2e6',
                                borderRadius: '8px',
                                overflow: 'hidden',
                            }}
                        >
                            <tbody>
                                {[
                                    { label: "Dealer Address", value: defaultValues?.address2 },
                                    { label: "Dealer GST No", value: defaultValues?.gstNumber2 },
                                    { label: "Customer Address", value: defaultValues?.address1 },
                                    { label: "Customer GST No", value: defaultValues?.gstNumber1 }
                                ].map((item, index) => (
                                    <tr
                                        key={index}
                                        style={{
                                            backgroundColor: index % 2 === 0 ? '#f9f9f9' : '#f1f3f5',
                                            borderBottom: '1px solid #dee2e6'
                                        }}
                                    >
                                        <td
                                            style={{
                                                padding: '10px 16px',
                                                fontWeight: '600',
                                                borderRight: '1px solid #dee2e6',
                                                width: '35%',
                                            }}
                                        >
                                            {item.label}
                                        </td>
                                        <td style={{ padding: '10px 16px' }}>
                                            {item.value || <em>Not Provided</em>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>}
                        buttonName={disabledSave ? "" : "Save"}
                    />
                    </>;
                case 2:
                    return <div >
                        {/* {showFormHandler({},"item")()} */}
                        {!disabledSave && <OrderItems
                            saveOrder={saveOrder}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            orderItems={orderItems}
                            selectedPODate={selectedPODate}
                            selectedUnit={selectedUnit}
                            handleEdit={handleEdit}
                            quality={quality}
                            range={range}
                            selectedCategory={selectedCategory}
                            defaultValue={defaultValues}
                            selectedItem={defaultValueForOrderItem}
                            changedNo={Math.random()}
                        />}
                        <NewTable data={orderItems} cols={OrderGridTable(showFormHandler, disabledSave, defaultValues)} rows={100} ></NewTable>
                        <div style={{ display: 'flex', justifyContent: "space-between" }}>
                            <div>
                                <Button onClick={showFormHandler({}, "Instruction")} style={{ margin: "15px" }}>Instruction</Button>
                            </div>
                            <div>
                                {!disabledSave && (<><Button style={{ margin: "15px" }} onClick={handleFinalSubmit} >Save</Button>
                                    <Button variant="danger" style={{ margin: "15px" }}>Cancel</Button></>)}
                            </div>
                        </div>
                    </div >

                case 3:
                    return <FileUpload disabled={disabledSave} entryId={defaultValues.rowId} entryType={defaultValues?.orderType} />;
                case 4:
                    return <>
                        <NewTable cols={OrderCheckList()} data={orderItemCheckList} rows={10} />
                    </>
                case 5:

                    return <>
                        {!disabledSave ? (<div>
                            <CreateForm
                                template={template1}
                                rowwise={rowWiseFields1}
                                watchFields={["remarks", "paymentTerms", "paymentNote", "deliveryTerms"]}
                                rowColors={rowColors}
                                validate={validate1}
                                onSubmit={onSubmit1}
                                onCancel={props.onCancel}
                                defaultValues={defaultValues1}
                                btButtons={
                                    <div
                                        style={
                                            ((reset ? reset?.orderStatusId > 1 : false) && !disabledSave)
                                                ?
                                                {} :
                                                {}
                                        }
                                    >

                                        <NewTable data={orderItems} cols={ReviewOrderTable(showFormHandler, handleEditForReview, discountError, setDiscountError, defaultValues)} rows={100} title={"Upload Necessary Docs Before Review"}></NewTable>
                                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                                            {/* <div style={{ margin: "20px 0 0 15px" }}>
                                                <strong style={{ color: "red" }}>Notes : </strong>All prices mentioned for per MT basis.
                                                </div> */}
                                            {defaultValues?.orderStatusId === 1 && defaultValues?.reviewedBy ? (
                                                <div style={{ margin: "15px 0 0 15px", fontWeight: "bold" }}>
                                                    <span >Previously Reviewed By : {defaultValues?.reviewedBy} || Previously Reviewed Date : {defaultValues?.reviewedDate ? new Date(defaultValues?.reviewedDate)?.toLocaleDateString("en-GB") : ""}</span>
                                                </div>
                                            ) : (
                                                <div style={{ margin: "15px 0 0 15px", fontWeight: "bold" }}>
                                                    <span>Reviewed By : {defaultValues?.reviewedBy} || Reviewed Date : {defaultValues?.reviewedDate ? new Date(defaultValues?.reviewedDate)?.toLocaleDateString("en-GB") : ""}</span>
                                                </div>
                                            )}</div>
                                    </div>
                                }
                                buttonName={((reset ? reset?.orderStatusId >= 1 : false) && !disabledSave) ? ("Save"

                                    // <div style={{ display: "flex", justifyContent: "flex-end" }}>
                                    //     <Button style={{ margin: "15px" }} onClick={handleFinalSubmit1}>Save</Button>
                                    //     <Button variant="danger" style={{ margin: "15px" }}>Cancel</Button>
                                    // </div>
                                ) : ("")}
                            />

                        </div>) : (
                            <div
                                style={
                                    ((reset ? reset?.orderStatusId > 1 : false) && !disabledSave)
                                        ?
                                        {} :
                                        {}
                                }
                            >

                                <NewTable data={orderItems} cols={ReviewOrderTable(showFormHandler, handleEditForReview, discountError, setDiscountError, defaultValues)} rows={100} ></NewTable>
                                <div style={{ display: "flex", justifyContent: "space-between" }}>
                                    {/* <div style={{ margin: "20px" }}><strong style={{ color: "red" }}>Notes : </strong>All prices mentioned for per MT basis.</div> */}
                                    {defaultValues?.orderStatusId === 1 && defaultValues?.reviewedBy ? (
                                        <div style={{ margin: "15px", fontWeight: "bold" }}>
                                            <span >Previously Reviewed By : {defaultValues?.reviewedBy} || Previously Reviewed Date : {defaultValues?.reviewedDate ? new Date(defaultValues?.reviewedDate)?.toLocaleDateString("en-GB") : ""}</span>
                                        </div>
                                    ) : (
                                        <div style={{ margin: "15px", fontWeight: "bold" }}>
                                            <span>Reviewed By : {defaultValues?.reviewedBy} || Reviewed Date : {defaultValues?.reviewedDate ? new Date(defaultValues?.reviewedDate)?.toLocaleDateString("en-GB") : ""}</span>
                                        </div>
                                    )}</div>
                            </div>
                        )}

                    </>
                case 6:
                    const previewData = [
                        { label: "Order Type", value: defaultValues?.orderType },
                        { label: "Product Category", value: defaultValues?.productGroupMaster?.groupName },
                        { label: "PO Number", value: defaultValues?.poNumber },
                        { label: "PO Date", value: defaultValues?.purchaseDate ? new Date(defaultValues?.purchaseDate)?.toLocaleDateString("en-GB") : "" },
                        { label: "Order Id", value: defaultValues?.orderId },
                        { label: "Bill To", value: defaultValues?.billTo },
                        ...(defaultValues?.billTo === "Self" ?
                            [{ label: "Dealer Name", value: defaultValues?.dealers?.customerName },
                            { label: "Dealer Address", value: defaultValues?.address2 },
                            { label: "Dealer GST No.", value: defaultValues?.gstNumber2 }]
                            :
                            [{ label: "Dealer Name", value: defaultValues?.dealers?.customerName },
                            { label: "Dealer Address", value: defaultValues?.address2 },
                            { label: "Dealer GST No.", value: defaultValues?.gstNumber2 },
                            { label: "Customer Name", value: defaultValues?.customers?.customerName },
                            { label: "Customer Address", value: defaultValues?.address1 },
                            { label: "Customer GST No.", value: defaultValues?.gstNumber1 }]
                        ),
                        { label: "Transport By", value: defaultValues?.transportBy },
                        { label: "Insurance", value: defaultValues?.insurance },
                        { label: "Policy No", value: defaultValues?.policyNo },
                        { label: "Remarks", value: defaultValues1?.remarks },
                        { label: "Delivery Terms", value: defaultValues1?.deliveryTerms },
                        { label: "Payment Terms", value: defaultValues1?.paymentTerms },
                        { label: "Payment Notes", value: defaultValues1?.paymentNote },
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
                        <PreviewOrder orderItems={orderItems} defaultValues={defaultValues} />
                        {
                            // defaultValues?.orderStatusId === 3 ? (
                            //     <div style={{ display: "flex", justifyContent: "flex-end" }}>
                            //         <span style={{ margin: "15px 15px 0 15px", fontWeight: "bold" }}>Approved By : {defaultValues?.approvedBy} || Approved Date : {defaultValues?.approvedDate}</span>
                            //     </div>
                            // ) : 
                            defaultValues?.orderStatusId === 4 ? (<div style={{ display: "flex", alignItems: "flex-end", flexDirection: "column" }}>
                                {/* <span style={{ margin: "15px", fontWeight: "bold" }}>Approved By : {defaultValues?.approvedBy} || Approved Date : {defaultValues?.approvedDate}</span><br /> */}
                                <span style={{ margin: "15px", fontWeight: "bold" }}>Confirmed By : {defaultValues?.confirmedBy} || Confirmed Date : {defaultValues?.confirmedDate ? new Date(defaultValues?.confirmedDate)?.toLocaleDateString("en-GB") : ""}</span>
                            </div>) : (<></>)}
                        {/* <div style={{ margin: "15px 0 0 15px" }}><strong style={{ color: "red" }}>Notes : All other discounts will be as per our Price List and All prices mentioned for per MTs basis.</strong></div>
                {(!disabledSave)  
                        <div style={{ display: "flex", justifyContent: "flex-end" }}>
                            <Button variant="primary" onClick={handleFinalSubmit3} style={{ margin: "15px 15px 15px 15px" }}>Mail To Customer</Button>
                        </div> */}
                    </>;
                // case 7:
                //     return <ApprovalPage selectedItem={defaultValues}
                //     />;
                case 7:
                    return <ConfirmedOrder selectedItem={defaultValues}
                        handleFinalSubmit3={handleFinalSubmit3} orderItems={orderItems} conversionPoints={conversionPoints} setOrderItems={setOrderItems} />;
                default:
                    return null;
            }
        }
    };

    const totalSteps = steps.length;
    const completedPercent = ((step - 1) / (totalSteps - 1)) * 100;

    const orderStatusId = defaultValues?.orderStatusId;
    const disabledSteps = [];
    if (userType === "ClientUser") {
        if (!enableOrderItems) {
            disabledSteps.push(2, 3);
        } else if (!orderStatusId && orderStatusId != 0) {
            disabledSteps.push(3);
        }
    } else {
        if (!enableOrderItems) {
            disabledSteps.push(2, 3, 4, 5, 6, 7, 8);
        } else if ((!orderStatusId || orderStatusId === 0)) {
            disabledSteps.push(3, 4, 5, 6, 7, 8);
        } else if (orderStatusId === 1) {
            disabledSteps.push(7, 8)
        }
    }

    const isNextDisabled = disabledSteps.includes(step + 1);


    return (
        <div className={classes.wizardContainer}>
            {/* Stepper */}
            {/* Global Add Icon (top-right corner of the page) */}
            {/* <FaIcons.FaArrowLeft color="#000"
                className={classes.addIconTopRight}
                onClick={() => history.push("/released")} /> */}
            {!showOnlyPrev && (<>
                {(step === 3 && userType === "ClientUser") && (
                    <FaIcons.FaHome
                        className={classes.addIconTopRight}
                        title="Go Back"
                        style={{
                            fontSize: "35px",
                            cursor: "pointer",
                            color: "#007bff",
                            filter: "drop-shadow(0 0 1px #007bff)",
                            backgroundColor: "white",
                            borderRadius: "45px",
                            width: "40px",
                            height: "40px",
                            padding: "8px 3px"
                        }}
                        onClick={() => history.push("/sales/customerOrder")}
                    />
                )}
                <div className={classes.stepper} style={{ "--stepper-width": userType === "ClientUser" ? "900px" : "1300px" }}>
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
                </div></>)
            }

            {/* Wizard Card */}
            <div className={classes.wizardCard} style={(step === 5 || step === 2 || step === 1 || step === 6 || step === 7 || userType === "ClientUser") ? { maxWidth: "1150px" } : {}}>
                <div className={classes.greenHeader} style={(step === 5 || step === 2 || step === 1 || step === 6 || step === 7 || userType === "ClientUser") ? { maxWidth: "1150px" } : {}}>
                    {
                        // steps[step - 1].title === "Cust. Details" ? "Customer Details" : 
                        steps[step - 1].title === "Order Item" ? `Order Item - ${defaultValues?.dealerName} / ${defaultValues?.customerName}` : steps[step - 1].title}
                    {(step === 5) && (
                        <FaIcons.FaEye className={classes.addIconInside}
                            onClick={showFormHandler({}, 'showDiscount')}
                            title="View Discount"
                        />
                    )}

                </div>

                <div className={classes.stepContent} style={(step === 5 || step === 2 || step === 1 || step === 6 || step === 7 || userType === "ClientUser") ? { maxWidth: "1150px", backgroundColor: "white" } : {}}>
                    {renderContent()}
                </div>
            </div>

            {!showOnlyPrev && (<div className={classes.stepButtons}>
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

export default BookOrderWizard;