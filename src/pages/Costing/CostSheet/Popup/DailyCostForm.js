import React, { useState, useEffect, useCallback } from 'react';
import {SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes, Row, Button, Popupcard, PopupSimpleCard} from '../../../../Components/CommonImports/CommonImports'

import DailyCostTable from '../Table/DailyCostTable';


const rowWiseFields = 4;

function DailyCostForm(props) {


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
        title="Daily Input Cost"
        buttonName=""
        bottonShow={true}
     
      >
       
  <PopupSimpleCard>
<Table cols={DailyCostTable(showFormHandler, actions)}
          data={data} striped
       rows={10}
          />  
          </PopupSimpleCard>
      </Popupcard>
    </div>
  );
}

export default DailyCostForm;


