import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import CheckOutPalletTable from './CheckOutPalletTable';
  







const rowWiseFields = 4;

function SearchCheckOutPallet(props) {

  
  const [data, setData] = useState ([]);
  const [units, setUnits] = useState([{ value: "", label: "Select" }]);
  const [product, setProduct] = useState([{ value: "", label: "Select" }]);
  const [prevWatchValues, setPrevWatchValues] = useState([]);

const { get, post, cache,response, loading, error } = useFetch({ data: [] });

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
  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedPalTransacton = await post(api + "/palletTransaction/palletTransaction",{random:Math.random(),"loadTime":Date().toLocaleString(),"checkOutSearch":"Yes"});

    
    if (response.ok){
      
    
      if(loadedPalTransacton.length > 0){
        setData(loadedPalTransacton)}
      }
        //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();
 
}, []);

  const actions = ["Cancel","CheckOut",'ChangePallet'];
  const showFormHandler = (item, action) => () => {
    
    };
    

  const template = {
    
    fields: [
      {
        title: "Loading From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },
      {
        title: "Loading To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },
      {
        
        title: "Unit",
        type: "select",
        name: "unitName",
        contains: "select",
        
      options:units
      },
      {
          
        title: "Grade",
        type: "select",
      name: "productId",
      contains: "select",
      
      options:product
    }, 
      {
        
        title: "Type",
        type: "select",
        name: "type",
        contains: "select",
      options:[
        {value: "",label:"select"},
            {value:"Good Stock",label:"Good Stock"},
            {value:"Stocklot",label:"Stocklot"},
          
      ]    
      },
     
      {
        title: "GSM",
        type: "text",
        name: "gsm",
        contains: "text",
        inpprops: {
          minlength: 1,
          maxlength: 1,
        },
      },
      
    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [
     
    ],
  };

  const validateValues = async (unitName) => {

    console.log("unitName",unitName)
        const loadedProduct = await get(api + `/productMaster/listQualityByUnitIdValue/${unitName}`);
    if(response.ok){
      setProduct([{ value: "", label: "Select" },...loadedProduct])
      console.log("unitName",loadedProduct)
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
      validateValues(watchValues[0]);
      setPrevWatchValues([...watchValues]);
    }
  }

  function onSubmit(values) {
    values.checkOutSearch="Yes"
    searchDetails(values);
  }
  const searchDetails = async (values) => {
    if(values.clicked=="Search"){
        const orderapi =  "/palletTransaction/searchPalletTransaction";

    const returnObject = await post(api + orderapi, values);
    
        if(returnObject.length>0){
      setData(returnObject);
    }else{
      setData([])
    }
  }
  
  };
  
  
  return (
    <div className={classes.container} >

        <SearchCard
        title="Search Check Out Pallet"
     
        buttonName=""
       
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          watchFields={["unitName"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search"
          /> </SearchCard>
            
            <SimpleCard md={12}>
<Table cols={CheckOutPalletTable(showFormHandler, actions)}
          data={data} 
          striped
          rows={10} /> 
      </SimpleCard>
    </div>
  );
}

export default SearchCheckOutPallet;


