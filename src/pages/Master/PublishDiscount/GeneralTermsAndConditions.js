import React, { useState, useEffect, useCallback } from 'react';
import classes from '../Master.module.css';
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


function GeneralTermsAndConditions(props) {

    const history = useHistory();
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

    return (
        <div className={classes.container} >
            <div style={{ marginRight: "30px" }}>
                <Popupcard
                    title="General Terms"
                >
                    <p>
                        <ol>
                            <li>
                                Dealer margin will be applicable to dealers even in the case of direct billing sales made to customers.
                            </li>
                            <li>
                                All quantity-based discounts will be calculated strictly on the basis of actual sales quantity. Order quantity will not be considered for discount eligibility.
                            </li>
                            <li>
                                If a quantity discount is extended for sales made to a specific customer, the dealer must submit the e-invoices raised to that customer during the month. Based on these invoices, the discount credit note will be issued to the dealer.
                            </li>
                            <li>
                                For direct billing to end customers, all applicable discounts will be passed on to the customer only.
                            </li>
                            <li>
                                With regard to discounts mentioned under dealer and customer name self - it is applicable for all Dealer sales including end consumer sales.
                            </li>
                            <li>
                                With regard to discounts mentioned under dealer and with specific customer name - This discount is applicable only for sales made to this specific customer
                            </li>
                            <li>
                                Achievement of Minimum monthly sales volumen given in the discount form will be checked on Quaterly basis (i.e, 3 month volume to be achieved in a Qtr)
                            </li>
                        </ol>
                        <h5>  Quality Complaint - Credit Note Procedure</h5>
                        <ol>
                            <li>
                                Direct Billing: Credit notes will be issued to the end customer upon confirmation from Sripathi's Quality Team.
                            </li>
                            <li>
                                Indirect Billing: Dealers must obtain a confirmation letter from the end customer acknowledging receipt of compensation for the quality complaint. Once validated by Sripathi's Quality Control Team, the corresponding credit note will be issued to the dealer
                            </li>
                        </ol>
                    </p>

                </Popupcard>
            </div>
        </div>
    );
}

export default GeneralTermsAndConditions;


