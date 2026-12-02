import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, ApprovalForm, UploadForm
} from '../../../Components/CommonImports/CommonImports'
import Department from './Popup/Department';
import Utilized from './Popup/Utilized';
import DashboardTable from './Table/DashboardTable';
import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 4;

function DashBoard(props) {
    // const roleId = localStorage.getItem("roleId")
    const activityId = useSelector((state) => state.sideBar.activityId);

    const userId = localStorage.getItem("userId")
    const [data, setData] = useState([]);
    const { get, post, cache, response, loading, error } = useFetch({});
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

    const loadInitialData = useCallback(async () => {
        const orderApi = activityId==180 ?"/budgetAmount/getAllCurrentFinancialYearBudgetAmounts":`/budgetAmount/getAllCurrentFYBudgetAmounts/${userId}`
            const initialLoadData = await post(api + orderApi, {"id": Math.random() })
            if (response.ok) {
                const mappedData = initialLoadData.map(prev => {
                    const financialYear = prev.financialYear;
                    const unit = prev.unit;
                    const budgetName = prev.budgetMaster.budgetName;
                    const budgetAmount = prev.budgetAmount;
                    const utilized = prev.utilized;
                    const balanceAmount = prev.balanceAmount;
                    const budgetMaster=prev.budgetMaster
                    return {
                        financialYear: financialYear,
                        unit: unit,
                        budgetName: budgetName,
                        budgetAmount: budgetAmount,
                        utilized: utilized,
                        balanceAmount: balanceAmount,
                        budgetMaster:budgetMaster
                    }
                })
                const totals = {};

                mappedData.forEach(item => {
                    const key = `${item.unit}-${item.budgetName}`;
                    if (!totals[key]) {
                        totals[key] = {
                            financialYear:item.financialYear,
                            unit: item.unit,
                            budgetName: item.budgetName,
                            totalBudgetAmount: 0,
                            totalUtilized: 0,
                            totalBalanceAmount: 0,
                            budgetMaster:item.budgetMaster
                        };
                    }

                    totals[key].totalBudgetAmount += item.budgetAmount;
                    totals[key].totalUtilized += item.utilized;
                    totals[key].totalBalanceAmount += item.balanceAmount;
                });

                const totalData = Object.values(totals);

                setData(totalData);
        }
    }, []);

    useEffect(() => {
        loadInitialData();
    }, []);

    const showFormHandler = (item, action) => () => {
        console.log(action);
        if (action === "Utilized") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    // modalWidth: "40%",
                    // modalLeft: "30%",
                    selectedForm: (
                        <Utilized
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                        />
                    ),
                    showModal: true,
                })
            );
        }

        else if (action === "Department") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: "40%",
                    modalLeft: "30%",
                    selectedForm: (
                        <Department
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                        />
                    ),
                    showModal: true,
                })
            );
        }
    };

    function generateFinancialYears() {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth() + 1;
        const startYear = (month >= 4) ? year : year - 1;
        const previous = `${String(startYear - 1).slice(-2)}/${String(startYear).slice(-2)}`;
        const current = `${String(startYear).slice(-2)}/${String(startYear + 1).slice(-2)}`;
        const next = `${String(startYear + 1).slice(-2)}/${String(startYear + 2).slice(-2)}`;
        return [{ value: "", label: "Select" }, { value: previous, label: previous }, { value: current, label: current }, { value: next, label: next }];
    }

    const template = {
        fields: [
            //   {
            //     title: "Unit Name",
            //     type: "select",
            //     name: "unit",
            //     contains: "select",
            //     options: units
            //   },
            {
                title: "Financial Year",
                type: "select",
                name: "financialYear",
                contains: "select",
                options: generateFinancialYears()
            },
            // {
            //   title: "Status",
            //   type: "select",
            //   name: "status",
            //   contains: "select",
            //   options:[{
            //       value:"",label:"Select"},
            //       {value:1,label:"Active"},
            //       {value:2,label:"Inactive"}
            //   ]
            // },
        ],
    };


    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    const onSubmit = async (values) => {
        const orderApi = activityId ==180?"/budgetAmount/searchDashboard":`/budgetAmount/searchDashboardForGeneralUser/${userId}`
        const obj = await post(api + orderApi, values);
        if (obj.length > 0) {
            const mappedData = obj.map(prev => {
                const financialYear = prev.financialYear;
                const unit = prev.unit;
                const budgetName = prev.budgetMaster.budgetName;
                const budgetAmount = prev.budgetAmount;
                const utilized = prev.utilized;
                const balanceAmount = prev.balanceAmount;
                const budgetMaster=prev.budgetMaster
                return {
                    financialYear: financialYear,
                    unit: unit,
                    budgetName: budgetName,
                    budgetAmount: budgetAmount,
                    utilized: utilized,
                    balanceAmount: balanceAmount,
                    budgetMaster:budgetMaster
                }
            })
            const totals = {};

            mappedData.forEach(item => {
                const key = `${item.unit}-${item.budgetName}`;
                if (!totals[key]) {
                    totals[key] = {
                        financialYear:item.financialYear,
                        unit: item.unit,
                        budgetName: item.budgetName,
                        totalBudgetAmount: 0,
                        totalUtilized: 0,
                        totalBalanceAmount: 0,
                        budgetMaster:item.budgetMaster
                    };
                }

                totals[key].totalBudgetAmount += item.budgetAmount;
                totals[key].totalUtilized += item.utilized;
                totals[key].totalBalanceAmount += item.balanceAmount;
            });

            const totalData = Object.values(totals);

            setData(totalData);
        }
        else {
            setData([])
        }
    }

    return (
        <div className={classes.container} >
            {/* <SearchCard
                title="Dashboard" */}
            {/* // buttonName="Add"
            // onHeaderClick={showFormHandler({}, "Add")}
            // bottonShow={showModal} */}
            {/* > */}
                {/* <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Search"
                />
            </SearchCard> */}

            {/* <SimpleCard md={12}>
                <Table cols={DashboardTable(showFormHandler)}
                    data={data}
                    rows={10}
                    striped
                />
            </SimpleCard> */}


            <NewTable
        cols={DashboardTable(
          showFormHandler
          

        )}
        data={data}

        striped

        rows={25}
        title="Dashboard"
        // showPlusCircle={true}
        // handleAddClick={showFormHandler({}, "Add")}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
      />
        </div>
    );
}

export default DashBoard;


