import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm
} from '../../../../Components/CommonImports/CommonImports'
import DepartmentWiseUtilizedAmountTable from '../Table/DepartmentWiseUtilizedAmountTable';

function DepartmentWiseUtilizedAmount(props) {

    const { get, post, cache, response, loading, error } = useFetch({});
    const [data, setData] = useState([])

    const loadInitial = useCallback(async () => {
        const loadedData =await post(api + "/budgetDepartmentMapping/getByBudgetAndDepartment",{"budgetId":props?.selectedItem?.budgetId,random:Math.random()})
        if(response.ok && loadedData.length > 0){
          setData(loadedData)
        }else{
            setData([])
        }
      }, [post, response,]);
      useEffect(() => {
        loadInitial();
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


    return (
        <div className={classes.container}>
            <Popupcard
                title={`Utilized Amount - Unit ${props?.selectedItem?.unitMaster?.unitName}`}
            >
                <Table cols={DepartmentWiseUtilizedAmountTable()}
                    data={data} striped
                    rows={10} />
            </Popupcard>
        </div>
    );
}

export default DepartmentWiseUtilizedAmount;


