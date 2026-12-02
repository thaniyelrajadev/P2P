import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import NewCourier from './Popup/NewCourier';
import Couriertable from './Table/Couriertable';
import NewTable from "../../../Components/NewTable/NewTable"






const rowWiseFields = 3;

function CourierSearch(props) {

  const [customer,setCustomer] = useState ([]);
  const [couriers, setCouriers] = useState ([]);
  const [type, setType] = useState ([{ value: "", label: "Select" }]);
  const [mode, setMode] = useState ([{ value: "", label: "Select" }]);
const [units,setUnits] = useState([{ value: "", label: "Select" }])
const { get, post, cache,response, loading, error } = useFetch({  });
const [defaultValues, setdefaultValues] = useState(null);

 
  const  customerSave = (entry)=>{

  //  setData([entry])
    AlertHandler("Region Created Succesfully","success")
  }

  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialdata = await post(api + "/courierGe/listAll" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedUnits = await post(api + "/unitmaster/loadOptionsDto",{});
    const loadedType = await post(api + "/loadCategories/loadOptions",{catName:"Courier Type"});
    const loadedMode = await post(api + "/loadCategories/loadOptions",{catName:"Purchase Gate Entry Mode"});
    console.log(initialdata)
    if (response.ok){
      setCouriers(initialdata);  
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
    const gateEntryapi = entry.courierEntryid ? "/courierGe/update" : "/courierGe/create";
    const returnObject = await post(api + gateEntryapi, entry);
    if (returnObject) {
      if (entry.courierEntryid) {
        setCouriers(
          couriers.map((purchase) =>
              purchase.courierEntryid === returnObject.courierEntryid
              ? returnObject
              : purchase
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Gate Entry Saved Successfully", "success");
      } else if (returnObject.courierEntryid > 0) {
        setCouriers([returnObject, ...couriers]);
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


  const actions = ["Add","Edit",'delete'];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <NewCourier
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
     
      else if (action === "Edit") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
          
            selectedForm: (
              <NewCourier
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave={customerSave}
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
        title: "From date",
        type: "date",
        name: "fromdate",
        contains: "date",
        inpprops: {
        
          md:12,
        },
      },
      {
        title: "To date",
        type: "date",
        name: "todate",
        contains: "date",
        inpprops: {
          minlength: 1,
          maxlength: 1,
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
  const exportExcel = () => {
    // const isAnyFieldFilled = filterFields?.some(field => {
    //   console.log("file====>",field,defaultValues)
    //   const val = defaultValues?.[field];
    //   return val !== undefined || val !== null || val !== "" || val !== "0" || val !== "Select";
    // });
    const isAnyFieldFilled = defaultValues ?  Object.values(defaultValues).some(val => {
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
    searchDetails({ ...defaultValues, clicked: "excel" });
  };
  
  return (
    <div className={classes.container} >

        {/* <SearchCard
        title="Courier Search"
        buttonName="Courier"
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
          /> </SearchCard>
            
            <SimpleCard md={12}>
<Table cols={Couriertable(showFormHandler, actions)}
          data={couriers} 
          striped
          rows={10} /> 
      </SimpleCard> */}

      <NewTable
        cols={Couriertable(
          showFormHandler,
          actions
        )}
        data={couriers}
        // includeCheck = {1}
          // checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="Courier Search"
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

export default CourierSearch;


