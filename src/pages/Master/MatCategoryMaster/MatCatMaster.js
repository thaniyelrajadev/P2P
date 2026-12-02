import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import MatCatTable from './MatCatTable';
import NewMatCat from './NewMatCat';
import NewTable from "../../../Components/NewTable/NewTable";









const rowWiseFields = 4;

function MatCatMaster(props) {

  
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
    const loadedMatCat = await post(api + "/materialCategory/materialCategory",{random:Math.random(),"loadTime":Date().toLocaleString()});

    console.log("loadedMatCat",loadedMatCat)
    if (response.ok){
      
      console.log("loadedMatCat",loadedMatCat)
      if(loadedMatCat.length > 0){
        setData(loadedMatCat)}
      
    }
    
        //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();
 
}, []);


const  saveFunction = async (matCat)=>{

  const saveMatCat = await post(api+"/materialCategory/create"  , matCat)
 
 if (response.ok) {
   console.log("matcat ====>",matCat.categoryId)
   if(matCat.categoryId > 0){
    const updatedMatCat = data.map((mat)=> mat.categoryId == matCat.categoryId ? saveMatCat : mat)
    setData(updatedMatCat)
    console.log("if ====>",matCat.categoryId)
     dispatch(modalActions.hideModalHandler())
     AlertHandler("Material Category Updated Successfully","success")
   }else{
    console.log("else ====>",matCat.categoryId)
     setData([...data, saveMatCat])
     dispatch(modalActions.hideModalHandler())
     AlertHandler("Material Category Created Succesfully","success")
   }
 }else{
   dispatch(modalActions.hideModalHandler())
   AlertHandler("Material Category Details Failed To Save","danger")
 } //  setProduct([{ value: "", label: "Select" }])
}

  const actions = ["edit","add"];
  const showFormHandler = (item, action) => () => {
    if (action === "edit") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
            modalLeft: '38%',
            selectedForm: (
              <NewMatCat
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                
                saveFunction = {saveFunction}
               
                selectedItem={{...item}}
                
                
            
              />
            ),
            showModal: true,
          })
        );
      }else if (action === "add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '24%',
            modalLeft: '38%',
            selectedForm: (
              <NewMatCat
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                
                saveFunction = {saveFunction}
               
                selectedItem={{...item}}
                
                
            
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
        title: "Materia Category",
        type: "text",
        name: "categoryName",
        contains: "text",
        inpprops: {
        
        },
      }
    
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
      const orderapi ="/materialCategory/searchCategories";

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
        title="Search Material category"
     
        buttonName="New Material Category"
        onHeaderClick={showFormHandler({}, "add")}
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
<Table cols={MatCatTable(showFormHandler, actions)}
          data={data} 
          striped
          rows={10} /> 
      </SimpleCard> */}


      <NewTable
            cols={MatCatTable(
              showFormHandler,
              actions
              
            )}
            data={data}
            striped
            
            rows={25}
            title="Search Material category"
            showPlusCircle={true}
            handleAddClick={showFormHandler({},"add")}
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

export default MatCatMaster;


