import React, { useState, useEffect, useCallback } from 'react';
import {

    SearchCard,Popupcard,PopupSimpleCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
    } from '../../../../Components/CommonImports/CommonImports'
import MCTable from '../Table/MCTable';


const rowWiseFields = 2;
const rowcolumns = [2, 2, 3, 3, 3];


function MCQty(props) {

const {selctType} = props;
console.log("select",selctType)
    
    const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.id ? props.selectedItem : {});
    const [selectedType, setSelectedType] = useState("");
    const[data,setData]=useState([
        {
          "productiondate":"11/06/2024",
          "machineqty":"12",
          "remark":"remark",
        }
       ])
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
       console.log(action);
      
         
     };
     
   
    const template = {
      fields: [
        {
            title: "Production Date",
            type: "date",
            name: "date",
            contains: "disabled",
            inpprops: {
          },
          },
        {
          title: "Machine Qty",
          type: "text",
          name: "mcqty",
          contains: "text",
          inpprops: {
        },
        },
      ],
    };
  
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }
   
    async function onSubmit(values) {
        props.customerSave({...values});
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Machine Production Qty"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   watchFields={["mode"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={{"date":"11/06/2024"}}
                    buttonName="Save"
                ></CreateForm>
                  <PopupSimpleCard >
   
   <Table cols={MCTable(showFormHandler, actions)}
             data={data} 
             striped
            
              /> 
         </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default MCQty;


