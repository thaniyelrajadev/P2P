import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import StoreSearchTable from './Table/StoreSearchTable';
import AddStore from './Table/AddStore';
import NewTable from "../../../Components/NewTable/NewTable";









const rowWiseFields = 4;

function StoreSearch(props) {

  
  const [data, setData] = useState ([
    {
      "unit": "PM 1",
      "status": "Active",
      "storeName": "Central Warehouse",
      "storeType": "Distribution Center"
    },
    {
      "unit": "PM 2",
      "status": "Inactive",
      "storeName": "North Branch Store",
      "storeType": "Retail"
    },
    {
      "unit": "PM 3",
      "status": "Active",
      "storeName": "East Zone Depot",
      "storeType": "Warehouse"
    },
    {
      "unit": "PM 4",
      "status": "Inactive",
      "storeName": "South Supply Hub",
      "storeType": "Distribution Center"
    },
    {
      "unit": "PM 5",
      "status": "Active",
      "storeName": "West Regional Store",
      "storeType": "Retail"
    }
  ]
  );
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
    const loadedPalTransacton = await post(api + "/palletTransaction/palletTransaction",{random:Math.random(),"loadTime":Date().toLocaleString()});

   
    if (response.ok){
      
     /*  
      if(loadedPalTransacton.length > 0){
        setData(loadedPalTransacton)} */
      
    }
    
        //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();
 
}, []);


const  saveFunction = async (pallet)=>{

  const newTransac = await post(api+"/palletTransaction/edit"  , pallet)
 
 if (response.ok) {



   
   
   if(pallet.transactionId > 0){
     
// setData(updatedPallet);

    //
 
     dispatch(modalActions.hideModalHandler())
     AlertHandler("Pallet Transaction Updated Successfully","success")
   }else{
   //  setData([...data, newTransaction])
     dispatch(modalActions.hideModalHandler())
     AlertHandler("Pallet Transaction Created Succesfully","success")
   }
 }else{
   dispatch(modalActions.hideModalHandler())
   AlertHandler("Pallet Transaction Details Failed To Save","danger")
 } 
//  setProduct([{ value: "", label: "Select" }])
}

  const actions = ["AddStore"];
  const showFormHandler = (item, action) => () => {
    if (action === "AddStore") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            // modalWidth: '84%',
            // modalLeft: '11%',
                     selectedForm: (
              <AddStore
              selectedItem= {item }
              />
            ),
            showModal: true,
          })
        );
      }
    };
    

  const template = {
    
    fields: [
        {
            title: 'Unit',
            type: 'select',
            name: 'unit',
            contains: 'Select',
            options: [
                { value: '', label: 'Select' },
              { value: 'PM 1', label: 'PM 1' },
              { value: 'PM 2', label: 'PM 2' },
              
            ]
          },
      {
        title: "Store Name",
        type: "text",
        name: "store Name",
        contains: "text",
        inpprops: {
        
        },
      }, {
        title: 'Status',
        type: 'select',
        name: 'status',
        contains: 'Select',
        options: [
            { value: '', label: 'Select' },
          { value: 'Active', label: 'Active' },
          { value: 'In Active', label: 'In Active' },
          
        ]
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

    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
      )
    ) {
    //  validateValues(watchValues[0],watchValues[1]);
      setPrevWatchValues([...watchValues]);
    }
  }

  function onSubmit(values) {
console.log(values)
   
    searchDetails(values);
  }
  const searchDetails = async (values) => {
    // if(values.clicked=="Search"){
      const orderapi = parseFloat(values.palTrStatusId) === 0 ? "/palletTransaction/searchCheckOutTransaction" : "/palletTransaction/searchPalletTransaction";

    const returnObject = await post(api + orderapi, values);
    
        if(returnObject.length>0){
  //    setData(returnObject);
    }else{
   //   setData([])
    }
  // }

  };
  
  
  return (
    <div className={classes.container} >

        {/* <SearchCard
        title="Search Store"
     
        buttonName="Add"
        onHeaderClick={showFormHandler({}, "AddStore")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
         // watchFields={["palTrStatusId","unitName"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search"
         
          /> </SearchCard>
            
            <SimpleCard md={12}>
<Table cols={StoreSearchTable(showFormHandler, actions)}
          data={data} 
          striped
          rows={10} /> 
      </SimpleCard> */}


      <NewTable
            cols={StoreSearchTable(
              showFormHandler,
              actions
              
            )}
            data={data}
            
            striped
            
            rows={25}
            title="Search Store"
            showPlusCircle={true}
            handleAddClick={showFormHandler({},"AddStore")}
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

export default StoreSearch;


