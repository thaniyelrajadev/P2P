import React, { useState, useEffect, useCallback } from 'react';
import {SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes, Row, Button, ApprovalForm} from '../../../Components/CommonImports/CommonImports'
import Rejqtyform from './Popup/Rejqtyform';
import Qualitysearchtable from './Table/Qualitysearchtable';
import FGform from './Popup/FGform';
import Statusform from './Popup/Statusform';
import NewTable from "../../../Components/NewTable/NewTable";

const rowWiseFields = 4;

function QualitySearch(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data,setData] =useState ([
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
      "rwqty":"8068",
      "shqty":"0",
      "fgqty":"0",
      "rejqty":"4368",
      "approval":'Running'
    },
    {
      "unit": "PM 2",
      "madate": "20/08/2023",
      "manumber": "203870419",
      "ordernumber": "DJ0899",
      "product": "ABC ",
      "gsm":"6334",
      "sizea":"9235",
      "sizeb":"998",
      "mcqty":"1768",
      "rwqty":"280",
      "shqty":"0",
      "fgqty":"0",
      "rejqty":"4268",
      "approval":'old'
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


  const actions = ["FGqty","rejection",'approval'];
  const showFormHandler = (item, action) => () => {
    console.log(action);
  
    if (action == "FGqty") {
      dispatch(
        modalActions.showModalHandler({
          
          selectedData: { ...item },
          selectedForm: (
            <FGform
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
              handleEdit={handleEdit}
            />
          ),
          showModal: true,
        })
      );
    }
    if (action == "rejection") {
      dispatch(
        modalActions.showModalHandler({
           
         selectedData: { ...item },
          selectedForm: (
            <Rejqtyform
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
              handleEdit={handleEdit} 
            />
          ),
          showModal: true,
        })
      );
    } 
    if (action == "approval") {
      dispatch(
        modalActions.showModalHandler({
       
          selectedForm: (
            <Statusform
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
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
        title: "Production Date From",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
            format: "dd/mm/yy",
        },},
        {
          title: "Production  Date To",
          type: "date",
          name: "fromDate",
          contains: "date",
          inpprops: {
              format: "dd/mm/yy",
          },},
          {
            title: "MA date",
              type: "date",
              name: "madate",
              contains: "date",
              inpprops: {

                md:1,
              },  
            },
        {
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
    },{
          title: "Dealar Name",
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
],
  };

  const searchTemplate = {
    heading: "search",
    fields: [
     
    ],
  };



  const loadInitialOrders = useCallback(async () => {
  
  }, [get, response]);

  useEffect(() => { loadInitialOrders() }, [loadInitialOrders]) 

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

   const checkBoxEvent = (rowData, checked) => {
    
  };
   
  return (
    <div className={classes.container} >
    
    {/* <SearchCard
        title="Quality Search"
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
  
<Table cols={Qualitysearchtable(showFormHandler, actions)}
          data={data} striped
       rows={2}
          />  
      </SimpleCard> */}



      <NewTable
            cols={Qualitysearchtable(
              showFormHandler,
              actions
              
            )}
            data={data}
            
            striped
            
            rows={25}
            title="Quality Search"
            // showPlusCircle={true}
            // handleAddClick={showFormHandler({},"Add")}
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

export default QualitySearch;


