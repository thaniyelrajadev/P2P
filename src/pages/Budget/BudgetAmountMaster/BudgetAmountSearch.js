/* import React, { useState, useEffect, useCallback } from 'react';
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
import NewTable from "../../../Components/NewTable/NewTable";
import { generateToken } from '../../../Components/GenerateToken';


const rowWiseFields = 4;

function BudgetAmountSearch(props) {

    // const roleId = localStorage.getItem("roleId")

    const activityId = useSelector((state) => state.sideBar.activityId);
    const [data, setData] = useState([]);
    const [data1, setData1] = useState([]);
    const [defValues,setDefValues]=useState({})
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const { get, post, cache, response, loading, error } = useFetch({ data: [] });
    const [units, setUnits] = useState([{ value: "", label: "Select" }])
    const [budgetName, setBudgetName] = useState([{ value: "0", label: "Select" }])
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

        const isOverAll = [103,105].includes(activityId) ? 1 : 0;

         const initialData = await post(api + `/budgetAmount/getAllBudgetAmounts`, { "id": Math.random() })

        const loginedUserId = localStorage.getItem("userId")
        
        // const initialLoadData = await post(api + `/budgetAmount/search`, {"userId":loginedUserId, "id": generateToken() })
        if (initialData){
            setData1([...initialData])
        }
         const initialLoadData = await post(api + `/budgetAmount/getAllCurrentFinancialYearBudgetAmounts`, { "userId":loginedUserId,"isOverAll":isOverAll, "id": generateToken() })
        if (initialLoadData){
            setData([...initialLoadData])
        }
            

        const loadedUnits = await post(api + "/unitmaster/loadOptionsUnitDto", { "id": Math.random() });
        if (loadedUnits){
            setUnits([...units, ...loadedUnits])
        }
            
    }, [activityId, post, get, response]);

    useEffect(() => {
        loadInitialData();
    }, [loadInitialData]);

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
        console.log("unit 1 ==> ", units)
        if (units && units !== prevWatchValues[0]) {
            const unit = units
            // const budgetMasters = await post(api + `/budgetMaster/getAllBudgetsByUnit/${unit}`, { "id": Math.random() })
            const budgetMasters = await post(api + `/budgetMaster/loadBudgetOptions`, { "unit" : unit, "id": Math.random() })
            
            console.log("mappeddata", budgetMasters)

            if (budgetMasters.length > 0) {
                // const mappedData = budgetMasters.filter(p => p.isActive == "Yes").map(({ budgetId, budgetName }) => ({
                //     value: budgetId,
                //     label: budgetName
                // }))
                console.log("mappeddata", budgetMasters)
                setBudgetName([{ value: "", label: "Select" }, ...budgetMasters])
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
        console.log("========>",values)
        const isOverAll = [103,105].includes(activityId) ? 1 : 0;
        const loginedUser = localStorage.getItem("userId")
        if (values.clicked == "excel") {
            //  const obj = await post(api + `/budgetAmount/downloadDataInExcelFormat`, data)
                const obj = await post(api + `/budgetAmount/downloadBudgetExcel`, {...values, userId:loginedUser, "isOverAll":isOverAll})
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
            
        } else  {
            
const obj = await post(api + `/budgetAmount/search`, {...values, userId:loginedUser, "isOverAll":isOverAll, "random" : generateToken()});
            if (obj.length > 0) {
                setWaiting(false);
                setData(obj)
                // setDefValues({budgetId:""})
            }
            else {
                setWaiting(false);
                setData([])
                // setDefValues({budgetId:""})
                setDefValues(values)
            }

                
                
            
        }
    

}


const exportExcel = () => {
    // const isAnyFieldFilled = filterFields?.some(field => {
    //   console.log("file====>",field,defaultValues)
    //   const val = defaultValues?.[field];
    //   return val !== undefined || val !== null || val !== "" || val !== "0" || val !== "Select";
    // });
    const isAnyFieldFilled = defValues ?  Object.values(defValues).some(val => {
      return (
        val !== undefined ||
        val !== null ||
        val !== "" ||
        val !== "0" ||
        val !== "Select"
      );
    }) : false;


    if (!isAnyFieldFilled) {
      AlertHandler("Please fill all filter fields before exporting Excel.", "danger");
      return;
    }

    // Call your existing searchDetails for excel export
    onSubmit({ ...defValues, clicked: "excel" });
  };

    return (
        <div className={classes.container} >
            {waiting && <Spinner />}
            

              <NewTable
        cols={BudgetAmountTable(
          showFormHandler, activityId
          

        )}
        data={data}

        striped

        rows={25}
        title="Budget Amount"
        showPlusCircle={ [103].includes(activityId) ? true : false}
        handleAddClick={showFormHandler({}, "Add")}
        template={template}
        rowwise={rowWiseFields}
        watchFields={["unit"]}
         validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
        showExcelIcon={true}
        showprExcelIcon={true}
        handleExcelIcon={excelTemplateDownload}
        handlePrExcelIcon={exportExcel}
      />


        </div>
    );
}

export default BudgetAmountSearch;


 */



