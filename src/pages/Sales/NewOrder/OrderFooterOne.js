import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.css';
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import classes from '../../../Components/Forms/CreateForm.module.css';
import { FcPlus } from 'react-icons/fc';

function OrderFooterOne(props) {
  const [defValues, setDefValues] = useState();
  const [deliveries, setDeliveries] = useState(props.deliveries);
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

  const addDeliveries = (values) => {
    props.saveDeliveries(values);
    reset();
  };

  useEffect(() => {
    reset(props.defaultValues);
  }, [props.defaultValues]);

  return (
    <div className={classes.formcon}>
    <div style={{ border: "1px solid black", backgroundColor: "#3d3c40", color: "white", borderRadius: ".5rem .5rem 0 0", display: "flex", justifyContent: "center", margin: "0 .5rem", fontSize: "1.4rem" }}>Office Use Only</div>
   
    <Form >
      <Row style={{ backgroundColor: "#f2f2f0", borderRadius: "0 .5rem", paddingTop: "1rem", margin: "0rem .5rem" }}>
        <Col md={{ span: 3 }}>
          <Form.Group key="orderId">
            <Form.Label htmlFor="orderId">Order Id</Form.Label>
            <Form.Control
              type="text"
              id="orderId"
              name="orderId"
              {...register("orderId", { required: "Order Id is Required" })}
              className={classes.formBorder}
            />
            {errors["orderId"] && (
              <Form.Text className="text-danger">
                {errors["orderId"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        <Col md={{ span: 3 }}>
          <Form.Group key="ccd">
            <Form.Label htmlFor="ccd">CCD</Form.Label>
            <Form.Control
              type="date"
              id="ccd"
              name="ccd"
              {...register("ccd", { required: "CCD is Required" })}
              className={classes.formBorder}
            />
            {errors["ccd"] && (
              <Form.Text className="text-danger">
                {errors["ccd"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
      </Row>
    </Form>
    </div>
    
  );
}

export default OrderFooterOne;
