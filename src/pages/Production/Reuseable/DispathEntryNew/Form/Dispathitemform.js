import React, { useState, useEffect, useCallback, useRef } from 'react';

import useFetch, { Provider } from "use-http";
import 'bootstrap/dist/css/bootstrap.css';
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import classes from '../../../../Components/Forms/CreateForm.module.css';
import { FcPlus } from 'react-icons/fc';
import api from '../../../../../Api';
import { format, differenceInDays } from 'date-fns';

function Dispathitemform(props) {
const {selectedItem, selectedPODate, handleEdit, selectedUnit, quality, minvalueRange,  selectedCategory,} = props
console.log("ord",selectedItem)
  const { get, post, response, loading, error } = useFetch({ data: [] });
  // const [quality,setQuality]=useState([{ value: "", label: "Select" }]);
  const [gsm,setGsm]=useState([{ value: "", label: "Select" }]);
  const [gsmValue, setGsmValue] = useState("");
  const [gsmError, setGsmError] = useState("");
   const [selectedQuality, setSelectedQuality] = useState("");
   const [lastId, setLastId] = useState(0);
   const [sizeBvalue, setSizeBValue] = useState(true);
   const [defValues, setDefValues] = useState({ ...selectedItem });
   const [selectMin, setSelectMin] = useState([]);
   const [finalRange, setFinalRange] = useState({});
   const [sheetOrReelValue, setSheetOrReelValue] = useState("");
   const [calculatedValues, setCcalulatedValues] = useState({"reamWeight":0,"sheets":0});
   const [prevWatchValues, setPrevWatchValues] = useState([]);
   const [category, setCategory] = useState(selectedCategory);
   const [selMinvalueRange, setSelMinvalueRange] = useState({});
   const [selectedUnitVal, setSelectedUnitVal]= useState("")
  



   let {
     register,
     handleSubmit,
     formState: { errors },
     watch,
     setError,
     clearErrors,
     setValue,
     reset,
     trigger
   } = useForm({
     defaultValues: { ...defValues }, // Pass default values to useForm
   });
   
   // Ensure to pass defaultValues to useForm
   // Also, ensure that props.selectedItem is properly updated when necessary
  
  
  
  
  let watchValues = watch(["productQuality","gsm","sizeA","sizeB","crDate","colorShade", "modeOfPacking"]);
  
    
  useEffect(() => {
    if (selectedUnit === "PM 2" || selectedUnit === "PM 4") {
      setValue("colorShade", "White");
      console.log(selectedUnit,"white")
    }
  }, [selectedUnit]);
  
 /*  useEffect(() => {
   
    setSelectedUnitVal(selectedUnit)
    
      }, [ minvalueRange]);
 useEffect(() => {
console.log("final range selected",finalRange)


  }, [ finalRange]);
   */
  const prevParamOne = useRef(null);
  const prevCrdValue = useRef(null);
  const prevMdPackValue = useRef(null);
  const prevParamThree = useRef(null);
  const prevParamSeven = useRef(null);
  const prevParamTwo = useRef(null);
  const validateFuntion = (param1, param2, param3, param4, param5, param6, param7) => {
    
    if (param1 && param1 !== prevParamOne.current) {
      setSelectedQuality(param1);
      console.log("minvalueRange",minvalueRange) 
      console.log("param1",param1) 
      console.log("selectedUnit",selectedUnit) 
      const selectedUnitData = minvalueRange.find(data => data.machineName === selectedUnit && data.quality === param1);
      console.log("selectedUnitData",selectedUnitData) 
      setFinalRange(selectedUnitData)
      
    }
  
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
   
    if (param7 && param7 !== prevParamSeven.current) {
      if (param7 === "Sheet") {
        reset({
          gsm:"",
          colorShade: "",
          sizeA: 0,
          quantity: "",
          crDate: "",
                   coreID: "",
          reamOD: "",
          specialInstructions: "",
        });
        
    }
      // Reset calculated values
      setCcalulatedValues({"reamWeight":0,"sheets":0});
      console.log("param7",param7)
      setSheetOrReelValue(param7 === "Reel" ? "Reel" : "Sheet");
     {setSizeBValue(param7 === "Sheet" ? false : true)}
   
     if (param7 === "Reel") {
     // setValue("sizeB", 0); // Reset Size B value when switching to Reel
     reset({
      gsm:"",
      colorShade: "",
      sizeA: 0,
      sizeB: 0,
      quantity: "",
      crDate: "",
      noOfSheets: 0,
      reamWeight: 0,
      specialInstructions: "",
    });
    }
      
      prevParamSeven.current = param7;
    }
    
  }

  const calculateReamWeight = async (watchValues, sheetOrReelValue) => {
    try {
      if (sheetOrReelValue === "Sheet") {
        // Reset the form values
       
  
        const sizeA = parseFloat(watchValues[2] ? watchValues[2] : 0);
        const sizeB = parseFloat(watchValues[3] > 0 ? watchValues[3] : 1);
        const gsm = parseFloat(watchValues[1] ? watchValues[1] : 0);
        const noOfSheets = selectedCategory === "Domestic" ? 144 : selectedCategory === "Export" ? 100 : 0;
        const reamWeightCalculation = parseFloat(Math.round((sizeA * sizeB * gsm * noOfSheets) / 10000000 * 10) / 10).toFixed(1);
  
        console.log("weight", watchValues[1], watchValues[2], watchValues[3], reamWeightCalculation);
  
        // Update the state with the calculation result
        setCcalulatedValues((prevState) => ({
          ...prevState,
          reamWeight: reamWeightCalculation,
          sheets: noOfSheets,
        }));
      } else {
        
        // Reset values for non-sheet calculations
        setCcalulatedValues((prevState) => ({
          ...prevState,
          reamWeight: 0,
          sheets: 0,
        }));
      }
    } catch (error) {
      console.error("Error in calculateReamWeight:", error);
      // Handle the error appropriately, e.g., show an error message to the user
    }
  };
  
  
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
      validateFuntion(watchValues[0], watchValues[1], watchValues[2], watchValues[3], watchValues[4],  watchValues[5],  watchValues[6]);
      calculateReamWeight(watchValues,sheetOrReelValue)
      setPrevWatchValues([...watchValues]);
    }
  }
    
 
  useEffect(() => {
    validate(watchValues, { setError, clearErrors });
   
  }, [watchValues, setError, clearErrors]);
 
  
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
    
  if (!values.uniqueId) {
    setLastId(prevId => prevId + 1);
    values.uniqueId = lastId + 1;
  }
  // Calculate reamWeight and sheets based on form values
