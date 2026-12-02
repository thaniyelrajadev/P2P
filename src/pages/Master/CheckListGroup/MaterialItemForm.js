import React, { useState, useEffect, useCallback } from 'react';



import {

  Popupcard,SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm, PopupSimpleCard
  } from '../../../Components/CommonImports/CommonImports'

import MaterialItemTable from './Table/MaterialItemTable';



const rowWiseFields = 2;


function MaterialItemForm(props) {


 const {orderItems, defvalues} = props;
 const[materials,setMaterials]=useState([])
 const[checkLists,setCheckLists]=useState([])
 const[mat,setMat]=useState({})
    const { get, post, response, loading, error } = useFetch({ data: [] });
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


    const saveDetails = async (entry) => {
      //  procMaps
      const materialEntryapi = entry.gateEntryid ? "/checkListGroupItems/create" : "/checkListGroupItems/create";
      const returnObject = await post(api + materialEntryapi, entry);
      if (returnObject) {
        if (entry.permitCheckListId) {
          setMaterials(
            materials.map((material) =>
             material.permitCheckListId === returnObject.permitCheckListId
                ? returnObject
                : material
            )
          );
        //  dispatch(modalActions.hideModalHandler());
         // AlertHandler("Gate Entry Saved Successfully", "success");
        } else if (returnObject.permitCheckListId > 0) {
          setMaterials([returnObject, ...materials]);
      //    dispatch(modalActions.hideModalHandler());
      //    AlertHandler("Gate Entry Saved Successfully", "success");
        }
      } else {
     //   dispatch(modalActions.hideModalHandler());
        AlertHandler("Failed to Save the Details", "danger");
      }
    };

    const deleteDetails = async (entry) => {
      //  procMaps
      const materialEntryapi = "/checkListGroupItems/delete" 
      const returnObject = await post(api + materialEntryapi, entry);
      if (returnObject) {
       // array.filter(obj => obj.id !== id);
        setMaterials(
          materials.filter((material) =>
           material.permitCheckListId !== entry.permitCheckListId
            
          )
        );
      } else {
     //   dispatch(modalActions.hideModalHandler());
        AlertHandler("Failed to Save the Details", "danger");
      }
    };



    const loadInitialData = useCallback(async () => {
      // const { ok } = response // BAD, DO NOT DO THIS
      const initialdata = await post(api + "/checkListGroupItems/listAll" ,{"checkListGroupId":props.checkListGroupId,
      "loadTime":Date().toLocaleString()});
      const initialCheckLists = await post(api + "/checkList/loadOptionsDto" ,{"checkListGroupId":props.checkListGroupId,
      "loadTime":Date().toLocaleString()});
      console.log(initialdata)
      if (response.ok){
        setMaterials(initialdata);      
        setCheckLists(initialCheckLists)  
     }
      
          //  console.log(initialCusts)
    }, [get, response]);
  
    useEffect(() => {
         loadInitialData();
      
    }, []);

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


    const actions = ["Status"];
  const showFormHandler = (item, action) => () => {
   if(action==="Edit"){
    setMat(item)
   }else if(action==="delete"){
    deleteDetails(item)
   }
   
      
  };
  

  const template = {
    fields: [
    
      {
        title: "Check List Name",
        type: "select",
        name: "checkListId",
        contains: "Select",
        options :checkLists,
        inpprops:{
            md:8

        }
      },{
        title: "Order No",
        type: "text",
        name: "orderNo",
        contains: "text",
      //  validationProps: "projectDescribtion is required",
        inpprops: {
            md:4
          
        },
    },
   {
    type: "hidden",
     name: "checkListGroupId",
     value: props.checkListGroupId,
   //  validationProps: "projectDescribtion is required",
     inpprops: {
         md:4
       
     },
 },
    ],
  };
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;




    }

 
      function onSubmit(values) {
        // Include RegionName and unitName in the status data

       saveDetails(values)
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Add Check List"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    defaultValues={mat}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Save"

                ></CreateForm>
     <PopupSimpleCard >
   
   <Table cols={MaterialItemTable(showFormHandler, actions)}
             data={materials} 
             striped
            
              /> 
         </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default MaterialItemForm;


