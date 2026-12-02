import React, { useState, useEffect,useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Maintenance.module.css'
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, {downloadLink} from '../../../Api';
import useFetch, { Provider } from "use-http";
import NewSubLocation from "./NewSubLocation";
import SubLocationTable from './Table/SubLocationTable';
import { Row, Col,Button, Alert } from "react-bootstrap";
import NewTable from "../../../Components/NewTable/NewTable";

import {data} from "./Table/data";

const rowWiseFields = 4;

function SubLocationSearch(props) {
 
  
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
  
 
  const actions = ["Add"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '24%',
      modalLeft: '38%',
          selectedForm: (
            <NewSubLocation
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
            title: "Location",
            type: "select",
            name: "location",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "Location 1", label: "Location 1" },
                { value: "Location 2", label: "Location 2" },
                { value: "Location 3", label: "Location 3" },
                { value: "Location 4", label: "Location 4" },
                { value: "Location 5", label: "Location 5" },
              ],
          },
      {
        title: "Sub Location",
        type: "text",
        name: "sublocation",
        contains: "text",
        inpprops: {
          minlength: 1,
          maxlength: 80,
          
        },
        
      },
      {
        title: "Active Status",
        type: "text",
        name: "status",
        contains: "text",
        inpprops: {
          minlength: 1,
          maxlength: 80,
          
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
        title="Sub Location search"
        buttonName="Add Sub Location"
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
     
   <SimpleCard md={12}>
  
               <Table cols={SubLocationTable(showFormHandler, actions)} 
         data={data}  striped
                  rows={10} />
        
  </SimpleCard>  */}

   <NewTable
        cols={SubLocationTable(
          showFormHandler,
          actions

        )}
        data={data}

        striped

        rows={25}
        title="Sub Location search"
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

export default SubLocationSearch;


