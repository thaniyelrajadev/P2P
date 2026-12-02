import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.css";
import {
  Container,
  Form,
  Button,
  Row,
  Col,
  // InputGroup,
  // FormControl
} from "react-bootstrap";
import { useForm } from "react-hook-form";
import classes from "../../../../../Components/Forms/CreateForm.module.css";
import { FcPlus } from "react-icons/fc";
import Ctheme from "../../../../../Components/Ctheme/Ctheme";

function PoFooter(props) {
  const [defValues, setDefValues] = useState(props.defValues);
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
  const savePo = (values) => {
    props.savePo(values);
    reset();
  };

  
  let watchValues = watch(["roundOff","notes"]);
  
  const [watching,setWatching]=useState({"roundOff":"0","notes":""})
  const [roundVal,setRoundVal]=useState(0)
  const setValues=(watchValues)=>{
    if(( (watchValues[0]!=watching.roundOff) ||  (watchValues[1]!=watching.notes))){
      setWatching((watching)=>({...watching,roundOff:watchValues[0],notes:watchValues[1]}))
     // props.saveValues(watchValues)
   }
  }

  useEffect(()=>{
   props.saveValues(watchValues)
   const round = watchValues[0] > 0 ? watchValues[0] : 0
   setRoundVal(round)
  },[...watchValues])
    
  useEffect(() => {
    reset(props.defaultValues);
 //   props.saveValues(watchValues)
  }, [props.defaultValues]);

  useEffect(() => {
    
    if (props.footerreset === true) {
      
      setValue("roundOff", 0);
      setValue("notes", "");
    // setDefValues({roundOff:0})
    }
  }, [props.footerreset]);


  return (
    <Form className={classes.formcon}>
      <Row style={{ backgroundColor: Ctheme.colors.dg, borderRadius: "1em",padding:'.5rem 1rem' }}>
        <Col md={{ span: 3 }}>
          <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">CGST Amount</Form.Label>
            <Form.Control
              type="textarea"
              id="cGst"
              name="cGst"
              defaultValue={props.iGst===true? 0: (Number(props.gstAmt)/2).toFixed(2).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}
              {...register("cGst")} className={classes.formBorder}
              disabled
            />
            {errors["cGst"] && (
              <Form.Text className="text-danger">
                {errors["cGst"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        <Col md={{ span: 3 }}>
          <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">SGST Amount</Form.Label>
            <Form.Control
              type="textarea"
              id="sGst"
              name="sGst"
              defaultValue={props.iGst===true? 0: (Number(props.gstAmt)/2).toFixed(2).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}
              {...register("sGst")} className={classes.formBorder}
              disabled
            />
            {errors["sGst"] && (
              <Form.Text className="text-danger">
                {errors["sGst"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        <Col md={{ span: 3 }}>
          <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">IGST Amount</Form.Label>
            <Form.Control
              type="textarea"
              id="iGst"
              name="iGst"
              defaultValue={props.iGst===true? Number(Number(props.gstAmt).toFixed(2)).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,}): 0}
              {...register("iGst")} className={classes.formBorder}
              disabled
            />
            {errors["iGst"] && (
              <Form.Text className="text-danger">
                {errors["iGst"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        <Col md={{ span: 3 }}>
          <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">Total GST</Form.Label>
            <Form.Control
              type="textarea"
              id="totalGst"
              name="totalGst"
              defaultValue={Number(Number(props.gstAmt).toFixed(2)).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}
              {...register("totalGst")} className={classes.formBorder}
              disabled
            />
            {errors["totalGst"] && (
              <Form.Text className="text-danger">
                {errors["totalGst"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        <Col md={{ span: 3 }}>
          <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">Gross Amount</Form.Label>
            <Form.Control
              type="textarea"
              id="grossAmt"
              name="grossAmt"
              defaultValue={Number(Number(props.gross).toFixed(2)).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}
              {...register("grossAmt")} className={classes.formBorder}
              disabled
            />
            {errors["grossAmt"] && (
              <Form.Text className="text-danger">
                {errors["grossAmt"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        <Col md={{ span: 3 }}>
          <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">Discount Amount</Form.Label>
            <Form.Control
              type="textarea"
              id="discTotal"
              name="discTotal"
              value={Number(Number(props.discTotal).toFixed(2)).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}
              {...register("discTotal")} className={classes.formBorder}
              disabled
            />
            {errors["iGst"] && (
              <Form.Text className="text-danger">
                {errors["iGst"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        <Col md={{ span: 3 }}>
          <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">Net Amount</Form.Label>
            <Form.Control
              type="textarea"
              id="netAmt"
              name="netAmt"
              value={Number(Math.round((
                parseFloat(props.gstAmt) + 
                parseFloat(props.gross)))
              .toFixed(2)).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}
              {...register("netAmt")} className={classes.formBorder}
              disabled
            />
            {errors["iGst"] && (
              <Form.Text className="text-danger">
                {errors["iGst"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        <Col md={{ span: 3}}>
          <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">Notes</Form.Label>
            <Form.Control
              as="textarea"
              id="notes"
              name="notes"
              defaultValue={props.defValues.notes}
               {...register("notes")} className={classes.formBorder}
            />
            {errors["notes"] && (
              <Form.Text className="text-danger">
                {errors["notes"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        <Col md={{ span: 3 }}>
        <Form.Label htmlFor="lineNo">Round Off</Form.Label>
          <Form.Group key="lineNo">
            <Form.Control
              type="textarea"
              id="roundOff"
              name="roundOff"
              value={Number((Math.round( parseFloat(props.gstAmt) + 
                parseFloat(props.gross))-parseFloat(props.gstAmt) -
                parseFloat(props.gross)).toFixed(2)).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})}
              {...register("roundOff")} className={classes.formBorder}
              disabled
            />
            {errors["roundOff"] && (
              <Form.Text className="text-danger">
                {errors["roundOff"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        </Row>
    </Form>
  );
}

export default PoFooter;
