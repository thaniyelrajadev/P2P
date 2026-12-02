import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, SimpleCard, CreateForm, NewTable, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, MaterialItemForm
} from '../../../../Components/CommonImports/CommonImports'
import Spinner from '../../../../Components/loader/Spinner';
import { useHistory } from '../../../../Components/CommonImports/CommonImports';
import ApproveInvoiceTable from './ApproveInvoiceTable';
import CancelInvoice from './CancelInvoice';

const rowWiseFields = 4;
function ApproveInvoice(props) {

    const history = useHistory()
    const [waiting, setWaiting] = useState(false)
    const { get, post, cache, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState([])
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
        const obj = await post(api + "/orderInvoice/loadData", { rand: Math.random() })
        if (obj.length > 0) {
            const filteredData = obj?.filter(p => p.statusId == 20 || p.statusId == 30);
            setData(filteredData)
        }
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
        if (action === "approve") {
            const { invoiceDetails, ...rest } = item;
            history.push('/sales/addNewInvoice', {
                selectedItem: item,
                invoiceDetails: invoiceDetails,
                reset: rest,
                showApproval: true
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

    return (
        <div className={classes.container} >
            {waiting && <Spinner />}
            <SimpleCard md={12}>
                <NewTable cols={ApproveInvoiceTable(showFormHandler)}
                    data={data}
                    striped
                    title="Approve Invoice"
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

export default ApproveInvoice;


