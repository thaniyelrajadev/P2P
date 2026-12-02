import React, { useState, useEffect,useCallback } from 'react';
import { Row,Button,Modal } from 'react-bootstrap'
import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../Maintenance.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, {downloadLink} from '../../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';
import AssignTasks from './AssignTasks';



const rowWiseFields = 4;

function Assign(props) {
 
  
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
  
 
 
  const template = {
    fields: [
        
        {
            title: "Primary Responsibility",
            type: "select",
            name: "productId",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "User 1", label: "User 1" },
                { value: "User 2", label: "User 2" },
               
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
      <Popupcard
        title="Assign"
       
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
         validate={validate}
         onSubmit={onSubmit}
          onCancel={props.onCancel}
          btButtons={<><AssignTasks
            
            />
            <Row className="col-12 d-flex justify-content-end">
                  <Button type="submit" name="save" variant="primary" className={classes.btnEx}>
                    Submit
                  </Button>
                  
                  <Button variant="danger" name="clear"  type="button" className={classes.btnEx}>
                    Cancel
                  </Button>
                </Row>
            </>}
     
        ></CreateForm>
      </Popupcard>
  
    </div>
  );
}

export default Assign;


