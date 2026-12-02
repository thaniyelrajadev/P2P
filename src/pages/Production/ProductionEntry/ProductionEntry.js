import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import ProductionEntryTable from './Table/ProductionEntryTable';
import MCQty from './Popup/MCQty';
import NewTable from "../../../Components/NewTable/NewTable";



const rowWiseFields = 3;

function ProductionEntry(props) {
  const { orderItems,  selectedPODate, handleEdit, selectedUnit, quality, range, selectedCategory  } = props;
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
    const [data, setData] = useState([
      {
        "unit": "PM 1",
      "madate": "19/10/2023",
      "manumber": "20240419",
      "ordernumber": "DS001",
      "product": "ABC ",
      "gsn":"3734",
      "sizea":"4685",
      "sizeb":"398",
      "mcqty":"0",
      },
    {  
      "unit": "PM 2",
      "madate": "20/08/2023",
      "manumber": "203870419",
      "ordernumber": "DJ0899",
      "product": "ABC ",
      "gsn":"6334",
      "sizea":"9235",
      "sizeb":"998",
      "mcqty":"10",
      },
      {  
        "unit": "PM 2",
      "madate": "20/08/2023",
      "manumber": "203870419",
      "ordernumber": "DJ0899",
      "product": "ABC ",
      "gsn":"6334",
      "sizea":"9235",
      "sizeb":"998",
      "mcqty":"20", 
      },
      {
        "unit": "PM 1",
      "madate": "19/10/2023",
      "manumber": "20240419",
      "ordernumber": "DS001",
      "product": "ABC ",
      "gsn":"3734",
      "sizea":"4685",
      "sizeb":"398",
      "mcqty":"15",
      },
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
          ] 
          },
          {
            title: "MA Number",
            type: "text",
            name: "manumber",
            contains: "text",
            inpprops: {},
        },

 
    ],
  };

  const actions = ["Add","edit","approval"];
  const showFormHandler = (rowData, action) => () => {
    console.log(action);
    if (action == "Add") {
      dispatch(
        modalActions.showModalHandler({
        selectedData: {...rowData},
     
          selectedForm: (
            <MCQty
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={{...rowData}}
            handleEdit={handleEdit}
            />
          ),
          showModal: true,
        })
      );
    }   
    if (action == "edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: {...rowData},
    
          selectedForm: (
            <MCQty
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
            />
          ),
          showModal: true,
        })
      );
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
   
     {/* <SearchCard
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
          buttonName="Get Info" /> </SearchCard>

   <SimpleCard md={12}>
     <Table cols={ProductionEntryTable(showFormHandler, actions)} 
          data={data} 
           striped
          rows={10} />
  </SimpleCard>  */}


  <NewTable
            cols={ProductionEntryTable(
              showFormHandler,
              actions
              
            )}
            data={data}
            
            striped
            
            rows={25}
            title="Production Entry"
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

export default ProductionEntry;
