import React, { useState, useEffect, useCallback ,useContext} from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import PurchaseItems from "./ServiceItems/PurchaseItems";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import AuthContext from '../../../store/auth-context';
import Ctheme from "../../../Components/Ctheme/Ctheme";
import classes from "./ServiceItems/delivery.module.css";
import { Row,Button,Modal, Col } from 'react-bootstrap'
import Popupcard from "../../../UI/cards/Popupcard";

const styles = {
  upper: {
    
    padding: "0", // Add the padding property here
  },
  upperRow: {
    margin: '.5rem .5rem 0 .5rem',
    padding: '0 1rem 0 1rem',
    backgroundColor: Ctheme.colors.dg,
    borderRadius:'1rem'
  },uppertitle: {
    borderBottomLeftRadius: '0',
    borderBottomRightRadius: '0',
    backgroundColor:Ctheme.colors.ttle,
  },
};
const rowWiseFields = 3;

function ServiceRequestForm(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const today = new Date();
  const [isSaving, setIsSaving] = useState(false);
  const [selectedBudgetId, setSelectedBudgetId]=useState(0)
  const [department,setDepartment] = useState(1);
  const[totalBudget,setTotalBudget] = useState("")
  const[pipeAmount, setPipeAmount]=useState("")
  const [unitName, setUnitName]=useState("")
  const [costCenterMixed,setCostCenterMixed] = useState(false);
  const [budgetOptions,setBudgetOptions] = useState(props?.budgetOptions || [{ value: "", label: "Select" }])
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [indentDate, setIndentDate] = useState(
    `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`
  );
  const [defaultValues,setDefaultValues]= useState(props.selectedItem.purchaseRequestId ?  
    {...props.selectedItem,requestDate:new Date().toISOString().split('T')[0],latestApprovalDate:new Date().toISOString().split('T')[0]} : {requestNo:props.reqNo,requestDate:new Date().toISOString().split('T')[0], latestApprovalDate:new Date().toISOString().split('T')[0]}  )
  
    // let [prItems, setprItems] = useState(props.selectedItem.purchaseRequestId ? 
    //   props.selectedItem.materialRequests.map(a => {return {...a,keyId:Math.floor(Math.random() * 10000),totalCost:Number(a.unitPrice)*Number(a.reqQty)}}) 
    //   : []
    //   );

    let [prItems, setprItems] = useState(
      props.selectedItem.purchaseRequestId
        ? props.selectedItem.materialRequests.map((a, index) => ({
            ...a,
            keyId: index + 1, // auto-increment starting from 1
            totalCost: Number(a.unitPrice) * Number(a.reqQty),
          }))
        : []
    );

    const [unitOptions, setUnitOptions] = useState([{ value: "", label: "Select" }]);
      const [displayUnitOptions, setDisplayUnitOptions] = useState(props.units || [{ value: "", label: "Select" }]);
      const [unitList, setUnitList] = useState(props.unitList)
      const [keyCounter, setKeyCounter] = useState(1);
    const [isAvailable, setIsAvailable]=useState(false)
    
    const [totalIndentAmount, setIndentTotalAmount]=useState(0)
    const authCtx = useContext(AuthContext);
    let userId =authCtx.userId;
    console.log(userId);
    const [totalValue,setTotalValue] = useState(props.selectedItem.storesRequestId ? 
      props.selectedItem.storesRequestItems.reduce((acc,reqItem)=>acc+Number(reqItem.totalCost) ,0)
      : 0)
  const [maxQty,setMaxQty] = useState(props.selectedItem ? props.selectedItem.quantity : 1);
  const [isRowEditing, setIsRowEditing] = useState(false);
  const addprItemsHandler = async (values,action) => {
    if(action==="add"){
      values.materialId =1487;
      const allValues = [values,...prItems]
     /*  const checkMixedCapexId = !allValues.every(
        (val) => val.costCenterDetails?.costId === allValues[0]?.costCenterDetails?.costId
      ); */
      const checkMixedCapexId = allValues.every(
        (val) => val.costCenterDetails?.costId === allValues[0]?.costCenterDetails?.costId
      ) && (allValues[0]?.costCenterDetails?.costName == "Non Capex" && department == "Capital Expenditure");
      // capex != capex 
      setCostCenterMixed(checkMixedCapexId)

      const maxId = prItems.length > 0 ? Math.max(...prItems.map(item => item.keyId)) : 0;

      const newItem = {
        ...values,
        keyId: maxId + 1,
      };
      // setprItems(oldItems=>[...oldItems,values])  
      const isAvailableBudet = await isAvailableBudget([...prItems, newItem])
      setIsAvailable(isAvailableBudet)
      setprItems(prevItems => [...prevItems, newItem]);
      setKeyCounter(prev => prev + 1);
      
      // setprItems(oldItems=>[values,...oldItems])
     setTotalValue(Number(prItems.reduce((acc, obj) => acc + Number(obj.totalCost), 0) + Number(values.totalCost)).toFixed(2));
      console.log(prItems)
    }else if(action==="update"){
      const updatedItem = prItems.map(item=> item.keyId === values.keyId ? values : item)
 

      // setprItems(updatedItem)

      const isAvailableBudet = await isAvailableBudget(updatedItem)
      setIsAvailable(isAvailableBudet)

      setprItems((prItems) =>
      prItems.map((prItem) =>
             prItem.keyId === values.keyId ? values : prItem
           )
         );

      setTotalValue(Number(prItems.reduce((acc, obj) => acc + Number(obj.totalCost), 0)).toFixed(2));
      // setStringTotal(totalValue.toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,}))  
     
    }else if(action==="deleted"){
      const newPrs= prItems.filter(function( obj ) {
        return obj.keyId !== values.keyId;
    }) 

    const isAvailableBudet = await isAvailableBudget(newPrs)
      setIsAvailable(isAvailableBudet)
      
      setprItems([...newPrs])
         setTotalValue(Number(newPrs.reduce((acc, obj) => acc + Number(obj.totalCost), 0)).toFixed(2));
    
    }
  };

  const isAvailableBudget =async(updatedItem)=> {
    
    // const updatedItem = [...prItems,newrow]

    const grandTotal = updatedItem.reduce((sum, item) => {
     
      if (item.unitPrice == null) return sum;
  
      return sum + Number(item.reqQty) * Number(item.unitPrice);
    }, 0);
   
    setIndentTotalAmount(grandTotal)
  
    return totalBudget >= grandTotal;
  }
  const [departments,setDepartments] = useState([]);
  const idsArray = localStorage.departmentIds.split(',');
  const namesArray = localStorage.departments.split(',');

  
  const [materials, setMaterials] = useState([{ value: "", label: "Select" }]);

  const loadInitialOptions1 = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedmaterials = await get(api + "/material/loadOptions");
    const loadedcusts = await post(api+"/department/loadSpecificDepartments", {"departmentIds":localStorage.departments.split(",")});
   
    setMaterials([...materials, ...loadedmaterials]);
    setDepartments([...loadedcusts])
    
    // console.log({...props.selectedItem})
  }, [get, response]);

  useEffect(() => {
    loadInitialOptions1();
  }, []); // componentDidMount

  function onSubmit(values) {
    values.materialRequests = prItems;
    //values.userId = userId;
    console.log(values);
    props.saveFunction(values);
    //props.saveFunction(values);
  }

  const template = {
    // heading: "Service Purchase Request Entry",
    fields: [
     /*  {
        title: "Req Date",
        type: "date",
        name: "requestDate",
        contains: "date",
        validationProps: "Internal Part No is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      }, */
      {
        title: 'Req Date',
        type: "disabled",
        name: 'requestDate',
        contains:"text",
        value : indentDate
        
         },
      {
        title: 'Common Note',
        type: 'textarea',
        name: 'purpose',
        contains:"textarea",
        inpprops:{
          maxlength:128,
          md:4
        },
         },{
          title: "Department",
          type: "select",
          name: "department",
          validationProps: "Please select Department",
          contains: "Select",
          options: props.department,
          inpprops :{ 
            isAvailable : costCenterMixed,
            errorMsg: "Please Select Valid Department"
          }
        
        },{
          title: "Unit",
          type: "select",
          name: "unit",
          validationProps: "Please select Unit",
          contains: "Select",
          // options: props.units,
          options: displayUnitOptions,
        },
        /*  ...(((props?.selectedItem?.status == "Requested")&&
        !(Number(props?.selectedItem?.budgetId) || 0) > 0) ?  [] : [ 
          {
          title: "Budget Name",
          type: "select",
          name: "budgetId",
          validationProps: "Please select Budget Name",
          contains: "Select",
          options: budgetOptions,
        },]), */
        {
          title: "Budget Name",
          type: "select",
          name: "budgetId",
          validationProps: "Please select Budget Name",
          contains: "Select",
          options: budgetOptions,
        }, {
          title: "Priority",
          type: "select",
          name: "priority",
          validationProps: "Please select",
          contains: "Select",
          options: [{value:"",label:"Select"},
          {value:"Low",label:"Low"},
          {value:"Medium",label:"Medium"},
          {value:"High",label:"High"},
          {value:"Emergency",label:"Emergency"}]
                  
          
        },{
          title: 'Total Value',
          type: "disabled",
          name: 'stringTotal',
          contains:"text",
          value : Number(totalValue).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,}),
          inpprops:{
            maxlength:128,
            md:4
          },
           },
           /* ...(((props?.selectedItem?.status == "Requested")&&
           !(Number(props?.selectedItem?.budgetId) || 0) > 0) ?  [] : [ ]),   */
           
           {
            title: 'Avail Budget - Pipeline Amt',
            type: "disabled",
            name: 'totalBudget',
            contains:"text",
            value : Number(totalBudget).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,}),
            inpprops:{
              maxlength:128,
              md:4
            },
             },{
              title: 'pipeLine Amount',
              type: "disabled",
              name: 'totalPipeBudget',
              contains:"text",
              value : Number(pipeAmount).toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,}),
              inpprops:{
                maxlength:128,
                md:4
              },
               },{
            type: "hidden",
            name: 'totalValue',
            contains:"hidden",
            value:totalValue
            
             },
         {
          type: "hidden",
          name: 'status',
          contains:"hidden",
          value:"Requested"
          
           },
           {
           type: "hidden",
            name: 'userId', 
            contains:"hidden",
            value:userId,
             },{
              type: "hidden",
               name: 'requestType',
               contains:"hidden",
               value:"Service",
                },{
                  type: "hidden",
                  name: "requestNo",
                  contains: "hidden",
                  value:defaultValues.requestNo,
                  inpprops: {
                    
                  },
                },
      
    ],
  };
 /* 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  
    // Firstname validation
    if (watchValues[0] > 0) {
        console.log(watchValues[0]);
        setMaxQty(watchValues[0]);
      }
  } */


  const loadInitOptions = async (department, unit) => {
    // console.log("department ==>", department)
    if(department && unit){
    const loadCat =await post(api + "/budgetDepartmentMapping/loadOptions",{departmentId:department,unit:unit,random:Math.random()})
    if(response.ok){
      setBudgetOptions([{ value: "", label: "Select" },...loadCat])
  } }
  }

  const loadBudget = async (department, unit, budgetId) => {
    setSelectedBudgetId(budgetId)
    if (unit !== unitName) {
      setUnitName(unit);
      setTotalBudget(0);
      setPipeAmount(0)
    }
  
    if (!department || !unit || !budgetId) return;
  
    const loadedBudget = await post(api + "/budgetAmount/findBudget", {
      department: department,
      unit: unit, 
      budgetId: budgetId,
      random: Math.random()
    });
  
    console.log("balance ==>", loadedBudget);
  
    if (loadedBudget) {
      const balance = parseFloat(loadedBudget.balanceAmount || 0);
      const pipeTotal = parseFloat(loadedBudget.totalPipeItemAmount || 0);
      console.log("balance =>", balance);
      const availBalance = balance - pipeTotal;

     /*  if (
        props?.selectedItem?.purchaseRequestId &&
        props?.selectedItem?.materialRequests?.length > 0 && props?.selectedItem?.budgetId == budgetId
      )  */
      if (
        props?.selectedItem?.purchaseRequestId &&
        props?.selectedItem?.materialRequests?.length > 0
      ) {
        const initialItems = props.selectedItem.materialRequests.map((a, index) => ({
          ...a,
          keyId: index + 1,
          totalCost: Number(a.unitPrice) * Number(a.reqQty),
        }));
  
        console.log("initialItems ==>", initialItems)
        const grandTotal = initialItems.reduce((sum, item) => {
       
          if (item.unitPrice == null) return sum;
      
          return sum + Number(item.reqQty) * Number(item.unitPrice);
        }, 0);

        // const updatedBudget = availBalance + grandTotal
        // const updatedPipeAmt = pipeTotal - grandTotal

        const updatedBudget = props?.selectedItem?.budgetId
  ? availBalance + grandTotal
  : availBalance;

const updatedPipeAmt = props?.selectedItem?.budgetId
  ? pipeTotal - grandTotal
  : pipeTotal;
  
        setTotalBudget(updatedBudget);
    setPipeAmount(updatedPipeAmt);

    const isBudgetAvail = balance >= grandTotal;

      setIsAvailable(isBudgetAvail)
    }else{
      setTotalBudget(availBalance); // Or balance + carryForward if needed
      setPipeAmount(pipeTotal)

      if(Number(totalIndentAmount) > 0){
        const isBudgetAvail = balance >= totalIndentAmount;

        setIsAvailable(isBudgetAvail)
      }
    }
  }
  };

  const validateValues = async (department, budgetId, unit) => {
   if(department && unit){
      loadInitOptions(department, unit)
      const selectedDepartment = props.department.find(dep => dep.value == department)?.label === "Capital Expenditure"
    ? "Capital Expenditure"
    : "Non Capex Department";

    const isError =
    prItems.length > 0 &&
    (
      (selectedDepartment === "Capital Expenditure" && prItems[0].costCenter != "2") ||
      (selectedDepartment === "Non Capex Department" && prItems[0].costCenter != "1")
    );
  

     setCostCenterMixed(isError)
     
      console.log("capital id ====>",selectedDepartment)
      setDepartment(selectedDepartment)


    }

    if(unit){
      setUnitName(unit)
    }
    if(budgetId){
      loadBudget(department, unit, budgetId)
    }
   
    if(department){
      
      const selectedDepartLabel = props.department.find(dep => dep.value === department)?.label;

      // Check if it's Capital Expenditure or Non-Capex
      const isCapital = selectedDepartLabel === "Capital Expenditure";
      console.log("isCapital", isCapital)
     
      const capitalUnits = isCapital
        ? unitList.filter(unit => unit.isCapitalUnit == "yes")
        : unitList;
       
      // Extract only the unit names for filtering
      const allowedUnitNames = capitalUnits.map(unit => unit.unitName);
      
      // Now filter props.units (which are {value, label} for dropdown)
      const filteredUnits = props.units.filter(unitOpt =>
        allowedUnitNames.includes(unitOpt.label)
      );
      
    
      // Update display options
      setDisplayUnitOptions(filteredUnits.length > 0 ? [{ value: "", label: "Select" },...filteredUnits] : [{ value: "", label: "Select" }]);
      }
      }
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
          validateValues(watchValues[0],watchValues[1],watchValues[2]);
          setPrevWatchValues([...watchValues]);
        }
      }
  return (
    <Popupcard
    title="Service Purchase Request Entry" 

>
    <CreateForm
      template={template}
      rowwise={rowWiseFields}
      validate={validate}
      onSubmit={onSubmit}
      onCancel={props.onCancel}
      buttonName=""
      defaultValues={defaultValues}
      styles={styles}
      watchFields={["department","budgetId","unit"]}
      btButtons={<><PurchaseItems
        materials={materials}
        data={prItems}
        onPrItemsUpdate={addprItemsHandler}
        maxQty = {maxQty}
        uom={props.uom}
        costCenter={props.costCenter}
        department={department}
        setIsRowEditing={setIsRowEditing}
      />{/* {(prItems.length > 0 && (props?.selectedItem?.purchaseRequestId || Number(totalBudget) > 0) && isAvailable) && */}   
      <Row className="col-12 d-flex justify-content-between">
  
  {/* LEFT SIDE WARNING TEXT */}
  <Col>
    {isRowEditing && (
      <small className="text-danger fs-6 fw-semibold">
  Finish editing item before submitting
</small>

    )}
  </Col>

  {/* RIGHT SIDE ALWAYS BUTTONS */}
  <Col className="d-flex justify-content-end">
       {(
        prItems.length > 0 &&
        (props?.selectedItem?.purchaseRequestId || Number(totalBudget) > 0) &&
        (
         ( Number(props?.selectedItem?.budgetId) || selectedBudgetId || 0) > 0
            ? isAvailable
            : true
        )
      ) && (  <> 
      <Button type="submit" name="save" variant="primary" className={classes.btnEx} disabled={isRowEditing}>
        Submit
      </Button>
      {/* {!props.selectedItem.status === "Requested" && ( */}
      <Button type="submit" name="isDraft" variant="primary"  className={classes.btnEx} disabled={isSaving || isRowEditing}>
      {isSaving ? 'Saving...' : 'Draft PR'}
      </Button>
      {/* )}  */}
      <Button variant="danger" name="clear"  type="button" onClick = {props.onCancel} className={classes.btnEx}>
        Cancel
      </Button>
    
    </> )
}
</Col>
    </Row></>}
    ></CreateForm>
     </Popupcard>
  );
}

export default ServiceRequestForm;


