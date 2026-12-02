import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import NavCreateForm from '../../../Components/Forms/NavCreateForm';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Main.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import { data } from './data';
import UnProcessTable from './Table/UnProcessTable';
import NewUnprocess from './NewUnprocess';
import CreateForm from '../../../Components/Forms/CreateForm';

const rowWiseFields = 4;

function UnProcessed(props) {

  const [data, setData] = useState([])
  const { get, post, response, loading, error } = useFetch({ data: [] });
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


  const  customerSave = async (Customer)=>{
    const newCustomer = await post(api+'/ordNotStarted/create', Customer)
    if (response.ok) {
      if(Customer.rowId){
        setData(data.map((cust) => cust.rowId === Customer.rowId ? Customer : cust))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Updated Successfully","success")
      }else{
        setData([...data, newCustomer])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Customer Details Failed To Save","danger")
    }
  }

  const actions = ["Edit"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '38%',
          modalLeft: '31%',
          selectedForm: (
            <NewUnprocess
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={{...item}}
              customerSave = {customerSave}
              
            />
          ),
          showModal: true,
        })
      );
    }
  };


  const template = {
  //  heading: "Un Process",
    fields: [
      {
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      }, {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      },

    ],
  };

  const loadInitialUnProcess = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialUnProcess = await get(api+"/ordNotStarted/ordNotStarted");
    if (response.ok) setData(initialUnProcess);
    console.log(initialUnProcess)
  }, [get, response]);

  useEffect(() => { loadInitialUnProcess() }, [loadInitialUnProcess]) // componentDidMount


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;




  }

  function onSubmit(values) {
    values.random = Math.random();
    console.log(values);
    searchDetails(values);
  }
  const searchDetails = async (values) => {
    
    const orderapi =  "/orderDetails/searchOrderDetails";
    const returnObject = await post(api + orderapi, values);
        if(returnObject.length>0){
      setData(returnObject);
    }else{
      setData([])
    }
    
   
  };

  return (
    <div className={classes.container}>
     {/*  <SimpleCard
      >
        <NavCreateForm
          AddbuttonName=""
          //  onHeaderClick={showFormHandler({}, "Print")}
          bottonShow={true}
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search"

        ></NavCreateForm>

      </SimpleCard> */}
        <SearchCard
        title="Orders Awaiting Deckle Matching "
        buttonName=""
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search" /> </SearchCard>

      <SimpleCard md={12}>

        <Table cols={UnProcessTable(showFormHandler, actions)}
          data={data} striped
          rows={10} />

      </SimpleCard>
    </div>
  );
}

export default UnProcessed;


