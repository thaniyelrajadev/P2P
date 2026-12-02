import React,{useState,useEffect} from "react";
import 'bootstrap/dist/css/bootstrap.css';
import {
  Container,
  Form,
  Button,
  Row,
  Col
  // InputGroup,
  // FormControl
} from "react-bootstrap";
import { useForm } from "react-hook-form";
import classes from '../../../../../Components/Forms/CreateForm.module.css'
import {FcPlus} from 'react-icons/fc'
import { alertActions } from "../../../../../store/alert-slice";
import { useSelector, useDispatch } from "react-redux";
import Ctheme from "../../../../../Components/Ctheme/Ctheme";

function POItemsForm(props) {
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
    const [alreadyAvail,setAlreadyAvail] = useState({});
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
      state.alertProps.showAlert,
      state.alertProps.alertMessage,
      state.alertProps.alertVariant,
    ]);
    const [defValues,setDefValues] = useState();
    let { register, handleSubmit, formState:{errors}, watch, setError, clearErrors ,setValue,reset} = useForm( {defaultValues: {...defValues}});
    const addDeliveries = (values)=>{
        values.gst = 18
        values.materialId =1487
        values.materialRequestId = (Math.random()*10000).toFixed(0)
        values.material = {materialName: values.itemName}
        values.requests = 1;
        values.isRequest='No'
        values.requestItems = []
        values.poQty =values.quantity
        values.specs = ""
        values.amount = values.unitPrice * values.quantity;
        values.gstAmt = (
         values.unitPrice *
         values.poQty *
         0.01 *
         values.gst
       ).toFixed(2);
        props.savePo(values,"add");
        console.log(values)
        reset()
    }

    useEffect(() => {
      reset(props.defaultValues)
    }, [props.defaultValues])
  return (
    <div style={{margin:"0",padding:"0"}} >
   
    <div style={{ border: "1px solid black", backgroundColor: "#3d3c40", color: "white", borderRadius: ".5rem .5rem 0 0", display: "flex", justifyContent: "center", margin: "0", fontSize: "1.4rem" }}>Order Items</div>
 
     <Form >
     <Row style={{ backgroundColor: "#f0f0f0", borderRadius: "0 .5rem", paddingTop: "1rem", margin: "0rem .1rem" }}>
   
    <Col md={{span:3}}>
    <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">Item Name</Form.Label>
            <Form.Control
              as="textarea"
              id="itemName"
              name="itemName"
              defaultValue=""
               {...register("itemName")} className={classes.formBorder}
            />
            {errors["itemName"] && (
              <Form.Text className="text-danger">
                {errors["itemName"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        <Col md={{span:3}}>
        <Form.Group key="quantity">
                             <Form.Label htmlFor="quantity">Quantity</Form.Label>
                             <Form.Control type="number" id="quantity" name="quantity"
                             {...register("quantity",{ required: "Quantity is Required" })}
                             min={1} step={1} max={props.maxQty}
                             className={classes.formBorder}/>
                             {errors["quantity"] && ((
                         <Form.Text className="text-danger" >
                         {errors["quantity"]['message']}
                         </Form.Text> 
                      ))}
                         </Form.Group> 

        </Col>
        <Col md={{span:3}}>
        <Form.Group key="lineNo">
                             <Form.Label htmlFor="lineNo">Uom</Form.Label>
                             <Form.Select type="text" id="uom" name="uom"
                             {...register("uom",{ required: "Uom is Required" })}
                             className={classes.formBorder}>
                               <option value="0">Select</option>
                               <option value="Nos">Nos</option>
                               <option value="Set">Set</option>
                               <option value="Kgs">Kgs</option>
                               <option value="sq-ft">sq-ft</option>
                               <option value="sq-mtr">sq-mtr</option>
                               <option value="month">month</option>
                               <option value="load">load</option>
                               <option value="rmt">rmt</option>
                               <option value="lab">lab</option>
                               <option value="unit">unit</option>
                               <option value="days">days</option>
                               <option value="hours">hours</option>
                               <option value="ltr">ltr</option>
                               <option value="trip">trip</option>
                               <option value="year">year</option>
                               <option value="Gallon Kit">Gallon Kit</option>
                               <option value="Quart Kit">Quart Kit</option>
                               <option value="roll">roll</option>
                               <option value="Rem">Rem</option>
                               <option value="Barell">Barell</option>
                             </Form.Select>
                             {errors["costCenter"] && ((
                         <Form.Text className="text-danger">
                         {errors["costCenter"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col>
        <Col md={{span:3}}>
        <Form.Group key="lineNo">
                             <Form.Label htmlFor="lineNo">Unit Price</Form.Label>
                             <Form.Control type="text" id="unitPrice" name="unitPrice"
                             {...register("unitPrice")} className={classes.formBorder}
                             
                             />
                             {errors["unitPrice"] && ((
                         <Form.Text className="text-danger">
                         {errors["unitPrice"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col>
        <Col md={{span:3}}>
        <Form.Group key="lineNo">
                             <Form.Label htmlFor="lineNo">Projects</Form.Label>
                             <Form.Select type="text" id="costCenter" name="costCenter"
                             {...register("costCenter",{ required: "Line No is Required" })} className={classes.formBorder}>
                               <option value="1">EPD</option>
                               <option value="2">NPD</option>
                              </Form.Select>
                             {errors["costCenter"] && ((
                         <Form.Text className="text-danger">
                         {errors["costCenter"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col>
 
        
        <Col md={{span:3}}>
        <Form.Group key="quantity">
                             <Form.Label htmlFor="quantity">Due Date</Form.Label>
                             <Form.Control type="date" id="dueDate" name="dueDate"
                             {...register("dueDate")}
                             min={1} step={1} max={props.maxQty} className={classes.formBorder} />
                             {errors["dueDate"] && ((
                         <Form.Text className="text-danger" >
                         {errors["dueDate"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col>
        
        
        <Col md={1}> <a><FcPlus size={38} className={classes.btnextra} onClick={handleSubmit(addDeliveries)} hover/></a></Col>
    </Row></Form>
    </div>
  )
}

export default POItemsForm
