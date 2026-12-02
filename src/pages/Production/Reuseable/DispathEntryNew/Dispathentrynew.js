import React, { useState, useEffect, useCallback } from 'react';
import classes from '../DispatchSlip/Dispath.module.css';
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, { downloadLink } from '../../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import NavCreateForm from '../../../../Components/Forms/NavCreateForm';

import { Button } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import { format } from 'date-fns';

import {CreateForm,useSelector,useDispatch} from '../../../../Components/CommonImports/CommonImports'
import Dispathform from './Form/Dispathform';






//const rowWiseFields = 4;
//const rowColors = ["#fff"];
function Dispathentrynew(props) {


//const selectedItem = JSON.parse(props.location.state.selectedItem);

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [data,setData] = useState ([]);
    const [defaultValues,setDefaultValues] = useState({purchaseDate:new Date().toISOString().split('T')[0]});
    const [orderItems, setOrderItems] = useState([]);
   const [companyName,setCompanyName]=useState([{ value: "", label: "Select" }]);
   const machineNames = localStorage.getItem('machineName');
   const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
       value: machine,
       label: machine,
   })) : [];
   
   const [unit, setUnit] = useState([{ value: '', label: 'Select' }, ...machineNamesArray]);
     
    const [customerName,setCustomerName]=useState([{ value: "", label: "Select" }]);
  const [consigneName,setConsigneName]=useState([{ value: "", label: "Select" }]);
  const [quality,setQuality]=useState([{ value: "", label: "Select" }]);
   const [commentsVal,  setCommentsVal] = useState({ comments: '', ccDate: '' });
  const [range, setRange] = useState([]);
   const [payTerms,setPayTerms]=useState([{ value: "", label: "Select" }]);
   const [selectedPODate, setSelectedPODate] = useState("");
   const [selectedUnit, setSelectedUnit] = useState("");
   const [prevWatchValues, setPrevWatchValues] = useState([]);
   const [selectedCategory, setSelectedCategory] = useState("");
   const [orderReset, setOrderReset] = useState(false);

   
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
        state.alertProps.showAlert,
        state.alertProps.alertMessage,
        state.alertProps.alertVariant,
    ]);

    const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
        state.modalProps.showModal,
        state.modalProps.selectedForm,
        state.modalProps.selectedData,
        state.modalProps.modalWidth,
        state.modalProps.modalLeft,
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

    const loadInitialCustomers = useCallback(async () => {
      // const { ok } = response // BAD, DO NOT DO THIS
      const initialUnit = await get(api+"/unitmaster/loadOptions");
      const initialCust = await get(api+"/customerMaster/loadCustomerOptions");
      const initialConsignee = await get(api+"/customerMaster/loadDealerAndDirectOptions");
      const initialPaymentTerms = await get(api+"/paymentTerms/loadOptions"); 
      const initialQuality = await get(api+"/productMaster/loadQualityOptions");
      console.log("initquality",initialQuality)
      if (response.ok){
  
       
      // setUnit([...unit,...initialUnit])
       //setCustomerName([...customerName,...initialCust])
       setConsigneName([...consigneName,...initialConsignee])
       setPayTerms([...payTerms,...initialPaymentTerms])
     //  setQuality([...quality,...initialQuality]);
     
  
      }
    }, [get, response]);
    
    useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount


    const loadInitialRanges = useCallback(async (machine) => {
      console.log("machine",machine);
      const initialreg = await post(api+`/productMaster/listByMachineName`,{"machineName":machine});
      console.log("initRangeschecking",initialreg);
      if (response.ok){
        setRange(initialreg)
            }
    }, [post]);


  /*   const payTermsval = (unitName) => {
if(unit)
    } */
    const saveOrder = (values) => {
      console.log("recieved uniwue id",values.uniqueId)
      if (values.id) {
        // Update existing row
        setOrderItems(orderItems.map((ord) => (ord.uniqueId === values.uniqueId ? values : ord)));
      } else {
        // Generate a unique uniqueIdentifier for the new row
        const newRowId = orderItems.length + 1;
        // Add the identifier to the values object
        const newRow = { ...values, id: newRowId };
        
        // Update order items state with new order
        setOrderItems([...orderItems, newRow]);
      }
    };
    
  
    const actions = ["Instruction"];
    const showFormHandler = (item, action) => () => {
      console.log(action);
      // if (action === "Instruction") {
      //   dispatch(
      //     modalActions.showModalHandler({
      //       selectedData: { ...item },
      //       modalWidth: '68%',
      //       modalLeft: '16%',
      //       selectedForm: (
      //         <Instruction
      //           onCancel={()=>dispatch(modalActions.hideModalHandler())}
      //           selectedItem={item}
      //        //   saveDetails = {editDetails}
      //         />
      //       ),
      //       showModal: true,
      //     })
      //   );
      // }   
    }
    const navtemplate = {
        heading:  "New Order",
        fields: [
          
            
        
        ],
      };

    const template = {
        fields: [

        
       
       
        ],
    };
    const loadCust = async (consignee,customer,purchaseDate,unitName) => {
      console.log("consignee",consignee)
      console.log("customer",customer)
      console.log("purchaseDate",purchaseDate)
      console.log("unitName",unitName)
      if (consignee) { 
        const consigneeResponse = await get(api+`/customerMaster/${consignee}`);
        const customerList = await post(api+`/customerMaster/listByDearlerAndDirectId`,{"dealerId":consignee});
        if (consigneeResponse) {
          console.log("consigneeResponse",consigneeResponse)
          setDefaultValues((prev) => ({
            ...prev,
            address2: consigneeResponse.customerAddress,
            gstNumber2: consigneeResponse.customerGst,
          }));
          if (selectedCategory !== consigneeResponse.customerCategory
             && consigneeResponse.customerCategory !== "" && consigneeResponse.customerCategory !== undefined) {
            setSelectedCategory(consigneeResponse.customerCategory);
        }
        }
        if (customerList) {
          console.log("customerList",customerList)
          setCustomerName([{ value: "", label: "Select" },...customerList])
        }

      }
      if (customer) {
        const customerResponse = await get(api+`/customerMaster/${customer}`);
        if (response.ok) {
          console.log("customerResponse",customerResponse)
          setDefaultValues((prev) => ({
            ...prev,
            address1: customerResponse.customerAddress,
            gstNumber1: customerResponse.customerGst,
            orderType: customerResponse.customerCategory
          }));
          if (selectedCategory !== customer && customerResponse.customerCategory !== "" && customerResponse.customerCategory !== undefined) {
            setSelectedCategory(customerResponse.customerCategory);
        }
        }
        else{console.log("Customer Details Fetch Failed")}
      }
    
     if(purchaseDate){
      setSelectedPODate(purchaseDate)
     }
     
      if (unitName) { 
        console.log("unitName",unitName);
        loadInitialRanges(unitName)
        const qualityByUnit = await get(api+`/productMaster/listQualityByUnit/${unitName}`);
        if (qualityByUnit && response.ok) {
       
          setQuality([{ value: "", label: "Select" },...qualityByUnit]);
        }
      }
    };
   
    const roleSave = async (Role) => {
 // Check if orderItems has at least one item
 if (orderItems.length < 1) {
  AlertHandler("Order Items should have at least one item", "danger");
  return;
}
    //  const updatedValues = { ...Role, comments: commentsVal.comments, ccDate:commentsVal.ccDate, orderItems: orderItems };
    const updatedValues = { ...Role, orderItems: orderItems };
   
    setData(updatedValues)
      console.log("updatedval", updatedValues);
      const newRole = await post(api+'/api/orders/create', updatedValues);
      console.log("newRole", newRole);
      if (response.ok) {
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Order Updated Successfully", "success");
        
 // Reset all default values except for purchaseDate
 setDefaultValues({ purchaseDate: defaultValues.purchaseDate });
 // setCommentsVal({ comments: '', ccDate: '' });
 setOrderItems([]);
 setOrderReset(true);
       
      } else {
        AlertHandler("Order Not Updated", "danger");
         // Reset all default values except for purchaseDate
    setDefaultValues({ purchaseDate: defaultValues.purchaseDate });
    // setCommentsVal({ comments: '', ccDate: '' });
    setOrderItems([]);
    setOrderReset(true);
      }
    
    }
    
    /* const comWatchedValues = (values) => {
      // setCommentsVal({ ...commentsVal, comments: values[0], ccDate: values[1] });

      console.log("comments",commentsVal)
    }; */
    
    
   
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
        loadCust(watchValues[0], watchValues[1], watchValues[2], watchValues[3]);
        setSelectedUnit(watchValues[3]);
        setPrevWatchValues([...watchValues]);
      }
    }
    
    /*function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;

       if (watchValues[0] != "" ) {
          
           loadCust(watchValues[0], watchValues[1], watchValues[3]);
          
        }
       else if (watchValues[1] != "" ) {
         
           loadCust(watchValues[0], watchValues[1], watchValues[3]);
       }
          else if (watchValues[2] != "" ) {
         
            setSelectedPODate(watchValues[2]); // Set the selected PO date
          }
          else if (watchValues[3] != "" ) {
            
            setSelectedUnit(watchValues[3]);
            loadCust(watchValues[0], watchValues[1], watchValues[3]); // Set the selected PO date
          }
        


    }
    */
   const handleEdit = (action, rowData)=> {

      if (action === "Delete") {
      setOrderItems(orderItems => (
        orderItems.filter(obj => obj.uniqueId !== rowData.uniqueId)
      ));
      }
      if (action === "Add") {
        setOrderItems([...orderItems, rowData])
        }

        if (action === "Edit") {
          // Update existing row
          setOrderItems(orderItems.map((ord) => (ord.uniqueId === rowData.uniqueId ? rowData : ord)));
        }
    }

    function onSubmit(values) {
      console.log(values);
      const updatedValues = { ...values, company: "Sripathi Paper & Boards Pvt Ltd", orderStatusId: 1 };
      roleSave(updatedValues);
  }
  

    return (
        <div className={classes.bookingMaincontainer} >
       {/*   <SimpleCard 
        >
         <NavCreateForm
      AddbuttonName =""
      onHeaderClick={showFormHandler({}, "Add")}
      bottonShow={true}
            template={navtemplate}
           
          
            onCancel={props.onCancel}
                 buttonName="Search"
       
          ></NavCreateForm> 
     
     </SimpleCard>*/}
     <div className={classes.bookingContainer}>
     <SimpleCard md={12}>
      
     <CreateForm
                      template={template}
                     // rowwise={rowWiseFields}
                      //rowColors={rowColors}
                      watchFields={["dealerDirectCustomer","customer","purchaseDate","unit"]}
                      validate={validate}
                      onSubmit={onSubmit}
                      onCancel={props.onCancel}
                      defaultValues={defaultValues}
                      btButtons={<Dispathform
                        saveOrder={saveOrder}
                        orderItems={orderItems}
                       /*  commentWatchVal = {comWatchedValues} */
                        selectedPODate={selectedPODate}
                        selectedUnit={selectedUnit}
                        handleEdit={handleEdit}
                        quality={quality}
                        range={range}
                        selectedCategory={selectedCategory}
                      /*   onSubmit={orderReset} */
                       
                        />}
                      buttonName="Save"
                      
                  ></CreateForm>
                  {/*
<details  style={{ backgroundColor: 'white' }}>
  <summary>Instructions: ALL FIELDS ARE IMPORTANT AND NEEDS TO BE FILLED IN ORDER TO PROCESS THE ORDER</summary>
  
</details>

                      */}
    </SimpleCard> 
    {/* <SimpleCard><Button onClick={showFormHandler({}, "Instruction")}>Instruction</Button></SimpleCard> */}
    </div>

      </div>
    );
}
export default Dispathentrynew;


