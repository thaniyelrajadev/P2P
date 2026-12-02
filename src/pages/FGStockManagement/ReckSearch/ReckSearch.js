import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import PalletNumber from './Popup/PalletNumber';
import ReckSearchTable from './Table/ReckSearchTable';
import CheckOutPopup from './Popup/CheckOutPopup';







const rowWiseFields = 4;

function ReckSearch(props) {

  const [customer,setCustomer] = useState ([]);
  const [data, setData] = useState ([
    {
      'unit':"PM 1",
      'location':"Location 1",
      'recknumber':"A1_P1",
      "grade": "Nano Deluxe",
      "gsm": "120419",
      "sizea": "19",
      "sizeb": "24",
      "days": "25",
      'palletnumber':'P2000',

    },
    {
      'unit':"PM 2",
      'location':"Location 2",
      'recknumber':"B2_P1",
      "grade": "Nano Deluxe",
      "gsm": "120419",
      "sizea": "19",
      "sizeb": "24",
      "days": "22",
      'palletnumber':'P1500',

    },
    {
      'unit':"PM 4",
      'location':"Location 2",
      'recknumber':"E3_P1",
      "days": "0",
      'palletnumber':'Empty',
      'checkout':'--',

    },
    {
      'unit':"PM 5",
      'location':"Location 4",
      'recknumber':"D3_P1",
      'checkout':'--',
      "days": "0",
      'palletnumber':'Empty',

    },
    {
      'unit':"PM 5",
      'location':"Location 4",
      'recknumber':"D3_P1",
      'checkout':'--',
      "days": "0",
      'palletnumber':'Empty',

    },{
      'unit':"PM 2",
      'location':"Location 2",
      'recknumber':"B2_P1",
      "grade": "Nano Deluxe",
      "gsm": "120419",
      "sizea": "19",
      "sizeb": "24",
      "days": "22",
      'palletnumber':'P1500',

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
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <PalletNumber
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave = {customerSave}
            
              />
            ),
            showModal: true,
          })
        );
      }
      if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            
            selectedForm: (
              <CheckOutPopup
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                customerSave = {customerSave}
            
              />
            ),
            showModal: true,
          })
        );
      }
     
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
        title: "Location",
        type: "select",
        name: "location",
        contains: "select",
      options:[
        {value: "",label:"select"},
            {value:"Location 1",label:"Location 1"},
            {value:"Location 2",label:"Location 2"},
            {value:"Location 3",label:"Location 3"},
            {value:"Location 4",label:"Location 4"},
            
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
      },
  },     
  {
   
    title: "Size A",
    type: "text",
    name: "sizea",
    contains: "text",
    inpprops: {          
    },
},   
{
 
  title: "Size B",
  type: "text",
  name: "size B",
  contains: "text",
  inpprops: {          
  },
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
        title="Rack Search"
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
<Table cols={ReckSearchTable(showFormHandler, actions)}
          data={data} 
          striped
          rows={10} /> 
      </SimpleCard>
    </div>
  );
}

export default ReckSearch;


