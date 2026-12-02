import React, { useState, useEffect,useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import NavCreateForm from '../../../Components/Forms/NavCreateForm';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, {downloadLink} from '../../../Api';
import useFetch, { Provider } from "use-http";
import NewDepartment from './NewDepartment';
import DepTable from './DepTable';
import CreateForm from '../../../Components/Forms/CreateForm';
import NewTable from "../../../Components/NewTable/NewTable";



const rowWiseFields = 4;

function DepMasterSearch(props) {
 
  
    const [loadState,setLoadState] =useState(Math.random())
  const [department, setDepartment] = useState([]);
  const { get, post, response, loading, error } = useFetch({ data: [] });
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
  

  const loadInitialCustomers = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialRols = await get(api+"/department/department");
   
    if (response.ok) setDepartment(initialRols);
    
    console.log(initialRols)
  }, [get, response,loadState]);

  useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount

  const  departmentSave = async (Department)=>{
    const newDepartment = await post(api+'/department/create', Department)
    if (response.ok) {
      if(Department.departmentId){
        setDepartment(department.map((dep) => dep.departmentId === Department.departmentId ? Department : dep))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Department Updated Successfully","success")
      }else{
        setDepartment([...department, newDepartment])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Department Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Department Details Failed To Save","danger")
    }
  }
  const actions = ["Edit","Add"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '24%',
             modalLeft: '38%',
           selectedForm: (
            <NewDepartment
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={selectedData}
              departmentSave = {departmentSave}
             
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '24%',
             modalLeft: '38%',
           selectedForm: (
            <NewDepartment
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={{...item}}
              departmentSave = {departmentSave}
              
            />
          ),
          showModal: true,
        })
      );
    }
  };
  
  const template = {
   // heading: "Department Search",
    fields: [
       
      {   
      
        title: "Department Name",
        type: "text",
        name: "departmentName",
        contains: "text",
        inpprops: {},
    },{   
      
      title: "Department Head",
      type: "text",
      name: "departmentHead",
      contains: "text",
      inpprops: {},
  },{   
      
    title: "Ass Department Head",
    type: "text",
    name: "assDepartmentHead",
    contains: "text",
    inpprops: {},
},
    ],
  };

 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    

   

  }
  const searchDetails = async (values) => {
    console.log("values",values)
    // if(values.clicked=="Search"){
      const orderapi = "/department/searchDepartment";

    const returnObject = await post(api + orderapi, values);
    
        if(returnObject.length>0){
          console.log("returnObject",returnObject)
      setDepartment(returnObject);
    }else{
      setDepartment([])
    }
  // }
}


  function onSubmit(values) {
    console.log(values);
    
    searchDetails(values);
  }
  
  
 
  return (
    <div className={classes.container}>
   {/*    <SimpleCard 
     
        
        >
        <NavCreateForm
        onHeaderClick={showFormHandler({}, "Add")}
          AddbuttonName="Add"
          template={template}
          rowwise={rowWiseFields}
         validate={validate}
         onSubmit={onSubmit}
          onCancel={props.onCancel}
               buttonName="Search"
               bottonShow={showModal}
        ></NavCreateForm>
   
   </SimpleCard> */}
     {/* <SearchCard
        title="Department Search"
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
    
               <Table cols={DepTable(showFormHandler, actions)} 
          data={department}   striped
                  rows={10} />
        
  </SimpleCard>  */}


   <NewTable
            cols={DepTable(
              showFormHandler,
              actions
              
            )}
            data={department}
            striped
            
            rows={25}
            title="Department Search"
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

export default DepMasterSearch;


