import React, { useState, useEffect, useContext } from "react";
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
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from "../../../../store/alert-slice";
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
  const [defValues, setDefValues] = useState();
  const [prItems, setPrItems] = useState(props.prItems)
  const [mats, setMats] = useState(props.materials)
  const [unitPrice, setUnitPrice] = useState(0);

  let { register, handleSubmit, formState: { errors }, watch,
    setError, clearErrors, setValue, reset } = useForm({ defaultValues: { ...defValues } });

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
   // values.totalCost = Number(Number(values.reqQty) * Number(values.unitPrice)).toFixed(2)

   values.totalCost = parseFloat((parseFloat(values.reqQty) * parseFloat(values.unitPrice)).toFixed(2));


    const selectedUom = props.loadUom.find((uom) => uom.value == values.uom)
    const selectedCost = props.costCenter.find((cost) => cost.value == values.costCenter)
    values.uomDetails = { uomId: selectedUom.value, uomName: selectedUom.label }
    values.costCenterDetails = { costId: selectedCost.value, costName: selectedCost.label }
    console.log(values)
    values.materialId = 1418
    values.keyId = Math.floor(Math.random() * 10000)
    values.materialQty = values.reqQty
    values.requestPrice = values.unitPrice
    values.verifiedPrice = values.unitPrice
    props.saveprItems(values);
    reset()
    setUnitPrice(0)

  }
  const authCtx = useContext(AuthContext);


  useEffect(() => {
    reset(props.defaultValues)
  }, [props.defaultValues])

  function checkIfNumber(value) {
    // Check if the value is a number
    if (!isNaN(value) && value.trim() !== '' && Number(value) > 0) {
      setUnitPrice(value)
    } else {
      setUnitPrice('')
      AlertHandler("Please enter valid number", "danger");
    }
  }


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

  useEffect(() => {
    console.log("props.prType =====>", props.data);
}, [props.data]);

  return (
    <>
      <Col>
        ** Service Description will appear as it is in Po. So Please draft it accurately.
      </Col>
      <Form className={classes.formcon}>
        <Row style={{ backgroundColor: Ctheme.colors.dgc, borderRadius: "1em", padding: ".5rem 1rem" }}>
          <Col md={{ span: 5 }}>
            <Form.Group key={"description"}>
              <Form.Label htmlFor={"description"}>Service Description</Form.Label>
              <Form.Control as={'textarea'} id={"specification"}
                {...register("specification", { required: "Specification is required" })}
                maxLength={554} className={classes.formBorder}
              />
              {errors["specification"] && ((
                <Form.Text className="text-danger">
                  {errors["specification"]['message']}
                </Form.Text>
              ))}
            </Form.Group>
          </Col>
          <Col md={{ span: 3 }}>
            <Form.Group key="lineNo">
              <Form.Label htmlFor="lineNo">Uom</Form.Label>
              <Form.Select type="text" id="uom" name="uom"
                {...register("uom", { required: "uom is Required" })}
                className={classes.formBorder}>
                {props.loadUom.map(({ value, label }, index) => (
                  <option value={value}>{label}</option>
                ))}</Form.Select>
              {errors["uom"] && ((
                <Form.Text className="text-danger">
                  {errors["uom"]['message']}
                </Form.Text>
              ))}
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group key="quantity">
              <Form.Label htmlFor="quantity">Quantity</Form.Label>
              <Form.Control type="reqQty" id="reqQty" name="reqQty"
            //    {...register("reqQty", { required: "Quantity is Required" })}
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
                min={1} step={1} className={classes.formBorder} />
              {errors["reqQty"] && ((
                <Form.Text className="text-danger" >
                  {errors["reqQty"]['message']}
                </Form.Text>
              ))}
            </Form.Group>
          </Col>
          <Col md={{ span: 3 }}>
            <Form.Group key="unitPrice">
              <Form.Label htmlFor="uom">Unit Price</Form.Label>
              <Form.Control type="text" id="unitPrice" name="unitPrice"
                // {...register("unitPrice")}
                {...register("unitPrice", {
                  required: "Unit Price is required",
                  validate: (value) => {
                    if (isNaN(value) || value.trim() === "") {
                      return "Please enter a valid number";
                    } else if (Number(value) <= 0) {
                      return "Unit Price must be greater than 0";
                    }else if (!/^\d+(\.\d{1,2})?$/.test(value)) {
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
          <Col md={{ span: 3 }}>
            <Form.Group key="lineNo">
              <Form.Label htmlFor="lineNo">Cost Center</Form.Label>
              <Form.Select type="text" id="costCenter" name="costCenter"
                  {...register("costCenter", {
                    required: "Cost Center is required",
                    // validate: (value) => {
                    //   const expectedCostId = props.data[0]?.costCenterDetails?.costId;
                    //   if (props.department == "Capital Expenditure") {
                    //     if(expectedCostId && expectedCostId > 0){
                    //       return value == expectedCostId || `Please select ${props.data[0]?.costCenterDetails?.costName} Cost Center`;
                    //     }else{
                    //     // If department is Capital Expenditure, check if "Non Capex" is selected
                    //     return value == "1" ? "Please select Capex" : true;
                    //     }
                    //   }else if (expectedCostId && expectedCostId > 0) {
                    //     return value == expectedCostId || `Please select ${props.data[0]?.costCenterDetails?.costName} Cost Center`;
                    //   }else if (Number(value) > 0) {
                    //     return true;
                    //   }
                      
                    //   return "Invalid Cost Center";
                    // },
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
                  })}
                   className={classes.formBorder}
                defaultValue={1}>

                {props.costCenter.map(({ value, label }, index) => (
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
          <Col md={3}>
            <Form.Group key="deliveryDate">
              <Form.Label htmlFor="deliveryDate">Service Date</Form.Label>
              <Form.Control type="date" id="expectedDate" name="expectedDate"
                {...register("expectedDate", { required: "Enter Expected Date", validate: validateDate })} className={classes.formBorder}
              />
              {errors["expectedDate"] && ((
                <Form.Text className="text-danger">
                  {errors["expectedDate"]['message']}
                </Form.Text>
              ))}
            </Form.Group>
          </Col>
          <Col md={3}>
          <Form.Group key="quantity">
            <Form.Label htmlFor="quantity">Purpose</Form.Label>
            <Form.Control type="textarea" as="textarea" id="remarks" name="remarks"
              {...register("remarks",{required:"Required"})}
              min={1} step={1} className={classes.formBorder} />
            {errors["remarks"] && ((
              <Form.Text className="text-danger" >
                {errors["remarks"]['message']}
              </Form.Text>
            ))}
          </Form.Group>
        </Col>
          <Col md={1}> {<Button onClick={handleSubmit(addPrItems)} className={classes.btnextra}>Add</Button>}</Col>
        </Row></Form></>
  )
}

export default ItemsForm