const reamWeight = calculatedValues.reamWeight;
const sheets = calculatedValues.sheets;

// Add reamWeight and sheets to values object
values.reamWeight = reamWeight;
values.noOfSheets = sheets;
  console.log("add",values)
  handleEdit("Add",values)
//  props.saveOrder(values);
  reset();
  setCcalulatedValues({})
};
return (
  <div className={classes.formcon}>
    <div style={{ border: "1px solid black", backgroundColor: "#3d3c40", color: "white", borderRadius: ".5rem .5rem 0 0", display: "flex", justifyContent: "center", margin: "0 .5rem", fontSize: "1.4rem" }}>MA Entry</div>
    <Form >
      <Row style={{ backgroundColor: "#f2f2f0", borderRadius: "0 .5rem", paddingTop: "1rem", margin: "0rem .5rem" }}>
     
<Col md={3}>
<Form.Group key="unit">
  <Form.Label htmlFor="unit">Unit</Form.Label>
  <Form.Control
    as="select"  // Change the input type to "select" for dropdown
    id="unit"
    name="unit"
    {...register("unit", { required: "Unit is Required" })}

    className={classes.formBorder}
  >
    <option value="">Select</option>
    <option value="PM 1">PM 1</option>
    <option value="PM 2">PM 2</option>
    <option value="PM 3">PM 3</option>
    <option value="PM 4">PM 4</option>
  </Form.Control>
  {errors["unit"] && (
    <Form.Text className="text-danger">
      {errors["unit"]['message']}
    </Form.Text>
  )}
</Form.Group>
</Col>
        


        <Col md={3}>
        <Form.Group key="ordernumber">
            <Form.Label htmlFor="ordernumber">Order Number</Form.Label>
            <Form.Control
type="text"
id="ordernumber"
name="ordernumber"
{...register("ordernumber", {
  ...(finalRange &&
    typeof finalRange === "object" &&
    Object.keys(finalRange).length > 0 && {
  validate: {
    isValid: (value) => validateField(value, finalRange.ordernumberMin, finalRange.ordernumberMax, "ordernumber"),
  },
}),
})}
className={classes.formBorder}
/>
  {errors["ordernumber"] && (
    <Form.Text className="text-danger">
      {errors["ordernumber"]['message']}
    </Form.Text>
  )}
</Form.Group>
</Col>


<Col md={3}>
<Form.Group key="dealername">
  <Form.Label htmlFor="dealername">Dealer name</Form.Label>
  <Form.Control
    as="select"  // Change the input type to "select" for dropdown
    id="dealername"
    name="dealername"
    {...register("dealername", { required: "Dealer Name is Required" })}

    className={classes.formBorder}
  >
    <option value="">Select</option>
    <option value="Sripathi">Sripathi</option>
    <option value="Olo">Olo</option>
    <option value="Meterial">Material</option>

  </Form.Control>
  {errors["dealername"] && (
    <Form.Text className="text-danger">
      {errors["dealername"]['message']}
    </Form.Text>
  )}
</Form.Group>
</Col>

<Col md={3}>
<Form.Group key="productname">
  <Form.Label htmlFor="productname">Product Name</Form.Label>
  <Form.Control
    as="select"  // Change the input type to "select" for dropdown
    id="productname"
    name="productname"
    {...register("productname", { required: "Product Name is Required" })}

    className={classes.formBorder}
  >
    <option value="">Select</option>
    <option value="Praveen">Praveen</option>
    <option value="Raj">Raj</option>
    <option value="Vijay">Vijay</option>

  </Form.Control>
  {errors["productname"] && (
    <Form.Text className="text-danger">
      {errors["productname"]['message']}
    </Form.Text>
  )}
</Form.Group>
</Col>


<Col md={3}>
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


        <Col md={3}>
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

        <Col md={3}>
          <Form.Group key="sizeB">
            <Form.Label htmlFor="sizeB">Size B</Form.Label>
            <Form.Control
              type="text"
              id="sizeB"
              name="sizeB"
             {...register("sizeB", {
              ...(finalRange &&typeof finalRange === "object" &&Object.keys(finalRange).length > 0 && {
                validate: {
                  isValid: (value) => {
                    const minValue = sheetOrReelValue === "Sheet" ? finalRange.sizeaMinSheet : finalRange.sizeaMinReel;
                    const maxValue = sheetOrReelValue === "Sheet" ? finalRange.sizeaMaxSheet : finalRange.sizeaMaxReel;
                    return validateField(value, minValue, maxValue, "Size B");
                  },
                },
              }),
            })}
              className={classes.formBorder} />
            {errors["sizeB"] && (
              <Form.Text className="text-danger">
                {errors["sizeB"]['message']}
              </Form.Text>
            )}
          </Form.Group>
        </Col>



        <Col md={3}>
          <Form.Group key="balancedquantity">
            <Form.Label htmlFor="balancedquantity">Balanced Quantity</Form.Label>
            <Form.Control
              type="text"
              id="balancedquantity"
              name="balancedquantity"
             {...register("balancedquantity", {
              ...(finalRange &&typeof finalRange === "object" &&Object.keys(finalRange).length > 0 && {
                   validate: {
                  isValid: (value) => {
                    const minValue = sheetOrReelValue === "Sheet" ? finalRange.sizeaMinSheet : finalRange.sizeaMinReel;
                    const maxValue = sheetOrReelValue === "Sheet" ? finalRange.sizeaMaxSheet : finalRange.sizeaMaxReel;
                    return validateField(value, minValue, maxValue, "balancedquantity");
                  },
                },
              }),
            })}
              className={classes.formBorder} />
            {errors["balancedquantity"] && (
              <Form.Text className="text-danger">
                {errors["balancedquantity"]['message']}
              </Form.Text>
            )}
          </Form.Group>
        </Col>



        <Col md={3}>
          <Form.Group key="MAquantity">
            <Form.Label htmlFor="MAquantity">MA Quantity</Form.Label>
            <Form.Control
              type="text"
              id="MAquantity"
              name="MAquantity"
             {...register("MAquantity", {
              ...(finalRange && typeof finalRange === "object" && Object.keys(finalRange).length > 0 && {
                  validate: {
                  isValid: (value) => {
                    const minValue = sheetOrReelValue === "Sheet" ? finalRange.sizeaMinSheet : finalRange.sizeaMinReel;
                    const maxValue = sheetOrReelValue === "Sheet" ? finalRange.sizeaMaxSheet : finalRange.sizeaMaxReel;
                    return validateField(value, minValue, maxValue, "MAquantity");
                  },
                },
              }),
            })}
              className={classes.formBorder} />
            {errors["MAquantity"] && (
              <Form.Text className="text-danger">
                {errors["MAquantity"]['message']}
              </Form.Text>
            )}
          </Form.Group>
        </Col>

        
        

        {/* <Col md={3}>
          <Form.Group key="availableFGquantity">
            <Form.Label htmlFor="availableFGquantity">Available FG Quantity</Form.Label>
            <Form.Control
type="text"
id="availableFGquantity"
name="availableFGquantity"

{...register("availableFGquantity", {
...(finalRange &&
    typeof finalRange === "object" &&
    Object.keys(finalRange).length > 0 && {
               
validate: {
  isValid: (value) => {
    const minValue = sheetOrReelValue === "Sheet" ? finalRange.minSheetQty : finalRange.minReelQty;
   
    return validateField(value, minValue, minValue, "availableFGquantity");
  },
},
}),
})}
className={classes.formBorder}
/>
            {errors["availableFGquantity"] && (
              <Form.Text className="text-danger">
                {errors["availableFGquantity"]['message']}
              </Form.Text>
            )}
          </Form.Group>
        </Col>
         
        <Col md={3}>
          <Form.Group key="disDate">
            <Form.Label htmlFor="disDate">Dispath Date </Form.Label>
            <Form.Control
              type="date"
              id="disDate"
              name="disDate"
              {...register("disDate", )}
             
              className={classes.formBorder} />
            {errors["disDate"] && (
              <Form.Text className="text-danger">
                {errors["disDate"]['message']}
              </Form.Text>
            )}
          </Form.Group>
        </Col> */}
        
        
        {/* <Col md={{ span: 3 }}>
<Form.Group key="dispathqty">
  <Form.Label htmlFor="dispathqty">Dispath Qty</Form.Label>
  <Form.Control
    type="text"
    id="dispathqty"
    name="dispathqty"
    value={calculatedValues.sheets} 
     
    disabled
    className={classes.formBorder}
  />
</Form.Group>
</Col> */}

       
     

        
        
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

export default Dispathitemform;