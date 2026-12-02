import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import NavCreateForm from '../../../Components/Forms/NavCreateForm';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import { Col, Row } from "react-bootstrap";
import NewUser from './NewUser';
import CustomerTable from './CustomerTable';
import CreateForm from '../../../Components/Forms/CreateForm';
import DepartmentUserMap from './DepartmentUserMap';
import NewTable from "../../../Components/NewTable/NewTable";
import UserActMapForm from '../../QueryAndSolution/UserActMapForm';


const rowWiseFields = 4;

function UserMasterSearch(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
 
  const [customers, setCustomers] = useState([]);
  const [roles,setRoles]=useState([{ value: "", label: "Select" }]);
  const [depart,setDepart]=useState([{ value: "", label: "Select" }]);
  const [consigneName,setConsigneName]=useState([{ value: "", label: "Select" }]);
  const [direct,setDirect]=useState([{ value: "", label: "Select" }]);
  
  const loadInitialCustomers = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialCusts = await get(api+"/users/users");
    const initialRoles = await get(api+"/roles/loadOptions");
    const initialDepartments = await get(api+"/department/loadOptions");
    
    const initialDirectCustomer = await get(api+"/customerMaster/loadDirectCustomerOptions");
 
    if (response.ok) {setCustomers(initialCusts);
    setRoles([...roles,...initialRoles])
    setDepart([...depart,...initialDepartments])
   
    console.log(initialCusts)
  setDirect([...direct,...initialDirectCustomer]) }
  }, [get, response]);

  useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount

  const  customerSave = async (Customer)=>{
    const newCustomer = await post(api+'/users/create', Customer)
    console.log("customers",newCustomer)
     if (response.ok) {
      if(Customer.userId){
        setCustomers(customers.map((cust) => cust.userId === Customer.userId ? Customer : cust))
    dispatch(modalActions.hideModalHandler())
        AlertHandler("User Updated Successfully","success")
      }else{
        setCustomers([...customers, newCustomer])
        console.log("newCustomer",newCustomer)
        dispatch(modalActions.hideModalHandler())
        AlertHandler("User Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("USer Details Failed To Save","danger")
    }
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


  const actions = ["Add","Edit","userDepartMap", "Delete", "userActMap"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '48%',
            modalLeft: '26%',
 
            selectedForm: (
              <NewUser
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
              customerSave = {customerSave}
              roles = {roles}
              depart = {depart}
              direct = {direct}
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
            modalWidth: '48%',
            modalLeft: '26%',

            selectedForm: (
              <NewUser
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
              customerSave = {customerSave}
              roles = {roles}
              depart = {depart}
              consigneName = {consigneName}
              />
            ),
            showModal: true,
          })
        );
      }else if (action === "userDepartMap") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '38%',
            modalLeft: '31%',

            selectedForm: (
              <DepartmentUserMap
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
              customerSave = {customerSave}
              roles = {roles}
              depart = {depart}
              consigneName = {consigneName}
              />
            ),
            showModal: true,
          })
        );
      }else if (action === "userActMap") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '75%',
            modalLeft: '15%',
  
            selectedForm: (
              <UserActMapForm
                onCancel={() => dispatch(modalActions.hideModalHandler())}
                selectedItem={{ ...item }}
                
                
              />
            ),
            showModal: true,
          })
        );
      }
    };
    

  const template = {
  //  heading: "User Search",
    fields: [
      {   
    
    
        title: "User Name",
        type: "text",
        name: "userName",
        contains: "text",
        inpprops: {},
    }, {
      title: "Role",
      type: "select",
      name: "roleId",
      // contains: "Select",
      options: roles,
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


  const searchDetails = async (values) => {
    console.log("values",values)
    // if(values.clicked=="Search"){
      const orderapi = "/users/searchUsers";

    const returnObject = await post(api + orderapi, values);
    
        if(returnObject.length>0){
          console.log("returnObject",returnObject)
      setCustomers(returnObject);
    }else{
      setCustomers([])
    }
  // }
}


  function onSubmit(values) {
    console.log("=====user",values);
    
    searchDetails(values);
  }
  
  
  return (
    <div className={classes.container} >
     {/*  <SimpleCard
      >
        <NavCreateForm
          AddbuttonName="Add"
            onHeaderClick={showFormHandler({}, "Add")}
          bottonShow={showModal}
          template={template}
          rowwise={rowWiseFields}
          //watchFields={["region"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Submit"

        ></NavCreateForm>

      </SimpleCard> */}
      {/* <SearchCard
        title="User Search"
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
          buttonName="Search" /> </SearchCard>
      <SimpleCard md={12}>
   
<Table cols={CustomerTable(showFormHandler, actions)}
          data={customers} striped
          rows={10} /> 
      </SimpleCard> */}


      <NewTable
          cols={CustomerTable(
            showFormHandler,
            actions
            
          )}
          data={customers}
          striped
          
          rows={25}
          title="User Search"
          showPlusCircle={true}
          handleAddClick={showFormHandler({},"Add")}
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

export default UserMasterSearch;


