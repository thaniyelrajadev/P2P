import React, { useState, useEffect, useCallback } from 'react';
import { Popupcard,CreateForm,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,PopupSimpleCard,Table,
      } from '../../../../../Components/CommonImports/CommonImports'
import ProdEditTable from '../Table/ProdEditTable';
  
const rowWiseFields = 3;
const rowColors = ["#e4eaf5"];
function ProdEdit(props) {

    const [defaultValues, setDefaultValues] = useState({})
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    /* const [data, setData] = useState(props.selectedItems ? props.selectedItems.map((item, index) => ({
        ...item,
        uniqueID: index + 1, // Adding uniqueID starting from 1
      })):[]); */
      const [data, setData] = useState([
        {
          "balancedQty": 100,
          "dueDate": "2024-04-19",
          "stkQty": 1400, // Adjusted value to achieve a total of 3500
          "materialRequestId": 1
        },
        {
          "balancedQty": 150,
          "dueDate": "2024-04-20",
          "stkQty": 1500, // Adjusted value to achieve a total of 3500
          "materialRequestId": 2
        },
        {
          "balancedQty": 120,
          "dueDate": "2024-04-21",
          "stkQty": 600, // Adjusted value to achieve a total of 3500
          "materialRequestId": 3
        }
      ]
      )      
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
      if(action==="delete"){
        props.handleEdit("Delete",rowData)
      }
    }


    const template = {
      //  heading: "Order Details For The Period",
        fields: [
          {
            title: "Order No",
            type: "text",
            name: "paymentAmount",
            contains: "text",
            inpprops: {},
        },
          
           
          {
            title: "Product Name",
            type: "text",
            name: "productName",
            contains: "text",
            inpprops: {},
        },
        {
          title: "GSM",
          type: "text",
          name: "paymentAmount",
          contains: "text",
          inpprops: {},
      },
      {
        title: "Size A",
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

    function onSubmit(values) {
        console.log(values);


    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Manufacturing">


<CreateForm
                      template={template}
                      rowwise={rowWiseFields}
                      rowColors={rowColors}
                     // watchFields={["dealerDirectCustomer","customer","purchaseDate","unit"]}
                      validate={validate}
                      onSubmit={onSubmit}
                      onCancel={props.onCancel}
                    //  defaultValues={defaultValues}
                      btButtons={
                        <div>
                           <Table /*  data={props.selectedItems} */ data={data} cols={ProdEditTable(showFormHandler,props.handleEdit,actions)} ></Table>
                           </div> }
                      buttonName="Save"
                      
                  ></CreateForm>


            </Popupcard>

        </div>
    );
}
export default ProdEdit;


