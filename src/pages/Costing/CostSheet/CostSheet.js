import React, { useState, useEffect, useCallback } from 'react';
import {SearchCard,Col,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes, Row, Button, Popupcard} from '../../../Components/CommonImports/CommonImports'
import CostSheetTable from './Table/CostSheetTable';
import DailyTransactionTable from './Table/DailyTransactionTable';
import MonthlyTransactionTable from './Table/MonthlyTransactionTable';
import DailyCostForm from './Popup/DailyCostForm';
import DailySalesForm from './Popup/DailySalesForm';

const rowWiseFields = 4;

function CostSheet(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data,setData] =useState ([
    {"unitname":"Unit 1", },
  {  "unitname":"Unit 2",},
  { "unitname":"Unit 3",},
  {  "unitname":"Unit 4",},
  { "unitname":"Unit 5",},
]);
const [Daily,setDailyvalue] =useState ([
    { "date": "13-05-2023", "inputcost": "200000", "salesvalue": "2400000" },
    { "date": "13-05-2023", "inputcost": "200000", "salesvalue": "2400000" },
    { "date": "13-05-2023", "inputcost": "200000", "salesvalue": "2400000" },
    { "date": "13-05-2023", "inputcost": "200000", "salesvalue": "2400000" },
    { "date": "13-05-2023", "inputcost": "200000", "salesvalue": "2400000" },
  
]);
const [Monthly,setMonthlyvalue] =useState ([
    { "date": "Jan-24", "inputcost": "400000", "salesvalue": "4500000" },
    { "date": "Feb-24", "inputcost": "400000", "salesvalue": "4500000" },
    { "date": "Mar-24", "inputcost": "400000", "salesvalue": "4500000" },
    { "date": "Apl-24", "inputcost": "400000", "salesvalue": "4500000" },
    { "date": "May-24", "inputcost": "400000", "salesvalue": "4500000" },
    { "date": "June-24", "inputcost": "400000", "salesvalue": "4500000" },
    { "date": "Junly-24", "inputcost": "400000", "salesvalue": "4500000" },
    { "date": "Aug-24", "inputcost": "400000", "salesvalue": "4500000" },
]);

const [selectedUnit, setSelectedUnit] = useState(null);
  const [additionalData, setAdditionalData] = useState([]);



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


  const actions = ["inputcost",'salesvalue',"rejection"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
  
    if (action == "inputcost") {
      dispatch(
        modalActions.showModalHandler({
          
          selectedData: { ...item },
          selectedForm: (
            <DailyCostForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
              selectedItem={{...item}}
              handleEdit={handleEdit}
            />
          ),
          showModal: true,
        })
      );
    }
    if (action == "salesvalue") {
      dispatch(
        modalActions.showModalHandler({
           
          selectedData: { ...item },
          selectedForm: (
            <DailySalesForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
              selectedItem={{...item}}
              handleEdit={handleEdit}
            />
          ),
          showModal: true,
        })
      );
    }
    // if (action == "Edit") {
    //   dispatch(
    //     modalActions.showModalHandler({
    //         modalWidth: '46%',
    //       modalLeft: '31%',
    //      selectedData: { ...item },
    //       selectedForm: (
    //         <MaterialCostForm
    //           onCancel={() => dispatch(modalActions.hideModalHandler())}
    //           selectedItems={[...selectedItems]}
    //           handleEdit={handleEdit}
    //         />
    //       ),
    //       showModal: true,
    //     })
    //   );
    // } 
  };
  const handleUnitClick = (unit) => {
    setSelectedUnit(unit.unitname);
  };

  const template = {
    fields: [            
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
     
    <SimpleCard>
    <div className={classes.costSheetTitle}>Cost Sheet Search</div>
            <Row>
        <Col md={2}>
          <br></br>
       

            <Table
              cols={CostSheetTable(showFormHandler, actions)}
              data={data}
              striped
             hideSNo={true}
             onRowClick={handleUnitClick}
            />
         
        </Col>
        <Col md={5}>
          <SimpleCard>
            <br></br>
            <br></br>
          <div className={classes.costSheetTitle}>Daily Transaction Unit 1</div>
          {/* {selectedUnit === "Unit 1" && ( */}
            <Table
              cols={DailyTransactionTable(showFormHandler, actions)}
              data={Daily}
              striped
              hideSNo={true}
              
            />
            {/* )} */}
          </SimpleCard>
          </Col>
          <Col md={5}>
          {/* {selectedUnit === "Unit 2" && ( */}
          <SimpleCard>
           <br></br>
           <br></br>
           
          <div className={classes.costSheetTitle}>Monthly Transaction Unit 2</div> 
         
            <Table
              cols={MonthlyTransactionTable(showFormHandler, actions)}
              data={Monthly}
              striped
            rows={10}
              hideSNo={true}
            />
       
          </SimpleCard>
             {/* )} */}
        </Col>
      </Row>
      </SimpleCard>

    </div>
  );
}

export default CostSheet;


