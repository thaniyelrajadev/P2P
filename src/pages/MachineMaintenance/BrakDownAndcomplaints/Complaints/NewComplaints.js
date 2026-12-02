import React, { useState, useEffect,useCallback } from 'react';
import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../Maintenance.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, {downloadLink} from '../../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';
import { Row, Col ,Button,Form} from "react-bootstrap";

const rowWiseFields = 2;

function NewComplaints(props) {
 
  
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [defaultValues,setDefaultValues] = useState({});
  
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
            title: "Issue Type",
            type: "select",
            name: "issueType",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "BreakDown 1", label: "BreakDown 1" },
                { value: "Complaints 2", label: "Complaints 2" },
               
              ],
          },
          {
            title: "Machine Type",
            type: "select",
            name: "machineType",
            contains: "Select",
            options: [
                { value: "", label: "select" },
                { value: "Machine Type 1", label: "Machine Type 1" },
                { value: "Machine Type 2", label: "Machine Type 2" },
                { value: "Machine Type 3", label: "Machine Type 3" },
                { value: "Machine Type 4", label: "Machine Type 4" },
                { value: "Machine Type 5", label: "Machine Type 5" },
              ],
          },
          {
            title: "Machine",
            type: "select",
            name: "machine",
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
            title: "Describtion",
            type: "textarea",
            name: "describtion",
            contains: "textarea",
           // validationProps: "Delivery Address is required",
            inpprops: {
              md:6
            },
          },
          {
            title: "Upload Document",
            type: "Document",
            name: "file",
            contains: "Document",
            inpprops: {
               
              },
          },
    ],
  };

 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    

   

  }

  function onSubmit(values) {
    console.log("submit",values);
   
    
  }
  function onScanSubmit(values) {
    try {
      const parsedValues = JSON.parse(values);
      
  
      if (Array.isArray(parsedValues) && parsedValues.length > 0) {
        // If it's an array and not empty, use the first object as default values
        console.log("arr",parsedValues)
        setDefaultValues(parsedValues[0]);
      } else {
        // If it's not an array or it's empty, use the entire parsedValues object
        setDefaultValues(parsedValues);
        console.log("single",parsedValues)
      }
    } catch (error) {
      console.error("Error parsing values:", error);
    }
  }
  
  
  
  return (
    <div className={classes.container}>
      
      <Popupcard
        title="New Complaints"
       
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
         validate={validate}
         onSubmit={onSubmit}
         onScanSubmit={onScanSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
               buttonName=""
               btButtons={
                 <Row className="">
                   
               
                        
                   < Col className="d-flex justify-content-end">
                   <Button  type="submit" name="Scan" variant="secondary"value="Scan"  className={classes.btnNew}>
                    Scan
                   </Button>
                   <Button type="submit" name="Search" variant="primary" className={classes.btnNew}>
                     Save
                   </Button>
                  
                   <Button variant="danger" className={classes.btnNew}>
                     Cancel
                   </Button>
                   </Col>
                 </Row>
               }
     
        ></CreateForm>
      </Popupcard>
  
    </div>
  );
}

export default NewComplaints;


