import React, { useState, useEffect, useCallback, Suspense } from 'react';
import {
  SearchCard, SimpleCard, CreateForm, NewTable, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, ApprovalForm, UploadForm,
  useHistory,
  Popupcard
} from '../../../Components/CommonImports/CommonImports'
import { useLocation } from 'react-router-dom/cjs/react-router-dom.min';
import Spinner from '../../../Components/loader/Spinner';
import ConsolidatedOrdersTable from './Table/ConsolidatedOrdersTable';
import BookOrderWizard from '../AddOrder/BookOrderWizard';
import saveAs from "file-saver"
import { filterActions } from '../../../store/filter-slice';
import StatusForCancel from '../CoHdr/StatusForCancel';

function ConsolidatedOrders(props) {
  const userType = localStorage.getItem("userType")
  const location = useLocation();
  const { data1 } = location.state || {};
  const [data, setData] = useState(data1 ? data1 : []);
  const machineNames = localStorage.getItem('machineName');
  const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
    value: machine,
    label: machine,
  })) : [];
  const [unit, setUnit] = useState([{ value: '', label: 'Select' }, ...machineNamesArray]);
  const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
  const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
  const [payTerms, setPayTerms] = useState([{ value: "", label: "Select" }]);
  const [quality, setQuality] = useState([{ value: "", label: "Select" }]);
  const [orderStatus, setOrderStatus] = useState([{ value: "", label: "Select" }]);
  const { get, post, response, loading, error, put } = useFetch({ data: [] });
  const [anchorEl, setAnchorEl] = useState(null);
  const [waiting, setWaiting] = useState(false)
  const searchFields = [
    { label: "From Date", name: "fromDate", type: "date", required: true },
    { label: "To Date", name: "toDate", type: "date" },
    { label: "Unit", name: "unit", type: "text" },
    {
      label: "Dealer/Direct Cust",
      name: "dealerDirectCustomer",
      type: "select",
      // required:true,
      options: consigneName,
      onchange: (e) => {
        const dealerId = e.target.value;
        handleDealerChange(dealerId)
      }
    },
    {
      label: "Customer Name",
      name: "customer",
      type: "select",
      // required:true,
      options: customerName
    },
    {
      label: "Status",
      name: "orderStatusId",
      type: "select",
      options: orderStatus
    },
    {
      name: "activityId",
      type: "hidden",
    }
  ];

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

  const history = useHistory()
  const userId = Number(localStorage.getItem("userId"));
  const activityId = useSelector((state) => state.sideBar.activityId);
  const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);

  const [filters, setFilters] = useState(filtersData ? {
    unit: filtersData?.unit || '',
    fromDate: filtersData?.fromDate || "",
    toDate: filtersData?.toDate || '',
    dealerDirectCustomer: filtersData?.dealerDirectCustomer || '',
    customer: filtersData?.customer || '',
    orderStatusId: filtersData?.orderStatusId || '',
    activityId: filtersData?.activityId || ''
  } : {
    unit: '',
    fromDate: '',
    toDate: '',
    dealerDirectCustomer: '',
    customer: '',
    orderStatusId: "",
    activityId: activityId || ''
  });

  const handleDealerChange = async (dealerId) => {
    const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": dealerId });
    if (response.ok && customerList.length > 0) {
      setCustomerName([{ value: "", label: "Select" }, { value: dealerId, label: "Self" }, ...customerList])
    } else {
      setCustomerName([{ value: "", label: "Select" }, { value: dealerId, label: "Self" }])
    }
  }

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

    const initialUnit = await get(api + "/unitmaster/loadOptions");
    // const initialCust = await get(api + "/customerMaster/loadCustomerOptions");
    const initialConsignee = await get(api + "/customerMaster/loadDealerAndDirectOptions");
    const initialPaymentTerms = await get(api + "/patmentTerms/loadOptions");
    const initialQuality = await get(api + "/productMaster/loadQualityOptions");
    const initialOrderStatus = await post(api + "/api/orders/getOrderStatus", { "rand": Math.random() });

    if (initialUnit.length > 0)
      setUnit([...unit, ...initialUnit])
    // setCustomerName([...customerName, ...initialCust])
    if (initialConsignee.length > 0)
      setConsigneName([...consigneName, ...initialConsignee])
    if (initialPaymentTerms.length > 0)
      setPayTerms([...payTerms, ...initialPaymentTerms])
    if (initialQuality.length > 0)
      setQuality([...quality, ...initialQuality]);
    if (initialOrderStatus.length > 0) {
      setOrderStatus([
        { value: "", label: "Select" },
        ...initialOrderStatus
          ?.map(p =>
            p.label === "Draft"
              ? { ...p, label: "Send For Review" }
              : p
          )
          .filter(p => p.label !== "Ready For Production")
      ]);
    }

  }, [get, response]);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    loadData()
  }, []);


  const loadData = useCallback(async () => {
    setWaiting(true)
    const obj = await post(api + "/api/orders/getAllOrderForCustomer", { "id": Math.random(), "viewAllOrders": true })
    if (userType === "Internal" && obj.length > 0) {
      if (filtersData && filtersData?.activityId === activityId) {
        if (filtersData?.dealerDirectCustomer && filtersData?.dealerDirectCustomer > 0) {
          const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": filtersData?.dealerDirectCustomer });
          if (response.ok && customerList.length > 0) {
            setCustomerName([{ value: "", label: "Select" }, ...customerList])
          } else {
            setCustomerName([{ value: "", label: "Select" }])
          }
        }

        const filtered = obj.filter((item) => {

          const purchaseDate = new Date(item.purchaseDate);
          const from = filtersData.fromDate ? new Date(filtersData.fromDate) : null;
          const to = filtersData.toDate ? new Date(filtersData.toDate) : null;

          if (from && purchaseDate < from) return false;
          if (to && purchaseDate > to) return false;

          const firstUnit = item.coDetails && item.coDetails.length > 0
            ? item.coDetails[0].unit
            : null;

          return Object.entries(filtersData).every(([key, value]) => {
            if (["activityId", "fromDate", "toDate"].includes(key)) return true;
            if (key === "unit") {
              if (!value) return true; // skip if unit filter is empty
              // Normalize to string and trim whitespace before comparing
              return String(firstUnit)?.toLowerCase()?.trim() === String(value)?.toLowerCase()?.trim();
            }
            if (value === "" || value === null || value === undefined) return true;
            return item[key] == value;
          });
        });
        setData(filtered);
      }
      else {
        setData(obj?.filter(p => p.orderStatusId !== 5))
      }
    } else if (userType === "ClientUser") {
      const initialCusts = await get(api + `/customerMaster/customerMaster?random=${Math.random()}`);
      if (initialCusts.length > 0) {
        const subEntityIds = initialCusts
          .filter(p => p.dealerId == userId && p.customerType === "Sub Entity")
          .map(p => p.id);
        const dealerAndSubIds = [userId, ...subEntityIds];
        if (obj.length > 0) {
          const filteredData = obj.filter(
            p => dealerAndSubIds.includes(p.dealerDirectCustomer) && p.orderStatusId !== 5
          );
          setData(filteredData);
        }
      }
    }
    setWaiting(false)
  }, [])


  const showFormHandler = (item, action) => async () => {
    if (action === "View") {
      const { coDetails, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '85%',
          modalLeft: '10%',
          selectedForm: (
            <Popupcard title={`${item?.dealers?.customerName} || PO NO : ${item?.poNumber}`}>
              <BookOrderWizard
                onCancel={() => dispatch(modalActions.hideModalHandler())}
                selectedItem={{ ...item }}
                orderItems1={coDetails}
                reset={rest}
                orderData={data}
                disabled={true}
                MoveToPage={1}
                showOnlyPrev={true}
              />
            </Popupcard>

          ),
          showModal: true,
        })
      );
    }
    else if (action === "email") {
      const getConfirm = window.confirm("Confirm Send an Email");
      if (getConfirm) {
        sendMail(item);
      }
    }else if (action === "cancel") {
      const { coDetails, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '45%',
          modalLeft: '30%',
          selectedForm: (
            <StatusForCancel
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              orderSave={{}}
              orderItems={coDetails}
              defvalues={rest}
            />
          ),
          showModal: true,
        })
      );
    }
   
  };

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
      { label: "Remarks", value: defaultValues?.remarks },
      { label: "Delivery Terms", value: defaultValues?.deliveryTerms },
      { label: "Payment Terms", value: defaultValues?.paymentTerms },
      { label: "Payment Notes", value: defaultValues?.paymentNote },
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
    }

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

  const getValidSalesExeEmail = async (dealerDirectCustomer, productCategoryId, unit, emailId) => {

    const params = new URLSearchParams({
      dealerDirectCustomer,
      productCategoryId,
      unit,
      Rand: Math.random()
    });

    const obj = await post(api + "/api/orders/getValidSalesExeMail?" + params.toString());
    return [emailId, obj, "orders@sripathi.net"]?.filter(Boolean)
  }

  const sendMail = async (values) => {
    const getHtml = generateEmailHTML(values, values.coDetails);
    const recipients = await getValidSalesExeEmail(values.dealerDirectCustomer, values.productCategoryId, values?.coDetails?.[0]?.unit, values.dealers?.emailId);
    const obj = await post(api + `/api/orders/sendEmail`, { html: getHtml, toList: recipients, rand: Math.random() });
    if (obj) {
      AlertHandler(obj?.message, obj?.status);
    }
  }

  const handleFilterClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    if (e.target.name === "dealerDirectCustomer") {
      handleDealerChange(e.target.value);
    }
  };


  const handleApplyFilter = async () => {
    const orderapi = "/api/orders/searchOrderDetailsForCustomer";
    const returnObject = await post(api + orderapi, {
      ...filters,
      "viewAllOrders": true,
      "rand": Math.random()
    });
    if (returnObject.length > 0) {
      if (userType === "ClientUser") {
        setData(returnObject.filter(p => p.dealerDirectCustomer == userId))
      } else
        setData(returnObject)
    } else {
      setData([])
    }
    dispatch(
      filterActions.setFilters({
        ...filters, activityId: activityId
      })
    )
    handleClose();
  };

  const handleExcelDownload = async () => {
    const obj = await post(api + "/api/orders/excelReport", { ...filters, "viewAllOrders": true, "rand": Math.random() });
    if (response.ok) {
      const blob = await response.blob();
      const fileName = "OrderRegisterExcelReport.xlsx";
      saveAs(blob, fileName);
    } else {
      AlertHandler("Failed To Download", "danger")
    }
  }

  return (
    <div className={classes.container} >
      {waiting && <Spinner />}
      <SimpleCard md={12}>
        <NewTable cols={ConsolidatedOrdersTable(showFormHandler)}
          data={data}
          rows={25}
          striped
          title={`View Orders`}
          showExcelIcon={true}
          handleExcelIcon={handleExcelDownload}
          searchFields={searchFields}
          handleFilterClick={handleFilterClick}
          anchorEl={anchorEl}
          handleClose={handleClose}
          filters={filters}
          handleFilterChange={handleFilterChange}
          setFilters={setFilters}
          handleApplyFilter={handleApplyFilter}
          handleDealerChange={handleDealerChange}
          filterColor={filters?.fromDate ? "red" : "green"}
        />
      </SimpleCard>
    </div>
  );
}

export default ConsolidatedOrders;

