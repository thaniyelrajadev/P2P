import React, { useState, useEffect, useCallback, useRef } from 'react';

import useFetch, { Provider } from "use-http";
import 'bootstrap/dist/css/bootstrap.css';
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import classes from '../../../Components/Forms/CreateForm.module.css';
import { FcPlus } from 'react-icons/fc';
import api, { downloadLink } from '../../../Api'
import { format, differenceInDays } from 'date-fns';
import { gsmValidationData } from "../NewOrder/gsmValidationData";

function OrderItemsForm(props) {
  const userType = localStorage.getItem("userType")
  const { selectedItem, selectedPODate, handleEdit, selectedUnit, quality, minvalueRange, selectedCategory } = props
  console.log("ord=========>", selectedCategory)
  const { get, post, response, loading, error } = useFetch({ data: [] });
  //const [quality,setQuality]=useState([{ value: "", label: "Select" }]);
  const [gsm, setGsm] = useState([{ value: "", label: "Select" }]);
  const [selectedQuality, setSelectedQuality] = useState("");
  const [lastId, setLastId] = useState(0);
  const [defValues, setDefValues] = useState({ ...selectedItem });
  const [sizeBvalue, setSizeBValue] = useState(true);
  const [range, setRange] = useState(minvalueRange);
  const [finalRange, setFinalRange] = useState(props?.products.find(data =>  data.quality === selectedItem?.productQuality));
  const [sheetOrReelValue, setSheetOrReelValue] = useState(selectedItem?.modeOfPacking=="Reel"?"Reel":"Sheet");
  const [calculatedValues, setCcalulatedValues] = useState({ "reamWeight": 0, "sheets": 0 });
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [products, setProducts] = useState(props.products)

  let {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setError,
    clearErrors,
    setValue,
    reset,
  } = useForm({
    defaultValues: { ...defValues }, // Pass default values to useForm
  });


  let watchValues = watch(["productQuality", "gsm", "sizeA", "sizeB", "crDate", "colorShade", "modeOfPacking"]);


  // const loadInitialData = useCallback(async () => {
  //   const initialreg = await get(api + `/productMaster/productMaster`);
  //   if (response.ok) {
  //     setProducts(initialreg)
  //   }
  // }, []);

  // useEffect(() => {
  //   loadInitialData()
  // }, [])


  const prevParamOne = useRef(null);
  const prevCrdValue = useRef(null);
  const prevMdPackValue = useRef(null);
  const prevParamThree = useRef(null);
  const prevParamSeven = useRef(null);
  const prevParamTwo = useRef(null);
  const validateFuntion = (param1, param2, param3, param4, param5, param6, param7) => {
    if (param1 && param1 !== prevParamOne.current) {
      setSelectedQuality(param1);
      const selectedUnitData = products.find(data => data.quality === param1);
      setFinalRange(selectedUnitData)
      console.log("dinalranges", selectedUnitData,"=====>",param1,"========>",products)
    }
    /*  if (param2 && param2 !== prevParamTwo.current) {
        if (selectedUnit === "PM 2" && (param2 < 220 || param2 > 400)){
          setError("gsm", {
            type: "manual",
            message: "GSM Should be between 220 to 400",
          });
        } else {
          clearErrors("gsm");
        }
        prevParamTwo.current = param2;
        }
        */

    /* if (param4 && Number(param4) > 0 && watchValues[6] !== "Sheet") {
       setValue("modeOfPacking", "Sheet");
      
     } else if (!param4 && watchValues[6] !== "Reel") {
       setValue("modeOfPacking", "Reel");
       
     } */
    if (param4 && param3) {
      console.log("diferent")
      const sizeA = parseFloat(param3);
      const sizeB = parseFloat(param4);
      const grainValue = sizeB > sizeA ? "Long Grain" : "Short Grain";
      setValue("grain", grainValue);
    }
    if (param5 && param5 !== prevCrdValue.current) {
      const podate = new Date(selectedPODate);
      const crDate = new Date(param5);
      const noOfDays = differenceInDays(crDate, podate);
      console.log("diferent days", noOfDays);
      if (noOfDays < 7) {
        setError("crDate", {
          type: "manual",
          message: `CR date should be at least 7 days From PO date`,
        });
      } else {
        clearErrors("crDate");
      }
      prevCrdValue.current = param5;
    }
    /*if (param3 && param3 !== prevParamThree.current) {
      console.log("selectedUnit", selectedUnit)
      validateSizes(param3, param4, param7);
      prevParamThree.current = param3;
    }
  
    if (param4 && param4 !== prevMdPackValue.current) {
      validateSizes(param3, param4, param7);
      prevMdPackValue.current = param4;
    }
    if (param7 && param7 !== prevParamSeven.current) {
      validateSizes(param3, param4, param7);
     if(param7 === "Sheet") {setSizeBValue(false)}
      prevParamSeven.current = param7;
    }
   */
    if (param7 && param7 !== prevParamSeven.current) {

      console.log("param7", param7)
      setSheetOrReelValue(param7 === "Reel" ? "Reel" : "Sheet");
      { setSizeBValue(param7 === "Sheet" ? false : true) }
      if (param7 === "Reel") {
        reset({ sizeB: 0 }); // Reset Size B value when switching to Reel
      }
      prevParamSeven.current = param7;
    }
  }


  /*  function validate(watchValues, errorMethods) {
      let { errors, setError, clearErrors } = errorMethods;
    
      if (watchValues.some(value => value !== "")) {
        validateFuntion(watchValues[0], watchValues[1], watchValues[2], watchValues[3], watchValues[4],  watchValues[5],  watchValues[6]);
      }
    } */
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
      )
    ) {
      validateFuntion(watchValues[0], watchValues[1], watchValues[2], watchValues[3], watchValues[4], watchValues[5], watchValues[6]);
      calculateReamWeight(watchValues)
      setPrevWatchValues([...watchValues]);
    }
  }


  useEffect(() => {
    console.log("minvalueRange", minvalueRange)

  }, [minvalueRange]);
  useEffect(() => {
    validate(watchValues, { setError, clearErrors });
  }, [watchValues, setError, clearErrors]);

  // useEffect(() => {
  //   reset(props.defaultValues);

  // }, [props.defaultValues]);

  const validateQuantity = (value) => {
    if (!value || isNaN(value) || Number(value) <= 0) {
      return !value ? "Quantity is required" : "Quantity should be a positive number";
    }
    return true;
  };
  const calculateReamWeight = (watchValues) => {
    //const [productQuality, gsm, sizeA, sizeB, crDate, colorShade, modeOfPacking] = watchValues;
    const sizeA = parseFloat(watchValues[2] ? watchValues[2] : 0);
    const sizeB = parseFloat(watchValues[3] > 0 ? watchValues[3] : 1);
    const gsm = parseFloat(watchValues[1] ? watchValues[1] : 0);
    const noOfSheets = selectedCategory > 0 ? selectedCategory : 144;





    // Perform the calculation
    const reamWeightCalculation = parseFloat(Math.round((sizeA * sizeB * gsm * noOfSheets) / 10000000 * 10) / 10).toFixed(1);

    //const reamWeightCalculation = parseFloat((Math.round((sizeA * sizeB * gsm * noOfSheets) / 10000000 * 10) / 10).toFixed(1));

    console.log("weight");
    console.log("weight", watchValues[2], watchValues[3], watchValues[1], watchValues[2], reamWeightCalculation)
    // Update the state with the result

    setCcalulatedValues((prevState) => ({
      ...prevState,
      reamWeight: reamWeightCalculation,
      sheets: noOfSheets,
    }));
  };
  // Common reusable validation function
  const validateField = (value, minValue, maxValue, fieldName) => {
    /*if (disabled) {
      return true; // Skip validation if the field is disabled
    } */
    if (!value || isNaN(value) || Number(value) <= 0) {
      return `Please enter a valid ${fieldName}`;
    }
    /*if (isNaN(value)) {   
      return `Please enter a valid ${fieldName}`;
    }
   */
    const intValue = parseInt(value);
    if (minValue === maxValue) {
      if (intValue < minValue) {
        return `Please enter a minimum value of ${minValue} for ${fieldName}`;
      }
    } else if (intValue < minValue || intValue > maxValue) {
      return `Please enter a ${fieldName} between ${minValue} and ${maxValue}`;
    }

    return true;
  };
  const addOrder = (values) => {
    const reamWeight = calculatedValues.reamWeight;
 const sheets = calculatedValues.sheets;
 values.reamWeight = reamWeight;
 values.noOfSheets = sheets;
     values.unit = finalRange?.machineName
    if (!selectedItem.uniqueId) {
      setLastId(prevId => prevId + 1);
      values.uniqueId = lastId + 1;
       handleEdit("Add", values)
    }else{
      values.uniqueId=selectedItem.uniqueId;
       handleEdit("Edit", values)
    }
   
   
    //  props.saveOrder(values);
    reset();
  };
  return (
    <div className={classes.formcon1}>
      <div style={{ border: "1px solid black", backgroundColor: "#3d3c40", color: "white", borderRadius: ".5rem .5rem 0 0", display: "flex", justifyContent: "center", margin: "0 .5rem", fontSize: "1.4rem" }}>Order Items</div>
      
      <Form >
        <Row style={{  borderRadius: "0 .5rem", paddingTop: "1rem", margin: "0rem .5rem" }}>
          <Col md={4}>
            <Form.Group key="productQuality">
              <Form.Label htmlFor="productQuality">Product Quality</Form.Label>
              <Form.Control
                as="select"
                id="productQuality"
                name="productQuality"
                {...register("productQuality", { required: "Product Quality is Required" })
                }



                className={classes.formBorder}
              >

                {quality.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Form.Control>
              {errors["productQuality"] && (
                <Form.Text className="text-danger">
                  {errors["productQuality"]['message']}
                </Form.Text>
              )}
            </Form.Group>

          </Col>
          <Col md={{ span: 3 }}>
            <Form.Group key="unit">
              <Form.Label htmlFor="unit">Unit</Form.Label>
              <Form.Control
                type="text"
                id="unit"
                name="unit"
                value={finalRange?.machineName}
                disabled
                className={classes.formBorder}
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group key="modeOfPacking">
              <Form.Label htmlFor="modeOfPacking">Mode of Packing</Form.Label>
              <Form.Control
                as="select"
                id="modeOfPacking"
                name="modeOfPacking"
                {...register("modeOfPacking", { required: "Mode of Packing is Required" })}

                className={classes.formBorder}
              >
                <option value="Reel">Reel</option>
                <option value="Sheet">Sheet</option>

              </Form.Control>
              {errors["modeOfPacking"] && (
                <Form.Text className="text-danger">
                  {errors["modeOfPacking"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>


          <Col md={4}>
            <Form.Group key="gsm">
              <Form.Label htmlFor="gsm">GSM</Form.Label>
              <Form.Control
                type="text"
                id="gsm"
                name="gsm"
                {...register("gsm", {
                  ...(finalRange &&
                    typeof finalRange === "object" &&
                    Object.keys(finalRange).length > 0 && {
                    validate: {
                      isValid: (value) => validateField(value, finalRange.gsmMin, finalRange.gsmMax, "gsm"),
                    },
                  }),
                })}
                className={classes.formBorder}
              />
              {errors["gsm"] && (
                <Form.Text className="text-danger">
                  {errors["gsm"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>


          <Col md={4}>
            <Form.Group key="colorShade">
              <Form.Label htmlFor="colorShade">Color Shade</Form.Label>
              <Form.Control
                as="select"  // Change the input type to "select" for dropdown
                id="colorShade"
                name="colorShade"
                {...register("colorShade", { required: "Mode of Packing is Required" })}

                className={classes.formBorder}
              >
                <option value="">Select</option>
                <option value="White">White</option>
                <option value="Golden Yellow">Golden Yellow</option>
                <option value="Yellow">Yellow</option>
                <option value="Pink">Pink</option>
              </Form.Control>
              {errors["colorShade"] && (
                <Form.Text className="text-danger">
                  {errors["colorShade"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group key="sizeA">
              <Form.Label htmlFor="sizeA">Size A</Form.Label>
              <Form.Control
                type="text"
                id="sizeA"
                name="sizeA"
                {...register("sizeA", {
                  ...(finalRange &&
                    typeof finalRange === "object" &&
                    Object.keys(finalRange).length > 0 && {
                    validate: {
                      isValid: (value) => {
                        const minValue = sheetOrReelValue === "Sheet" ? finalRange.sizeaMinSheet : finalRange.sizeaMinReel;
                        const maxValue = sheetOrReelValue === "Sheet" ? finalRange.sizeaMaxSheet : finalRange.sizeaMaxReel;
                        return validateField(value, minValue, maxValue, "Size A");
                      },
                    },
                  }),
                })}


                className={classes.formBorder} />
              {errors["sizeA"] && (
                <Form.Text className="text-danger">
                  {errors["sizeA"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group key="sizeB">
              <Form.Label htmlFor="sizeB">Size B</Form.Label>
              <Form.Control
                type="text"
                id="sizeB"
                name="sizeB"
                {...register("sizeB", {
                  ...(finalRange &&
                    typeof finalRange === "object" &&
                    Object.keys(finalRange).length > 0 && {
                    validate: {
                      isValid: sizeBvalue
                        ? () => true // Skip validation if sizeBvalue is true
                        : (value) => validateField(value, finalRange.sizebMin, finalRange.sizebMax, "Size B"),
                    },
                  }),
                })}
                disabled={sizeBvalue}
                defaultValue={0}
                className={classes.formBorder} />
              {errors["sizeB"] && (
                <Form.Text className="text-danger">
                  {errors["sizeB"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group key="grain">
              <Form.Label htmlFor="grain">Grain</Form.Label>
              <Form.Control
                as="select"
                id="grain"
                name="grain"
                {...register("grain")}
                // disabled={sizeBvalue}
                disabled={true}
                className={classes.formBorder}>

                <option value="">Select</option>
                <option value="Long Grain">Long Grain</option>
                <option value="Short Grain">Short Grain</option>

              </Form.Control>
              {errors["grain"] && (
                <Form.Text className="text-danger">
                  {errors["grain"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group key="quantity">
              <Form.Label htmlFor="quantity">Quantity (KGs)</Form.Label>
              <Form.Control
                type="text"
                id="quantity"
                name="quantity"

                {...register("quantity", {
                  ...(finalRange &&
                    typeof finalRange === "object" &&
                    Object.keys(finalRange).length > 0 && {

                    validate: {
                      isValid: (value) => {
                        const minValue = sheetOrReelValue === "Sheet" ? finalRange.minSheetQty : finalRange.minReelQty;

                        return validateField(value, minValue, minValue, "quntity");
                      },
                    },
                  }),
                })}
                className={classes.formBorder}
              />
              {errors["quantity"] && (
                <Form.Text className="text-danger">
                  {errors["quantity"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group key="crDate">
              <Form.Label htmlFor="crDate">crd </Form.Label>
              <Form.Control
                type="date"
                id="crDate"
                name="crDate"
                {...register("crDate",)}

                className={classes.formBorder} />
              {errors["crDate"] && (
                <Form.Text className="text-danger">
                  {errors["crDate"]['message']}
                </Form.Text>
              )}
            </Form.Group>
          </Col>
          <Col md={{ span: 4 }}>
            <Form.Group key="noOfSheets">
              <Form.Label htmlFor="noOfSheets">Sheets</Form.Label>
              <Form.Control
                type="text"
                id="noOfSheets"
                name="noOfSheets"
                value={calculatedValues.sheets}

                disabled
                className={classes.formBorder}
              />
            </Form.Group>
          </Col>

          <Col md={{ span: 4 }}>
            <Form.Group key="reamWeight">
              <Form.Label htmlFor="reamWeight">Ream Weight</Form.Label>
              <Form.Control
                type="text"
                id="reamWeight"
                name="reamWeight"
                {...register("reamWeight")}
                value={calculatedValues.reamWeight}

                disabled
                className={classes.formBorder}
              />
            </Form.Group>
          </Col>

          <Col md={{ span: 4 }}>
            <Form.Group key="coreID">
              <Form.Label htmlFor="coreID">Core ID (Inches)</Form.Label>
              <Form.Control
                as="select"
                id="coreID"
                name="coreID"
                {...register("coreID")}
                disabled={!sizeBvalue}
                className={classes.formBorder}
              >
                <option value="">Select</option>
                <option value="3">3 inches</option>
                <option value="6">6 inches</option>
                <option value="12">12 inches</option>
              </Form.Control>
            </Form.Group>
          </Col>
          <Col md={{ span: 4 }}>
            <Form.Group key="reamOD">
              <Form.Label htmlFor="reamOD">Ream OD (CM)</Form.Label>
              <Form.Control
                as="select"
                id="reamOD"
                name="reamOD"
                {...register("reamOD")}
                disabled={!sizeBvalue}
                className={classes.formBorder}
              >
                <option value="">Select</option>
                <option value="90">90 cms</option>
                <option value="95">95 cms</option>
                <option value="100">100 cms</option>
                <option value="105">105 cms</option>
                <option value="110">110 cms</option>
                <option value="115">115 cms</option>
                <option value="120">120 cms</option>
                <option value="125">125 cms</option>
                <option value="130">130 cms</option>
              </Form.Control>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group key="specialInstructions">
              <Form.Label htmlFor="specialInstructions">Special Instructions</Form.Label>
              <Form.Control
                as="textarea"
                id="specialInstructions"
                name="specialInstructions"
                {...register("specialInstructions")}

                className={classes.formBorder} />
            </Form.Group>
          </Col>
          <Col md={{ span: 4 }}>
            <Form.Group key="comments">
              <Form.Label htmlFor="comments">Comments</Form.Label>
              <Form.Control
                as="textarea"
                id="comments"
                name="comments"
                {...register("comments")}
                className={classes.formBorder}
              />
            </Form.Group>
          </Col>
          <Col md={{ span: 4 }}>
            <Form.Group key="ccDate">
              <Form.Label htmlFor="ccDate">ccd</Form.Label>
              <Form.Control
                type="date"
                id="ccDate"
                name="ccDate"
                {...register("ccDate", { required: "ccDate is Required" })}

                className={classes.formBorder}
              />
              {errors["ccDate"] && (
                <Form.Text className="text-danger">
                  {errors["ccDate"]["message"]}
                </Form.Text>
              )}
            </Form.Group>
          </Col>


          <Col md={12} className="text-right">
            <div className="d-flex justify-content-end" style={{ padding: "1rem" }}>
              <Button variant="primary" onClick={handleSubmit(addOrder)}>
                Add Details
              </Button>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
}

export default OrderItemsForm;