import React, { useState, useEffect, useCallback } from 'react';
import {
    Alert, CommonApprovalForm, AuthContext, Button, Col, CreateForm, Form, MaterialItemForm, Modal, NavCreateForm, PopupSimpleCard, Popupcard, Provider, Row, SearchCard, SimpleCard, Table, CommonUploadForm, alertActions, api, classes, downloadLink, modalActions, useDispatch, useFetch, useForm, useSelector, saveAs, axios, useHistory, ApprovalForm, UploadForm,
    NewTable
} from '../../../../../Components/CommonImports/CommonImports'
import ApprovalHistoryTable from '../Table/ApprovalHistoryTable';

function ApprovalHistory(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState([])

    const loadInitialCustomers = useCallback(async () => {

        const obj1 = await post(api + `/requestDiscountHdr/getAllReqDiscountHistoryForDiscountApproval`, {
            requestDiscountDetailTransaction: props?.reqHist?.[0],
            requestDiscountDetail: props?.selectedItem, "rand": Math.random()
        })
        if (obj1.length > 0) {
            setData(obj1)
        }
    }, [post, response]);

    useEffect(() => {
        loadInitialCustomers()
    }, [loadInitialCustomers]) // componentDidMount

    return (
        <div className={classes.container}>
            <Popupcard
                title={`${props?.selectedItem?.requestDiscountHeader?.dealers?.customerName} || Discount Name - ${props?.selectedItem?.requestDiscountHeader?.discountName === "Others" ? props?.selectedItem?.requestDiscountHeader?.discountName1 : props?.selectedItem?.requestDiscountHeader?.discountName} `}
            >
                <NewTable cols={ApprovalHistoryTable(data)}
                    data={data} striped
                    rows={5} />
            </Popupcard>

        </div>
    );
}

export default ApprovalHistory;


