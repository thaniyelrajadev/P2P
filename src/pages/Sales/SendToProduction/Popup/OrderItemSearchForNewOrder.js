import React, { useState, useEffect, useCallback } from 'react';
import {

    SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, MaterialItemForm,
    Popupcard,
    Col,
    NewTable
} from '../../../../Components/CommonImports/CommonImports'
import StatusTrackingForCo from '../../OrderItem/Popup/StatusTrackingForCo';
import OrderItemTableForNewOrder from '../Table/OrderItemTableForNewOrder';
import StatusTrackingForNewOrder from './StatusTrackingForNewOrder';

function OrderItemSearchForNewOrder(props) {

    const userType = localStorage.getItem("userType")

    const [statusOrder, setStatusOrder] = useState([])
    const { showTable = true } = props;
    // const [statusOrderForCo, setStatusOrderForCo] = useState([])
    const receivedData = props?.selectedItem;
    const { get, post, cache, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState(props?.selectedItem?.soDetails || [])
    const [showStatus, setShowStatus] = useState(false)
    const [statusData, setStatusData] = useState({})

    useEffect(() => {
        loadInitialData();
    }, []);
    const loadInitialData = useCallback(async () => {
        // const orderApi = (userType == "ClientUser" || userType == "Internal") ? `/api/orderItemsForTest/getAllOrderItemsByPoNo/${receivedData?.poNo}` : "/api/orderItemsForTest/getAllOrderItems"
        // const obj = await post(api + orderApi, { "id": Math.random() })
        // if (response.ok && obj.length > 0)
        //     setData(obj)

        const obj1 = await post(api + `/api/orderItemsForTest/getAllOrderStatus`, { "rand": Math.random() })
        if (obj1.length > 0)
            setStatusOrder(obj1)

        //  const obj12 = await post(api + `/api/orderItemsForTest/getAllOrderStatusForCo`, { "rand": Math.random() })
        // if (obj12.length > 0)
        //     setStatusOrderForCo(obj12)

        // const orderApi = `/soHdr/getOrderDetailsByIndentNo/${receivedData?.indentNo}`
        // const obj = await post(api + orderApi, { "rand": Math.random() })
        // if ( obj.length > 0){
        //     setData(obj);
        // }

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

    function formatSize(size) {
        const digits = String(size).replace('.', '');
        const trimmed = digits.substring(0, 4);
        return trimmed.padStart(4, '0');
    }

    const showFormHandler = (item, action) => () => {
        if (action == "Status") {
            setShowStatus(true)
            // const product = item.itemCode;
            // const gsm = item.gsm;
            // const pckType = (item.color.trim().toLowerCase() === "reel" ? "REL" : "BDL");
            // const sizea= formatSize(Number.isInteger(item.slength) ? (String(item.slength)+".0"):item.slength || '0');
            // const sizeb= formatSize(Number.isInteger(item.sbreath) ? (String(item.sbreath)+".0"):item.sbreath || '0');
            // const newItemCode = product + gsm + pckType + sizea + ""+sizeb + "P"; 
            // let [prefix, numberStr] = item.coHdr.orderId.split('-');
            // let output = prefix.toUpperCase() + '-' + numberStr;
            setStatusData({ ...item })
        } else {
            setShowStatus(false)
            setStatusData({})
        }
    }

    return (

        <div className={classes.container} >
            {showTable ? (<Popupcard title={`Showing Item of PO No: ${receivedData?.poNumber || ""}  ||  PO Date: ${receivedData?.purchaseDate ? new Date(receivedData?.purchaseDate)?.toLocaleDateString("en-GB") : ""}`}>
                <Row style={{ width: "100%" }}>

                    <Col md={8}>


                        <NewTable cols={OrderItemTableForNewOrder(showFormHandler)}
                            data={data}
                            striped
                            rows={8} />

                    </Col>
                    <Col md={4}>
                        {showStatus &&
                            // (userType === "ClientUser" ? 
                            <StatusTrackingForNewOrder statusOrder={statusOrder} selectedItem={statusData} changedNo={Math.random()} />
                            // : 
                            // <StatusTracking statusOrder={statusOrder} selectedItem={statusData} changedNo={Math.random()} />)

                        }
                    </Col>
                </Row>

            </Popupcard>) : (
                <Popupcard title={`Showing Item of PO No: ${receivedData?.soHdr?.poNumber || ""}  |  PO Date: ${receivedData?.soHdr?.purchaseDate ? new Date(receivedData?.soHdr?.purchaseDate)?.toLocaleDateString("en-GB") : ""}`}>
                    {(statusOrder && props?.selectedItem) &&
                        // (userType === "ClientUser" ? 
                        <StatusTrackingForNewOrder statusOrder={statusOrder} selectedItem={props?.selectedItem} changedNo={Math.random()} />
                        // : 
                        // <StatusTracking statusOrder={statusOrder} selectedItem={statusData} changedNo={Math.random()} />)
                    }

                </Popupcard>
            )}
        </div>
    );
}

export default OrderItemSearchForNewOrder;