import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  SearchCard,
  SimpleCard,
  CreateForm,
  Table,
  alertActions,
  modalActions,
  useSelector,
  useDispatch,
  api,
  downloadLink,
  useFetch,
  Provider,
  classes,
  Row,
  Button,
  NavCreateForm,
  ApprovalForm,
  UploadForm,
  useHistory,
} from "../../../Components/CommonImports/CommonImports";
// import BudgetAmountDownload from "../../../Components/BudgetAmountDownload/BudgetAmountDownload";
import BudgetAmountTable from "./Table/BudgetAmountTable";
import NewBudgetAmount from "./Popup/NewBudgetAmount";
import BudgetAmmendment from "./Popup/Ammendment";
import { saveAs } from "file-saver";
import CarryMapForm from "../CarryForward/CarryMapForm";
import BudgetMonthDepartmentMapping from "./Popup/BudgetMonthDepartmentMapping";
import BudgetAmountStatus from "./Popup/BudgetAmountStatus";
import UtilizedIndent from "../DashBoard/Popup/UtilizedIndent";
import IndentPipeMap from "./Popup/IndentPipeMap";
import Spinner from "../../../Components/loader/Spinner";
import NewTable from "../../../Components/NewTable/NewTable";
import { generateToken } from "../../../Components/GenerateToken";

const rowWiseFields = 4;

