import React, { useState, useEffect, useCallback, useRef } from 'react';

import useFetch, { Provider } from "use-http";
import 'bootstrap/dist/css/bootstrap.css';
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import classes from '../../../../Components/Forms/CreateForm.module.css';

function MaItems(props) {
const {selectedItem, handleEdit} = props

   const [defValues, setDefValues] = useState({ ...selectedItem });
   
   const [prevWatchValues, setPrevWatchValues] = useState([]);
  



   let {
     register,
     handleSubmit,
     formState: { errors },
     watch,
     setError,
     clearErrors,
     setValue,
     reset,
     trigger
   } = useForm({
     defaultValues: { ...defValues }, // Pass default values to useForm
   });
   
   // Ensure to pass defaultValues to useForm
   // Also, ensure that props.selectedItem is properly updated when necessary
  
  
  
  
  let watchValues = watch(["productQuality","gsm","sizeA","sizeB","crDate","colorShade", "modeOfPacking"]);
  
    
  const addOrder = (values) => {
 
    handleEdit("Add",values)
  //  props.saveOrder(values);
    reset();
   
  };
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
      )
    ) {
      setPrevWatchValues([...watchValues]);
    }
  }
    
 
  useEffect(() => {
    validate(watchValues, { setError, clearErrors });
   
  }, [watchValues, setError, clearErrors]);
 
 
return (
  <div className={classes.formcon}>
 {/*    <div style={{ border: "1px solid black", backgroundColor: "#3d3c40", color: "white", borderRadius: ".5rem .5rem 0 0", display: "flex", justifyContent: "center", margin: "0 .5rem", fontSize: "1.4rem" }}>Order Items</div>
  */}   <Form >
      <Row style={{ backgroundColor: "#f2f2f0", borderRadius: "0 .5rem", paddingTop: "1rem", margin: "0rem .5rem" }}>
      




        <Col md={{ span: 6}}>
        <Form.Group key="siNo">
          <Form.Label htmlFor="siNo">Searial No</Form.Label>
          <Form.Control
            type="text"
            id="siNo"
            name="siNo"
            {...register("siNo")}
          //  value={calculatedValues.reamWeight} 
            
           
            className={classes.formBorder}
          />
        </Form.Group>
      </Col>


        
        <Col md={5} className="text-right">
          <div className="d-flex justify-content-end" style={{ padding: "1rem" }}>
            <Button variant="primary" onClick={handleSubmit(addOrder)}>
              Add
            </Button>
          </div>
        </Col>
      </Row>
    </Form>
  </div>
);
}

export default MaItems;
