import React,{useState,useEffect,useContext} from "react";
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
import classes from '../../../../Components/Forms/CreateForm.module.css'
import {FcPlus} from 'react-icons/fc'
import AuthContext from '../../../../store/auth-context';
import Ctheme from "../../../../Components/Ctheme/Ctheme";

function ItemsForm(props) {

    const [defValues,setDefValues] = useState();
    const [prItems,setPrItems]=useState(props.prItems)
    const[mats,setMats] = useState(props.materials)
    let { register, handleSubmit, formState:{errors}, watch, setError, clearErrors ,setValue,reset} = useForm( {defaultValues: {...defValues}});
    const addPrItems = (values)=>{
      console.log(values)
      values.materialId = 1418
      values.keyId = Math.floor(Math.random() * 10000)
      values.materialQty = values.reqQty
        props.saveprItems(values);
        reset()
    }
    const authCtx = useContext(AuthContext);


    useEffect(() => {
      reset(props.defaultValues)
    }, [props.defaultValues])

    // const loadMaterials=(category)=>()=>{
    //   if(category=='Raw_Materials'){
    //     setMats(props.materials)
    //   }else if(category==""){
    //     setMats(props.materials)
    //   }
    //   else{
    //     setMats([{ value: "", label: "Select" }])
    //   }
    // }
  return (
    <Form className={classes.formcon}>
   <Row style={{ backgroundColor: "#f2f2f0", borderRadius: "0 .5rem", paddingTop: "1rem", margin: "0rem" }}>
        <Col md={{span:5}}>
       <Form.Group key={"description"}>
                            <Form.Label htmlFor={"description"}>Item Description</Form.Label>
                            <Form.Control as={'textarea'} id={"specification"}  
                             {...register("specification",{ required: "Specification is required" })} 
                             maxLength={554} className={classes.formBorder}
                             />
                            {errors["specification"] && ((
                        <Form.Text className="text-danger">
                        {errors["specification"]['message']}
                        </Form.Text>
                     ))}
                        </Form.Group>
       </Col>
       <Col md={{span:3}}>
        <Form.Group key="lineNo">
                             <Form.Label htmlFor="lineNo">Uom</Form.Label>
                             <Form.Select type="text" id="uom" name="uom"
                             {...register("uom",{ required: "uom is Required" })}
                             className={classes.formBorder}>
                               {props.loadUom.map(({ value, label }, index) => (
                        <option value={value}>{label}</option>
                      ))}
                              {/*   <option value="Nos">Nos</option>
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
                               <option value="Barell">Barell</option> */}
                             </Form.Select>
                             {errors["costCenter"] && ((
                         <Form.Text className="text-danger">
                         {errors["costCenter"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col><Col md={{span:3}}>
        <Form.Group key="lineNo">
                             <Form.Label htmlFor="lineNo">Projects</Form.Label>
                             <Form.Select type="text" id="costCenter" name="costCenter"
                             {...register("costCenter",{ required: "Line No is Required" })} className={classes.formBorder}>
                                 {props.costCenter.map(({ value, label }, index) => (
                        <option value={value}>{label}</option>
                      ))}
                               {/* <option value="1">EPD</option>
                               <option value="2">NPD</option> */}
                              </Form.Select>
                             {errors["costCenter"] && ((
                         <Form.Text className="text-danger">
                         {errors["costCenter"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col>
       <Col md={3}>
       <Form.Group key="quantity">
                            <Form.Label htmlFor="quantity">Quantity</Form.Label>
                            <Form.Control type="reqQty" id="reqQty" name="reqQty"
                            {...register("reqQty",{ required: "Quantity is Required" })}
                            min={1} step={1} max={props.maxQty} className={classes.formBorder}/>
                            {errors["reqQty"] && ((
                        <Form.Text className="text-danger" >
                        {errors["reqQty"]['message']}
                        </Form.Text>
                     ))}
                        </Form.Group>
       </Col>
       <Col md={3}>
       <Form.Group key="deliveryDate">
                                <Form.Label htmlFor="deliveryDate">Due Date</Form.Label>
                                <Form.Control type="date" id="expectedDate" name="expectedDate"  
                                {...register("expectedDate",{ required: "Enter Expected Date" })} className={classes.formBorder}
                                 />
                                {errors["expectedDate"] && ((
                            <Form.Text className="text-danger">
                            {errors["expectedDate"]['message']}
                            </Form.Text>
                         ))}
                            </Form.Group>                 
       </Col>
       <Col md={1}>{<Button onClick={handleSubmit(addPrItems)} className={classes.btnextra}>Add</Button>}</Col>
   </Row></Form>
  )
}

export default ItemsForm
