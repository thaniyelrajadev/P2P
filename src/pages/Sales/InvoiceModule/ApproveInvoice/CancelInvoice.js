import React, { useState, useEffect, useCallback } from 'react';
import {
    CreateForm,
    NewTable,
    Popupcard,
    Table, alertActions,
    classes,
    modalActions,
    useDispatch,
    useFetch,
    useSelector
} from '../../../../Components/CommonImports/CommonImports';

const rowColors = ["#fff"];
const rowWiseFields = 1;
function CancelInvoice(props) {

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

    const template = {
        fields: [
            {
                title: "Cancel Remarks",
                type: "textarea",
                name: "cancelRemarks",
                contains: "textarea",
                inpprops: {
                },
                validationProps: "Cancel Remarks is Required"
            },
        ]
    }

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;

    }

    function onSubmit(values) {
        props?.cancelInvoice(values)
        props?.onCancel()
    }

    return (
        <div className={classes.container}>
            {/* <Popupcard
                title="Cancel Invoice"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    rowColors={rowColors}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props?.selectedItem}
                    buttonName={"Save"}
                />


            </Popupcard> */}
            <Popupcard
                title={`Cancel Order - Invoice No : ${props?.selectedItem?.invoiceNo}`}

            >
                {props?.selectedItem?.statusId != 50 && (<CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    defaultValues={props?.selectedItem}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName={props?.selectedItem?.statusId == 50 ? "" : "Save"}
                ></CreateForm>)}
                {props?.selectedItem?.statusId == 50 &&
                    <div style={{
                        backgroundColor: "#f8d7da",
                        padding: "12px 16px",
                        borderRadius: "8px",
                        border: "1px solid #f5c6cb",
                        color: "#721c24",
                        fontSize: "14px"
                    }}>
                        <span style={{ display: "block", marginBottom: "6px" }}>
                            <strong>Cancelled Remarks:</strong> {props?.selectedItem?.cancelRemarks || "N/A"}
                        </span>
                        <span style={{ display: "block", marginBottom: "6px" }}>
                            <strong>Cancelled By:</strong> {props?.selectedItem?.cancelledBy || "N/A"}
                        </span>
                        <span>
                            <strong>Cancelled Date:</strong> {props?.selectedItem?.cancelledDate ? new Date(props?.selectedItem?.cancelledDate).toLocaleDateString("en-GB") : "N/A"}
                        </span>
                    </div>
                }
            </Popupcard>

        </div>
    );
}

export default CancelInvoice;


