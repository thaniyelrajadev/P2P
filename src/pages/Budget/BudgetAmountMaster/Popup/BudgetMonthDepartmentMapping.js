import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm
} from '../../../../Components/CommonImports/CommonImports'
import BudgetMonthDepartmentMappingTable from '../Table/BudgetMonthDepartmentMappingTable';
import MonthDepartIndentMap from './MonthDepartIndentMap';

function BudgetMonthDepartmentMapping(props) {

    const { get, post, cache, response, loading, error } = useFetch({});
    const [data, setData] = useState([])

    const loadInitial = useCallback(async () => {
        const loadedData =await post(api + "/budgetMonth/getMonthWiseUtilizedAmountByBudgetAmountId",{"budgetAmountId":props?.selectedItem?.budgetAmountId,random:Math.random()})

        console.log("budgetAmountId",props?.selectedItem?.budgetAmountId)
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

    const showFormHandler = (item, action) => () => {
        if (action === "UtilizedIndentCal") {

            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                     modalWidth: "70%",
                     modalLeft: "15%",
                    selectedForm: (
                        <MonthDepartIndentMap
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
                title={`${props?.selectedItem?.budgetMonth} Month Utilized Amount - Unit ${props?.selectedItem?.unit}`}
            >
                <Table cols={BudgetMonthDepartmentMappingTable(showFormHandler)}
                    data={data} striped
                    rows={10} />
            </Popupcard>
        </div>
    );
}

export default BudgetMonthDepartmentMapping;


