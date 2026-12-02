import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import ProductentryTable from './Table/ProductentryTable';
import FGform from './Popup/FGform';
import Rejqtyform from './Popup/Rejqtyform';



const rowWiseFields = 4;

function ProductionEntryNew(props) {
  const { orderItems,  selectedPODate, handleEdit, selectedUnit, quality, range, selectedCategory  } = props;
  const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.id ? props.selectedItem : {});
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
    const [data, setData] = useState([
      {
        "unit": "PM 1",
        "madate": "19/10/2023",
        "manumber": "20240419",
        "ordernumber": "DS001",
        "product": "ABC ",
        "gsm":"3734",
        "sizea":"4685",
        "sizeb":"398",
        "mcqty":"168",
        "rwqty":"0",
        "shqty":"0",
        "fgqty":"678",
        "rejqty":"4368",
      },
      
    ]
    );

  const { get, post, response, loading, error } = useFetch({ data: [] });
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData,modalWidth,modalLeft] = useSelector((state) => [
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
  
  const template = {
    fields: [
      {
        legend:"Production Entry",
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
          legend:"Production Entry",
          title: "MA Date",
          type: "date",
          name: "madate",
          contains: "date",
          inpprops: {          
          },
      },     
    {
      legend:"Production Entry",
      title: "MA Number",
      type: "select",
      name: "manumber",
      contains: "Select",
      options: [
        { value: "Select", label: "Select" },
        { value: "23156", label: "23156" },
        { value: "85426", label: "85426" },
        { value: "78512", label: "78512" },
        { value: "52134", label: "52134" },
        { value: "96482", label: "96482" },       
      ],
    },
    {
      legend:"Production Entry",
      title: "Order Number",
      type: "select",
      name: "unit",
      contains: "select",
    options:[
      {value: "",label:"select"},
          {value:"5867",label:"5867"},
          {value:"9201",label:"9201"},
          {value:"8201",label:"8201"},          
    ]    
},
{
  legend:"Production Entry",
  title: "Product Name",
  type: "select",
  name: "productname",
  contains: "select",
  options:[
    {value: "",label:"select"},
        {value:"steel",label:"steel"},
        {value:"metal",label:"metal"},
        {value:"spring",label:"spring"},       
  ]
},
{
  legend:"Production Entry",
title: "GSM",
type: "select",
name: "gsm",
contains: "selct",
options:[
  {value: "",label:"select"},
      {value:"267",label:"267"},
      {value:"350",label:"350"},
      {value:"357",label:"357"},      
]
},
{
  legend:"Production Entry",
  title: "Production Date",
  type: "date",
  name: "prdate",
  contains: "date",
  inpprops: {   
  },
},
    {
      legend:"Production Entry",
      title: "Quantity",
      type: "text",
      name: "quantity",
      contains: "text",
      inpprops: {       
      },
  },
   ],
  };

  const actions = ["Add","Edit","Rejection"];
  const showFormHandler = (rowData, action) => () => {
    console.log(action);
    
    if (action == "Edit") {
      dispatch(
        modalActions.showModalHandler({
       selectedData: { ...rowData},
     
         selectedForm: (
            <FGform
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
            />
          ),
          showModal: true,
        })
      );
    }
    if (action == "Rejection") {
      dispatch(
        modalActions.showModalHandler({
       selectedData: { ...rowData},
      
          selectedForm: (
            <Rejqtyform
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
            />
          ),
          showModal: true,
        })
      );
    }  
  };

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }

  function onSubmit(values) {
    console.log(values);  
  }
 
  return (
    <div className={classes.container}>
     <SimpleCard > 
          <CreateForm
              template={template}
              rowwise={rowWiseFields}
              defaultValues={props.selectedItem}
               defaultRowColor="#fff"
              validate={validate}
              onSubmit={onSubmit}
              onCancel={props.onCancel}
              buttonName="Add"
          ></CreateForm>
            
               <Table cols={ProductentryTable(showFormHandler, actions)} 
          data={data} 
           striped
          rows={10} />  
  </SimpleCard> 
    </div>
  );
}

export default ProductionEntryNew;
