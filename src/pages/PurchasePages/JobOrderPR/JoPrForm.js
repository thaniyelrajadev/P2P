import React, { useState, useEffect, useCallback ,useContext} from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import PurchaseItems from "./JoItems/PurchaseItems";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import AuthContext from '../../../store/auth-context';
import Ctheme from "../../../Components/Ctheme/Ctheme";
import classes from "./JoItems/delivery.module.css";
import { Row,Button,Modal } from 'react-bootstrap'
import Popupcard from "../../../UI/cards/Popupcard";
import PopupSimpleCard from "../../../UI/cards/PopupSimpleCard";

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
  const [defaultValues,setDefaultValues]= useState(props.selectedItem.purchaseRequestId ?  
    props.selectedItem : {requestNo:props.reqNo,requestDate:new Date().toISOString().split('T')[0]}  )
  
  let [prItems, setprItems] = useState(props.selectedItem.materialRequests
    ? props.selectedItem.materialRequests.map(a => {return {...a,keyId:Math.floor(Math.random() * 10000)}}) 
    : []);
    const authCtx = useContext(AuthContext);
    let userId =authCtx.userId;
    console.log(userId);
  const [maxQty,setMaxQty] = useState(props.selectedItem ? props.selectedItem.quantity : 1);
  const addprItemsHandler = (values,action) => {
    if(action==="add"){
      values.keyId =1487;
      setprItems(oldItems=>[values,...oldItems])
      console.log(prItems)
    }else{
      console.log({...values})
      setprItems(prItems.filter(function( obj ) {
             return obj.keyId !== values.keyId;
         }))
    }
  };
  const [departments,setDepartments] = useState([]);
  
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
    //heading: "Job Order Purchase Request Entry",
    fields: [
     {
        title: "Req Date",
        type: "date",
        name: "requestDate",
        contains: "date",
        validationProps: "Internal Part No is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },
     {
        title: 'Purpose',
        type: 'textarea',
        name: 'purpose',
        contains:"textarea",
        inpprops:{
          maxlength:128,
          md:4
        },
         },{
          title: "Depatment",
          type: "select",
          name: "department",
          validationProps: "Please select Department",
          contains: "Select",
          options: departments,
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
               value:"JO",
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

  
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  
    // Firstname validation
    if (watchValues[0] > 0) {
        console.log(watchValues[0]);
        setMaxQty(watchValues[0]);
      }
  }
  return (

    <Popupcard title="Job Order Purchase Request Entry">    
    <CreateForm
      template={template}
      rowwise={rowWiseFields}
      watchFields={["quantity"]}
      validate={validate}
      onSubmit={onSubmit}
      onCancel={props.onCancel}
      buttonName=""
      defaultValues={defaultValues}
      styles={styles}
      btButtons={<><PurchaseItems
        materials={materials}
        data={prItems}
        onPrItemsUpdate={addprItemsHandler}
        maxQty = {maxQty}
        uom={props.uom}
        costCenter={props.costCenter}
      />{prItems.length >0 && <Row className="col-12 d-flex justify-content-end">
      <Button type="submit" name="save" variant="primary" className={classes.btnEx}>
        Submit
      </Button>
      <Button variant="danger" name="clear"  type="button" onClick = {props.onCancel} className={classes.btnEx}>
        Cancel
      </Button>
    </Row>
}</>}
    ></CreateForm>

</Popupcard>
  );
}

export default ServiceRequestForm;


