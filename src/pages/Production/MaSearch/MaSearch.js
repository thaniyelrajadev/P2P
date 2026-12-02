
import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import MaSearchTable from './Table/MaSearchTable';
import MAentry from './Popup/MAentry';
import NewTable from "../../../Components/NewTable/NewTable";



const rowWiseFields = 4;

function MaSearch(props) {
  const { orderItems,  selectedPODate, handleEdit, selectedUnit, quality, range, selectedCategory  } = props;
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
    const [data, setData] = useState([
      {
        "unit": "PM 1",
        "maNumber": "MA001",
        "maDate": "2024-04-19",
        "approval":"Created",
        "remarks": "Some remarks for PM 1"
      },
    {  
        "unit": "PM 2",
        "maNumber": "MA002",
        "maDate": "2024-04-20",
        "approval":"Approved",
        "remarks": "Some remarks for PM 2"
      },
      {  
        "unit": "PM 3",
        "maNumber": "MA7882",
        "maDate": "2024-01-14",
        "approval":"Cancelled",
        "remarks": "Some remarks for PM 2"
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
  
    fields: [
       
      {
        title: "Unit Name",
        type: "text",
        name: "paymentAmount",
        contains: "text",
        inpprops: {},
    },
    {
      title: "MA Number",
      type: "text",
      name: "manumber",
      contains: "text",
      inpprops: {},
  },
    {
      title: "MA From Date",
      type: "date",
      name: "mafromDate",
      contains: "date",
      inpprops: {
          format: "dd/mm/yy",
      },
  },
  {
    title: "MA To Date",
    type: "date",
    name: "mafromDate",
    contains: "date",
    inpprops: {
        format: "dd/mm/yy",
    },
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
            <MAentry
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
            <MAentry
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
            />
          ),
          showModal: true,
        })
      );
    }
    if (action == "approval") {
      dispatch(
        modalActions.showModalHandler({
         selectedData: { ...rowData },
      
          selectedForm: (
            <ApprovalForm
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
      {/* <SimpleCard 
        >
   </SimpleCard>
     <SearchCard
      title="MA Search"
      buttonName="MA Entry"
      onHeaderClick={showFormHandler({}, "Add")}
      bottonShow={showModal}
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
          data={data} 
           striped
          rows={10} />
  </SimpleCard>  */}


  <NewTable
            cols={MaSearchTable(
              showFormHandler,
              actions
              
            )}
            data={data}
            
            striped
            
            rows={25}
            title="MA Entry"
            showPlusCircle={true}
            handleAddClick={showFormHandler({},"Add")}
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

export default MaSearch;











































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































