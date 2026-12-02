import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard
  } from '../../../Components/CommonImports/CommonImports'



const rowWiseFields = 2;
const rowcolumns = [2, 2, 3, 3, 3];
function AddCategories(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [defaultValues, setDefaultValues] = useState( props.selectedItem);
    const [loadType, setLoadType] = useState (props.loadType ? [...props.loadType ] : [{ value: "", label: "Select" }]);
    
   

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




    const template = {
        fields: [
          {
            title: "Category Name",
            type: "text",
            name: "categoryName",
            contains: "text",
            inpprops: {
            
            },
          }, {
            
            title: "Categories Type",
            type: "select",
            name: "categoryType",
            contains: "select",
          options:loadType
          },
          {
            
            title: "Show",
            type: "select",
            name: "toShow",
            contains: "select",
          options:[
           
                {value:"Yes",label:"Yes"},
                {value:"No",label:"No"}
              
          ]    
          },{
            title: "Order Number",
            type: "text",
            name: "orderNo",
            contains: "text",
            inpprops: {
            
            },
          },
              {
        type: "hidden",
        name: "categoryId",
        contains: "text",
        inpprops: {
         
        },
      },
      
       ],
      };
    
      
      

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
      )
    ) {
    //  validateValues(watchValues[0]);
      setPrevWatchValues([...watchValues]);
    }
  }
    
    
     
  async function onSubmit(values) {
    values.orderNo = values.orderNo || 0;
    values.subCategoryId1 = values.subCategoryId1 || 0;
    values.subCategoryId2 = values.subCategoryId2 || 0;
    values.subCategoryId3 = values.subCategoryId3 || 0;
    props.saveFunction({ ...values });
  }
  
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Add Categories"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                  
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props.selectedItem}
                    buttonName="Save"

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default AddCategories;


