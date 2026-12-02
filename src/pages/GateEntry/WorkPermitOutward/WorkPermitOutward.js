import React, { useState, useEffect, useCallback } from 'react';
import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm, MaterialItemForm, UploadForm, ApprovalForm
  } from '../../../Components/CommonImports/CommonImports'
import NewWorkPermit from './Popup/NewWorkPermit';
import WorkPermitTable from './Table/WorkPermitTable';
import OuttimeForm from './Popup/OuttimeForm';
import WorkPersonForm from './Popup/WorkPeronForm';
import CheckListEntry from './CheckListEntry/CheckListEntry'
import WorkPermitItems from './MaterialEntry/WorkPermitItems'
import NewTable from "../../../Components/NewTable/NewTable"

const rowWiseFields = 4;

function WorkPermitSearch(props) {

  const [customer,setCustomer] = useState ([]);
  const [workPermits, setWorkPermits] = useState ([]);
  const [type, setType] = useState ([{ value: "", label: "Select" }]);
  const [mode, setMode] = useState ([{ value: "", label: "Select" }]);
const [units,setUnits] = useState([{ value: "", label: "Select" }])
const [changed,setChanged] = useState(Math.random())

const { get, post, cache,response, loading, error } = useFetch({  });
 
  const [data, setData] = useState ([
   
]);

  const  customerSave = (entry)=>{
    setData([entry])
    AlertHandler("Region Created Succesfully","success")
  }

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

  const loadAgain=()=>{
    setChanged(Math.random())
  }


  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialdata = await post(api + "/workPe/listForOutEntry" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedUnits = await post(api + "/unitmaster/loadOptionsDto",{});
    const loadedType = await post(api + "/loadCategories/loadOptions",{catName:"Purchase Gate Entry Type"});
    const loadedMode = await post(api + "/loadCategories/loadOptions",{catName:"Purchase Gate Entry Mode"});
    console.log(initialdata)
    if (response.ok){
      setWorkPermits(initialdata);  
      setUnits([...units,...loadedUnits])
      setMode([...loadedMode])
      setType([...type,...loadedType])
     
   }
    
        //  console.log(initialCusts)
  }, [get, response]);

  useEffect(() => {
       loadInitialData();
    
  }, []);

  useEffect(() => {
    loadInitialData();
 
}, [changed]);


  const actions = ["Add","status","person","outtime","Edit","Delete","upload","material"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '52%',
            modalLeft: '26%',
            selectedForm: (
              <NewWorkPermit
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave = {customerSave}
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
            modalWidth: '52%',
          modalLeft: '26%',
            selectedForm: (
              <NewWorkPermit
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave={customerSave}
              />
            ),
            showModal: true,
          })
      );
      }
      else if (action === "person") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '46%',
          modalLeft: '26%',
            selectedForm: (
              <WorkPersonForm
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave={customerSave}
              />
            ),
            showModal: true,
          })
      );
      }
      else if (action === "status") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '46%',
            modalLeft: '26%',
            selectedForm: (
              <ApprovalForm
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
              />
            ),
            showModal: true,
          })
        );
      }  
    else if (action === "upload") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '46%',
          modalLeft: '26%',
          selectedForm: (
            <UploadForm
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={{...item}}
            />
          ),
          showModal: true,
        })
      );
    }  
    else if (action === "material") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '46%',
          modalLeft: '26%',
          selectedForm: (
            <WorkPermitItems
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={{...item}}
              permitId={item.permitId}
            />
          ),
          showModal: true,
        })
      );
    }   else if (action === "checkList") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '46%',
          modalLeft: '26%',
          selectedForm: (
            <CheckListEntry
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={{...item}}
              permitId={item.permitEntryId}
              groupId={item.checkListGroupId}
              loadAgain={loadAgain}
            />
          ),
          showModal: true,
        })
      );
    }  
    else if (action === "outtime") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '46%',
          modalLeft: '26%',
          selectedForm: (
            <OuttimeForm
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={{...item}}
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
        title: "Unit",
        type: "select",
        name: "unit",
        contains: "select",
      options:[
        {value: "",label:"select"},
            {value:"PM 1",label:"PM 1"},
            {value:"PM 2",label:"PM 2"},
            {value:"PM 3",label:"PM 3"},
            {value:"PM 4",label:"PM 4"},
            {value:"PM 5",label:"PM 5"},
      ] 
      },
      {
        title: "From Date",
        type: "date",
        name: "fromdate",
        contains: "date",
        inpprops: {
         formate:"dd/mm/yy"
        },
      },
      {
        title: "To Date",
        type: "date",
        name: "todate",
        contains: "date",
        inpprops: {
         formate:"dd/mm/yy"
        },
      },
      {
        title: "Vendor name",
        type: "select",
        name: "vendorname",
        contains: "select",
      options:[
        {value: "",label:"select"},
            {value:"Praveen",label:"Praveen"},
            {value:"Dinesh",label:"Dinesh"},
            {value:"Rahul",label:"Rahul"},   
      ]
      },
      {
        title: "Department",
        type: "select",
        name: "department",
        contains: "select",
      options:[
        {value: "",label:"select"},
            {value:"Sales",label:"sales"},
            {value:"Product",label:"Product"},   
      ]
      },
    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [ 
    ],
  };

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }

  function onSubmit(values) {
    console.log(values);
  }
   const searchDetails = async (values) => {};
  const filterFields = ["fromDate", "toDate", "department", "unit", "costCenter", "priority", "matCat"];

const exportExcel = (formValues) => {
  const isAnyFieldFilled = filterFields.some(field => {
    const val = formValues[field];
    return val !== undefined || val !== null || val !== "" || val !== "0" || val !== "Select";
  });

  if (!isAnyFieldFilled) {
    AlertHandler("Please fill all filter fields before exporting Excel.", "danger");
    return;
  }

  // Call your existing searchDetails for excel export
  searchDetails({ ...formValues, clicked: "excel" });
};

  
  return (
   
      <div className={classes.container} >
        {/* <SearchCard
        title="Work Permit Outward Entry Search"
        buttonName="WorkPermit"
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
            <Row className="col-12 d-flex justify-content-end">
              <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                Search
              </Button>
              <Button  type="submit" name="excel" variant="secondary" className={classes.btn}>
                Downloaded Excel
              </Button>
              <Button variant="danger" className={classes.btn}>
                Cancel
              </Button>
            </Row>
          } /> 
          </SearchCard>
      
      <SimpleCard md={12}>
<Table cols={WorkPermitTable(showFormHandler, actions)}
          data={workPermits} 
          striped
          rows={10} /> 
      </SimpleCard> */}

      <NewTable
        cols={WorkPermitTable(
          showFormHandler,
          actions
        )}
        data={workPermits}
        // includeCheck = {1}
          // checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="Work Permit Outward Entry Search"
        showPlusCircle={true}
        // defaultValues={defaultValues}
        handleAddClick={showFormHandler({}, "Add")}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
        showExcelIcon={true}
        handleExcelIcon={exportExcel}


      />
    </div>
  );
}
export default WorkPermitSearch;


