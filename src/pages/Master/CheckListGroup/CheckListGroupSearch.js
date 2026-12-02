import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'

import LocationMastertable from './Table/LocationMastertable';
import MaterialItemForm  from './MaterialItemForm';



const rowWiseFields = 3;

function LocationMaster(props) {
  const { orderItems,  selectedPODate, handleEdit, selectedUnit, quality, range, selectedCategory  } = props;
  const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.id ? props.selectedItem : {});
  const [selectedItems, setSelectedItems] = useState([]);
  const [checkLists,setCheckLists]=useState([]);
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

  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialdata = await post(api + "/checkListGroup/listAll" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
    if (response.ok){
      setCheckLists(initialdata);  
   }
  //  console.log(initialCusts)
  }, [get, response]);

  useEffect(() => {
    loadInitialData();
 
}, []);

  
  const template = {
    fields: [
    {
        
        title: "Check Group Name",
        type: "text",
        name: "checkListGroupName",
        contains: "text",
        inpprops: {          
        },
    },   
        {
          
          title: "CheckList Group Description",
          type: "text",
          name: "checkListGroupDesc",
          contains: "text",
          inpprops: {          
          },
      },     {
          
        title: "Active Status",
        type: "select",
        name: "checkListGroupStatus",
        contains: "Select",
        options:[ { value: "1", label: "Yes" },
        { value: "0", label: "No" },],
        inpprops: {          
        },
    },  
        
    

 

   ],
  };

  const actions = ["Add","Edit","Rejection"];
  const showFormHandler = (rowData, action) => () => {
    console.log(action);
    
     if (action == "Edit") {
       
    }
    if (action == "CheckListItems") {
      dispatch(
        modalActions.showModalHandler({
       selectedData: { ...rowData},
      
          selectedForm: (
            <MaterialItemForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
              checkListGroupId={rowData.checkListGroupId}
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


  const saveDetails = async (entry) => {
    //  procMaps
    const gateEntryapi = entry.checkListId ? "/checkListGroup/update" : "/checkListGroup/create";
    const returnObject = await post(api + gateEntryapi, entry);
    if (returnObject) {
      if (entry.checkListId) {
        setCheckLists(
          checkLists.map((purchase) =>
              purchase.checkListId === returnObject.checkListId
              ? returnObject
              : purchase
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Check List Saved Successfully", "success");
      } else if (returnObject.checkListId > 0) {
        setCheckLists([returnObject, ...checkLists]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Check List Saved Successfully", "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Failed to Save the Details", "danger");
    }
  };
  

  function onSubmit(values) {
    saveDetails(values);  
  }
 
  return (
    <div className={classes.container}>
       <SearchCard
        title="Check List Group Master"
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
          data={checkLists} 
           striped
          rows={10} />  
  </SimpleCard> 
    </div>
  );
}

export default LocationMaster;
