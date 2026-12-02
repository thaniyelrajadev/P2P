import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm,ApprovalForm, UploadForm
} from '../../../Components/CommonImports/CommonImports'
import NewBudgetMaster from './Popup/NewBudgetMaster';
import BudgetMasterTable from './Table/BudgetMasterTable';
import BudgetDepartment from './Popup/BudgetDepartment';
import AddUser from './Popup/AddUser';
import { saveAs } from "file-saver"
import NewTable from "../../../Components/NewTable/NewTable";

const rowWiseFields = 4;

function BudgetMasterSearch(props) {

  const [data, setData] = useState([]);
  const { get, post, cache, response, loading, error } = useFetch({});
  const [department, setDepartment] = useState([{value:"",label:"Select"}]);
  const [users, setUsers] = useState([{value:"",label:"Select"}]);
  const [units, setUnits] = useState([{ value: "", label: "Select" }])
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
    const initialDepartments = await get(api+"/department/loadOptions");
    if(response.ok)
        setDepartment([...department,...initialDepartments])

    const initialData = await post(api+`/budgetMaster/getAllBudgets`,{"id":Math.random()})
    if(response.ok){
      const filteredData =initialData.filter(p=>p.isActive=="Yes") 
        setData([...filteredData])
    }

    const initialUsers = await get(api+`/users/loadOptions`);
    if(response.ok)
      setUsers([...users,...initialUsers]);

    const loadedUnits = await get(api + "/unitmaster/loadOptions");
    if (response.ok)
      setUnits([...units, ...loadedUnits])
  }, []);

  useEffect(() => {
    loadInitialData();
  }, []);



  // const saveDetails = async (entry) => {
  //   const obj = await post(api+`/budgetMaster/create`,entry)
  //   if(response.ok){
  //       setData([...data,obj])
  //       AlertHandler("Saved Successfully","success")
  //   }
  //   else
  //    AlertHandler("Failed to Save","danger")
  //   dispatch(modalActions.hideModalHandler())
  // };

  const saveDetails = async (entry) => {
    const bool = isValid(entry)
    if (bool) {
      const obj = await post(api + `/budgetMaster/create`, entry)
      if (response.ok) {
        setData([...data, obj])
        AlertHandler("Saved Successfully", "success")
      }
      else
        AlertHandler("Failed to Save", "danger")
    } else
      AlertHandler("Duplicates are Not Allowed", "danger")
    dispatch(modalActions.hideModalHandler())
  };

  const editDetails = async (entry) => {
    const obj = await post(api+`/budgetMaster/create`,entry)
    if(response.ok){
        const updatedData = data.map(p=>p.budgetId==obj.budgetId?obj:p)
        const filteredData =updatedData.filter(p=>p.isActive=="Yes") 
        setData([...filteredData])
        AlertHandler("Edited Successfully","success")
    }
    else
     AlertHandler("Failed to Edit","danger")
    dispatch(modalActions.hideModalHandler())
  };

  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth:"30%",
          modalLeft:"40%",
          selectedForm: (
            <NewBudgetMaster
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              saveDetails={saveDetails}
              units={units}
            />
          ),
          showModal: true,
        })
      );
    }
    
    else if (action === "Edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth:"25%",
          modalLeft:"40%",
          selectedForm: (
            <NewBudgetMaster
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              saveDetails={editDetails}
              units={units}
            />
          ),
          showModal: true,
        })
      );
    }
    if (action === "Department") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth:"45%",
            modalLeft:"30%",
            selectedForm: (
              <BudgetDepartment
                onCancel={() => dispatch(modalActions.hideModalHandler())}
                selectedItem={{ ...item }}
                department={department}
              />
            ),
            showModal: true,
          })
        );
      }
      if (action === "User") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth:"40%",
            modalLeft:"30%",
            selectedForm: (
              <AddUser
                onCancel={() => dispatch(modalActions.hideModalHandler())}
                selectedItem={{ ...item }}
                users={users}
              />
            ),
            showModal: true,
          })
        );
      }
  };

  const template = {
    fields: [
      {
        title: "Unit Name",
        type: "select",
        name: "unit",
        contains: "select",
        options:units
      },
      {
        title: "Budget Name",
        type: "text",
        name: "budgetName",
        contains: "text",
        inpprops:{},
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
    const obj = await post(api + `/budgetMaster/search`, values);
    if (obj.length > 0) {
      const filteredData = obj.filter(p=>p.isActive== "Yes");    //(Newly Added)
      setData([...filteredData])
    }
    else {
      setData([])
    }
  }

  const isValid = (entry)=>{
    const {unit,budgetName}=entry
    if (data.length > 0) {
      const filteredData = data.filter(p => p.unit == unit && p.budgetName.toLowerCase().trim() == budgetName.toLowerCase().trim())
      if (filteredData.length > 0){
          return false;
      }
      else
          return true
  } else
      return true;
  }
  const excelDownload = async () => {
    const fileName = "BudgetMaster.xlsx";
    const template = await post(api + `/budgetMaster/exportExcel`, data)
    if (response.ok) {
      const blob = await response.blob()
      saveAs(blob, fileName)
    }
  }
  return (
    <div className={classes.container} >
      {/* <SearchCard
        title="Budget Master"
        buttonName="Add"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName=""
          btButtons={
            <Row className="col-12 d-flex justify-content-end" >
              <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                Search
              </Button>
              <Button onClick={() => excelDownload()} variant="secondary" className={classes.btn} >
                Export Excel
              </Button>
              <Button variant="danger" className={classes.btn}>
                Cancel
              </Button>
            </Row>
          }
        />
      </SearchCard>

      <SimpleCard md={12}>
        <Table cols={BudgetMasterTable(showFormHandler)}
          data={data}
          rows={10}
          striped
        />
      </SimpleCard> */}


      <NewTable
        cols={BudgetMasterTable(
          showFormHandler

        )}
        data={data}
        // includeCheck = {1}
          // checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="Budget Master"
        showPlusCircle={true}
        
        handleAddClick={showFormHandler({},  "Add")}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
        showExcelIcon={true}
        handleExcelIcon={excelDownload}


      />
    </div>
  );
}

export default BudgetMasterSearch;


