import React, { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import api from '../../../../Api';
import useFetch, { Provider } from "use-http";
import { NewTable, useHistory } from '../../../../Components/CommonImports/CommonImports';
import PriceRevisionTable from '../PriceApproval/PriceRevisionTable';

function PriceRevision(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }])
    const history = useHistory();
    const [data, setData] = useState([]);
    const activityId = useSelector((state) => state.sideBar.activityId);
    const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);
    const [anchorEl, setAnchorEl] = useState(null);

    const searchFields = [
        { label: "Product Category", name: "productCategoryId", type: "select", options: productCategory, required: true },
        {
            name: "activityId",
            type: "hidden",
        }
    ];
    const [filters, setFilters] = useState(filtersData ? {
        productCategoryId: filtersData?.productCategoryId || '',
        activityId: filtersData?.activityId || ''
    } : {
        productCategoryId: '',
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
            "priceRevision":true,
            "rand": Math.random()
        });
        if (searchPrice.length > 0) {
            setData(searchPrice)
        } else {
            setData([])
        }
        handleClose();
    };

    const loadInitialProduct = useCallback(async () => {
        const loadData = await post(api + "/priceListMaster/priceListMasters", { "rand": Math.random() });
        if (loadData.length > 0) {
            setData(loadData)
        }
        const initialProductGroup = await post(api + "/productGroup/getAllProductGroupsDTO", { "rand": Math.random() });
        if (initialProductGroup.length > 0) {
            setProductCategory([{ value: "", label: "Select" }, ...initialProductGroup]);
        }
    }, [get, response]);

    useEffect(() => { loadInitialProduct() }, [loadInitialProduct]) // componentDidMount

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
        console.log(action);
        if (action === "revision") {
            history.push("/master/priceUpload", {
                // item: { ...item, productName: item?.productGroup?.groupName, oldValidFrom: item.validFrom, oldValidTo: item.validTo,validFrom:item.validTo+1,validTo:"" },
                item: {
                    ...item,
                    productName: item?.productGroup?.groupName,
                    oldValidFrom: item.validFrom,
                    oldValidTo: item.validTo,
                    validFrom: new Date(new Date(item.validTo).getTime() + 24 * 60 * 60 * 1000)
                        .toISOString()
                        .split('T')[0], // gives next date in yyyy-mm-dd format
                    validTo: ""
                },
                disable: true,
                showApproval: false,
                productCategory1: productCategory,
                isRevision: true
            })
        }
    };

    return (
        <div className={classes.container} >
            {/* <SearchCard
                title="Price Master"
                buttonName="Add"
                onHeaderClick={showFormHandler({}, "Add")}
                bottonShow={showModal}
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Search" /> </SearchCard> */}
            <SimpleCard md={12}>
                <NewTable cols={PriceRevisionTable(showFormHandler)}
                    title={"Price Revision"}
                    data={data} striped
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

export default PriceRevision;


