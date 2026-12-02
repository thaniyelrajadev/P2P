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
import classes from '../../../Components/Forms/CreateForm.module.css'
import {FcPlus} from 'react-icons/fc'
import AuthContext from '../../../store/auth-context';
import Ctheme from "../../../Components/Ctheme/Ctheme";
import TextField from '@mui/material/TextField';
import Autocomplete from "@mui/material/Autocomplete";
import Select from 'react-select';

function StockItemsForm(props) {

    const [defValues,setDefValues] = useState();
    const [prItems,setPrItems]=useState(props.prItems)
    const[mats,setMats] = useState(props.materials)
    const [selectedOption, setSelectedOption] = useState(null);
    
    const filterFields = [
      "material.materialName",
    ];
    let { register, handleSubmit, formState:{errors}, watch, setError, clearErrors ,setValue,reset} = useForm( {defaultValues: {...defValues}});
    const addPrItems = (values)=>{
      console.log("called")      
     if(Object.keys(values).length > 0){
      values.keyId = Math.floor(Math.random() * 10000)
      values.material = props.loadedMaterial
      values.materialQty = values.reqQty
      values.approvedQty = values.reqQty
      values.totalCost = Number(Number(values.reqQty) * Number(props.unitPrice)).toFixed(2)
      console.log( Number(values.reqQty) ,Number(props.unitPrice))
        props.saveprItems(values, "add");
        setMats(props.materials)
      //  setDefValues({,"uom":""})
        reset({"category":values.category,"materialId":"","reqQty":"",
        "expectedDate":"","specification":""})
        setValue("materialId", "")
        setSelectedOption(null);
     }
    }
    const authCtx = useContext(AuthContext);

    const [buttonFor, setButtonFor] = useState()
    useEffect(() => {
      reset(props.defaultValues)
      addPrItems({})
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
    <Form className={classes.formcon} >
   <Row style={{backgroundColor:Ctheme.colors.dgc,borderRadius:"1em"}}>
    <Col md={{span:4}}>
       <Form.Group key="lineNo">
                            <Form.Label htmlFor="lineNo">Material Category</Form.Label>
                            <Form.Select 
                            id={"category"} name="category" 
                            {...register("category")} 
                            onChange={e=>{props.loadCatMaterials(e.target.value)}}
                            className={classes.formBorder}>
                                {props.matcategory.map(({ value, label }, index) => (
                        <option value={value}>{label}</option>
                      ))}
                            </Form.Select>
                            {errors["lineNo"] && ((
                        <Form.Text className="text-danger">
                        {errors["lineNo"]['message']}
                        </Form.Text>
                     ))}
                        </Form.Group>
       </Col>
       <Col md={4}>
       <Form.Group key="lineNo">
    <Form.Label htmlFor="lineNo">Materials</Form.Label>
    <Select
                id="materialId"
                name="materialId"
                {...register("materialId", { required: 'Material is required' })} 
                options={props.materials}
                onChange={(selectedOption) => { 
                  setSelectedOption(selectedOption) 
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
       <Col md={4}>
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
       <Col md={{span:4}}>
       <Form.Group key="uom">
                            <Form.Label htmlFor="uom">Uom</Form.Label>
                            <Form.Control type="text" id="uom" name="uom" value={props.uom}
                            {...register("uom")}
                            diabled readOnly className={classes.formBorder} disabled/>
                        </Form.Group>
       </Col>
       <Col md={{span:4}}>
       <Form.Group key="unitPrice">
                            <Form.Label htmlFor="uom">Unit Price</Form.Label>
                            <Form.Control type="text" id="unitPrice" name="unitPrice" value={props.unitPrice}
                            {...register("unitPrice")}
                            diabled readOnly className={classes.formBorder} disabled/>
                        </Form.Group>
       </Col>
       <Col md={1}> {<Button onClick={handleSubmit(addPrItems)} className={classes.btnextra}>Add</Button>}</Col>
   </Row></Form>
  )
}

export default StockItemsForm
