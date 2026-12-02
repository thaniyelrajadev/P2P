import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import NewOfficevehicle from './Popup/NewOfficevehicle';
import OfficevehicleTable from './Table/OfficevehicleTable';
import OuttimeForm from './Popup/OuttimeForm';
import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 4;

function OfficeSearch (props) {


  const [customer,setCustomer] = useState ([]);
  const [offVechicles, setOffVechicles] = useState ([]);
  const [returnType, setReturnType] = useState ([{ value: "", label: "Select" }]);
  const [mode, setMode] = useState ([{ value: "", label: "Select" }]);
const [units,setUnits] = useState([{ value: "", label: "Select" }])
const[offVecType,setOffVecType]=useState([{ value: "", label: "Select" }])
const { get, post, cache,response, loading, error } = useFetch({  });
const [drivers,setDrivers] = useState([{ value: "", label: "Select" }])
const [vechicles,setVechicles] = useState([{ value: "", label: "Select" }])
const [defaultValues, setdefaultValues] = useState(null);

  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    
    const initialdata = await post(api + "/officeVechiclePass/listAll" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedUnits = await post(api + "/unitmaster/loadOptionsDto",{});
    const vehType = await post(api + "/loadCategories/loadOptions",{catName:"Office Vechicle Type"});
    const returnType = await post(api + "/loadCategories/loadOptions",{catName:"Vechicle Return Type"});
    const loadedDrivers = await post(api + "/officeDrivers/loadOptionsDto",{});
    const loadedVechicles = await post(api + "/officeVechicles/loadOptionsDto",{});
   console.log(initialdata)
    if (response.ok){
      setOffVechicles(initialdata);  
      setUnits([...units,...loadedUnits])
      setOffVecType([...vehType])
      setReturnType([...returnType])
      setDrivers([...loadedDrivers])
      setVechicles([...loadedVechicles])
   }
    
        //  console.log(initialCusts)
  }, [get, response]);

  useEffect(() => {
       loadInitialData();
    
  }, []);


  const saveDetails = async (entry) => {
    //  procMaps
    const gateEntryapi = entry.passid ? "/officeVechiclePass/update" : "/officeVechiclePass/create";
    const returnObject = await post(api + gateEntryapi, entry);
    if (returnObject) {
      if (entry.passid) {
        setOffVechicles(
          offVechicles.map((purchase) =>
              purchase.passid === returnObject.passid
              ? returnObject
              : purchase
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Gate Entry Saved Successfully", "success");
      } else if (returnObject.passid> 0) {
        setOffVechicles([returnObject, ...offVechicles]);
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


  const actions = ["Add","EndKm","Scrapepass","outtime","Edit","delete"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
           
            selectedForm: (
              <NewOfficevehicle
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveDetails = {saveDetails}
                units = {units}
                offVecType={offVecType}
                returnType={returnType}
                drivers={drivers}
                vechicles={vechicles}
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
              <NewOfficevehicle
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveDetails = {saveDetails}
                units = {units}
                offVecType={offVecType}
                returnType={returnType}
                drivers={drivers}
                vechicles={vechicles}
              />
            ),
            showModal: true,
          })
      );
      }
      else if (action === "EndKm") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '30%',
          modalLeft: '34%',
            selectedForm: (
              <OuttimeForm
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                regionId={item.id}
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
        title:"From Date",
        type: "date",
        name: "fromdate",
        contains: "date",
        inpprops: {
          minlength: 1,
          maxlength: 1,
        },
      },
      {
        title:"To Date",
        type: "date",
        name: "todate",
        contains: "date",
        inpprops: {
          minlength: 1,
          maxlength: 1,
        },
      },
      {
        title:"Vehicle Number",
        type: "text",
        name: "vehiclenumber",
        contains: "text",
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
    setdefaultValues(values)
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
        title="Office Vehicel Search"
        buttonName="Officevehicel"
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
<Table cols={OfficevehicleTable(showFormHandler, actions)}
          data={offVechicles} 
          striped
          rows={10} /> 
      </SimpleCard> */}

      <NewTable
        cols={OfficevehicleTable(
          showFormHandler,
          actions
        )}
        data={offVechicles}
        // includeCheck = {1}
          // checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="Office Vehicel Search"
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

export default OfficeSearch;


