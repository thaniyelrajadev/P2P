import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm,
    PopupSimpleCard
} from '../../../../Components/CommonImports/CommonImports'
import UtilizedTable from '../Table/UtilizedTable';
import UtilizedIndent from './UtilizedIndent';

function Utilized(props) {

    const { get, post, cache, response, loading, error } = useFetch({});
    const [data, setData] = useState([])
    const dispatch = useDispatch();

    useEffect(() => {
        loadInitialData()
    }, []);

    const loadInitialData = useCallback(async () => {
        const budgetId = props?.selectedItem?.budgetMaster?.budgetId
        const initialData = await post(api + `/budgetAmount/getAllBudgetAmountsByBudgetId/${budgetId}`, { "id": Math.random() })
        if (response.ok){
            setData(initialData)
        }
    }, [])


    const showFormHandler = (item, action) => () => {
        if (action === "UtilizedCal") {

            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                     modalWidth: "70%",
                     modalLeft: "15%",
                    selectedForm: (
                        <UtilizedIndent
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                        />
                    ),
                    showModal: true,
                })
            );
        }
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title={`Utilized ${props?.selectedItem?.financialYear} - ${props?.selectedItem?.budgetName} - ${props?.selectedItem?.unit}`}

            >
                <PopupSimpleCard>
                    <Table cols={UtilizedTable(showFormHandler)}
                        data={data} striped
                        rows={12} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default Utilized;


