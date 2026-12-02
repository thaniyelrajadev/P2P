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
import NewAssetMaster from './NewAssetMaster';
import { Row, Col,Button, Alert } from "react-bootstrap";
import AssetSearchTable from './Table/AssetSearchTable';
import {data} from "./Table/data";
import NewTable from "../../../Components/NewTable/NewTable";

const rowWiseFields = 4;

function AssetMasterSearch(props) {
 
  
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
          selectedForm: (
            <NewAssetMaster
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
            title: "Asset Type",
            type: "select",
            name: "category",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "Machine", label: "Machine" },
                { value: "Equipment", label: "Equipment" },
                { value: "Gauges", label: "Gauges" },
                { value: "Instruments", label: "Instruments" },
                { value: "others", label: "others" },
              ],
          },
          {
            title: "Name",
            type: "text",
            name: "status",
            contains: "text",
            inpprops: {
              minlength: 1,
              maxlength: 80,
              
            },
            
          },
     
  {
    title: "Asset Schedule Category",
    type: "text",
    name: "status",
    contains: "text",
    inpprops: {
      minlength: 1,
      maxlength: 80,
      
    },
    
  },
  {
    title: "Asset Schedule Sub Category",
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
        title="Asset Master Search"
        buttonName="Add Asset"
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
  
               <Table cols={AssetSearchTable(showFormHandler, actions)} 
         data={data}  striped
                  rows={10} />
        
  </SimpleCard>  */}

  <NewTable
        cols={AssetSearchTable(
          showFormHandler,
          actions

        )}
        data={data}

        striped

        rows={25}
        title="Asset Master Search"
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

export default AssetMasterSearch;


