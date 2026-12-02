import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm, ApprovalForm, UploadForm
  } from '../../../Components/CommonImports/CommonImports'
import NewScrape from './Popup/NewScrapepass';
import ScrapeTable from './Table/ScrapeTable';
import ApprovalScrape from './Popup/ApprovalScrape';
import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 4;

function Scrapesearch (props) {

  const [customer,setCustomer] = useState ([]);
  const [scraps, setScraps] = useState ([])
  const [type, setType] = useState ([{ value: "", label: "Select" }]);
  const [mode, setMode] = useState ([{ value: "", label: "Select" }]);
const [units,setUnits] = useState([{ value: "", label: "Select" }])

const { get, post, cache,response, loading, error } = useFetch({  });
const saveDetails = async (entry) => {
  //  procMaps
  const gateEntryapi = entry.scrapPassid ? "/scrapPass/update" : "/scrapPass/create";
  const returnObject = await post(api + gateEntryapi, entry);
  if (returnObject) {
    if (entry.scrapPassid) {
      setScraps(
        scraps.map((purchase) =>
            purchase.scrapPassid === returnObject.scrapPassid
            ? returnObject
            : purchase
        )
      );
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Gate Entry Saved Successfully", "success");
    } else if (returnObject.scrapPassid > 0) {
      setScraps([returnObject, ...scraps]);
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Gate Entry Saved Successfully", "success");
    }
  } else {
    dispatch(modalActions.hideModalHandler());
    AlertHandler("Failed to Save the Details", "danger");
  }
};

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
    const initialdata = await post(api + "/scrapPass/listAll" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedUnits = await post(api + "/unitmaster/loadOptionsDto",{});
    const loadedType = await post(api + "/loadCategories/loadOptions",{catName:"Purchase Gate Entry Type"});
    const loadedMode = await post(api + "/loadCategories/loadOptions",{catName:"Purchase Gate Entry Mode"});
    console.log(initialdata)
    if (response.ok){
      setScraps(initialdata);  
      setUnits([...units,...loadedUnits])
      setMode([...loadedMode])
      setType([...type,...loadedType])
     
     
   }
    
        //  console.log(initialCusts)
  }, [get, response]);

  useEffect(() => {
       loadInitialData();
    
  }, []);


  const actions = ["Add","approval","out","in","Edit","upload"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <NewScrape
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
      else if (action === "upload") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <UploadForm
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                regionId={item.id}
                entryType={"ScrapPass"}
                entryId={item.scrapPassid}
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
              <NewScrape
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
           
            selectedForm: (
              <ApprovalForm
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={item}
                processName="Scrap Entry"
                processId={item.scrapPassid}
              />
            ),
            showModal: true,
          })
        );
      }else if(action === "inTime" || action === "outTime" ){
        updateTimeOnClick(item,action)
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
       
      const returnObject = await post(api + "/scrapPass/"+action, values);
      setScraps(
        scraps.map((purchase) =>
            purchase.scrapPassid === returnObject.scrapPassid
            ? returnObject
            : purchase
        )
      );
      }else{
        AlertHandler("Cant update the time after 30 minutes", "success");
      }
    }
  
    
  const template = {
    fields: [
      {
        title: "Unit",
        type: "select",
        name: "unit",
        contains: "select",
      options:units  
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
        title="Scrape Pass Search"
        buttonName="Scrape Pass"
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
<Table cols={ScrapeTable(showFormHandler, actions)}
          data={scraps} 
          striped
          rows={10} /> 
      </SimpleCard> */}

       <NewTable
        cols={ScrapeTable(
          showFormHandler,
          actions
        )}
        data={scraps}
        // includeCheck = {1}
          // checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="Scrape Pass Search"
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

export default Scrapesearch;


