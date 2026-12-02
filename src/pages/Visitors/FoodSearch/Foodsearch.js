import React, { useState, useEffect,useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import Table from '../../../Components/tables/Table'
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Visitors.module.css'
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, {downloadLink} from '../../../Api';
import useFetch, { Provider } from "use-http";
import NumTaken from './PopUp/NumTaken';
import FoodSearchTable from './PopUp/Table/FoodSearchTable';

import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 4;

function Foodsearch(props) {
 
  
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data, setData]=useState([{
    "name": "John Doe",
    "department": "HR",
    "hostname": "Jane Smith",
    "numberofperson": 3
  },
  {
    "name": "Alice Johnson",
    "department": "IT",
    "hostname": "Bob Anderson",
    "numberofperson": 2
  },
  {
    "name": "Eva Brown",
    "department": "Marketing",
    "hostname": "Charlie White",
    "numberofperson": 5
  },
  {
    "name": "Michael Turner",
    "department": "Finance",
    "hostname": "Olivia Davis",
    "numberofperson": 1
  },
  {
    "name": "Sophia Carter",
    "department": "Sales",
    "hostname": "David Johnson",
    "numberofperson": 4
  }])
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
  
 
  const actions = ["taken"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "taken") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '25%',
          modalLeft: '37.5%',
          selectedForm: (
            <NumTaken
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
           //   saveDetails = {editDetails}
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
        title: "Today Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },  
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
        title="Food Search"
        buttonName=""
      //  onHeaderClick={showFormHandler({}, "Print")}
        bottonShow={true}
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
   <SimpleCard md={12}>
               <Table cols={FoodSearchTable(showFormHandler, actions)} 
         data={data}  striped
                  rows={10} />
        
  </SimpleCard>  */}


  <NewTable
        cols={FoodSearchTable(
          showFormHandler,
          actions

        )}
        data={data}

        striped

        rows={25}
        title="Food Search"
        // showPlusCircle={true}
        // handleAddClick={showFormHandler({}, "Print")}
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

export default Foodsearch;


