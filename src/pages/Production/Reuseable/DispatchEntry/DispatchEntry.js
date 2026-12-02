import React, { useState, useEffect,useCallback } from 'react';
import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button
  } from '../../../../Components/CommonImports/CommonImports'
import ProdTable from './Table/ProdTable';
import DispatchForm from './Popup/DispatchForm';

const rowWiseFields = 4;

function DispatchEntry(props) {
 
  
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
    const [data, setData] = useState([ {
    company: 'Sripathy Papers & Boards Pvt Ltd',
    unit: 'PM 1',
    date: '2024-02-13',
    ordNumber: 'ORD001',
    productName: 'Nano Deluxe',
    mcQty: 100,
    rewQty: 50,
    shQty: 75,
    disQTY: 25,
    fgQty: 200,
    wipQty: 150,
  },
  {
    company: 'Sripathy Papers & Boards Pvt Ltd',
    unit: 'PM 2',
    date: '2024-02-14',
    ordNumber: 'ORD002',
    productName: 'Nano Deluxe',
    mcQty: 120,
    rewQty: 60,
    shQty: 90,
    disQTY: 30,
    fgQty: 220,
    wipQty: 170,
  },]);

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
        title: "Customer Name",
        type: "text",
        name: "paymentAmount",
        contains: "text",
        inpprops: {},
    },
    {
      title: "Product Name",
      type: "text",
      name: "paymentAmount",
      contains: "text",
      inpprops: {},
  },
  {
    title: "GSM",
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

  const actions = ["dispatchEntry"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
  
    if (action == "dispatchEntry") {
      dispatch(
        modalActions.showModalHandler({
       //   selectedData: { ...item },
       modalWidth: '72%',
       modalLeft: '16%',
     
          selectedForm: (
            <DispatchForm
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
     {/*  <SimpleCard 
     
        
        >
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
   
   </SimpleCard> */}
     <SearchCard
        title="Dispatch Entry"
        buttonName=""
      
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Save" /> </SearchCard>



   <SimpleCard md={12}>
   <Row style={{paddingLeft:"1rem"}}> <Button className={classes.btn}
              variant={selectedChecks > 0 ? "primary" :"secondary"}
              onClick={showFormHandler({}, "dispatchEntry")} 
              disabled={selectedChecks === 0} 
            >
              Generate Dispatch
            </Button>{/*  <Button className={classes.btn}
              variant="danger"
              onClick={requestClose}  
               disabled 
            >
              Close PR
            </Button>  */}</Row>
               <Table cols={ProdTable(showFormHandler, actions)} 
          data={data} 
          includeCheck={1}
          checkBoxEvent={checkBoxEvent}  striped
                  rows={10} />
        
  </SimpleCard> 
    </div>
  );
}

export default DispatchEntry;
