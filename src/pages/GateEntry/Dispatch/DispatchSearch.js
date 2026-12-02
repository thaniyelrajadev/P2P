import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm, ApprovalForm, UploadForm
  } from '../../../Components/CommonImports/CommonImports'
import NewDispatch from './Popup/NewDispatch';
import DispatchTable from './Table/DispatchTable';
import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 4;

function DispatchSearch (props) {

  
  const [customer,setCustomer] = useState ([]);
  const [dispatchs, setDispatchs] = useState ([]);
  const [type, setType] = useState ([{ value: "", label: "Select" }]);
  const [mode, setMode] = useState ([{ value: "", label: "Select" }]);
const [units,setUnits] = useState([{ value: "", label: "Select" }])
const { get, post, cache,response, loading, error } = useFetch({  });



 const  customerSave = (entry)=>{
    //setData([...data,entry])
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

  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialdata = await post(api + "/dispatchPass/listAll" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedUnits = await post(api + "/unitmaster/loadOptionsDto",{});
    const loadedType = await post(api + "/loadCategories/loadOptions",{catName:"Visitor Type"});
    const loadedMode = await post(api + "/loadCategories/loadOptions",{catName:"Purchase Gate Entry Mode"});
    console.log(initialdata)
    if (response.ok){
      setDispatchs(initialdata);  
      setUnits([...units,...loadedUnits])
      setMode([...loadedMode])
      setType([...type,...loadedType])
     
   }
    
        //  console.log(initialCusts)
  }, [get, response]);

  useEffect(() => {
       loadInitialData();
    
  }, []);



  const saveDetails = async (entry) => {
    //  procMaps
    const gateEntryapi = entry.dispatchid ? "/dispatchPass/update" : "/dispatchPass/create";
    const returnObject = await post(api + gateEntryapi, entry);
    if (returnObject) {
      if (entry.dispatchid) {
        setDispatchs(
          dispatchs.map((purchase) =>
              purchase.dispatchid === returnObject.dispatchid
              ? returnObject
              : purchase
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Gate Entry Saved Successfully", "success");
      } else if (returnObject.dispatchid > 0) {
        setDispatchs([returnObject, ...dispatchs]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Gate Entry Saved Successfully", "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Failed to Save the Details", "danger");
    }
  };
  const updateTimeOnClick = async (values,action) => {
    // Capture the current date-time when the button is clicked
    var differenceInMillis = 0;
    const currentTime = new Date().toISOString();
    if(actions === "inTime" && values.inTime!=null && values.inTime!=""){
      differenceInMillis = currentTime - values.inTime;
      values.inTime = currentTime;
    }
    if(actions === "outTime" && values.outTime!=null && values.outTime!=""){
      differenceInMillis = currentTime - values.outTime;
      values.outTime = currentTime;
    }
    const differenceInMinutes = differenceInMillis / (1000 * 60);
  
    if (differenceInMinutes <= 30) {
     
    const returnObject = await post(api + "/dispatchPass/"+action, values);
    setDispatchs(
      dispatchs.map((purchase) =>
          purchase.dispatchid === returnObject.dispatchid
          ? returnObject
          : purchase
      )
    );
    }else{
      AlertHandler("Cant update the time after 30 minutes", "success");
    }
  }

  

  const actions = ["Add","approval","out","in","item","Edit","upload"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
          
            selectedForm: (
              <NewDispatch
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave = {customerSave}
                saveDetails = {saveDetails}
                units = {units}
                mode={mode}
                type={type}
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
          
            selectedForm: (
              <UploadForm
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave = {customerSave}
                entryType={"DispatchPass"}
                entryId={item.dispatchid}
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
           
            selectedForm: (
              <NewDispatch
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveDetails = {saveDetails}
                units = {units}
                mode={mode}
                type={type}
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "approval") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '46%',
            modalLeft: '26%',
            selectedForm: (
              <ApprovalForm
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                processName="Dispatch Entry"
                processId={item.dispatchid}
              />
            ),
            showModal: true,
          })
        );
      }else if(action === "inTime" || action === "outTime" ){
        updateTimeOnClick(item,action)
      }  
    };
    

  const template = {
    fields: [
      {
        title: "Unit",
        type: "select",
        name: "unitId",
        contains: "select",
      options:units
      },
      {
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
         formate:"dd/mm/yy"
        },
      },
      {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
         formate:"dd/mm/yy"
        },
      },
      {
        title: "Customer name",
        type: "text",
        name: "customerName",
        contains: "text",
        inpprops: {
          formate:"dd/mm/yy"
         },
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
        title="Dispatch Pass Search"
        buttonName="Dispatch Pass"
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
          }
          /> 
          </SearchCard>

      <SimpleCard md={12}>
<Table cols={DispatchTable(showFormHandler, actions)}
          data={dispatchs} 
          rows={10}
          striped
          /> 
      </SimpleCard> */}

      <NewTable
        cols={DispatchTable(
          showFormHandler,
          actions
        )}
        data={dispatchs}
        // includeCheck = {1}
          // checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="Dispatch Pass Search"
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

export default DispatchSearch;


