import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import UomTable from './Table/UomTable';
import AddUom from './AddUom';
import NewTable from "../../../Components/NewTable/NewTable";









const rowWiseFields = 4;

function UomMasterSearch(props) {

  
  const [data, setData] = useState ([]);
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
    const initData = await post(api + "/uomMaster/listAll",{random:Math.random(),"loadTime":Date().toLocaleString()});

   
    if (response.ok){
      
      
      if(initData.length > 0){
        setData(initData)}
      
    }
    
        //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();
 
}, []);


const  saveFunction = async (values)=>{

  const savedUom = await post(api+"/uomMaster/create"  , values)
 
 if (response.ok) {



   
   
   if(values.uomId > 0){
     

    setData(data.map((dat) => dat.uomId === values.uomId ? values : dat))
     dispatch(modalActions.hideModalHandler())
     AlertHandler("UOM Updated Successfully","success")
   }else{
     setData([...data, savedUom])
     dispatch(modalActions.hideModalHandler())
     AlertHandler("UOM Created Succesfully","success")
   }
 }else{
   dispatch(modalActions.hideModalHandler())
   AlertHandler("UOM Details Failed To Save","danger")
 } 

}

const actions = ["Add","Edit"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
          modalLeft: '38%',
            selectedForm: (
              <AddUom
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveFunction = {saveFunction}
                              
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
            modalWidth: '24%',
          modalLeft: '38%',
            selectedForm: (
              <AddUom
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveFunction = {saveFunction}
                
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
        title: "UOM",
        type: "text",
        name: "uomName",
        contains: "text",
        inpprops: {
        
        },
      }
    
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
      const orderapi = "/uomMaster/searchUom";

    const returnObject = await post(api + orderapi, values);
    
        if(returnObject.length>0){
      setData(returnObject);
    }else{
      setData([])
    }
  // }

  };
  
  
  return (
    <div className={classes.container} >

        {/* <SearchCard
        title="Search UOM"
        onHeaderClick={showFormHandler({}, "Add")}
        buttonName="Add"
       
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search"
         
          /> </SearchCard>
            
            <SimpleCard md={12}>
<Table cols={UomTable(showFormHandler, actions)}
          data={data} 
          striped
          rows={10} /> 
      </SimpleCard> */}


      <NewTable
            cols={UomTable(
              showFormHandler,
              actions
              
            )}
            data={data}
            
            striped
            
            rows={25}
            title="Search UOM"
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

export default UomMasterSearch;