function BudgetAmountSearch(props) {
  // const roleId = localStorage.getItem("roleId")

  const activityId = useSelector((state) => state.sideBar.activityId);
  const [data, setData] = useState([]);
  const [data1, setData1] = useState([]);
  const [defValues, setDefValues] = useState({});
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const unitsLoaded = useRef(false);
  const { get, post, cache, response, loading, error } = useFetch({ data: [] });
  const [units, setUnits] = useState([{ value: "", label: "Select" }]);
  const [budgetName, setBudgetName] = useState([
    { value: "0", label: "Select" },
  ]);
  const [waiting, setWaiting] = useState(false);
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData, modalWidth, modalLeft] =
    useSelector((state) => [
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
      }),
    );
  };

  const loadInitialData = useCallback(async () => {
    const isOverAll = [103, 105].includes(activityId) ? 1 : 0;

    const initialData = await post(api + `/budgetAmount/getAllBudgetAmounts`, {
      id: Math.random(),
    });

    const loginedUserId = localStorage.getItem("userId");

    // const initialLoadData = await post(api + `/budgetAmount/search`, {"userId":loginedUserId, "id": generateToken() })
    if (initialData) {
      setData1([...initialData]);
    }
    const initialLoadData = await post(
      api + `/budgetAmount/getAllCurrentFinancialYearBudgetAmounts`,
      { userId: loginedUserId, isOverAll: isOverAll, id: generateToken() },
    );
    if (initialLoadData) {
      setData([...initialLoadData]);
    }

    // const loadedUnits = await post(api + "/unitmaster/loadOptionsUnitDto", { "id": Math.random() });
    // if (loadedUnits){
    //     setUnits([...units, ...loadedUnits])
    // }
  }, [activityId, post, get, response]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  useEffect(() => {
    const loadUnitOptions = async () => {
      // Prevent repeated API calls
      if (unitsLoaded.current) return;

      unitsLoaded.current = true;

      try {
        const loadedUnits = await post(api + "/unitmaster/loadOptionsUnitDto", {
          id: Math.random(),
        });

        if (loadedUnits && Array.isArray(loadedUnits)) {
          setUnits((prevUnits) => {
            // Remove duplicate units based on value
            const uniqueUnits = new Map();

            [...prevUnits, ...loadedUnits].forEach((unit) => {
              const key = String(unit.value).trim().toLowerCase();

              if (!uniqueUnits.has(key)) {
                uniqueUnits.set(key, unit);
              }
            });

            return Array.from(uniqueUnits.values());
          });
        }
      } catch (error) {
        console.error("Failed to load Unit options:", error);
        unitsLoaded.current = false;
      }
    };

    loadUnitOptions();
  }, [post]);

  // const isValid = (value) => {
  //   const { financialYear, budgetId, unit, budgetMonth } = value;
  //   const newData = [...data1, ...data].filter(
  //     (item, index, self) =>
  //       index ==
  //       self.findIndex(
  //         (t) =>
  //           t.budgetId == item.budgetId &&
  //           t.budgetMonth == item.budgetMonth &&
  //           t.unit.toLowerCase().trim() == item.unit.toLowerCase().trim() &&
  //           t.financialYear == item.financialYear,
  //       ),
  //   );
  //   if (newData.length > 0) {
  //     const filteredData = newData.filter(
  //       (p) =>
  //         p.financialYear == financialYear &&
  //         p.budgetMonth == budgetMonth &&
  //         p.unit.toLowerCase().trim() == unit.toLowerCase().trim() &&
  //         p.budgetId == budgetId,
  //     );
  //     if (filteredData.length > 0) {
  //       return false;
  //     } else {
  //       return true;
  //     }
  //   } else return true;
  // };

  const checkCurrentMonth = (entry) => {
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const entryMonth =
      monthNames.findIndex(
        (m) => m.toLowerCase() === entry.budgetMonth.toLowerCase(),
      ) + 1;
    const [startYearShort] = entry.financialYear.split("/");
    const startYear = 2000 + parseInt(startYearShort);
    const entryYear = entryMonth >= 4 ? startYear : startYear + 1;
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();

    return (
      entryYear > currentYear ||
      (entryYear === currentYear && entryMonth >= currentMonth)
    );
  };

  // const saveDetails = async (entry) => {
  //   const cond1 = checkCurrentMonth(entry);
  //   if (!cond1) {
  //     AlertHandler("Only Current or Future Months are Allowed", "danger");
  //     dispatch(modalActions.hideModalHandler());
  //     return;
  //   }

  //   const bool = isValid(entry);
  //   if (bool) {
  //     try {
  //       const obj = await post(api + `/budgetAmount/create`, entry);
  //       setData([...data, obj]);
  //       AlertHandler("Saved Successfully", "success");
  //     } catch (error) {
  //       AlertHandler("Failed to Save", "danger");
  //     }
  //   } else AlertHandler("Duplicates are Not Allowed", "danger");
  //   dispatch(modalActions.hideModalHandler());
  // };

const saveDetails = async (entry) => {
  const cond1 = checkCurrentMonth(entry);

  if (!cond1) {
    AlertHandler("Only Current or Future Months are Allowed", "danger");
    dispatch(modalActions.hideModalHandler());
    return;
  }

  try {
    const obj = await post(api + `/budgetAmount/create`, entry);

    if (response.ok && obj) {
      setData((prevData) => [...prevData, obj]);
      AlertHandler("Saved Successfully", "success");
    } else {
      AlertHandler(
        obj?.message || obj?.error || "Failed to Save",
        "danger"
      );
    }
  } catch (error) {
    console.error("Create budget failed:", error);
    AlertHandler("Failed to Save", "danger");
  }

  dispatch(modalActions.hideModalHandler());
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
    const obj = await post(api + `/budgetAmount/update`, entry);
    if (response.ok && obj) {
      const updatedData = data.map((p) =>
        p.budgetAmountId == obj.budgetAmountId ? obj : p,
      );
      setData(updatedData);
      AlertHandler("Edited Successfully", "success");
    } else {
      AlertHandler(obj.error, "danger");
    }
    dispatch(modalActions.hideModalHandler());
  };

  const updateStatus = async (entry) => {
    const obj = await post(api + `/budgetAmount/updateBudgetStatus`, entry);
    if (response.ok) {
      const updatedData = data.map((p) =>
        p.budgetAmountId == obj.budgetAmountId ? obj : p,
      );
      setData(updatedData);
      AlertHandler("Status Updated Successfully", "success");
    } else AlertHandler("Failed to Save", "danger");
    dispatch(modalActions.hideModalHandler());
  };

  const saveAllDetails = async (entry) => {
    const fileName = entry.file[0].name;
    const extension = fileName.split(".").pop();
  
    if (extension === "xlsx") {
      const formData = new FormData();
      formData.append("file", entry.file[0]);
      formData.append("financialYear", entry.financialYear);
  
      try {
        const obj = await post(
          api + `/budgetAmount/upload?rand=${Math.random()}`,
          formData,
        );
  
        if (response.ok) {
          if (obj && obj.length > 0) {
            const map = new Map();
            data.forEach((item) => map.set(item.budgetAmountId, item));
            obj.forEach((item) => map.set(item.budgetAmountId, item));
  
            const merged = Array.from(map.values());
            setData(merged);
  
            AlertHandler("Saved Successfully", "success");
          } else {
            AlertHandler(
              "No new data inserted. Please provide valid, non-duplicate data.",
              "danger",
            );
          }
        } else {
          AlertHandler(
            obj?.message || obj?.error || "Failed to Save",
            "danger",
          );
        }
      } catch (error) {
        console.error("Budget Amount upload error:", error);
  
        const actualError =
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.data?.message ||
          error?.data?.error ||
          error?.message;
  
        AlertHandler(actualError || "Failed to Save", "danger");
      }
    } else {
      AlertHandler("Please upload a valid Excel file ( xlsx )", "danger");
    }
  
    dispatch(modalActions.hideModalHandler());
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
        }),
      );
    } else if (action === "Edit") {
      const edit = checkCurrentMonth(item);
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
        }),
      );
    }
    if (action === "Ammendment") {
      const edit = checkCurrentMonth(item);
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
        }),
      );
    }
    if (action === "Status") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: "25%",
          modalLeft: "35%",
          selectedForm: (
            <BudgetAmountStatus
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              saveDetails={updateStatus}
            />
          ),
          showModal: true,
        }),
      );
    }
    if (action === "Utilized") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: "50%",
          modalLeft: "28%",
          selectedForm: (
            <BudgetMonthDepartmentMapping
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            />
          ),
          showModal: true,
        }),
      );
    }
    if (action === "carryForward") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: "50%",
          modalLeft: "28%",
          selectedForm: (
            <CarryMapForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            />
          ),
          showModal: true,
        }),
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
        }),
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
        }),
      );
    }
  };

  function generateFinancialYears() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const startYear = month >= 4 ? year : year - 1;
    const previous = `${String(startYear - 1).slice(-2)}/${String(startYear).slice(-2)}`;
    const current = `${String(startYear).slice(-2)}/${String(startYear + 1).slice(-2)}`;
    const next = `${String(startYear + 1).slice(-2)}/${String(startYear + 2).slice(-2)}`;
    return [
      { value: "", label: "Select" },
      { value: previous, label: previous },
      { value: current, label: current },
      { value: next, label: next },
    ];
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
        options: budgetName,
      },
      {
        title: "Financial Year",
        type: "select",
        name: "financialYear",
        contains: "select",
        options: generateFinancialYears(),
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

  //     const exportExcel = () => {
  //   // Check if fromDate and toDate are selected, adjust based on the required filter fields
  //   if (!defValues.fromDate || !defValues.toDate) {
  //     AlertHandler("Please select both From Date and To Date to export Excel.", "danger");
  //     return;
  //   }

  //   const values = {
  //     fromDate: defValues.fromDate || "",
  //     toDate: defValues.toDate || "",
  //     customerId: defValues.customerId || "0",
  //     productId: defValues.productId || "0",
  //     proSubCat: defValues.proSubCat || "0",
  //     processId: defValues.processId || "",
  //     clicked: "excel",
  //     random: Math.random() // prevents cache issues
  //   };
  //    searchDetails(values);
  // };
  const ValidateValues = async (units) => {
    console.log("unit 1 ==> ", units);
    if (units && units !== prevWatchValues[0]) {
      const unit = units;
      // const budgetMasters = await post(api + `/budgetMaster/getAllBudgetsByUnit/${unit}`, { "id": Math.random() })
      const budgetMasters = await post(
        api + `/budgetMaster/loadBudgetOptions`,
        { unit: unit, id: Math.random() },
      );

      console.log("mappeddata", budgetMasters);

      if (budgetMasters.length > 0) {
        // const mappedData = budgetMasters.filter(p => p.isActive == "Yes").map(({ budgetId, budgetName }) => ({
        //     value: budgetId,
        //     label: budgetName
        // }))
        console.log("mappeddata", budgetMasters);
        setBudgetName([{ value: "", label: "Select" }, ...budgetMasters]);
      }
    }
  };

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined,
      )
    ) {
      ValidateValues(watchValues[0]);
      setPrevWatchValues([...watchValues]);
    }
  }

  const excelTemplateDownload = async () => {
    const fileName = "BudgetAmountExcelTemplate.xlsx";
    const template = await post(api + `/budgetAmount/templateExcelFormat`, {
      id: Math.random(),
    });
    if (response.ok) {
      const blob = await response.blob();
      saveAs(blob, fileName);
    }
  };

