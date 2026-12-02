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
    const [unitPrice,setUnitPrice] = useState(0);
    const [qty,setQty] = useState(0);
    const [discPerc,setDiscPerc] = useState(0);
    const [discPrice,setDiscPrice] = useState(0);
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
        values.materialId = 1487
        values.materialRequestId = (Math.random()*10000).toFixed(0)
       // values.material = {materialName: values.itemName}
        values.requests = 1;
        values.unitPrice=unitPrice
        values.isRequest='No'
        values.requestItems = []
        values.discPrice=discPrice
        values.discPerc=discPerc
        values.poQty =qty
      //  values.uom = 
        const selectedUom = props.uom.find((uom)=>uom.value==values.uom) 
        values.uomDetails = {uomId : selectedUom.value,uomName : selectedUom.label}
        values.specs = ""
        values.amount =  (Number(unitPrice) * qty) -discPrice;
        values.gstAmt = (
          ((Number(unitPrice) *
          Number(qty))-Number(discPrice)) *
         0.01 *
         values.gst
       ).toFixed(2);
        props.savePo(values,"add");
        console.log(values)
        setUnitPrice(0)
        setDiscPerc(0)
        setDiscPrice(0)
        setQty(0)
        reset()
    }

    useEffect(() => {
      reset(props.defaultValues)
    }, [props.defaultValues])
    useEffect(() => {
      console.log("props.uom",props.uom)
    }, [props.uom])
    const calculateDiscPerc = (price)=>{
      setDiscPrice(price)
       if(Number(qty)<0 && Number(unitPrice)<0){
        return
       }
       const perc = (Number(price)/(Number(unitPrice)*Number(qty)))*100
       setDiscPerc(perc.toFixed(2))
    }

    const calculateDiscPrice = (perc)=>{
      setDiscPerc(perc)
      if(Number(qty)<0 && Number(unitPrice)<0){
        return
       }
       const price = Number(perc)*Number(unitPrice)*Number(qty)/100
       setDiscPrice(price.toFixed(2))
   }
  return (
    <div style={{margin:"0",padding:"0"}} > 
   
    <div style={{ border: "1px solid black", backgroundColor: "#3d3c40", color: "white", borderRadius: ".5rem .5rem 0 0", display: "flex", justifyContent: "center", margin: "0", fontSize: "1.4rem" }}>Order Items</div>
 
     <Form >
     <Row style={{ backgroundColor: "#f0f0f0", borderRadius: "0 .5rem", paddingTop: "1rem", margin: "0rem .1rem" }}>
     <Col md={{span:3}}>
    <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">Service Description</Form.Label>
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
        <Form.Group key="unitPrice">
                             <Form.Label htmlFor="unitPrice">Unit Price</Form.Label>
                             <Form.Control type="text" id="unitPrice" name="unitPrice"
                             {...register("unitPrice", {
                              required: "Unit Price is Required",
                              pattern: {
                                value: /^[0-9]*\.?[0-9]+$/,
                                message: "Unit Price must be a number",
                              },
                              validate: (value) => !isNaN(parseFloat(value)) || "Unit Price must be a number"
                            })}
                            value={unitPrice}
                            onChange={(e)=>{setUnitPrice(e.target.value)}}
                            onBlur = {(e)=>{calculateDiscPrice(discPerc)}}
                            className={classes.formBorder}
                             min={1} step={1}
                             />
                             {errors["unitPrice"] && ((
                         <Form.Text className="text-danger">
                         {errors["unitPrice"]['message']}
                         </Form.Text>
                      ))}           
                         </Form.Group>
        </Col> 
        <Col md={{span:3}}>
        <Form.Group key="quantity">
                             <Form.Label htmlFor="quantity">Quantity</Form.Label>
                             <Form.Control type="number" id="quantity" name="quantity"
                             {...register("quantity", {
                              required: "Quantity is Required",
                              validate: {
                                positiveInteger: (value) =>
                                  Number.isInteger(Number(value)) ||
                                  "Rounded Quantity Only Allowed",
                              },
                            })}
                            value={qty}
                            onChange={(e)=>{
                               setQty(e.target.value)}}
                               onBlur = {(e)=>{calculateDiscPrice(discPerc)}}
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
                             {props.uom.map(({ value, label }, index) => (
                              <option value={value}>{label}</option>
                            ))}
                             </Form.Select>
                             {errors["costCenter"] && ((
                         <Form.Text className="text-danger">
                         {errors["costCenter"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col>
        <Col md={{span:3}}>
        <Form.Group key="discPerc">
                             <Form.Label htmlFor="discPerc">Discount (%)</Form.Label>
                             <Form.Control type="number" id="discPerc" name="discPerc"
                               {...register("discPerc", {
                                 required: "Discount Percentage is Required",
                                 validate: {
                                   positiveInteger: (value) =>
                                     Number.isFinite(Number(value)) ||
                                     "Negative Percentage is Not Allowed",
                                 },
                               })}  
                               value={discPerc}
                               onChange={(e)=>calculateDiscPrice(e.target.value)}
                            min={.0001} step={.0001} max={100} className={classes.formBorder}/>
                             {errors["discPerc"] && ((
                         <Form.Text className="text-danger" >
                         {errors["discPerc"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col>
        <Col md={{span:3}}>
        <Form.Group key="discPrice">
                             <Form.Label htmlFor="discPrice">Discount Price Total</Form.Label>
                             <Form.Control type="number" id="discPrice" name="discPrice"
                               {...register("discPrice", {
                                 required: "Discount Price is Required",
                                 validate: {
                                   positiveInteger: (value) =>
                                     Number.isFinite(Number(value)) ||
                                     "Positive Quantity Only Allowed",
                                 },
                               })}  
                               value={discPrice}
                               onChange={(e)=>calculateDiscPerc(e.target.value)}
                            min={0} step={1}  className={classes.formBorder}/>
                             {errors["discPrice"] && ((
                         <Form.Text className="text-danger" >
                         {errors["discPrice"]['message']}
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
      
        <Col md={1}> <Button size={38} className={classes.btnextra} onClick={handleSubmit(addDeliveries)} hover>Add</Button></Col>
    </Row></Form>
    </div>
   
  )
}

export default POItemsForm
