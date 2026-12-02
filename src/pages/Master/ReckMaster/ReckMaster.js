import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'

import ReckMasterTable from './Table/ReckMasterTable';



const rowWiseFields = 3;

function ReckMaster(props) {
  const { orderItems,  selectedPODate, handleEdit, selectedUnit, quality, range, selectedCategory  } = props;
  const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.id ? props.selectedItem : {});
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
    const [data, setData] = useState([
      {
         "unit": "PM 1",
        "location": "Location 1",
        "recknumber": "R1_A",
        "status":"Active",
        "available":"Yes",
      },
      {
        "unit": "PM 2",
        "location": "Location 2",
        "recknumber": "R1_C",
        "status":"In-Active",
        "available":"No",
      },
      {
        "unit": "PM 3",
        "location": "Location 3",
        "recknumber": "R1_B",
        "status":"Active",
        "available":"Yes",
        "status":"Active",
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
        
        title: "Location",
        type: "select",
        name: "location",
        contains: "select",
      options:[
        {value: "",label:"select"},
            {value:"Location 1",label:"Location 1"},
            {value:"Location 2",label:"Location 2"},
            {value:"Location 3",label:"Location 3"},
            {value:"Location 4",label:"Location 4"},
            
      ]
      },
      {
      
        title: "Rack Number",
        type: "text",
        name: "recknumber",
        contains: "text",
        inpprops: {          
        },
    },   
    
        
    
  {
    
    title: "Status",
        type: "select",
        name: "status",
        contains: "select",
      options:[
        {value: "",label:"select"},
            {value:"Active",label:"Active"},
            {value:"In-Active",label:"In-Active"},
           
      ]    
      },
      {
       
        title: "Available",
            type: "select",
            name: "available",
            contains: "select",
          options:[
            {value: "",label:"select"},
                {value:"Yes",label:"Yes"},
                {value:"No",label:"No"},
               
          ]    
          },
    

 

   ],
  };

  const actions = ["Add","Edit","Rejection"];
  const showFormHandler = (rowData, action) => () => {
    console.log(action);
    
    // if (action == "Edit") {
    //   dispatch(
    //     modalActions.showModalHandler({
    //    selectedData: { ...rowData},
     
    //      selectedForm: (
    //         <FGform
    //           onCancel={() => dispatch(modalActions.hideModalHandler())}
    //           selectedItems={[...selectedItems]}
    //         />
    //       ),
    //       showModal: true,
    //     })
    //   );
    // }
    // if (action == "Rejection") {
    //   dispatch(
    //     modalActions.showModalHandler({
    //    selectedData: { ...rowData},
      
    //       selectedForm: (
    //         <Rejqtyform
    //           onCancel={() => dispatch(modalActions.hideModalHandler())}
    //           selectedItems={[...selectedItems]}
    //         />
    //       ),
    //       showModal: true,
    //     })
    //   );
    // }  
  };

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }

  function onSubmit(values) {
    console.log(values);  
  }
 
  return (
    <div className={classes.container}>
       <SearchCard
        title="Rack Master"
        buttonName=""
       
        bottonShow={true}
        
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Add"
          /> </SearchCard>
     <SimpleCard md={12}> 
                     
               <Table cols={ReckMasterTable(showFormHandler, actions)} 
          data={data} 
           striped
          rows={10} />  
  </SimpleCard> 
    </div>
  );
}

export default ReckMaster;
