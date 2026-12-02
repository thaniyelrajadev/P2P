import React, { useState, useEffect, useCallback } from 'react';
import {SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes, Row, Button, Popupcard, PopupSimpleCard} from '../../../../Components/CommonImports/CommonImports'

import DailySalesTable from '../Table/DailySalesTable';


const rowWiseFields = 4;

function DailySalesForm(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data,setData] =useState ([
    {
        "unit": "PM 1",
        "productiondate": "19/10/2023",
        "ordernumber": "DS001",
        "customername": "Praveen",
        "product": "ABC ",
        "gsm":"3734",
        "quantity":"4368",
        "unitprize":"42848",
        "totalprize":"10388",
        "productionloss":"43",
        "stockloss":"10388",
        "mix":"74",
        "cashdiscount":"10%",
        "qtydiscount":"20%",
        "otherdiscount":"15%",
        "finalprize":"10388",
    },
    {
        "unit": "PM 2",
        "productiondate": "20/08/2023",
        "manumber": "203870419",
        "ordernumber": "DJ0899",
        "customername": "Vijay",
        "product": "ABC ",
        "gsm":"6334",
        "quantity":"4368",
        "unitprize":"42848",
        "totalprize":"10388",
        "productionloss":"43",
        "stockloss":"10388",
        "mix":"74",
        "cashdiscount":"10%",
        "qtydiscount":"20%",
        "otherdiscount":"15%",
        "finalprize":"10388",
    },
    {
        "unit": "PM 4",
      "productiondate": "34/10/2023",
      "manumber": "120327043",
      "ordernumber": "DJ08493",
      "customername": "Muthu",
      "product": "xyz",
      "gsm":"6432",
      "quantity":"1068",
      "unitprize":"42848",
      "totalprize":"10388",
      "productionloss":"43",
      "stockloss":"10388",
      "mix":"74",
      "cashdiscount":"10%",
      "qtydiscount":"20%",
      "otherdiscount":"15%",
      "finalprize":"10388",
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
  
    // if (action == "Add") {
    //   dispatch(
    //     modalActions.showModalHandler({
    //         modalWidth: '46%',
    //       modalLeft: '26%',
    //       selectedData: { ...item },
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
    
    <Popupcard
        title="Daily Sales Value"
        buttonName=""
        bottonShow={true}
     
      >
       
  <PopupSimpleCard>
<Table cols={DailySalesTable(showFormHandler, actions)}
          data={data} striped
       rows={10}
          />  
          </PopupSimpleCard>
      </Popupcard>
    </div>
  );
}

export default DailySalesForm;