//   const BudgetExcelDownload = () => {
//     dispatch(
//       modalActions.showModalHandler({
//         selectedData: {},
//         modalWidth: "35%",
//         modalLeft: "32%",
//         selectedForm: (
//           <BudgetAmountDownload
//             onCancel={() => dispatch(modalActions.hideModalHandler())}
//             onSubmit={async (requestData) => {
//               const loginedUser = localStorage.getItem("userId");
//               const isOverAll = [103, 105].includes(activityId) ? 1 : 0;

//               dispatch(modalActions.hideModalHandler());

//               setWaiting(true);

//               try {
//                 const result = await post(
//                   api + "/budgetAmount/downloadTrackBudgetExcel",
//                   {
//                     ...requestData,
//                     userId: loginedUser,
//                     isOverAll: isOverAll,
//                     id: generateToken(),
//                   },
//                 );

//                 if (response.ok) {
//                   const blob = await response.blob();
//                   const now = new Date();

//                   const formattedDate =
//                     `${String(now.getDate()).padStart(2, "0")}-` +
//                     `${String(now.getMonth() + 1).padStart(2, "0")}-` +
//                     `${String(now.getFullYear()).slice(-2)}_` +
//                     `${String(now.getHours()).padStart(2, "0")}-` +
//                     `${String(now.getMinutes()).padStart(2, "0")}-` +
//                     `${String(now.getSeconds()).padStart(2, "0")}`;

