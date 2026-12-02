import React, { useState, useEffect, useCallback } from 'react';
import {

    Alert, CommonApprovalForm, AuthContext, Button, Col, CreateForm, Form, MaterialItemForm, Modal, NavCreateForm, PopupSimpleCard, Popupcard, Provider, Row, SearchCard, SimpleCard, Table, CommonUploadForm, alertActions, api, classes, downloadLink, modalActions, useDispatch, useFetch, useForm, useSelector, saveAs, axios, useHistory, ApprovalForm, UploadForm
} from '../../../../Components/CommonImports/CommonImports'

const rowWiseFields = 1;
function StatusMaster(props) {


    const [defaultValues,setDefaultValues]=useState(props?.selelctedItem)
    const [selectedDepartment,setSelectedDepartment]=useState(false);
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
                title: "Status",
                type: "select",
                name: "discountStatus",
                contains: "select",
                options:[{value:"",label:"Select"},{value:"Send For Approval",label:"Send For Approval"},{value:"Approved",label:"Approved"},{value:"Show To Customer",label:"Show To Customer"},{value:"Hide To Customer",label:"Hide To Customer"},{value:"Reject",label:"Reject"},{value:"In-Active",label:"In-Active"}],
                validationProps:"Status is Required"
            },
            {
                title:"Remarks",
                type:"textarea",
                name:"remarks",
                contains:"textarea",
                inpprops:{}
            }
        ],
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
     
    }


    return (
        <div className={classes.container}>
            <Popupcard
                title={"Update Status"}
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName="Save"
                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default StatusMaster;


