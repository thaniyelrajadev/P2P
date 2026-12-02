import React, { useState, useEffect, useCallback } from 'react';
import {SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes, Row, Button} from '../../../Components/CommonImports/CommonImports'
import AdviceTable from './Table/AdviceTable';
import Item from './Popup/Item';



const rowWiseFields = 4;

function AdviceSearch(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data,setData] =useState ([
    {
      "unitName": "PM 1",
      "customerName": "Sun Traders",
      "orderNumber": "ORD001",
      "orderDate": "2024-04-19",
      "ccDate": "2024-04-25",
      "productName": "Product 1",
      "gsm": "100",
      "sizeA": "50",
      "sizeB": "70",
      "orderQty": 100,
      "stkQty": 80,
      "balancedQty":60
    },
    {
      "unitName": "PM 2",
      "customerName": "Sun Traders",
      "orderNumber": "ORD002",
      "orderDate": "2024-04-20",
      "ccDate": "2024-04-26",
      "productName": "Product 2",
      "gsm": "120",
      "sizeA": "60",
      "sizeB": "80",
      "orderQty": 150,
      "stkQty": 120,
      "balancedQty":60
    }
  ]
  )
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


  const actions = ["generate", "ItemCode","AdviceSearchrow"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
  
    if (action == "generate") {
      dispatch(
        modalActions.showModalHandler({
       //   selectedData: { ...item },
          selectedForm: (
            <Item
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
        title: "Unit Name",
        type: "text",
        name: "paymentAmount",
        contains: "text",
        inpprops: {},
    },
    {
      title: "Customer Name",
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
      title: "Order No",
      type: "text",
      name: "paymentAmount",
      contains: "text",
      inpprops: {},
    },
    {
      title: "CC Date",
      type: "date",
      name: "fromDate",
      contains: "date",
      inpprops: {
          format: "dd/mm/yy",
      },
    },
    {
    title: "CC Date",
    type: "date",
    name: "toDate",
    contains: "date",
    inpprops: {
        format: "dd/mm/yy",
    },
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
    if (response.ok) //setData(initialOrds);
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
        title="Manufacturing Advice"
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
  <Row style={{paddingLeft:"1rem"}}> <Button className={classes.btn}
              variant={selectedChecks > 0 ? "primary" :"secondary"}
              onClick={showFormHandler({}, "generate")} 
              disabled={selectedChecks === 0} 
            >
              Generate MA
            </Button>{/*  <Button className={classes.btn}
              variant="danger"
              onClick={requestClose}  
               disabled 
            >
              Close PR
            </Button>  */}</Row>
<Table cols={AdviceTable(showFormHandler, actions)}
          data={data} striped
          rows={10}
          includeCheck={1}
          checkBoxEvent={checkBoxEvent} />  {/*</SimpleCard></Col>
          
</Row> */}
      </SimpleCard>
    </div>
  );
}

export default AdviceSearch;


