import React, { useState, useEffect,useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Visitors.module.css'
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, {downloadLink} from '../../../Api';
import useFetch, { Provider } from "use-http";
import AppointmentSearchTable from './Table/AppointmentSearchTable';
import { Row, Col,Button, Alert } from "react-bootstrap";
import InTime from './Popup/InTime';
import OutTime from './Popup/OutTime';
import NewAppointment from './Popup/NewAppointment';
import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 4;

function AppointmentSearch(props) {
 
  
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data, setData]=useState([])
  const [visitors, setVisitors] = useState ([]);
  const [type, setType] = useState ([{ value: "", label: "Select" }]);
  const [mode, setMode] = useState ([{ value: "", label: "Select" }]);
const [units,setUnits] = useState([{ value: "", label: "Select" }])


  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialdata = await post(api + "/visitorsPass/listAll" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedUnits = await post(api + "/unitmaster/loadOptionsDto",{});
    const loadedType = await post(api + "/loadCategories/loadOptions",{catName:"Purchase Gate Entry Type"});
    const loadedMode = await post(api + "/loadCategories/loadOptions",{catName:"Purchase Gate Entry Mode"});
    console.log(initialdata)
    if (response.ok){
      setVisitors(initialdata);  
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
    const gateEntryapi = entry.dispatchid ? "/visitorsPass/update" : "/visitorsPass/create";
    const returnObject = await post(api + gateEntryapi, entry);
    if (returnObject) {
      if (entry.dispatchid) {
        setVisitors(
          visitors.map((purchase) =>
              purchase.dispatchid === returnObject.dispatchid
              ? returnObject
              : purchase
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Gate Entry Saved Successfully", "success");
      } else if (returnObject.dispatchid > 0) {
        setVisitors([returnObject, ...visitors]);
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

  const [showModal, selectedForm, selectedData,modalWidth,modalLeft] = useSelector((state) => [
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
  
 
  const actions = ["edit","intime","outtime","Add"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <NewAppointment
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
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
    else if (action === "intime") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
            modalLeft: '38%',
            selectedForm: (
              <InTime
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={item}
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
     else if (action === "outtime") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
            modalLeft: '38%',
            selectedForm: (
              <OutTime
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={item}
             //   saveDetails = {editDetails}
              />
            ),
            showModal: true,
          })
        );
      } 
      else if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
              <NewAppointment
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={item}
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
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },  {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },
      
      {
        title: "Department",
        type: "text",
        name: "orderNo",
        contains: "text",
       inpprops:{},
       defaultValue:10,
      },
      {
        title: "Host Name",
        type: "text",
        name: "orderNo",
        contains: "text",
       inpprops:{},
       defaultValue:10,
      }
    ],
  };

 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    

   

  }

  function onSubmit(values) {
    console.log(values);
   
    
  }
  
  return (
    <div className={classes.container}>
      {/* <SearchCard
        title="Appointment search"
        buttonName="Add Appointment"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
         validate={validate}
         onSubmit={onSubmit}
          onCancel={props.onCancel}
               buttonName="Search"
     
        ></CreateForm>
 
      </SearchCard>
     
   <SimpleCard md={12}> */}
  {/* <Row>
          <Col md={1}>
                      <Button
              variant="secondary"
             
              onClick={showFormHandler({}, "intime")} 
             //  disabled 
            >
              In Time
            </Button> 
            </Col>
            <Col md={2}>
            <Button
            variant="primary"
           
            onClick={showFormHandler({}, "outtime")} 
          >
            Out Time
          </Button>

          </Col>
  </Row> */}
               {/* <Table cols={AppointmentSearchTable(showFormHandler, actions)} 
         data={data}  striped
                  rows={10} />
        
  </SimpleCard>  */}


  <NewTable
        cols={AppointmentSearchTable(
          showFormHandler,
          actions

        )}
        data={data}

        striped

        rows={25}
        title="Appointment search"
        showPlusCircle={true}
        handleAddClick={showFormHandler({}, "Add")}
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

export default AppointmentSearch;


