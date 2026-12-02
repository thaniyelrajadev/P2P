import React, { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import api from '../../../../Api';
import useFetch, { Provider } from "use-http";
import ViewPriceListTable from './ViewPriceListTable';
import { modalActions, NewTable, useHistory } from '../../../../Components/CommonImports/CommonImports';

function ViewPriceList(props) {

    const userType = localStorage.userType
    const { get, post, response, loading, error } = useFetch({ data: [] });
    // const [custObj,setCustObj]=useState(null)
    const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }])
    const [region, setRegion] = useState([{ value: "", label: "Select" }])
    const history = useHistory();
    const [data, setData] = useState([]);
    const activityId = useSelector((state) => state.sideBar.activityId);
    const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);
    const [anchorEl, setAnchorEl] = useState(null);

    const searchFields = [
        { label: "From Date", name: "fromDate", type: "date" },
        { label: "To Date", name: "toDate", type: "date" },
        { label: "Region", name: "regionName", type: "select", options: region },
        {
            label: "Status", name: "priceStatus", type: "select", options:
                [
                    { value: "", label: "Select" },
                    { value: "Created", label: "Created" },
                    { value: "Verified", label: "Verified" },
                    { value: "Approved", label: "Approved" },
                    { value: "Rejected", label: "Rejected" },
                ]
        },
        { label: "Product Category", name: "productCategoryId", type: "select", options: productCategory },
        {
            name: "activityId",
            type: "hidden",
        }
    ];
    const [filters, setFilters] = useState(filtersData ? {
        fromDate: filtersData?.fromDate || '',
        toDate: filtersData?.toDate || '',
        productCategoryId: filtersData?.productCategoryId || '',
        regionName: filtersData?.regionName || '',
        priceStatus: filtersData?.priceStatus || '',
        activityId: filtersData?.activityId || ''
    } : {
        fromDate: '',
        validTo: '',
        productCategoryId: '',
        regionName: '',
        priceStatus: '',
        activityId: ''
    });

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
        const searchPrice = await post(api + "/priceListMaster/searchPriceMaster", {
            ...filters,
            // ...(userType === "ClientUser" ? { regionName : custObj?.region} : {}),
            "rand": Math.random()
        });
        if (searchPrice.length > 0) {
            setData(searchPrice)
        } else {
            setData([])
        }
        handleClose();
    };

    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
        state.alertProps.showAlert,
        state.alertProps.alertMessage,
        state.alertProps.alertVariant,
    ]);

    const loadInitialProduct = useCallback(async () => {
        // const loadData = await post(api + "/priceListMaster/categories", { "rand": Math.random() });
        const loadData = await post(api + "/priceListMaster/priceListMastersForApproval", { "rand": Math.random() });
        if (loadData.length > 0) {
            setData(loadData)
        }

        const initialProductGroup = await post(api + "/productGroup/getAllProductGroupsDTO", { "rand": Math.random() });
        if (initialProductGroup.length > 0) {
            setProductCategory([{ value: "", label: "Select" }, ...initialProductGroup]);
        }

         const initialRegion = await get(api + `/regionMaster/loadOptions?rand=${Math.random()}`);
        if (initialRegion.length > 0) {
            setRegion([{ value: "", label: "Select" }, ...initialRegion]);
        }
    }, [get, response]);

    useEffect(() => { loadInitialProduct() }, [loadInitialProduct])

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
        if (action === "view") {
            history.push("/master/priceUpload", {
                item: item,
                productCategory1: productCategory,
                isView: true,
            })
        }
    };

    return (
        <div className={classes.container} >
            <SimpleCard md={12}>
                <NewTable cols={ViewPriceListTable(showFormHandler)}
                    title={"View Price"}
                    data={data} striped
                    // showPrintIcon={true}
                    // handlePrintIcon={() => handlePrintIcon()}
                    // showExcelIcon={true}
                    // handleExcelIcon={() => handleExcelIcon()}
                    searchFields={searchFields}
                    handleFilterClick={handleFilterClick}
                    anchorEl={anchorEl}
                    handleClose={handleClose}
                    filters={filters}
                    handleFilterChange={handleFilterChange}
                    setFilters={setFilters}
                    handleApplyFilter={handleApplyFilter}
                    filterColor={filters?.productCategoryId ? "red" : "green"}
                    rows={25} />
            </SimpleCard>
        </div>
    );
}

export default ViewPriceList;


