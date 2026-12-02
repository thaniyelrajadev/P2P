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
import { Face } from '@mui/icons-material';
import NewRole from './NewRole';
import RoleTable from './RoleTable';
import CreateForm from '../../../Components/Forms/CreateForm';
import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 4;

function RoleSearch(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
 
  const [roleName, setRoleName] = useState([]);
  
  const loadInitialCustomers = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialRols = await get(api+"/roles/roles");
   
    if (response.ok) setRoleName(initialRols);
    
    console.log(initialRols)
  }, [get, response]);

  useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount

  const  roleSave = async (Role)=>{
    const newRole = await post(api+'/roles/create', Role)
    if (response.ok) {
      if(Role.roleId){
        setRoleName(roleName.map((rol) => rol.roleId === Role.roleId ? Role : rol))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Role Updated Successfully","success")
      }else{
        setRoleName([...roleName, newRole])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Role Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Role Details Failed To Save","danger")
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


  const actions = ["Add","Edit"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
             modalWidth: '24%',
             modalLeft: '38%',
 
            selectedForm: (
              <NewRole
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
              roleSave = {roleSave}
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
            modalWidth: '24%',
            modalLeft: '38%',

            selectedForm: (
              <NewRole
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
              roleSave = {roleSave}
              />
            ),
            showModal: true,
          })
        );
      }
    };
    

  const template = {
//    heading: "Role Search",
    fields: [
      {   
        
        
        title: "Role Name",
        type: "text",
        name: "roleName",
        contains: "text",
        inpprops: {},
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
      const orderapi = "/roles/searchRole";

    const returnObject = await post(api + orderapi, values);
    
        if(returnObject.length>0){
          console.log("returnObject",returnObject)
      setRoleName(returnObject);
    }else{
      setRoleName([])
    }
  // }
}


  function onSubmit(values) {
    console.log(values);
    
    searchDetails(values);
  }
  
  
  
  return (
    <div className={classes.container} >
    {/*   <SimpleCard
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
        title="Role Search"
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
   
<Table cols={RoleTable(showFormHandler, actions)}
          data={roleName} striped
          rows={10} /> 
      </SimpleCard> */}
       <NewTable
          cols={RoleTable(
            showFormHandler,
            actions
            
          )}
          data={roleName}
          striped
          
          rows={25}
          title="Role Search"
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

export default RoleSearch;


