import React, { useState, useEffect, useCallback } from 'react';
import {SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes, Row, Button} from '../../../Components/CommonImports/CommonImports'
import MaterialCostTable from './Table/MaterialCostTable';
import MaterialCostForm from './Popup/MaterialCostForm';
import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 4;

function MaterialCost(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data,setData] =useState ([
    {
      "unit": "PM 1",
      "productiondate": "19/10/2023",
      "materialname": "Bold",
      "quantityprize":"4368",
      "unitprize":"42848",
      "totalprize":"10388",
    },
    {
      "unit": "PM 3",
      "productiondate": "10/01/2024",
      "materialname": "Bold",
      "quantityprize":"42368",
      "unitprize":"4239",
      "totalprize":"20388",
    },
    {
      "unit": "PM 2",
      "productiondate": "23/08/2023",
      "materialname": "Scrok",
      "quantityprize":"4342",
      "unitprize":"38432",
      "totalprize":"10838",
    },
  ]);
  const [selectedItems, setSelectedItems] = useState([]);
    const [selectedChecks, setSelectedChecks] = useState(0);
  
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


  const actions = ["Add",'Edit',"rejection"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
  
    if (action == "Add") {
      dispatch(
        modalActions.showModalHandler({
          
          selectedData: { ...item },
          selectedForm: (
            <MaterialCostForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
              handleEdit={handleEdit}
            />
          ),
          showModal: true,
        })
      );
    }
    if (action == "Edit") {
      dispatch(
        modalActions.showModalHandler({
           
         selectedData: { ...item },
          selectedForm: (
            <MaterialCostForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
              handleEdit={handleEdit}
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
      ], },   
      {
        title: "Production From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
            format: "dd/mm/yy",
        },},
        {
          title: "Production To Date",
          type: "date",
          name: "toDate",
          contains: "date",
          inpprops: {
              format: "dd/mm/yy",
          },},
            
    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [
     
    ],
  };

  const  customerSave = async (Order)=>{ 
  }
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  
  }

  function onSubmit(values) {
    console.log(values);
    searchDetails(values);
    
  }
  const searchDetails = async (values) => {
  
   }
   const handleEdit = (action,rowData) => {

   };
   
  return (
    <div className={classes.container} >
    
    {/* <SearchCard
        title="Material Cost Search"
        buttonName="Material Cost"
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
<Table cols={MaterialCostTable(showFormHandler, actions)}
          data={data} striped
       
          />  
      </SimpleCard> */}


       <NewTable
            cols={MaterialCostTable(
              showFormHandler,
              actions
              
            )}
            data={data}
            
            striped
            
            rows={25}
            title="Material Cost Search"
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

export default MaterialCost;


