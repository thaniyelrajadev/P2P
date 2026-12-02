import React, { useState, useEffect, useCallback } from 'react';
import {SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes, Row, Button} from '../../../../Components/CommonImports/CommonImports'
import MaSearchTable from './Table/MaSearchTable';
import MaForm from './Popup/MaForm';
import ProdEdit from './Popup/ProdEdit';



const rowWiseFields = 4;

function ProductionEntry(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data,setData] =useState ([])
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


  const actions = ["maForm","edit"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
  
    if (action == "maForm") {
      dispatch(
        modalActions.showModalHandler({
            modalWidth: '38%',
          modalLeft: '31%',
       //   selectedData: { ...item },
          selectedForm: (
            <MaForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
              handleEdit={handleEdit}
           //   saveFunction={requestsave}
            />
          ),
          showModal: true,
        })
      );
    } 
    else if (action == "edit") {
      dispatch(
        modalActions.showModalHandler({
           /*  modalWidth: '38%',
          modalLeft: '31%' */
       //   selectedData: { ...item },
          selectedForm: (
            <ProdEdit
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
              handleEdit={handleEdit}
           //   saveFunction={requestsave}
            />
          ),
          showModal: true,
        })
      );
    } 
 
  };

  const template = {
  //  heading: "Order Details For The Period",
    fields: [
      {
        title: "CC Date From",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
            format: "dd/mm/yy",
        },},
        {
          title: "CC Date To",
          type: "date",
          name: "fromDate",
          contains: "date",
          inpprops: {
              format: "dd/mm/yy",
          },},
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

  const searchTemplate = {
    heading: "search",
    fields: [
     
    ],
  };



  const loadInitialOrders = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialOrds = await get(api+"/orderDetails/orderDetails");
    if (response.ok) setData(initialOrds);
    console.log(initialOrds)
  }, [get, response]);

  useEffect(() => { loadInitialOrders() }, [loadInitialOrders]) // componentDidMount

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
  

    // const { transactionId, fdr, pan } = values;
     const orderapi =  "/orderDetails/searchOrderDetails";
      console.log(orderapi);
     const returnObject = await post (api + orderapi, values);
     console.log(returnObject);
     if(returnObject.length>0){
       setData(returnObject);
     }else{
       setData([])
     }
   }
   const handleEdit = (action,rowData) => {

    if (action === "Delete") {
        
        console.log("rowData ", rowData);
        setSelectedItems(selectedItems => (
            selectedItems.filter(obj => obj.rowID !== rowData.rowID)
        ));
    }
   
    if (action === "Edit") {
        setSelectedItems(selectedItems => (
            selectedItems.map(ord => (ord.uniqueID === rowData.uniqueId ? rowData : ord))
        ));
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
   
  return (
    <div className={classes.container} >
    
    <SearchCard
        title="Production Entry"
        buttonName=""
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search" /> </SearchCard>
  <SimpleCard md={12}>
  
<Table cols={MaSearchTable(showFormHandler, actions)}
          data={data} striped
          rows={10}
          includeCheck={1}
          checkBoxEvent={checkBoxEvent} />  {/*</SimpleCard></Col>
          
</Row> */}
      </SimpleCard>
    </div>
  );
}

export default ProductionEntry;


