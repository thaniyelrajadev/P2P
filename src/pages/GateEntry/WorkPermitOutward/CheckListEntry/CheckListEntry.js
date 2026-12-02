import React, { useState, useEffect, useCallback } from 'react';



import {

  Popupcard,SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm, PopupSimpleCard
  } from '../../../../Components/CommonImports/CommonImports'

import MaterialItemTable from './CheckListTable';



const rowWiseFields = 2;


function MaterialItemForm(props) {


 const {orderItems, defvalues} = props;
 const[materials,setMaterials]=useState([{checkList:"General",check:"Dose all the person are above 18 years of age ?"},{checkList:"Electrical",check:"Dose the person wear the safety shoes ?"}])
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
      const materialEntryapi = entry.permitOutwardId ? "/wpOutwardEntry/create" : "/wpOutwardEntry/create";
      const returnObject = await post(api + materialEntryapi, entry);
      if (returnObject) {
        if (returnObject.permitOutwardId) {
          props.loadAgain()
         setMaterials([returnObject,...materials])
         dispatch(modalActions.hideModalHandler());
         AlertHandler("Gate Entry Saved Successfully", "success");
        } 
      } else {
     //   dispatch(modalActions.hideModalHandler());
        AlertHandler("Failed to Save the Details", "danger");
      }
    };

    const deleteDetails = async (entry) => {
      //  procMaps
      const materialEntryapi = "/materialGE/delete" 
      const returnObject = await post(api + materialEntryapi, entry);
      if (returnObject) {
       // array.filter(obj => obj.id !== id);
        setMaterials(
          materials.filter((material) =>
           material.materialEntryId !== entry.materialEntryId
            
          )
        );
      } else {
     //   dispatch(modalActions.hideModalHandler());
        AlertHandler("Failed to Save the Details", "danger");
      }
    };



    const loadInitialData = useCallback(async () => {
      // const { ok } = response // BAD, DO NOT DO THIS
      const initialdata = await post(api + "/wpOutwardEntry/listAll" ,{"permitEntryId":props.permitId,
      "loadTime":Date().toLocaleString(),"catName":props.entryType});
      console.log(initialdata)
      if (response.ok){
        setMaterials([...initialdata]);        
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
  const showFormHandler = (item, action,target) => {
   if(action==="Edit"){
    setMat(item)
   }else if(action==="delete"){
    deleteDetails(item)
   }if(action==="CheckBox"){
    onCheckBoxEvent(item,target)
   }
   
      
  };
  

  const template = {
    fields: [
   {
        title: "No Of Persons",
        type: "text",
        name: "noOfPersons",
        contains: "text",
      //  validationProps: "projectDescribtion is required",
        inpprops: {
            md:4,
            max:props.selectedItem.noOfPersons - props.selectedItem.outPersons,
            min:1
          
        },
    }, {
     type: "hidden",
      name: "permitEntryId",
      value: props.permitId,
    //  validationProps: "projectDescribtion is required",
      inpprops: {
          md:4
        
      },
  },{
    type: "hidden",
     name: "entryId",
     value: props.entryId,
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

    const onCheckBoxEvent =(item, target) => {
      console.log(target)
      if (target) {
        setMaterials(
          materials.map((checkItem) =>
          checkItem.checkItemsId === item.checkItemsId
              ? {...checkItem,isOkay:0}
              : checkItem
          )
        );
        console.log(materials)
        
      } else {
        setMaterials(
          materials.map((checkItem) =>
          checkItem.checkItemsId === item.checkItemsId
              ? {...checkItem,isOkay:1}
              : checkItem
          )
        );
      
      }
    };

 
      function onSubmit(values) {
        // Include RegionName and unitName in the status data

       saveDetails(values)
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Work Permit Entry"

            >
               
     <PopupSimpleCard >
   
   
               <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    defaultValues={mat}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Save"

                ></CreateForm>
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


