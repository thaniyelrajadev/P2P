import React, { useState, useEffect, useCallback } from 'react';
import {

  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm, MaterialItemForm, UploadForm
  } from '../../../Components/CommonImports/CommonImports'
import NewRGP from './Popup/NewRGP';
import RGPTable from './Table/RGPTable';
import Returndatefrom from './Popup/Returndateform';
import NewTable from "../../../Components/NewTable/NewTable";



const rowWiseFields = 4;

function RGPSearch (props) {

  const [customer,setCustomer] = useState ([]);
  const [rgp, setRgp] = useState ([]);
  const [type, setType] = useState ([{ value: "", label: "Select" }]);
  const [mode, setMode] = useState ([{ value: "", label: "Select" }]);
const [units,setUnits] = useState([{ value: "", label: "Select" }])
const { get, post, cache,response, loading, error } = useFetch({  });

  const  customerSave = (entry)=>{
   // setData([entry])
    AlertHandler("Region Created Succesfully","success")
  }

  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialdata = await post(api + "/rgp/listAll" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedUnits = await post(api + "/unitmaster/loadOptionsDto",{});
    const loadedType = await post(api + "/loadCategories/loadOptions",{catName:"Rgp Type"});
    const loadedMode = await post(api + "/loadCategories/loadOptions",{catName:"Purchase Gate Entry Mode"});
    console.log(initialdata)
    if (response.ok){
      setRgp(initialdata);  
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
    const gateEntryapi = entry.rgpId ? "/rgp/update" : "/rgp/create";
    const returnObject = await post(api + gateEntryapi, entry);
    if (returnObject) {
      if (entry.rgpId) {
        setRgp(
          rgp.map((purchase) =>
              purchase.rgpId === returnObject.rgpId
              ? returnObject
              : purchase
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Gate Entry Saved Successfully", "success");
      } else if (returnObject.rgpId > 0) {
        setRgp([returnObject, ...rgp]);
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


  const actions = ["Add","approval","return","in","item","Edit","upload"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
           
            selectedForm: (
              <NewRGP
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
                entryType={"Rgp"}
                entryId={item.rgpId}
              />
            ),
            showModal: true,
          })
        );
       }
      else if (action === "item") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <MaterialItemForm
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave = {customerSave}
                regionId={item.id}
                entryType={"Rgp"}
                entryId={item.rgpId}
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
              <NewRGP
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave={customerSave}
                regionId={item.id}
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
                selectedItem={{...item}}
                processName="Rgp Entry"
                processId={item.rgpId}
              />
            ),
            showModal: true,
          })
        );
      }  
      else if (action === "return") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '27%',
            modalLeft: '35%',
            selectedForm: (
              <Returndatefrom
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveDetails = {saveDetails}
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
        name: "unitId",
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
        title="RGP/NRGP Search"
        buttonName="RGP/NRGP"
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
<Table cols={RGPTable(showFormHandler, actions)}
          data={rgp} 
          striped
          rows={10} /> 
      </SimpleCard> */}


       <NewTable
        cols={RGPTable(
          showFormHandler,
          actions
        )}
        data={rgp}
        // includeCheck = {1}
          // checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="RGP/NRGP Search"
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

export default RGPSearch;