//                   saveAs(blob, `BudgetAmountExcelData_${formattedDate}.xlsx`);
//                 } else {
//                   AlertHandler("Failed to download Excel file", "danger");
//                 }
//               } catch (error) {
//                 console.error("Budget Excel download failed:", error);
//                 AlertHandler("Failed to download Excel file", "danger");
//               } finally {
//                 setWaiting(false);
//               }
//             }}
//           />
//         ),
//         showModal: true,
//       }),
//     );
//   };

  //     const exportExcel = (formValues) => {
  //   const isAnyFieldFilled = filterFields.some(field => {
  //     const val = formValues[field];
  //     return val !== undefined || val !== null || val !== "" || val !== "0" || val !== "Select";
  //   });

  //   if (!isAnyFieldFilled) {
  //     AlertHandler("Please fill all filter fields before exporting Excel.", "danger");
  //     return;
  //   }

  //   // Call your existing searchDetails for excel export
  //   searchDetails({ ...formValues, clicked: "excel" });
  // };

  const onSubmit = async (values) => {
    setWaiting(true);

    const isOverAll = [103, 105].includes(activityId) ? 1 : 0;
    const loginedUser = localStorage.getItem("userId");

    try {
        if (values.clicked === "excel") {

            // Download Excel using the previously applied filters
            await post(api + `/budgetAmount/downloadBudgetExcel`, {
                ...values,
                userId: loginedUser,
                isOverAll: isOverAll,
                id: generateToken()
            });

            if (response.ok) {
                const blob = await response.blob();

                const now = new Date();
                const formattedDate =
                    `${String(now.getDate()).padStart(2, "0")}-` +
                    `${String(now.getMonth() + 1).padStart(2, "0")}-` +
                    `${String(now.getFullYear()).slice(-2)}_` +
                    `${String(now.getHours()).padStart(2, "0")}-` +
                    `${String(now.getMinutes()).padStart(2, "0")}-` +
                    `${String(now.getSeconds()).padStart(2, "0")}`;

                saveAs(blob, `BudgetAmountExcelData_${formattedDate}.xlsx`);
            } else {
                AlertHandler("Failed to download Excel file", "danger");
            }

        } else {

            // Save the applied search filters for Excel download
            setDefValues(values);

            const obj = await post(api + `/budgetAmount/search`, {
                ...values,
                userId: loginedUser,
                isOverAll: isOverAll,
                random: generateToken()
            });

            if (obj && obj.length > 0) {
                setData(obj);
            } else {
                setData([]);
            }
        }

    } catch (error) {
        console.error("Budget Amount operation failed:", error);
        AlertHandler(
            values.clicked === "excel"
                ? "Failed to download Excel file"
                : "Failed to search Budget Amount",
            "danger"
        );
    } finally {
        setWaiting(false);
    }
};

  const exportExcel = () => {

    if (!defValues || Object.keys(defValues).length === 0) {
        AlertHandler("Please search the data before downloading Excel.", "danger");
        return;
    }

    onSubmit({
        ...defValues,
        clicked: "excel"
    });
};

  return (
    <div className={classes.container}>
      {waiting && <Spinner />}
      {/* <SearchCard
                title="Budget Amount" */}
      {/* buttonName={["1", "5", "10"].includes(roleId) ? "Add" : ""}
                buttonName={["1"].includes(roleId) ? "Add" : ""}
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
                        {    ["1"].includes(roleId) &&   <Button onClick={() => excelTemplateDownload()} variant="danger" className={classes.btn} >
                                Excel Template
                            </Button> } */}
      {/* <Button onClick={props?.onCancel} variant="danger" className={classes.btn}>
                                Cancel
                            </Button> */}
      {/* </Row>
                    }
                />
            </SearchCard> */}

      {/* <SimpleCard md={12}>
                <Table cols={BudgetAmountTable(showFormHandler, roleId)}
                    data={data}
                    rows={10}
                    striped
                />
            </SimpleCard> */}

      <NewTable
        cols={BudgetAmountTable(showFormHandler, activityId)}
        data={data}
        striped
        rows={25}
        title="Budget Amount"
        showPlusCircle={[103].includes(activityId) ? true : false}
        handleAddClick={showFormHandler({}, "Add")}
        template={template}
        rowwise={rowWiseFields}
        watchFields={["unit"]}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
        showTemplateIcon={activityId === 103}
        handleTemplateIcon={excelTemplateDownload}
        showDownloadIcon={activityId === 105}
        handleDownloadIcon={exportExcel}
        // handleExcelIcon={excelTemplateDownload}
        // handlePrExcelIcon={exportExcel}
      />
    </div>
  );
}

export default BudgetAmountSearch;
