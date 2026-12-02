import React,{useState,useEffect,useRef} from "react";
import 'bootstrap/dist/css/bootstrap.css';
import {
  Container,
  Form,
  Button,
  Row,
  Col
} from "react-bootstrap";
import { useForm } from "react-hook-form";
import classes from '../../../../../Components/Forms/CreateForm.module.css'
import { alertActions } from "../../../../../store/alert-slice";
import { useSelector, useDispatch } from "react-redux";
import api from "../../../../../Api";
import Select from 'react-select';
import useFetch, { Provider } from "use-http";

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
    const typeaheadRef = useRef();
    const dispatch = useDispatch();
    const [alreadyAvail,setAlreadyAvail] = useState({});
    const [materialName,setMaterialName]=useState("");
    const [selectedOption, setSelectedOption] = useState(null);
    const [disabledValues, setDisabledValues] = useState({
      materialName: "",
      uom: "",
      uomDetails:{"uomName":""}
      });
     const [unitPrice,setUnitPrice] = useState(0);
     const [qty,setQty] = useState(0);
     const [discPerc,setDiscPerc] = useState(0);
     const [discPrice,setDiscPrice] = useState(0);
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
      state.alertProps.showAlert,
      state.alertProps.alertMessage,
      state.alertProps.alertVariant,
    ]);
    const [defValues,setDefValues] = useState();
    let { register, handleSubmit, formState:{errors}, watch, setError, 
    clearErrors ,setValue,reset} = useForm( {defaultValues: {...defValues}});
    const { get, post, response, loading, error } = useFetch({ data: [] });
    const addDeliveries = (values)=>{
      console.log(unitPrice, qty)
      console.log(values)
      if(props.loadedMaterial.materialId!=0){
      const already = props.data.find(
         old => {
           return old.material.materialId === props.loadedMaterial.materialId
         }
         )
         setAlreadyAvail(already)
        }else{
          setAlreadyAvail({})
        }
      if((!alreadyAvail?.material?.materialId<=0) || (props.loadedMaterial.materialId == 1551) || (!alreadyAvail?.material?.materialId>0)){
      if(values.unitPrice===""){
         values.unitPrice = props.loadedMaterial.lastPurchasePrice
      }
        values.gst = props.loadedMaterial.gst
        values.material = props.loadedMaterial
        values.materialRequestId = (Math.random()*10000).toFixed(0)
        values.requests = 1;
        values.isRequest='No'
        values.requestItems = []
        values.poQty =values.quantity
        values.specs = ""
        values.amount = (Number(values.unitPrice) * Number(values.quantity)) - Number(values.discPrice);
        values.gstAmt = (
          ((Number(values.unitPrice) *
         Number(values.poQty))-Number(values.discPrice)) *
         0.01 *
         values.gst
       ).toFixed(2);
       values.uom=props.loadedMaterial.uom
       props.savePo(values,"add")
        reset()
       }else{
         AlertHandler("Cannot Add Same Material Please Edit Quantity", "success");
         reset()
        }
        reset()
        setValue("materialId", "")
        setSelectedOption(null);
        setValue("uom", "");
        setValue("gst", "");
        setUnitPrice(0)
        setDiscPerc(0)
        setDiscPrice(0)
        setQty(0)
    }
    useEffect(() => {
      reset(props.defaultValues)
      
    }, [props.defaultValues])
    useEffect(() => {
      const availPrice = parseFloat(props.unitPrice) > 0
        ? parseFloat(props.unitPrice) 
        : 0;
      setUnitPrice(availPrice);
      }, [props.unitPrice]);

    const loadUomDeatils = async (materialId) => {
      console.log("materialId",materialId);
      const material = await post(api + "/material/getById", {
        materialId: materialId,
      });
      if (response.ok) {
        console.log("materialId inside",materialId);
        setDisabledValues(material);
        setUnitPrice(material.lastPurchasedValue)
      } else {
        console.log("materialId Outside",materialId);
        setDisabledValues("Not Available");
      }
      //setProds([...prods,...loadedprods])
      console.log(disabledValues)
    };
    useEffect(() => {
      setValue("uom", props.loadedMaterial.uomDetails.uomName);
    }, [props.loadedMaterial])

    const calculateDiscPerc = (price)=>{
      setDiscPrice(price)
       if(Number(qty)<0 && Number(unitPrice)<0){
        return
       }
       const perc = (Number(price)/(Number(unitPrice)*Number(qty)))*100
       setDiscPerc(perc.toFixed(2))
       setValue("discPrice",price)
       setValue("discPerc",perc.toFixed(2))
    }

    const calculateDiscPrice = (perc)=>{
      setDiscPerc(perc)
      if(Number(qty)<0 && Number(unitPrice)<0){
        return
       }
       const price = Number(perc)*Number(unitPrice)*Number(qty)/100
       setDiscPrice(price.toFixed(2))
       setValue("discPerc",perc)
       setValue("discPrice",price.toFixed(2))

   }

  return (
    <div style={{margin:"0",padding:"0"}} >
   
    <div style={{ border: "1px solid black", backgroundColor: "#3d3c40", color: "white", borderRadius: ".5rem .5rem 0 0", display: "flex", justifyContent: "center", margin: "0", fontSize: "1.4rem" }}>Order Items</div>
 
     <Form >
     <Row style={{ backgroundColor: "#f0f0f0", borderRadius: "0 .5rem", paddingTop: "1rem", margin: "0rem .1rem" }}>
   
     <Col md={{span:3}}>
        <Form.Group key="lineNo">
                             <Form.Label htmlFor="lineNo">Material Category</Form.Label>
                             <Form.Select type="text" id="category" name="category"
                             {...register("category",{ required: 'Value is required' })}
                             onChange={e=>{props.loadCatMaterials(e.target.value)}} className={classes.formBorder}>
                              {props.matcategory.map(({ value, label }, index) => (
                        <option value={value}>{label}</option>
                      ))}
                               </Form.Select>
                             {errors["materialId"] && ((
                         <Form.Text className="text-danger">
                         {errors["materialId"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col>
        <Col md={3}>
        <Form.Group key="lineNo">
    <Form.Label htmlFor="lineNo">Materials</Form.Label>
    <Select
                id="materialId"
                name="materialId"
                {...register("materialId", { required: 'Material is required' })} 
                options={props.materials}
                onChange={(selectedOption) => { 
                  setSelectedOption(selectedOption) 
                 // loadUomDeatils(selectedOption?.value);
                  props.loadMaterials(selectedOption?.value);
                  setValue("materialId", selectedOption.value)}}

                  value={selectedOption}
                  styles={{
                    
                    control: (styles) => ({
                      ...styles,
                      border: 'none',
                      background: 'transparent',
                      boxShadow: 'none',
                      borderRadius:'none',
                      borderBottom: '1px solid #000',
                    }),
                   
                    menu: (provided) => ({
                      ...provided,
                      zIndex: 9999, 
                    }),
                  }}
              />


    {errors['materialId'] && (
      <Form.Text className="text-danger">
        {errors['materialId']['message']}
      </Form.Text>
    )}
  </Form.Group>
                            </Col>
        
        <Col md={{span:3}}>
        <Form.Group key="lineNo">
                             <Form.Label htmlFor="lineNo">Uom</Form.Label>
                             <Form.Control type="text" id="uom" name="uom"
                             defaultValue = {props.loadedMaterial.uomDetails.uom} 
                             disabled readOnly
                             {...register("uom")}  className={classes.formBorder} style={{backgroundColor:'transparent'}}/>
                             {errors["uome"] && ((
                         <Form.Text className="text-danger">
                         {errors["uom"]['message']}
                         </Form.Text>
                      ))}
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
                            onChange={(e)=>{setUnitPrice(e.target.value)
                            setValue("unitPrice",e.target.value)}}
                            onBlur = {(e)=>{calculateDiscPrice(discPerc)}}
                           
                            
                            min={1} step={1}
                              className={classes.formBorder}/>
                             {errors["unitPrice"] && ((
                         <Form.Text className="text-danger">
                         {errors["unitPrice"]['message']}
                         </Form.Text>
                      ))}
                         </Form.Group>
        </Col>
        <Col md={{span:3}}>
        <Form.Group key="lineNo">
                             <Form.Label htmlFor="amount">HSN/SAC Code</Form.Label>
                             <Form.Control type="text" id="hsnCode" name="hsnCode"
                             {...register("hsnCode")} className={classes.formBorder}/>
                             {errors["hsnCode"] && ((
                         <Form.Text className="text-danger">
                         {errors["hsnCode"]['message']}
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
                                     Number.isFinite(Number(value)) ||
                                     "Rounded Quantity Only Allowed",
                                 },
                               })}  
                            value={qty}
                            onChange={(e)=>{
                              setQty(e.target.value); setValue("quantity",e.target.value)}}
                              onBlur = {(e)=>{calculateDiscPrice(discPerc)}}
                            min={1} step={1} max={props.maxQty} className={classes.formBorder}/>
                             {errors["quantity"] && ((
                         <Form.Text className="text-danger" >
                         {errors["quantity"]['message']}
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
        <Form.Group key="dueDate">
                             <Form.Label htmlFor="dueDate">Due Date</Form.Label>
                             <Form.Control type="date" id="dueDate" name="dueDate"
                             {...register("dueDate")}
                             min={1} step={1} max={props.maxQty} className={classes.formBorder}/>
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
