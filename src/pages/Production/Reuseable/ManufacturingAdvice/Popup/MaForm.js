import React, { useState, useEffect, useCallback } from 'react';
import { Popupcard,CreateForm,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,PopupSimpleCard,Table
      } from '../../../../../Components/CommonImports/CommonImports'
import MaFormTable from '../Table/ItemTable';
import MaItemsForm from './MaItemsForm';
  
const rowWiseFields = 2;
const rowColors = ["#e4eaf5", "#dee7fc", "#e4ecf5", "#dee7fc"];
function MaForm(props) {
   
    const [defaultValues, setDefaultValues] = useState({})
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [saveOrderItems, setSaveOrderItems] = useState([]);
    const { get, post, response, loading, error } = useFetch({ data: [] });
   // const [data,setData] = useState ([]);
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

    const actions = ["delete"];
    const showFormHandler = (rowData, action) => () => {
      console.log(action);
  
    }
    const template = {
        //  heading: "Order Details For The Period",
          fields: [
            {
              title: "Date",
              type: "date",
              name: "fromDate",
              contains: "date",
              inpprops: {
                  format: "dd/mm/yy",
              },},
              {
                title: "FG QTY",
                type: "text",
                name: "paymentAmount",
                contains: "text",
                inpprops: {},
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
        
           setPrevWatchValues([...watchValues]);
        }
      }

      const handleEdit = (action, rowData) => {

        if (action === "Delete") {
            setSaveOrderItems(saveOrderItems => (
              saveOrderItems.filter(obj => obj.uniqueId !== rowData.uniqueId)
            ));
            }
        if (action === "Add") {
         // Find the maximum uniqueID
        /* const maxUniqueID = saveOrderItems.reduce((maxID, item) => Math.max(maxID, item.uniqueID), 0);
        // Assign a unique ID one higher than the maximum
         */
        const maxUniqueID = saveOrderItems.length > 0 ? 
        saveOrderItems.reduce((maxID, item) => Math.max(maxID, item.uniqueID), 0) : 0;
    
        const newOrderItem = {
          ...rowData,
          uniqueID: maxUniqueID + 1
        };
        setSaveOrderItems([...saveOrderItems, newOrderItem]);
        }
    
        if (action === "Edit") {
          setSaveOrderItems(saveOrderItems.map((ord) => (ord.uniqueId === rowData.uniqueId ? rowData : ord)));
        }
      }
    

    function onSubmit(values) {
        console.log(values);


    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Production Entry">


<CreateForm
                      template={template}
                      rowwise={rowWiseFields}
                      rowColors={rowColors}
                     // watchFields={["dealerDirectCustomer","customer","purchaseDate","unit"]}
                      validate={validate}
                      onSubmit={onSubmit}
                      onCancel={props.onCancel}
                    //  defaultValues={defaultValues}
                      btButtons={<MaItemsForm
                     
                     
                        saveOrderItems={saveOrderItems}
                        handleEdit={handleEdit}
                    
                  
                       
                        />}
                      buttonName="Save"
                      
                  ></CreateForm>

            </Popupcard>

        </div>
    );
}
export default MaForm;


