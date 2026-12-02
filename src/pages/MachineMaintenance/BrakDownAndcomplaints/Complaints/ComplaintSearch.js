import React, { useState, useEffect,useCallback } from 'react';
import SearchCard from '../../../../UI/cards/SearchCard';
import CreateForm from '../../../../Components/Forms/CreateForm';
import Table from '../../../../Components/tables/Table';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import classes from '../../Maintenance.module.css'
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, {downloadLink} from '../../../../Api';
import useFetch, { Provider } from "use-http";
import ComplaintSearchTable from "./Table/ComplaintSearchTable";
import { Row, Col,Button, Alert } from "react-bootstrap";
import NewComplaints from './NewComplaints';
import {data} from "./Table/data";
import Assign from './Assign';
import Categories from './Categories';
import Resolve from './Resolve';
import Lessons from './Lessons';
import Images from './Images';
import Status from './Status';
import NewTable from "../../../../Components/NewTable/NewTable";

const rowWiseFields = 4;

function ComplaintSearch(props) {
 
  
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
  
 
  const actions = ["Add","assign","resolve","categories","lessons","images"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '38%',
          modalLeft: '31%',
          selectedForm: (
            <NewComplaints
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
           //   saveDetails = {editDetails}
            />
          ),
          showModal: true,
        })
      );
    } 
    else if (action === "assign") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <Assign
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
           //   saveDetails = {editDetails}
            />
          ),
          showModal: true,
        })
      );
    } 
    else if (action === "resolve") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '24%',
      modalLeft: '38%',
          selectedForm: (
            <Resolve
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
           //   saveDetails = {editDetails}
            />
          ),
          showModal: true,
        })
      );
    } 
    else if (action === "categories") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '24%',
          modalLeft: '38%',
          selectedForm: (
            <Categories
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
           //   saveDetails = {editDetails}
            />
          ),
          showModal: true,
        })
      );
    } 
    else if (action === "lessons") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <Lessons
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
           //   saveDetails = {editDetails}
            />
          ),
          showModal: true,
        })
      );
    } 
    else if (action === "images") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <Images
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
           //   saveDetails = {editDetails}
            />
          ),
          showModal: true,
        })
      );
    } 
    else if (action === "status") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '24%',
      modalLeft: '38%',
          selectedForm: (
            <Status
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
        title: "Complaint No",
        type: "text",
        name: "department",
        contains: "text",
       inpprops:{},
            },
     
       
      {
        title: "Machine",
        type: "select",
        name: "productId",
        contains: "Select",
        options: [
            { value: "", label: "select" },
            { value: "Machine 1", label: "Machine 1" },
            { value: "Machine 2", label: "Machine 2" },
            { value: "Machine 3", label: "Machine 3" },
            { value: "Machine 4", label: "Machine 4" },
            { value: "Machine 5", label: "Machine 5" },
          ],
      },
      {
        title: "Department",
        type: "select",
        name: "productId",
        contains: "Select",
        options: [
            { value: "", label: "select" },
            { value: "Department 1", label: "Department 1" },
            { value: "Department 2", label: "Department 2" },
            { value: "Department 3", label: "Department 3" },
            { value: "Department 4", label: "Department 4" },
            { value: "Department 5", label: "Department 5" },
          ],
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
        title="complaint search"
        buttonName="Add Complaint"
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
  
               <Table cols={ComplaintSearchTable(showFormHandler, actions)} 
         data={data}  striped
                  rows={10} />
        
  </SimpleCard>  */}

  <NewTable
        cols={ComplaintSearchTable(
          showFormHandler,
          actions

        )}
        data={data}

        striped

        rows={25}
        title="Complaint Search"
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

export default ComplaintSearch;


