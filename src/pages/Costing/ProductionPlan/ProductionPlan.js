import React, { useState, useEffect, useCallback } from 'react';
import {SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes, Row, Button} from '../../../Components/CommonImports/CommonImports'
import ProductionPlanTable from './Table/ProductionPlanTable';
import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 4;

function ProductionPlan(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data,setData] =useState ([
    {
      "unit": "PM 1",
      "productiondate": "19/10/2023",
      "manumber": "20240419",
      "ordernumber": "DS001",
      "customername": "Praveen",
      "product": "ABC ",
      "gsn":"3734",
      "quantity":"4368",
    },
    {
      "unit": "PM 2",
      "productiondate": "20/08/2023",
      "manumber": "203870419",
      "ordernumber": "DJ0899",
      "customername": "Vijay",
      "product": "ABC ",
      "gsn":"6334",
      "quantity":"4268",
    },
    {
      "unit": "PM 4",
      "productiondate": "34/10/2023",
      "manumber": "120327043",
      "ordernumber": "DJ08493",
      "customername": "Muthu",
      "product": "xyz",
      "gsn":"6432",
      "quantity":"1068",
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


  const actions = ["FGqty",'Edit',"rejection"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
  
    // if (action == "FGqty") {
    //   dispatch(
    //     modalActions.showModalHandler({
    //         modalWidth: '46%',
    //       modalLeft: '26%',
    //       selectedData: { ...item },
    //       selectedForm: (
    //         <FGForm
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
    //         <Rejqtyform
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

        {
          title:"Unit",
   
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
        title:"From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
            format: "dd/mm/yy",
        },},
        {
         title:"To Date",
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
        title="Production Plan"
        // buttonName="Material Cost"
        // // onHeaderClick={showFormHandler({}, "Add")}
        // bottonShow={showModal}
     
      >      
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search" /> </SearchCard>

  <SimpleCard md={12}>
<Table cols={ProductionPlanTable(showFormHandler, actions)}
          data={data} striped
       
          />  
      </SimpleCard> */}


      <NewTable
            cols={ProductionPlanTable(
              showFormHandler,
              actions
              
            )}
            data={data}
            
            striped
            
            rows={25}
            title="Production Plan"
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

export default ProductionPlan;


