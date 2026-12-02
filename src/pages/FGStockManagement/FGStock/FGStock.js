import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import FGStockTable from './Table/FGStockTable';







const rowWiseFields = 4;

function FGStock(props) {

  const [customer,setCustomer] = useState ([]);
  const [data, setData] = useState ([
    {
      "unit": "PM 1",
      "grade": "Nano Deluxe",
      "gsm": "20240419",
      "reelnumber": "DS001",
      "availablereamcount": "89",
      "balancereamcount":"37",
      "status":"Good",
    },
    {
      "unit": "PM 2",
      "grade": "Nano Super",
      "gsm": "120419",
      "reelnumber": "AB001",
      "availablereamcount": "85",
      "balancereamcount":"85",
      "status":"Stocklot",
    },
    {
      "unit": "PM 3",
      "grade": "Nano Gloss",
      "gsm": "193419",
      "reelnumber": "WS001",
      "availablereamcount": "67",
      "balancereamcount":"27",
      "status":"good",
    },
    {
      "unit": "PM 1",
      "grade": "Nano Deluxe",
      "gsm": "20240419",
      "reelnumber": "DS001",
      "availablereamcount": "89",
      "balancereamcount":"37",
      "status":"Good",
    },
    
    {
      "unit": "PM 3",
      "grade": "Nano Gloss",
      "gsm": "193419",
      "reelnumber": "WS001",
      "availablereamcount": "67",
      "balancereamcount":"27",
      "status":"good",
    },
    {
      "unit": "PM 2",
      "grade": "Nano Super",
      "gsm": "120419",
      "reelnumber": "AB001",
      "availablereamcount": "85",
      "balancereamcount":"85",
      "status":"Stocklot",
    },
]);

 
  const  customerSave = (entry)=>{

    setData([entry])
    AlertHandler("Region Created Succesfully","success")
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


  const actions = ["Add","Edit",'delete'];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    //  if (action === "Add") {
    //     dispatch(
    //       modalActions.showModalHandler({
    //         selectedData: { ...item },
            
    //         selectedForm: (
    //           <ReckIN
    //             onCancel={()=>dispatch(modalActions.hideModalHandler())}
    //             selectedItem={{...item}}
    //             customerSave = {customerSave}
            
    //           />
    //         ),
    //         showModal: true,
    //       })
    //     );
    //   }
     
    //   else if (action === "Edit") {
    //     dispatch(
    //       modalActions.showModalHandler({
    //         selectedData: { ...item },
          
    //         selectedForm: (
    //           <NewCourier
    //             onCancel={()=>dispatch(modalActions.hideModalHandler())}
    //             selectedItem={{...item}}
    //             customerSave={customerSave}
    //           />
    //         ),
    //         showModal: true,
    //       })
    //   );
    //   }
    };
    

  const template = {
    
    fields: [
      {
        title: "Unit",
        type: "select",
        name: "unit",
        contains: "select",
      options:[
        {value: "",label:"select"},
            {value:"PM 1",label:"PM 1"},
            {value:"PM 2",label:"PM 2"},
            {value:"PM 3",label:"PM 3"},
            {value:"PM 4",label:"PM 4"},
            {value:"PM 5",label:"PM 5"},
      ]
       
      },
      {
        title: "Grade",
        type: "select",
      name: "grade",
      contains: "select",
    options:[
      {value: "",label:"select"},
          {value:"Nano Deluxe",label:"Nano Deluxe"},
          {value:"Nano Gloss",label:"Nano Gloss"},
          {value:"Nano Super",label:"Nano Super"},
          {value:"Nano Regular",label:"Nano Regular"},
          {value:"Nano Max Plus",label:"Nano Max Plus"},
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
      {
        title: "Reel Number",
        type: "text",
        name: "reelnumber",
        contains: "text",
        inpprops: {
          minlength: 1,
          maxlength: 1,
        },
      },
      {
        title: "Grade",
        type: "select",
      name: "grade",
      contains: "select",
    options:[
      {value: "",label:"select"},
          {value:"Nano Deluxe",label:"Nano Deluxe"},
          {value:"Nano Gloss",label:"Nano Gloss"},
          {value:"Nano Super",label:"Nano Super"},
          {value:"Nano Regular",label:"Nano Regular"},
          {value:"Nano Max Plus",label:"Nano Max Plus"},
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
  }
  

  function onSubmit(values) {
    console.log(values);
  }
  
  
  return (
    <div className={classes.container} >

        <SearchCard
        title="FG Stock"
     
        buttonName=""
       
        bottonShow={true}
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
<Table cols={FGStockTable(showFormHandler, actions)}
          data={data} 
          striped
          rows={10} /> 
      </SimpleCard>
    </div>
  );
}

export default FGStock;


