import React, { useState, useEffect, useCallback } from 'react';
import classes from '../Main.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import { Button } from 'react-bootstrap';
import { modalActions } from '../../../store/modal-Slice';
import { useHistory } from '../../../Components/CommonImports/CommonImports';
import { moduleActions } from '../../../store/module-slice';


function InstructionForCustomer(props) {

    const { showBtn = false } = props;
    const history = useHistory();
    const [data, setData] = useState([{
        "customerName": "TATA Consultancy",
        "itemCode": "ABC123",
        "orderNo": "ORD001",
        "orderDate": "2024-02-06",
        "poNo": "PO123",
        "eDT": "2024-02-15",
        "product": "Product A",
        "gsm": 120,
        "sizeA": "10x12",
        "sizeB": "12x14",
        "dispatchDate": "2024-02-20",
        "orderQty": 100,
        "mcProQty": 90,
        "rewinderQty": 80,
        "sheetingQty": 70,
        "dispatchQty": 60,
        "fgStock": 50,
        "wipStock": 40
    }]);
    const { get, post, response, loading, error } = useFetch({ data: [] });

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

    const showFormHandler = (item, action) => async () => {
        const getCustomer = await get(api + `/customerMaster/${localStorage.userId}?rand=${Math.random()}`)
        if (getCustomer) {
            const obj = await post(api + `/customerMaster/customerSaveEdit`, { ...getCustomer, disclaimer: "Yes", "rand": Math.random() })
            if (response.ok) {
                AlertHandler("Thank You", "success");
                dispatch(modalActions.hideModalHandler());
                history.push("/sales/customerOrder");
                dispatch(moduleActions.selectModuleId({
                    showAllActivities: false,
                    activityId: 40
                }))
            }
        }
    };

    return (
        <div className={classes.container} >
            <div style={{ marginRight: "30px" }}>
                <Popupcard
                    title="DISCLAIMER"
                    showBtn={showBtn}
                >
                    <p>
                        <h5>Instructions:	ALL FIELDS ARE IMPORTANT AND NEEDS TO BE FILLED IN ORDER TO PROCESS THE ORDER
                        </h5>
                        <ol>
                            <li>Nano and Astral grades - Separate PO's has to be sent</li>
                            <li>Size 1 & Size - Has to be mentioned in centimeters. Sizes mentioned in inches shall not be accepted.
                                <p style={{ textIndent: '40px' }}>Long grain / Short grain is fetched based on size 1 and size 2. Please enter the sizes carefully.</p>
                            </li>
                            <li>Mode of Packing - Please mention whether it is Bundles, Bulk Pallets, Ream Pallets or Reels</li>
                            <li>Quantity - Has to be mentioned in KGS. Orders shall not be accepted if it is mentioned in no of reels, no of sheets and MT</li>
                            <li>Billing rate - Rate has to be mentioned as per the price list circulated. DONOT DEDUCT ANY OTHER FORM OF DISCOUNTS HERE.</li>
                            <li>Payment terms: Please mention 10 or 30 days. Any other terms mentioned shall not be accepted</li>
                            <li>Insurance - Please mention whether the company should charge Insurance. Please mention YES / NO</li>
                            <li>CRD - Customer request date. No date less than 7 days from the order date shall be captured while placing PO.</li>
                            <li>Special Instructions: Any specific customer requirements has to be clearly stated before placing the order. Or else it will be manufactured as per standard specs only</li>
                            <li>Sheet order - Min 2 MT order has to be placed in each size. Order shall not be accepted less than 2 MT</li>
                            <li>Tolerance - (Order vs despatch qty) - Reel & Sheets
                                <p style={{ textIndent: '40px' }}>
                                    {"<"} 5 MT order - 10% variation from order qty shall be accepted by the customer<br />
                                    {">"} 5 MT order - 5% variation from order qty shall be accepted by the customer
                                </p>
                            </li>
                            <li>CCD - Company committed date - This is the date company agrees to despatch the material</li>
                            <li>Upon acceptance of CCD by the dealer/customer, the company shall process the order and provide Order ID for future reference.
                                <p style={{ textIndent: '40px' }}>Order ID has to be mentioned in order to track the status.</p>
                            </li>
                        </ol></p>
                    {showBtn ?
                        <div style={{ display: "flex", justifyContent: "flex-end", margin: "0px 0px 10px 5px" }}>
                            <strong>{`Accepted By : ${localStorage.userName}`}</strong>
                        </div>
                        :
                        <div style={{ display: "flex", justifyContent: "flex-end", margin: "0px 0px 10px 5px" }}>
                            <Button type='primary' onClick={showFormHandler({}, "view")}>I Accept</Button>
                        </div>}
                </Popupcard>
            </div>
        </div>
    );
}

export default InstructionForCustomer;


