import React, { useState, useEffect, useContext, useRef } from "react";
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
import { FcPlus } from 'react-icons/fc'
import AuthContext from '../../../../store/auth-context';
import Ctheme from "../../../../Components/Ctheme/Ctheme";
import TextField from '@mui/material/TextField';
import Autocomplete from "@mui/material/Autocomplete";
import Select from 'react-select';
import { alertActions } from "../../../../store/alert-slice";
import { useSelector, useDispatch } from "react-redux";


function ItemsForm(props) {
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const dispatch = useDispatch();
  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };
  const [unitPrice, setUnitPrice] = useState(0);
  const [defValues, setDefValues] = useState();
  const [prItems, setPrItems] = useState(props.prItems)
  const [mats, setMats] = useState(props.materials)
  const [selectedOption, setSelectedOption] = useState(null);
  const [selectedOptionCat, setSelectedOptionCat] = useState(null);
  const buttonRef = useRef(null);
  let { register, handleSubmit, formState: { errors }, watch, setError, clearErrors,
    setValue, reset } = useForm({ defaultValues: { ...defValues } });
  const validateDate = (selectedDate) => {
    //   const selectedDate = e.expectedDate; 
    console.log(selectedDate)
    const today = new Date();
    const [todayDate, todayMonth, todayYear] = [today.getDate(), today.getMonth() + 1, today.getFullYear()];

    const [year, month, day] = selectedDate.split("-");
    console.log(errors)
    if (Number(todayYear) < Number(year)) {
      clearErrors("expectedDate");
      return true
    } else if (Number(todayYear) == Number(year)) {
      if (Number(todayMonth) < Number(month)) {
        clearErrors("expectedDate")
        return true;
      } else if (Number(todayMonth) == Number(month)) {
        if (Number(todayDate) <= Number(day)) {
          clearErrors("expectedDate");

          return true;
        } else {
          setError("expectedDate", {
            type: "manual",
            message: "Date cannot be earlier than today",
          });
        }
        return false;
      } else {
        setError("expectedDate", {
          type: "manual",
          message: "Date cannot be earlier than today",
        });
      }
      return false;
    } else {
      setError("expectedDate", {
        type: "manual",
        message: "Date cannot be earlier than today",
      });
      return false;
    }
    console.log(errors)
  }

  const validateQty = (selectedQty) => {
    //   const selectedDate = e.expectedDate; 
    console.log(selectedQty)
    if (Number(selectedQty) > 0 && selectedQty != null && selectedQty != undefined) {
      clearErrors("reqQty");
      return true
    } else {
      setError("reqQty", {
        type: "manual",
        message: "Quantity Must Be Greater Than Zero",
      });
      return false;
    }
    console.log(errors)
  }
  const addPrItems = (values) => {
    const validation = validateDate(values.expectedDate);
    const qtyValidation = validateQty(values.reqQty)

    if (validation == false) {
      setError("expectedDate", {
        type: "manual",
        message: "Date cannot be earlier than today",
      });
      return; // Prevent submission if invalid
    }
    if (qtyValidation == false) {
      setError("reqQty", {
        type: "manual",
        message: "Please Enter Valid Quantity",
      });
      return;
    }
    values.approvedQty = values.reqQty

    values.requestPrice = values.unitPrice
    values.verifiedPrice = values.unitPrice
    
    values.material = props.loadedMaterial
    values.keyId = Math.floor(Math.random() * 10000)
    // values.totalCost = Number(Number(values.reqQty) * Number(values.unitPrice)).toFixed(2)
    values.totalCost = parseFloat((parseFloat(values.reqQty) * parseFloat(values.unitPrice)).toFixed(2));

    console.log("total cost ====>",values.totalCost)
    values.materialQty = values.reqQty
    values.uom = props.uom.uomId
    values.uomDetails = props.uom
    props.saveprItems(values, "add");
    props.resetDisabled()
    setMats(props.materials)
    //  setDefValues({,"uom":""})
    reset()
    setValue("materialId", "")
    setValue("category", "")
    setUnitPrice(0)
    setSelectedOption(null);
    setSelectedOptionCat(null);
    const selectedCost = props.costCenter.find((cost) => cost.value == values.costCenter)
    values.costCenterDetails = { costId: selectedCost.value, costName: selectedCost.label }
  }
  const authCtx = useContext(AuthContext);







  useEffect(() => {
    reset(props.defaultValues)
    //  addPrItems({})
  }, [props.defaultValues])

  useEffect(() => {

    const parsedUnitPrice = parseFloat(props.unitPrice).toFixed(2)
    setUnitPrice(parsedUnitPrice)
    setValue("unitPrice",parsedUnitPrice)
    //  addPrItems({})
  }, [props.unitPrice])

  const minUnitPrice = Number(props.unitPrice || 0);

  function checkIfNumber(value) {
    setUnitPrice(value)
    // Check if the value is a number
    /* if (!isNaN(value) && value.trim() !== '' && Number(value) > 0) {
      setUnitPrice(value)
    } else {
      setUnitPrice('')
      AlertHandler("Please enter valid number", "danger");
    } */
  }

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

  useEffect(()=>{console.log("department =====>",props.department)},[props.department])
  return (
    <Form className={classes.formcon}>
     <Col >
        ** Please note that you may only suggest vendors for procurement. The Purchase Team is solely responsible for obtaining quotations directly from vendors. Any quotation obtained independently will be considered invalid.
      </Col>
      <Row style={{ backgroundColor: "#eef3f5ff", borderRadius: "0 .5rem", paddingTop: "1rem", margin: "0rem .5rem" }}>
     {/*    <Col md={{ span: 3 }}> */}
          {/*  <Form.Group key="lineNo">
                            <Form.Label htmlFor="lineNo">Material Category</Form.Label>
                            <Form.Select 
                            id={"category"} name="category"
                            {...register("category")} 
                            onChange={e=>{props.loadCatMaterials(e.target.value)}} className={classes.formBorder}
                            >
                               {props.matcategory.map(({ value, label }, index) => (
                        <option value={value}>{label}</option>
                      ))}
                                                        </Form.Select>
                            {errors["lineNo"] && ((
                        <Form.Text className="text-danger">
                        {errors["lineNo"]['message']}
                        </Form.Text>
                     ))}
                        </Form.Group> */}
         {/*  <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">Material Category</Form.Label>
            <Select
              id="category"
              name="category"
              {...register("category", { required: 'Material Category is required' })}
              options={props.matcategory}
              onChange={(selectedOption) => {
                setSelectedOptionCat(selectedOption)
                setSelectedOption("")
                props.loadCatMaterials(selectedOption?.value);
                setValue("category", selectedOption.value)
                setValue("materialId", "")
              }}

              value={selectedOptionCat}
              styles={{

                control: (styles) => ({
                  ...styles,
                  border: 'none',
                  background: 'transparent',
                  boxShadow: 'none',
                  borderRadius: 'none',
                  borderBottom: '1px solid #000',
                }),

                menu: (provided) => ({
                  ...provided,
                  zIndex: 9999,
                }),
              }}
            />


            {errors['category'] && (
              <Form.Text className="text-danger">
                {errors['category']['message']}
              </Form.Text>
            )}
          </Form.Group>
        </Col> */}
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
                props.loadMaterials(selectedOption?.value);
                setValue("materialId", selectedOption.value)
              }}

              value={selectedOption}
              styles={{

                control: (styles) => ({
                  ...styles,
                  border: 'none',
                  background: 'transparent',
                  boxShadow: 'none',
                  borderRadius: 'none',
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
<Col md={{ span: 3 }}>
          <Form.Group key="lineNo">
            <Form.Label htmlFor="lineNo">Cost Center</Form.Label>
            <Form.Select type="text" id="costCenter" name="costCenter"
              {...register("costCenter", {
                    required: "Cost Center is required",
                    validate: (selectedValue) => {
                      const existingRows = props.data || [];
                      const selectedDept = props.department;
                    
                      // Extract saved cost center type from first row (if exists)
                      const firstSavedRow = existingRows[0];
                      const existingCostCenter = firstSavedRow?.costCenter;
                      const existingDept = firstSavedRow?.department;
                    
                      const isCapex = (val) => val == "2";     // Assuming 1 = Capex
                      const isNonCapex = (val) => val == "1";  // Assuming 2 = Non Capex
                    
                      // 1. If there's already a saved row, enforce consistency
                      if (existingRows.length > 0) {
                        // Saved rows have Capex
                        if (isCapex(existingCostCenter)) {
                          if (selectedDept !== "Capital Expenditure" || !isCapex(selectedValue)) {
                            return "Only Capital Expenditure with Capex Cost Center is allowed.";
                          }
                        }
                    
                        // Saved rows have Non-Capex
                        if (isNonCapex(existingCostCenter)) {
                          if (selectedDept === "Capital Expenditure" || !isNonCapex(selectedValue)) {
                            return "Only Non-Capital Expenditure with Non-Capex Cost Center is allowed.";
                          }
                        }
                      }
                    
                      // 2. If no saved rows, validate based on current selection
                      if (selectedDept === "Capital Expenditure") {
                        if (!isCapex(selectedValue)) return "Capital Expenditure must use Capex.";
                      } else {
                        if (!isNonCapex(selectedValue)) return "Non-Capital Expenditure must use Non-Capex.";
                      }
                    
                      return true;
                    }
                    
                    // validate: (value) => {
                    //   console.log(" data ====>", props.data)
                    //   const expectedCostId = props.data[0]?.costCenter;
                    //   console.log("cost id ====>", expectedCostId)
                    //   if (props.department == "Capital Expenditure") {
                    //     console.log("cost id 1====>", expectedCostId)
                    //     if(expectedCostId && expectedCostId > 0){
                    //       console.log("cost id 2====>", expectedCostId)
                    //       // return value == expectedCostId || `Please select ${props.data[0]?.costCenterDetails?.costName} Cost Center`;
                    //       return value == expectedCostId || `Please select Valid Cost Center or Valid Departmetnt`;
                    //     }else{
                    //       console.log("cost id 3 ====>", expectedCostId)
                    //     // If department is Capital Expenditure, check if "Non Capex" is selected
                    //     return value == "1" ? "Please select Capex" : true;
                    //     }
                    //   }else if (expectedCostId && expectedCostId > 0) {
                    //     console.log("cost id 4====>", expectedCostId)
                    //     // return value == expectedCostId || `Please select ${props.data[0]?.costCenterDetails?.costName} Cost Center`;
                    //     return value == expectedCostId || `Please select Valid Cost Center or Valid Departmetnt`;
                    //   }else if (props.department !== "Capital Expenditure") {
                    //     return value == "2" ? "Please select Non Capex" : true;
                    //   }else if (Number(value) > 0) {
                    //     console.log("cost id5 ====>", expectedCostId)
                    //     return true;
                    //   }
                    //   console.log("cost id 6====>", expectedCostId)
                    //   return "Invalid Cost Center";
                    // },
                  })} className={classes.formBorder}
              defaultValue={1}>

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
            <Form.Control type="text" id="reqQty" name="reqQty"
              // {...register("reqQty", { required: "Quantity is Required" })
              // }

              {...register("reqQty", {
                required: "Quantity is required",
                validate: (value) => {
                  if (isNaN(value) || value.trim() === "") {
                    return "Please enter a valid number";
                  } else if (Number(value) <= 0) {
                    return "Quantity must be greater than 0";
                  }else if (!/^\d+(\.\d{1,2})?$/.test(value)) {
                    return "Unit Price can have up to 2 decimal places only";
                  }
                  return true;
                },
              })}

              className={classes.formBorder}
            />
            {errors["reqQty"] && ((
              <Form.Text className="text-danger" >
                {errors["reqQty"]['message']}
              </Form.Text>
            ))}
          </Form.Group>
        </Col>
       

       
         <Col md={{ span: 3 }}>
          <Form.Group key="uom">
            <Form.Label htmlFor="uom">Uom</Form.Label>
            <Form.Control type="text" id="uom" name="uom" defaultValue={props.uom.uomName}
              {...register("uom")}
              // diabled readOnly 
              readOnly
              className={classes.formBorder} 
              // disabled 
              />
          </Form.Group>
        </Col>

        <Col md={{ span: 3 }}>
          <Form.Group key="unitPrice">
            <Form.Label htmlFor="uom">Unit Price</Form.Label>
            <Form.Control type="text" id="unitPrice" name="unitPrice"
              // {...register("unitPrice")}
              // {...register("unitPrice", {
              //   required: "Unit Price is required",
              //   validate: (value) => {
              //     if (isNaN(value) || value.trim() === "") {
              //       return "Please enter a valid number";
              //     } else if (Number(value) <= 0) {
              //       return "Unit Price must be greater than 0";
              //     }else if (!/^\d+(\.\d{1,2})?$/.test(value)) {
              //       return "Unit Price can have up to 2 decimal places only";
              //     }
              //     return true;
              //   },
              // })}
              {...register("unitPrice", {
                required: "Unit Price is required",
                validate: (value) => {
                  if (isNaN(value) || value.trim() === "") {
                    return "Please enter a valid number";
                  }
              
                  const entered = Number(value);
              
                  if (entered <= 0) {
                    return "Unit Price must be greater than 0";
                  }
              
                  if (minUnitPrice > 0 && entered < minUnitPrice) {
                    return `Unit Price cannot be less than ${minUnitPrice}`;
                  }
              
                  if (!/^\d+(\.\d{1,2})?$/.test(value)) {
                    return "Unit Price can have up to 2 decimal places only";
                  }
              
                  return true;
                },
              })}
              
              onChange={(e) => checkIfNumber(e.target.value)}
              className={classes.formBorder}
              value={unitPrice}
            />
            {errors["unitPrice"] && (
              <Form.Text className="text-danger">
                {errors["unitPrice"]["message"]}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
        
        <Col md={3}>
          <Form.Group key="expectedDate">
            <Form.Label htmlFor="expectedDate">Expected Date</Form.Label>
            <Form.Control type="date" id="expectedDate" name="expectedDate"
              {...register("expectedDate",
                { required: "Enter Expected Date" },

              )} className={classes.formBorder}
            // onChange={(e)=>validateDate(e.target.value)}
            // onBlur={(e)=>validateDate(e.target.value)}
            />
            {errors["expectedDate"] && ((
              <Form.Text className="text-danger">
                {errors["expectedDate"]['message']}
              </Form.Text>
            ))}
          </Form.Group>
        </Col>
        

         <Col md={6}>
          <Form.Group key="quantity">
            <Form.Label htmlFor="quantity">Specifications</Form.Label>
            <Form.Control type="textarea" as="textarea" id="specification" name="specification"
              {...register("specification")}
              min={1} step={1} className={classes.formBorder} />
            {errors["specification"] && ((
              <Form.Text className="text-danger" >
                {errors["specification"]['message']}
              </Form.Text>
            ))}
          </Form.Group>
        </Col>
        <Col md={12}>
          <Form.Group key="quantity">
            <Form.Label htmlFor="quantity">Purpose</Form.Label>
            <Form.Control type="textarea" as="textarea" id="remarks" name="remarks"
              {...register("remarks", { required: "Required" })}
              min={1} step={1} className={classes.formBorder} />
            {errors["remarks"] && ((
              <Form.Text className="text-danger" >
                {errors["remarks"]['message']}
              </Form.Text>
            ))}
          </Form.Group>
        </Col>
        <Col md={1}> {<Button onClick={handleSubmit(addPrItems)} className={classes.btnextra}>Add</Button>}</Col>
      </Row></Form>
  )
}

export default ItemsForm
