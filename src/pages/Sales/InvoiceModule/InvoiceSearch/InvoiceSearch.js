import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, SimpleCard, CreateForm, NewTable, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, MaterialItemForm
} from '../../../../Components/CommonImports/CommonImports'
import Spinner from '../../../../Components/loader/Spinner';
import InvoiceTable from './Table/InvoiceTable';
import { useHistory } from '../../../../Components/CommonImports/CommonImports';
import CancelInvoice from '../ApproveInvoice/CancelInvoice';
import { saveAs } from "file-saver"

const rowWiseFields = 4;
function InvoiceSearch(props) {

    const history = useHistory()
    const [waiting, setWaiting] = useState(false)
    const { get, post, cache, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState([])
    const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
    const [status, setStatus] = useState([{ value: "", label: "Select" }]);
    const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
    const [anchorEl, setAnchorEl] = useState(null);
    const searchFields = [
        { label: "From Date", name: "fromDate", type: "date" },
        { label: "To Date", name: "toDate", type: "date" },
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
            name: "statusId",
            type: "select",
            options: status
        },
    ];

    const handleDealerChange = async (dealerId) => {
        const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": dealerId });
        if (response.ok && customerList.length > 0) {
            setCustomerName([{ value: "", label: "Select" }, { value: dealerId, label: "Self" }, ...customerList])
        } else {
            setCustomerName([{ value: "", label: "Select" }, { value: dealerId, label: "Self" }])
        }
    }


    const [filters, setFilters] = useState({
        fromDate: '',
        toDate: '',
        dealerDirectCustomer: '',
        customer: '',
        statusId: ""
    });

    useEffect(() => {
        loadInitialData();
    }, []);

    const loadInitialData = useCallback(async () => {
        const obj = await post(api + "/orderInvoice/loadData", { rand: Math.random() })
        if (obj.length > 0) {
            const filteredData = obj.filter(item => item.statusId != 50)
            setData(filteredData)
        }
        const initialConsignee = await get(api + "/customerMaster/loadDealerAndDirectOptions");
        if (initialConsignee.length > 0)
            setConsigneName([{ value: "", label: "Select" }, ...initialConsignee]);

        const invoiceStatus = await post(api + "/orderInvoice/loadStatus");
        if (invoiceStatus.length > 0)
            setStatus([{ value: "", label: "Select" }, ...invoiceStatus]);
    }, []);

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

    const cancelInvoice = async (values) => {
        const obj = await post(api + "/orderInvoice/cancelInvoice", { ...values, rand: Math.random() })
        if (response.ok) {
            AlertHandler("Invoice Cancalled Successfully", "success");
            await loadInitialData();
        } else {
            AlertHandler("Failed to Cancel Invoice", "danger")
        }
    }

    const handleGenerateInvoice = async (rowData) => {
    try {
      const orderapi = "/orderInvoice/reportForInvoice";
      const returnObject = await post(api + orderapi, rowData);
      if (response.ok) {
        const blob = await response.blob();
        const now = new Date();
        const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;
        const fileName = `Invoice_${formattedDate}.pdf`;
        saveAs(blob, fileName)
      } else {
        AlertHandler('Error downloading the document: Response data is undefined.', "danger");
      }
    } catch (error) {
      console.error('Error during download:', error);
    }
  }

    const showFormHandler = (item, action) => () => {
        if (action === "Edit") {
            const { invoiceDetails, ...rest } = item;
            const path = item?.invoiceType === "Order Invoice" ? '/sales/addNewInvoice' : '/sales/manualInvoice'
            history.push(path, {
                selectedItem: item,
                invoiceDetails: invoiceDetails,
                reset: rest,
            });
        }
        else if (action === "view") {
            const { invoiceDetails, ...rest } = item;
            history.push('/sales/addNewInvoice', {
                selectedItem: item,
                invoiceDetails: invoiceDetails,
                reset: rest,
                showPreview: true,
            });
        } else if (action === "cancel") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '45%',
                    modalLeft: '27%',
                    selectedForm: (
                        <CancelInvoice
                            selectedItem={item}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            cancelInvoice={cancelInvoice}
                        />
                    ),
                    showModal: true,
                })
            );
        }else if(action === "print")handleGenerateInvoice(item)
    }

    const handleFilterClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleApplyFilter = async () => {
        setWaiting(true)
        const obj = await post(api + "/orderInvoice/searchInvoice", { ...filters, rand: Math.random() })
        if (obj.length > 0) {
            setData(obj)
        } else {
            setData([])
        }
        handleClose();
        setWaiting(false)
    };

    const handleExcelDownload = () => {

    }

    return (
        <div className={classes.container} >
            {waiting && <Spinner />}
            <SimpleCard md={12}>
                <NewTable cols={InvoiceTable(showFormHandler)}
                    data={data}
                    showPlusCircle={true}
                    handleAddClick={() => history.push("/sales/addNewInvoice")}
                    showExcelIcon={true}
                    handleExcelIcon={handleExcelDownload}
                    striped
                    title="Invoice Reports"
                    rows={25}
                    searchFields={searchFields}
                    handleFilterClick={handleFilterClick}
                    anchorEl={anchorEl}
                    handleClose={handleClose}
                    filters={filters}
                    handleFilterChange={handleFilterChange}
                    setFilters={setFilters}
                    handleApplyFilter={handleApplyFilter}
                    filterColor={filters?.fromDate ? "red" : "green"}
                />
            </SimpleCard>
        </div>
    );
}

export default InvoiceSearch;


