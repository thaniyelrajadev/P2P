import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, SimpleCard, CreateForm, NewTable, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, MaterialItemForm
} from '../../../../Components/CommonImports/CommonImports'
import Spinner from '../../../../Components/loader/Spinner';
import InvoiceTable from '../InvoiceSearch/Table/InvoiceTable';
import { useHistory } from '../../../../Components/CommonImports/CommonImports';

const rowWiseFields = 4;
function TrackOrderInvoice(props) {

    const history = useHistory()
    const [waiting, setWaiting] = useState(false)
    const { get, post, cache, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState([
        {
            companyName: "SRIPATHI PAPER & BOARDS PVT LTD",
            dealerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            customerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            companyLocation: "Testing Address1",
            invoiceNo: "INV-11/25-0001",
            invoiceDate: "2025-11-08",
            deliveryAddress: "Testing Address 12",
            totalAmount: 2498798,
            invoiceStatus: "Draft"
        },
        {
            companyName: "SRIPATHI PAPER & BOARDS PVT LTD",
            dealerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            customerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            companyLocation: "Testing Address1",
            invoiceNo: "INV-11/25-0001",
            invoiceDate: "2025-11-08",
            deliveryAddress: "Testing Address 12",
            totalAmount: 2498798,
            invoiceStatus: "Draft"
        },
        {
            companyName: "SRIPATHI PAPER & BOARDS PVT LTD",
            dealerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            customerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            companyLocation: "Testing Address1",
            invoiceNo: "INV-11/25-0001",
            invoiceDate: "2025-11-08",
            deliveryAddress: "Testing Address 12",
            totalAmount: 2498798,
            invoiceStatus: "Draft"
        },
        {
            companyName: "SRIPATHI PAPER & BOARDS PVT LTD",
            dealerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            customerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            companyLocation: "Testing Address1",
            invoiceNo: "INV-11/25-0001",
            invoiceDate: "2025-11-08",
            deliveryAddress: "Testing Address 12",
            totalAmount: 2498798,
            invoiceStatus: "Draft"
        },
        {
            companyName: "SRIPATHI PAPER & BOARDS PVT LTD",
            dealerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            customerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            companyLocation: "Testing Address1",
            invoiceNo: "INV-11/25-0001",
            invoiceDate: "2025-11-08",
            deliveryAddress: "Testing Address 12",
            totalAmount: 2498798,
            invoiceStatus: "Draft"
        }, {
            companyName: "SRIPATHI PAPER & BOARDS PVT LTD",
            dealerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            customerName: "SREE VINAYAGA PAPER & BOARDS PVT LTD",
            companyLocation: "Testing Address1",
            invoiceNo: "INV-11/25-0001",
            invoiceDate: "2025-11-08",
            deliveryAddress: "Testing Address 12",
            totalAmount: 2498798,
            invoiceStatus: "Draft"
        },
    ])
    const [anchorEl, setAnchorEl] = useState(null);
    const searchFields = [
        { label: "From Date", name: "fromDate", type: "date" },
        { label: "To Date", name: "toDate", type: "date" },
    ];


    const [filters, setFilters] = useState({
        fromDate: '',
        toDate: '',
    });

    useEffect(() => {
        loadInitialData();
    }, []);

    const loadInitialData = useCallback(async () => {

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

    const showFormHandler = (item, action) => () => {
        if (action === "Edit") {
            history.push('/sales/addNewInvoice', {
                selectedItem: item,
            });
        }
        else if (action === "view") {
            history.push('/sales/addNewInvoice', {
                selectedItem: item,
                showPreview:true,
            });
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
    };

    const handleApplyFilter = async () => {
        setWaiting(true)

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
                    striped
                    title="Track Order Invoice"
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

export default TrackOrderInvoice;


