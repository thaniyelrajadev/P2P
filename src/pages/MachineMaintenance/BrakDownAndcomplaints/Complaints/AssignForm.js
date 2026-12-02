import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.css';
import {
  Container,
  Form,
  Button,
  Row,
  Col
} from "react-bootstrap";
import { useForm } from "react-hook-form";
import classes from "../../Maintenance.module.css";
import { FcPlus } from 'react-icons/fc'
import { alertActions } from "../../../../store/alert-slice";
import { useSelector, useDispatch } from "react-redux";
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

function AssignForm(props) {
    const [selectedSubTask, setSelectedSubTask] = useState([]);
    const [selectedPersons, setSelectedPersons] = useState([]);
  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };

  const dispatch = useDispatch();
  const [alreadyAvail, setAlreadyAvail] = useState({});
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [defValues, setDefValues] = useState();
  let { register, handleSubmit, formState: { errors }, watch, setError, clearErrors, setValue, reset } = useForm({ defaultValues: { ...defValues } });

  const addTask = (values) => {
    console.log(values)
  }

  useEffect(() => {

  }, [])
  return (
    <Form className={classes.formcon}>
      <Row style={{ backgroundColor: "#f0f0f0", borderRadius: "1em", padding: '.5rem 1rem' }}>
      <Col md={{span:3}}>
        <Form.Group key="subTask">
                             <Form.Label htmlFor="subTask">SubT ask</Form.Label>
                             <Form.Control type="text" id="subTask" name="subTask"
                            
                            
                             {...register("subTask")}  className={classes.formBorder} style={{backgroundColor:'transparent'}}/>
                             {errors["subTask"] && ((
                         <Form.Text className="text-danger">
                         {errors["subTask"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col>
       

        <Col md={{span:3}}>
        <Form.Group key="subTask">
                             <Form.Label htmlFor="subTask">Assign Date Time</Form.Label>
                             <Form.Control type="text" id="assignDateTime" name="assignDateTime"
                            
                            
                             {...register("assignDateTime")}  className={classes.formBorder} style={{backgroundColor:'transparent'}}/>
                             {errors["assignDateTimee"] && ((
                         <Form.Text className="text-danger">
                         {errors["assignDateTime"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col>
       

        <Col md={{ span: 3 }}>
          <Form.Group key="assignedPersons">
            <Form.Label htmlFor="assignedPersons">
Assigned Person</Form.Label>
            <Autocomplete
              id="assignedPersons"
              options={[
                { value: "1", label: "Person 1" },
                { value: "2", label: "Person 2" },
                { value: "3", label: "Person 3" },
              ]}
              value={selectedPersons}
              onChange={(event, newValue) => setSelectedPersons(newValue)}
              isMulti
              renderInput={(params) => <TextField {...params} />}
            />
            {errors["assignedPersons"] && (
              <Form.Text className="text-danger">
                {errors["assignedPersons"]['message']}
              </Form.Text>
            )}
          </Form.Group>
        </Col>

        <Col md={1}> <a><FcPlus size={38} className={classes.btnextra} onClick={handleSubmit(addTask)} hover /></a></Col>
      </Row></Form>
  )
}

export default AssignForm;