import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'

import LocationMastertable from './Table/LocationMastertable';



const rowWiseFields = 3;

function LocationMaster(props) {
  const { orderItems,  selectedPODate, handleEdit, selectedUnit, quality, range, selectedCategory  } = props;
  const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.id ? props.selectedItem : {});
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
    const [data, setData] = useState([
      {
        "unit": "PM 1",
        
        "locationname": "Location 1",
        "locationdescription": "value",
        "locationstate": "Tamilnadu",
        
      },
      {
        "unit": "PM 2",
        "locationname": "Location 2",
        "locationdescription": "value",
        "locationstate": "Tamil Nadu",
        
      },
      {
        "unit": "PM 3",
        "locationname": "Location 3",
        "locationdescription": "value",
        "locationstate": "Tamil Nadu",
        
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
        
        title: "Location Name",
        type: "text",
        name: "locationname",
        contains: "text",
        inpprops: {          
        },
    },   
        {
          
          title: "Location Description",
          type: "text",
          name: "locationdescription",
          contains: "text",
          inpprops: {          
          },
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
        title="Location Master"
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
         
            
               <Table cols={LocationMastertable(showFormHandler, actions)} 
          data={data} 
           striped
          rows={10} />  
  </SimpleCard> 
    </div>
  );
}

export default LocationMaster;
