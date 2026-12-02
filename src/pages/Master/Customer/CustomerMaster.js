import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import NavCreateForm from '../../../Components/Forms/NavCreateForm';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import CustomerTable from './Table/CustomerTable';
import { Col, Row } from "react-bootstrap";
import NewCustomer from './NewCustomer';
import CreateForm from '../../../Components/Forms/CreateForm';
import OtpEmail from '../UserMaster/OtpEmail';
import OTPVerification from './OTPVerification';
import CustomerLogin from './CustomerLogin';
import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 4;

function CustomerMaster(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
 
  const [customers, setCustomers] = useState([]);
  
  const [country,setCountry]=useState([{ value: "", label: "Select" }]);
  const [region,setRegion]=useState([{ value: "", label: "Select" }]);
  const [segment,setSegment]=useState([{ value: "", label: "Select" }]);
  const [payTerms,setPayTerms]=useState([{ value: "", label: "Select" }]);
  const [consigneName,setConsigneName]=useState([{ value: "", label: "Select" }]);

  const loadInitialCustomers = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialCusts = await get(api+"/customerMaster/customerMaster");
    const initialDealer = await get(api+"/customerMaster/loadDealerOptions");
    const initialCountry = await get(api+"/country/loadOptions");
    const initialRegion = await get(api+"/regionMaster/loadOptions");
    const initialSegment = await get(api+"/customerSegment/loadOptions");
    const initialPaymentTerms = await get(api+"/patmentTerms/loadOptions");
    console.log("initialSegment",initialSegment)

    if (initialCountry){
      setCountry([...country,...initialCountry])
    }

    if (initialRegion){
      setRegion([...region,...initialRegion])
    }

    if (initialSegment){
      setSegment([...segment,...initialSegment])
     
    }

    if (initialPaymentTerms){
    
      setPayTerms([...payTerms,...initialPaymentTerms])
    }
    if (response.ok){

     setCustomers(initialCusts);
     setConsigneName([...consigneName,...initialDealer])
   
     
    
    console.log(initialCusts)

    }
  }, [get, response]);

  useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount

  const  customerCreate = async (Customer)=>{
    const customerData = Number(Customer.id) > 0 ? Customer : { ...Customer, active: true,custStatus:"Created" };

    console.log("receivedcust",customerData)
    const newCustomer = await post(api+'/customerMaster/create', customerData)
    console.log("newCustomer",newCustomer)
    if (response.ok) {
      if(customerData.id){
        setCustomers(customers.map((cust) => cust.id === customerData.id ? customerData : cust))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Updated Successfully","success")
      }else{
        setCustomers([...customers, newCustomer])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Customer Details Failed To Save","danger")
    }
  }

  const  customerSave = async (Customer)=>{
    const customerData = Number(Customer.id) > 0 ? Customer : { ...Customer, active: true };

    console.log("receivedcust",customerData)
    const newCustomer = await post(api+'/customerMaster/create', customerData)
    console.log("newCustomer",newCustomer)
    if (response.ok) {
      if(customerData.id){
        setCustomers(customers.map((cust) => cust.id === customerData.id ? customerData : cust))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Updated Successfully","success")
      }else{
        setCustomers([...customers, newCustomer])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Customer Details Failed To Save","danger")
    }
  }

  const  customerSaveEdit = async (Customer)=>{
    const customerData = Number(Customer.id) > 0 ? Customer : { ...Customer, active: true };

    console.log("receivedcust",customerData)
    const newCustomer = await post(api+'/customerMaster/customerSaveEdit', customerData)
    console.log("newCustomer",newCustomer)
    if (response.ok) {
      if(customerData.id){
        setCustomers(customers.map((cust) => cust.id === customerData.id ? customerData : cust))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Updated Successfully","success")
      }else{
        setCustomers([...customers, newCustomer])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Customer Details Failed To Save","danger")
    }
  }

  const  customerOtpSave = async (Customer)=>{
    
    const newCustomer = await post(api+'/customerMaster/verify-otp', {...Customer,custStatus:"Email Verified"})
    
    if (response.ok) {
      setCustomers(customers.map((cust) => cust.id === Customer.id ? {...Customer,custStatus:"Email Verified"} : cust))
      dispatch(modalActions.hideModalHandler())
        AlertHandler("OTP Verified Successfully","success")
        
    
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("The OTP you entered is incorrect.", "danger");

    }
  }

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


  const actions = ["Add","Edit", "ResentOTP", "OTPVerification"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '48%',
          modalLeft: '26%',
            selectedForm: (
              <NewCustomer
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave = {customerCreate}
                country = {country}
                consigneName = {consigneName}
              region = {region}
              segment = {segment}
              payTerms = {payTerms}
              
              />
            ),
            showModal: true,
          })
        );
      }
     else if (action === "Edit") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '48%',
          modalLeft: '26%',
            selectedForm: (
              <NewCustomer
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave = {customerSaveEdit}
                country = {country}
                consigneName = {consigneName}
              region = {region}
              segment = {segment}
              payTerms = {payTerms}
              selctType={item.customerType}
              />
            ),
            showModal: true,
          })
        );
      }else if (action === "ResentOTP") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
          modalLeft: '38%',
            selectedForm: (
              <OtpEmail
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave = {customerSave}
                country = {country}
                consigneName = {consigneName}
              region = {region}
              segment = {segment}
              payTerms = {payTerms}
              selctType={item.customerType}
              />
            ),
            showModal: true,
          })
        );
      }else if (action === "OTPVerification") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
          modalLeft: '38%',
            selectedForm: (
              <OTPVerification
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave = {customerOtpSave}
                country = {country}
                consigneName = {consigneName}
              region = {region}
              segment = {segment}
              payTerms = {payTerms}
              selctType={item.customerType}
              />
            ),
            showModal: true,
          })
        );
      }else if (action === "login") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <CustomerLogin
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                
              />
            ),
            showModal: true,
          })
        );
      }
    };
    

  const template = {
   // heading: "Customer Search",
    fields: [
      {   
        
        
        title: "Customer Name",
        type: "text",
        name: "unitSqft",
        contains: "text",
        inpprops: {},
    },
    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [
     
    ],
  };
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
   


  }

  function onSubmit(values) {
    console.log(values);
    

  }
  
  
  return (
    <div className={classes.container} >
    {/*   <SimpleCard
      >
        <NavCreateForm
          AddbuttonName="Add"
            onHeaderClick={showFormHandler({}, "Add")}
          bottonShow={showModal}
          template={template}
          rowwise={rowWiseFields}
          //watchFields={["region"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Submit"

        ></NavCreateForm>

      </SimpleCard> */}
        {/* <SearchCard
        title="Customer Search"
        buttonName="Add"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search" /> </SearchCard>

      <SimpleCard md={12}>
   
<Table cols={CustomerTable(showFormHandler, actions)}
          data={customers} striped
          rows={10} /> 
      </SimpleCard> */}

      <NewTable
            cols={CustomerTable(
              showFormHandler,
              actions
              
            )}
            data={customers}
            striped
            
            rows={25}
            title="Customer Search"
            showPlusCircle={true}
            handleAddClick={showFormHandler({},"Add")}
            template={template}           
            rowwise={rowWiseFields}       
            validate={validate}           
            onSubmit={onSubmit}           
            onCancel={props.onCancel}     
            buttonName="Search"
          />
    </div>
  );
}

export default CustomerMaster;


