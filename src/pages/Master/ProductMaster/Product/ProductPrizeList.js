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
import { Col, Row } from "react-bootstrap";
import PrizelistTable from './Table/PrizelistTable';


const rowWiseFields = 2;

function ProductPrizeList(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data,setData] =useState ([  {
    productCode: 'ABC123',
    quality: 'Nano Deluxe',
    gsm: 250,
    gstPer: 18,
    segment: '12345'
  },
  {
    productCode: 'XYZ456',
    quality: 'Nano Super',
    gsm: 300,
    gstPer: 12,
    segment: '67890'
  }])
  const [customers, setCustomers] = useState([]);
  


  const loadInitialCustomers = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialCusts = await get(api+"/customer/customers");
    if (response.ok) setCustomers(initialCusts);
    console.log(initialCusts)
  }, [get, response]);

  useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount

  const  customerSave = async (Customer)=>{
    const newCustomer = await post(api+'/customer/create', Customer)
    if (response.ok) {
      if(Customer.customerId){
        setCustomers(customers.map((cust) => cust.customerId === Customer.customerId ? Customer : cust))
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


  const actions = ["Add","region"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    
    
    };
    

  const template = {
    heading: "Product Search",
    fields: [
    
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
      <SimpleCard
      >
        <NavCreateForm
          AddbuttonName="Export Excel"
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

      </SimpleCard>
      <SimpleCard md={12}>
   
<Table cols={PrizelistTable(showFormHandler, actions)}
          data={data} striped
          rows={10} /> 
      </SimpleCard>
    </div>
  );
}

export default ProductPrizeList;


