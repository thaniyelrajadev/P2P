import React, { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import api from '../../../../Api';
import useFetch, { Provider } from "use-http";
import PriceMasterTable from './PriceMasterTable';
import { modalActions, NewTable, useHistory } from '../../../../Components/CommonImports/CommonImports';
import PriceHistory from '../PriceHistory/PriceHistory';

function PriceMaster(props) {

    const userType = localStorage.userType
    const { get, post, response, loading, error } = useFetch({ data: [] });
    // const [custObj,setCustObj]=useState(null)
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

    const loadInitialProductList = useCallback(async () => {
        const initialProductGroup = await post(api + "/productGroup/getAllProductGroupsDTO", { "rand": Math.random() });
        if (initialProductGroup.length > 0) {
            setProductCategory([{ value: "", label: "Select" }, ...initialProductGroup]);
        }
    }, [get, response]);

    useEffect(() => { loadInitialProductList() }, [loadInitialProductList]) // componentDidMount

    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
        state.alertProps.showAlert,
        state.alertProps.alertMessage,
        state.alertProps.alertVariant,
    ]);

    const loadInitialProduct = useCallback(async () => {
        // const loadData = await post(api + "/priceListMaster/categories", { "rand": Math.random() });
        const loadData = await post(api + "/priceListMaster/priceListMasters", { "rand": Math.random() });
        if (loadData.length > 0) {
            if (userType === "ClientUser") {
                // const obj = await get(api + `/customerMaster/${localStorage.userId}?rand=${Math.random()}`)
                // if (obj) {
                //     setCustObj(obj);
                setData(loadData)
                // }
            } else
                setData(loadData)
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
        console.log(action);
        if (action === "Edit") {
            history.push("/master/priceUpload", {
                item: { ...item, catName: item?.productGroup?.groupName },
                productCategory1: productCategory,
                isEdit: true
            })
        } else if (action === "view") {
            history.push("/master/priceUpload", {
                item: item,
                productCategory1: productCategory,
                isView: true,
            })
        }
        else if (action === "Req") {
            history.push("/master/priceUpload", {
                item: {
                    ...item, validFrom: item?.validTo,
                    validTo: "", copyValidFrom: item?.validFrom,
                    copyValidTo: item.validTo, isCopy: true
                },
                productCategory1: productCategory,
            })
        } else if (action === "History") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '75%',
                    modalLeft: '15%',
                    selectedForm: (
                        <PriceHistory
                            selectedItem={item}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                        />
                    ),
                    showModal: true,
                })
            );
        } else if (action === "prod") {
            history.push("/master/priceUpload", {
                isNew: true,
                item: item,
            })
        }
    };

    const handleAddClick = () => {
        history.push("/master/priceUpload", {
            isNew: true,
        })

    }

    return (
        <div className={classes.container} >
            <SimpleCard md={12}>
                <NewTable cols={PriceMasterTable(showFormHandler)}
                    title={userType === "ClientUser" ? "Price List Structure" : "Setup Pricing"}
                    data={data} striped
                    showPlusCircle={userType !== "ClientUser"}
                    handleAddClick={() => handleAddClick()}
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

export default PriceMaster;


