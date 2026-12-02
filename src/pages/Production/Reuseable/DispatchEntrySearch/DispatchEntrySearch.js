import React, { useState, useEffect,useCallback } from 'react';
import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button
  } from '../../../../Components/CommonImports/CommonImports'
import DispatchEntryTable from './Table/DispatchEntryTable';
import Dispathpopup from './Popup/Dispathpopup';


const rowWiseFields = 4;

function DispatchEntrySearch(props) {
 
  
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
    const [data, setData] = useState([
      {
        "unit": "PM 1",
        "dispatchDate": "2024-04-20",
        "company": "Company A",
        "date": "2024-04-20",
        "ordNumber": "ORD001",
        "productName": "Product A",
        "gsm": 80,
        "sizeA": "A4",
        "sizeB": "A3",
        "orderQty": 100,
        "fgQty": 80
      },
      {
        "unit": "PM 2",
        "dispatchDate": "2024-04-21",
        "company": "Company B",
        "date": "2024-04-21",
        "ordNumber": "ORD002",
        "productName": "Product B",
        "gsm": 100,
        "sizeA": "A3",
        "sizeB": "A2",
        "orderQty": 150,
        "fgQty": 120
      }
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
   // heading: "Dispatch Search",
    fields: [
       
      {
        title: "Unit Name",
        type: "text",
        name: "paymentAmount",
        contains: "text",
        inpprops: {},
    },
    {
      title: "Dispatch Date",
      type: "date",
      name: "fromDate",
      contains: "date",
      inpprops: {
          format: "dd/mm/yy",
      },
  },
  {
    title: "Company Name",
    type: "text",
    name: "paymentAmount",
    contains: "text",
    inpprops: {},
},

    {
      title: "Order Number",
      type: "text",
      name: "paymentAmount",
      contains: "text",
      inpprops: {},
  },

    ],
  };

  const actions = ["DispatchSlip",'Add','edit'];
  const showFormHandler = (item, action) => () => {
    console.log(action);
  
    if (action == "Add") {
      dispatch(
        modalActions.showModalHandler({
       //   selectedData: { ...item },
       modalWidth: '72%',
       modalLeft: '16%',
     
          selectedForm: (
            <Dispathpopup
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
            //  handleEdit={handleEdit}
           //   saveFunction={requestsave}
            />
          ),
          showModal: true,
        })
      );
    }  
 
  };

  const checkBoxEvent = (rowData, checked) => {
    console.log(rowData,checked,selectedChecks)
    if (checked) {
      
      setSelectedChecks(selectedChecks + 1);
       // Find the maximum uniqueID if there are selected items, otherwise set it to 0
     const maxUniqueID = selectedItems.length > 0 ? 
     selectedItems.reduce((maxID, item) => Math.max(maxID, item.uniqueID), 0) : 0;
 
    // Assign a unique ID one higher than the maximum
    const newOrderItem = {
      ...rowData,
      uniqueID: maxUniqueID + 1
    };
    setSelectedItems([...selectedItems, newOrderItem]);
     // setSelectedItems((prevItems) => [...prevItems, item]);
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
     <SimpleCard 
     
        
     >
     {/* 
        <NavCreateForm
        //onHeaderClick={showFormHandler({}, "Add")}
          AddbuttonName=""
          template={template}
          rowwise={rowWiseFields}
         validate={validate}
         onSubmit={onSubmit}
          onCancel={props.onCancel}
               buttonName=""
               bottonShow={true}
        ></NavCreateForm>
   
 */}
    </SimpleCard>
     <SearchCard
        title="Dispatch Entry Search"
        buttonName="Dispath Entry"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Save" /> </SearchCard>



   <SimpleCard md={12}>
 
               <Table cols={DispatchEntryTable(showFormHandler, actions)} 
          data={data} 
           striped
                  rows={10} />
        
  </SimpleCard> 
    </div>
  );
}

export default DispatchEntrySearch;

