import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, SimpleCard, CreateForm, NewTable, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, MaterialItemForm
} from '../../../Components/CommonImports/CommonImports'
import CoDetailTable from './Table/CoDetailTable';
import StatusTrackingForCO from './StatusTrackingForCO';
import { filterActions } from '../../../store/filter-slice';
import OrderQty from './Popup/OrderQty';
import OrderItemSearchForNewOrder from '../SendToProduction/Popup/OrderItemSearchForNewOrder';
import Spinner from '../../../Components/loader/Spinner';

const rowWiseFields = 4;
function CoDetailSearch(props) {

    const [waiting,setWaiting]=useState(false)
    const userType = localStorage.getItem("userType")
    const [statusOrder, setStatusOrder] = useState([])
    const { get, post, cache, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState([])
    const machineNames = localStorage.getItem('machineName');
    const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
        value: machine,
        label: machine,
    })) : [];
    const [unit, setUnit] = useState([{ value: '', label: 'Select' }, ...machineNamesArray]);
    const [product, setProduct] = useState([{ value: '', label: 'Select' }]);
    const [anchorEl, setAnchorEl] = useState(null);
    const searchFields = [
        { label: "Unit", name: "unit", type: "text" },
        { label: "Product", name: "productQuality", type: "select", options: product },
        { label: "GSM", name: "gsm", type: "number" },
        // { label: "SIZE A", name: "sizeA", type: "number" },
        // { label: "SIZE B", name: "sizeB", type: "number" },
        // {
        //   label: "Status",
        //   name: "orderStatusId",
        //   type: "select",
        //   options: [
        //     { value: "", label: "Select" },
        //     { value: 5, label: "Cancelled" }
        //   ]
        // },
        {
            name: "activityId",
            type: "hidden",
        }
    ];


    const activityId = useSelector((state) => state.sideBar.activityId);
    const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);

    const [filters, setFilters] = useState(filtersData ? {
        unit: filtersData?.unit || '',
        productQuality: filtersData?.productQuality || "",
        gsm: filtersData?.gsm || '',
        // sizeA: filtersData?.sizeA || '',
        // sizeB: filtersData?.sizeB || '',
        // // orderStatusId: filtersData?.orderStatusId || '',
        activityId: filtersData?.activityId || ''
    } : {
        unit: '',
        productQuality: '',
        gsm: '',
        // sizeA: filtersData?.sizeA || '',
        // sizeB: filtersData?.sizeB || '',
        // // orderStatusId: "",
        activityId: activityId || ''
    });

    useEffect(() => {
        loadInitialData();
    }, []);

    const loadInitialData = useCallback(async () => {

        setWaiting(true)
        // const orderApi = (userType=="ClientUser" || userType=="Internal")?`/api/orderItemsForTest/getAllOrderItemsByPoNo/${receivedData?.poNo}`:"/api/orderItemsForTest/getAllOrderItems"
        const orderApi = `/api/orderItemsForTest/getAllNewSoDetails`;
        const obj = await post(api + orderApi, { "rand": Math.random() });
        if (obj.length > 0) {
            // const filteredData = obj.filter(p => unit.some(prev => prev.value == p.unit))
            if (filtersData && filtersData?.activityId === activityId && userType !== "ClientUser") {
                const filtered = obj.filter((item) => {
                    return Object.entries(filtersData).every(([key, value]) => {
                        if (["activityId"].includes(key)) return true;
                        if (value === "" || value === null || value === undefined) return true;
                        const itemValue = item[key] !== null && item[key] !== undefined ? item[key].toString().toLowerCase() : "";
                        const filterValue = value.toString().toLowerCase();
                        return itemValue.includes(filterValue);
                    });
                });
                setData(filtered);
            }
            else setData(obj)
        }

        const obj1 = await post(api + `/api/orderItemsForTest/getAllOrderStatus`, { "id": Math.random() })
        if (obj1.length > 0)
            setStatusOrder(obj1)

        const initialProduct = await get(api + `/productMaster/loadQualityOptions?rand=${Math.random()}`)
        if (initialProduct.length > 0)
            setProduct(initialProduct)

        setWaiting(false)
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
        if (action == "Status") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '50%',
                    modalLeft: '28%',
                    selectedForm: (
                        <OrderItemSearchForNewOrder
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            showTable={false}
                        />
                    ),
                    showModal: true,
                })
            );
            // dispatch(
            //     modalActions.showModalHandler({
            //         selectedData: { ...item },
            //         modalWidth: '45%',
            //         modalLeft: '33%',
            //         selectedForm: (
            //             <StatusTrackingForCO
            //                 onCancel={() => dispatch(modalActions.hideModalHandler())}
            //                 selectedItem={{ ...item }}
            //                 // orderSave={orderSave}
            //                 statusOrder={statusOrder}
            //                 changedNo={Math.random()}
            //             />
            //         ),
            //         showModal: true,
            //     })
            // );
        }
        else if (action == "qty") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '25%',
                    modalLeft: '33%',
                    selectedForm: (
                        <OrderQty
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if(action === "swap"){
            const getConfirmSwap = window.confirm("Confirm You Want to Swap the Sizes");
            if(getConfirmSwap){
                setWaiting(true)
                SwapSize(item);
            }
        }
    }

    const SwapSize = async(item)=>{
      const obj = await post(api+`/soHdr/swapSizes`,{...item,"rand":Math.random()})
      if(response.ok){
        await loadInitialData();
        setWaiting(false)
        AlertHandler("Size A and Size B was Swapped Successfully","success")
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
        const orderapi = "/api/orderItemsForTest/searchNewSoDetails";
        const returnObject = await post(api + orderapi, { ...filters, "rand": Math.random() });
        if (returnObject.length > 0) {
            setData(returnObject)
        } else {
            setData([])
        }
        userType !== "ClientUser" && dispatch(
            filterActions.setFilters({
                ...filters, activityId: activityId
            })
        )
        handleClose();
        setWaiting(false)
    };

    return (
        <div className={classes.container} >
            {waiting && <Spinner/>}
            <SimpleCard md={12}>
                <NewTable cols={CoDetailTable(showFormHandler)}
                    data={data}
                    striped
                    title="So Details"
                    rows={25}
                    searchFields={searchFields}
                    handleFilterClick={handleFilterClick}
                    anchorEl={anchorEl}
                    handleClose={handleClose}
                    filters={filters}
                    handleFilterChange={handleFilterChange}
                    setFilters={setFilters}
                    handleApplyFilter={handleApplyFilter}
                    filterColor={filters?.unit ? "red" : "green"}
                />
            </SimpleCard>
        </div>
    );
}

export default CoDetailSearch;


