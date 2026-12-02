import React, { useState, useEffect, useCallback } from 'react';

import {

    Alert, CommonApprovalForm, AuthContext, Button, Col, CreateForm, Form, MaterialItemForm, Modal, NavCreateForm, PopupSimpleCard, Popupcard, Provider, Row, SearchCard, SimpleCard, Table, CommonUploadForm, alertActions, api, classes, downloadLink, modalActions, useDispatch, useFetch, useForm, useSelector, saveAs, axios, useHistory, ApprovalForm, UploadForm
} from '../../../../../Components/CommonImports/CommonImports'
import GsmRangeTable from '../Table/GsmRangeTable';

const rowWiseFields = 2;
function GsmRange(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [defaultValues,setDefaultValues]=useState({})
    const [data, setData] = useState([])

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


    const loadInitialCustomers = useCallback(async () => {
       
      }, [post, response]);
    
      useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount
    

    const showFormHandler = (item, action) => () => {
        if(action === "Edit") {
            setDefaultValues(item)
        }

    };


    const template = {
        fields: [
            {
                title: "Gsm From",
                type: "text",
                name: "gsmFrom",
                contains: "text",
                inpprops: {
                },
                validationProps:"Gsm From is Required"
            },
            {
                title: "Gsm To",
                type: "text",
                name: "gsmTo",
                contains: "text",
                inpprops: {
                },
                validationProps:"Gsm To is Required"
            },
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
                title={"Gsm Range"}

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

                <PopupSimpleCard>
                    <Table cols={GsmRangeTable(showFormHandler)}
                        data={data} striped
                        rows={10} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default GsmRange;


