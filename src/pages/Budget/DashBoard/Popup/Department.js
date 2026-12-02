import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm,
    PopupSimpleCard
} from '../../../../Components/CommonImports/CommonImports'
import DepartmentTable from '../Table/DepartmentTable';

function Department(props) {

    const { get, post, cache, response, loading, error } = useFetch({});
    const [data, setData] = useState([])

    useEffect(() => {
        loadInitialData()
    }, []);

    const loadInitialData = useCallback(async () => {
         const loadedData =await post(api + "/budgetDepartmentMapping/getByBudgetAndDepartment",{"budgetId":props?.selectedItem?.budgetMaster?.budgetId,random:Math.random()})
        if (response.ok){
            setData(loadedData);
        }
    }, [])

    const showFormHandler = (item, action) => () => {}
    return (
        <div className={classes.container}>
            <Popupcard
                title={`Department ${props?.selectedItem?.financialYear} - ${props?.selectedItem?.budgetName} - ${props?.selectedItem?.unit}`}

            >
                <PopupSimpleCard>
                    <Table cols={DepartmentTable(showFormHandler)}
                        data={data} striped
                        rows={10} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default Department;


