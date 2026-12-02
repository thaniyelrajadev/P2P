import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.css';
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import classes from '../../../Components/Forms/CreateForm.module.css';
import { FcPlus } from 'react-icons/fc';

function OrderFooterTwo(props) {
  const [defValues, setDefValues] = useState(props.defaultValues);
  let {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setError,
    clearErrors,
    setValue,
    reset,
  } = useForm({ defaultValues: { ...defValues } });
  

  
  let watchValues = watch(["comments","ccDate"]);
  


  useEffect(()=>{
   props.saveValues(watchValues)
  },[...watchValues])
    
  useEffect(() => {
    reset(props.defaultValues);
 //   props.saveValues(watchValues)
  }, [props.defaultValues]);
  return (
    <div className={classes.formcon}>
    <div style={{ border: "1px solid black", backgroundColor: "#3d3c40", color: "white", borderRadius: ".5rem .5rem 0 0", display: "flex", justifyContent: "center", margin: "0 .5rem", fontSize: "1.4rem" }}>comments</div>
   
    <Form >
      <Row style={{ backgroundColor: "#f2f2f0", borderRadius: "0 .5rem", paddingTop: "1rem", margin: "0rem .5rem" }}>
      <Col md={{ span: 3 }}>
          <Form.Group key="comments">
            <Form.Label htmlFor="comments">Comments</Form.Label>
            <Form.Control
              as="textarea"
              id="comments"
              name="comments"
              {...register("comments")}
              defaultValue={defValues.comments}
              className={classes.formBorder}
            />
          </Form.Group>
        </Col>
        <Col md={{ span: 3 }}>
          <Form.Group key="ccDate">
            <Form.Label htmlFor="ccDate">ccd</Form.Label>
            <Form.Control
              type="date"
              id="ccDate"
              name="ccDate"
              {...register("ccDate", { required: "ccDate is Required" })}
              defaultValue={defValues.ccDate}
              className={classes.formBorder}
            />
            {errors["ccDate"] && (
              <Form.Text className="text-danger">
                {errors["ccDate"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
      </Row>
    </Form>
    </div>
    
  );
}

export default OrderFooterTwo;
