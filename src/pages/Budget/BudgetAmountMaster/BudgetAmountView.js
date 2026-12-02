import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, ApprovalForm, UploadForm,
    useHistory
} from '../../../Components/CommonImports/CommonImports'
import BudgetAmountTable from './Table/BudgetAmountTable';
import NewBudgetAmount from './Popup/NewBudgetAmount';
import BudgetAmmendment from './Popup/Ammendment';
import { saveAs } from "file-saver"
import CarryMapForm from '../CarryForward/CarryMapForm';
import BudgetMonthDepartmentMapping from './Popup/BudgetMonthDepartmentMapping';
import BudgetAmountStatus from './Popup/BudgetAmountStatus';
import UtilizedIndent from '../DashBoard/Popup/UtilizedIndent';
import IndentPipeMap from './Popup/IndentPipeMap';
import Spinner from '../../../Components/loader/Spinner';
import AmountViewTable from './Table/AmountViewTable';

const rowWiseFields = 4;

function BudgetAmountView(props) {

    const roleId = localStorage.getItem("roleId")
    const [data, setData] = useState([]);
    const [data1, setData1] = useState([]);
    const [defValues,setDefValues]=useState({})
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const { get, post, cache, response, loading, error } = useFetch({ data: [] });
    const [units, setUnits] = useState([{ value: "", label: "Select" }])
    const [budgetName, setBudgetName] = useState([{ value: "", label: "Select" }])
    const [waiting, setWaiting] = useState(false);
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

        
        const initialData = await post(api + `/budgetAmount/getAllBudgetAmounts`, { "id": Math.random() })
        if (response.ok)
            setData1([...initialData])

        const initialLoadData = await post(api + `/budgetAmount/getAllCurrentFinancialYearBudgetAmounts`, { "id": Math.random() })
        if (response.ok)
            setData([...initialLoadData])

        const loadedUnits = await post(api + "/unitmaster/loadOptionsUnitDto", { "id": Math.random() });
        if (response.ok)
            setUnits([...units, ...loadedUnits])
    }, []);

    useEffect(() => {
        loadInitialData();
    }, []);

    const isValid = (value) => {
        const { financialYear, budgetId, unit, budgetMonth } = value;
        const newData = [...data1, ...data].filter(
            (item, index, self) =>
                index == self.findIndex((t) =>
                    t.budgetId == item.budgetId &&
                    t.budgetMonth == item.budgetMonth &&
                    t.unit.toLowerCase().trim() == item.unit.toLowerCase().trim() &&
                    t.financialYear == item.financialYear
                )
        );
        if (newData.length > 0) {
            const filteredData = newData.filter(p => p.financialYear == financialYear && p.budgetMonth == budgetMonth && p.unit.toLowerCase().trim() == unit.toLowerCase().trim() && p.budgetId == budgetId)
            if (filteredData.length > 0) {
                return false;
            }
            else {
                return true
            }
        } else
            return true;
    }

    const checkCurrentMonth = (entry) => {
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        const entryMonth = monthNames.findIndex(m => m.toLowerCase() === entry.budgetMonth.toLowerCase()) + 1;
        const [startYearShort] = entry.financialYear.split("/");
        const startYear = 2000 + parseInt(startYearShort);
        const entryYear = (entryMonth >= 4) ? startYear : startYear + 1;
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth() + 1;
        const currentYear = currentDate.getFullYear();

        return (entryYear > currentYear) ||
            (entryYear === currentYear && entryMonth >= currentMonth);
    };

    const saveDetails = async (entry) => {
        const cond1 = checkCurrentMonth(entry)
        if (!cond1) {
            AlertHandler("Only Current or Future Months are Allowed", "danger");
            dispatch(modalActions.hideModalHandler())
            return;
        }

        const bool = isValid(entry)
        if (bool) {
            try {
                const obj = await post(api + `/budgetAmount/create`, entry)
                setData([...data, obj])
                AlertHandler("Saved Successfully", "success")
            }
            catch (error) {
                AlertHandler("Failed to Save", "danger")
            }
        } else
            AlertHandler("Duplicates are Not Allowed", "danger")
        dispatch(modalActions.hideModalHandler())
    };

    // const editDetails = async (entry) => {
    //     const obj = await post(api + `/budgetAmount/update`, entry)
    //     if (response.ok) {
    //         const updatedData = data.map(p => p.budgetAmountId == obj.budgetAmountId ? obj : p)
    //         setData(updatedData)
    //         AlertHandler("Edited Successfully", "success")
    //     }
    //     else
    //         AlertHandler("Failed to Edit", "danger")
    //     dispatch(modalActions.hideModalHandler())
    // };
 const editDetails = async (entry) => {
        const obj = await post(api + `/budgetAmount/update`, entry)
        if (response.ok && obj) {
            const updatedData = data.map(p => p.budgetAmountId == obj.budgetAmountId ? obj : p)
            setData(updatedData)
            AlertHandler("Edited Successfully", "success")
        }
        else{
            AlertHandler(obj.error, "danger")
        }
        dispatch(modalActions.hideModalHandler())
    };
	
	
    const updateStatus = async (entry) => {
        const obj = await post(api + `/budgetAmount/updateBudgetStatus`, entry)
        if (response.ok) {
            const updatedData = data.map(p => p.budgetAmountId == obj.budgetAmountId ? obj : p)
            setData(updatedData)
            AlertHandler("Status Updated Successfully", "success")
        }
        else
            AlertHandler("Failed to Save", "danger")
        dispatch(modalActions.hideModalHandler())
    };

    const saveAllDetails = async (entry) => {
        const fileName = entry.file[0].name;
        const extension = fileName.split(".").pop();
        if (extension == "xlsx") {
            const formData = new FormData();
            formData.append("file", entry.file[0]);
            formData.append("financialYear", entry.financialYear);
            try {
                const obj = await post(api + `/budgetAmount/upload?rand=${Math.random()}`, formData)
                if (response.ok) {
                    if (obj.length > 0) {
                        const map = new Map();
                        data.forEach(item => map.set(item.budgetAmountId, item));
                        obj.forEach(item => map.set(item.budgetAmountId, item));
                        const merged = Array.from(map.values());
                        setData(merged);
                        AlertHandler("Saved Successfully", "success");
                    } else {
                        AlertHandler("No new data inserted. Please provide valid, non-duplicate data.", "danger")
                    }
                } else {
                    AlertHandler("Failed to Save", "danger")
                }
            } catch (error) {
                AlertHandler("Failed to Save", "danger")
            }
        } else {
            AlertHandler("Please upload a valid Excel file ( xlsx )", "danger");
        }
        dispatch(modalActions.hideModalHandler())
    };

    const showFormHandler = (item, action) => () => {
        console.log(action);
        if (action === "Add") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: "50%",
                    modalLeft: "30%",
                    selectedForm: (
                        <NewBudgetAmount
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            saveDetails={saveDetails}
                            budgetName={budgetName}
                            saveAllDetails={saveAllDetails}
                            units={units}
                        />
                    ),
                    showModal: true,
                })
            );
        }

        else if (action === "Edit") {
            const edit = checkCurrentMonth(item)
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: "22%",
                    modalLeft: "40%",
                    selectedForm: (
                        <NewBudgetAmount
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            saveDetails={editDetails}
                            budgetName={budgetName}
                            units={units}
                            edit={edit}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        if (action === "Ammendment") {
            const edit = checkCurrentMonth(item)
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: "60%",
                    modalLeft: "22%",
                    selectedForm: (
                        <BudgetAmmendment
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            saveDetails={editDetails}
                            edit={edit}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        if (action === "Status") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '25%',
                    modalLeft: '35%',
                    selectedForm: (
                        <BudgetAmountStatus
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            saveDetails={updateStatus}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        if (action === "Utilized") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '50%',
                    modalLeft: '28%',
                    selectedForm: (
                        <BudgetMonthDepartmentMapping
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        if (action === "carryForward") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '50%',
                    modalLeft: '28%',
                    selectedForm: (
                        <CarryMapForm
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        // if (action === "ViewPr") { }
        if (action === "ViewPr") {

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
        if (action === "ViewPipe") {

            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                     modalWidth: "70%",
                     modalLeft: "15%",
                    selectedForm: (
                        <IndentPipeMap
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
            {
                title: "Unit",
                type: "select",
                name: "unit",
                contains: "select",
                options: units,
                // validationProps: "Unit is Required"
            },
            {
                title: "Budget Name",
                type: "select",
                name: "budgetId",
                contains: "select",
                options: budgetName
            },
            {
                title: "Financial Year",
                type: "select",
                name: "financialYear",
                contains: "select",
                options: generateFinancialYears()
            },
            {
                title: "Month",
                type: "select",
                name: "budgetMonth",
                contains: "select",
                options: [
                    // { value: "", label: "Select" },
                    { value: "APRIL", label: "APRIL" },
                    { value: "MAY", label: "MAY" },
                    { value: "JUNE", label: "JUNE" },
                    { value: "JULY", label: "JULY" },
                    { value: "AUGUST", label: "AUGUST" },
                    { value: "SEPTEMBER", label: "SEPTEMBER" },
                    { value: "OCTOBER", label: "OCTOBER" },
                    { value: "NOVEMBER", label: "NOVEMBER" },
                    { value: "DECEMBER", label: "DECEMBER" },
                    { value: "JANUARY", label: "JANUARY" },
                    { value: "FEBRUARY", label: "FEBRUARY" },
                    { value: "MARCH", label: "MARCH" },
                ],
            },

        ],
    };

    const ValidateValues = async (units) => {
        if (units) {
            const unit = units
            const budgetMasters = await post(api + `/budgetMaster/getAllBudgetsByUnit/${unit}`, { "id": Math.random() })
            if (response.ok) {
                const mappedData = budgetMasters.filter(p => p.isActive == "Yes").map(({ budgetId, budgetName }) => ({
                    value: budgetId,
                    label: budgetName
                }))
                setBudgetName([{ value: "", label: "Select" }, ...mappedData])
            }
        }
    }

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
        if (
            watchValues.some(
                (value, index) =>
                    value !== prevWatchValues[index] &&
                    value !== "" &&
                    value !== undefined
            )
        ) {
            ValidateValues(watchValues[0]);
            setPrevWatchValues([...watchValues]);
        }
    }

    const excelTemplateDownload = async () => {
        const fileName = "BudgetAmountExcelTemplate.xlsx";
        const template = await post(api + `/budgetAmount/templateExcelFormat`, { "id": Math.random() })
        if (response.ok) {
            const blob = await response.blob()
            saveAs(blob, fileName)
        }
    }

    const onSubmit = async (values) => {
        setWaiting(true);
        if (values.clicked == "Search") {
            const obj = await post(api + `/budgetAmount/search`, values);
            if (obj.length > 0) {
                setWaiting(false);
                setData(obj)
                // setDefValues({budgetId:""})
            }
            else {
                setWaiting(false);
                setData([])
                // setDefValues({budgetId:""})
            }
        } else if (values.clicked == "excel") {
            
                
                // const obj = await post(api + `/budgetAmount/downloadDataInExcelFormat`, data)
                const obj = await post(api + `/budgetAmount/downloadBudgetExcel`, values)
                if (response.ok) {
                    setWaiting(false);
                    const blob = await response.blob();
                    // const fileName = "BudgetAmountExcelData.xlsx";
                    const now = new Date();
                    const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

                    // Generate the file name with the date
                    const fileName = `BudgetAmountExcelData_${formattedDate}.xlsx`;
                    saveAs(blob, fileName)
                }else{
                    setWaiting(false);
                }
            
        }else if (values.clicked == "prexcel") {
            
                // const obj = await post(api + `/budgetAmount/downloadDataInExcelFormat`, data)
                // const obj = await post(api + `/materialPr/downloadPurchaseRequestsExcel`, values)
                const obj = await post(api + `/matrialPrItems/downloadPurchaseRequestsExcel`, {...values,"verifiedBudgetMonth":values.budgetMonth,"verifiedFinancialYear":values.financialYear})
               console.log(" obj ====>", obj)
                if (response.ok) {
                    setWaiting(false);
                    const blob = await response.blob();
                    // const fileName = "BudgetIndentExcelData.xlsx";
                    const now = new Date();
                    const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

                    // Generate the file name with the date
                    const fileName = `BudgetIndentExcelData${formattedDate}.xlsx`;
                    saveAs(blob, fileName)
                }else{
                    setWaiting(false);
                }
                
            
        
    }

}

    return (
        <div className={classes.container} >
            {waiting && <Spinner />}
            <SearchCard
                title="Budget Amount"
                buttonName={["1", "5", "10"].includes(roleId) ? "Add" : ""}
                onHeaderClick={showFormHandler({}, "Add")}
                bottonShow={showModal}
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    watchFields={["unit"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defValues}
                    buttonName=""
                    btButtons={
                        <Row className="col-12 d-flex justify-content-end" >
                            <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                                Search
                            </Button>
                            <Button type="submit" name="excel" variant="secondary" className={classes.btn}>
                                Export Excel
                            </Button>
                            <Button type="submit" name="prexcel" variant="secondary" className={classes.btn}>
                                Export PR Excel
                            </Button>
                            <Button onClick={() => excelTemplateDownload()} variant="danger" className={classes.btn} >
                                Excel Template
                            </Button>
                            {/* <Button onClick={props?.onCancel} variant="danger" className={classes.btn}>
                                Cancel
                            </Button> */}
                        </Row>
                    }
                />
            </SearchCard>

            <SimpleCard md={12}>
                <Table cols={AmountViewTable(showFormHandler)}
                    data={data}
                    rows={10}
                    striped
                />
            </SimpleCard>
        </div>
    );
}

export default BudgetAmountView;


