import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Popupcard,CreateForm,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes} from '../../../../Components/CommonImports/CommonImports'
  

const rowWiseFields = 4;
const rowcolumns = [2, 2, 3, 3, 3];
const rowColors = ["#d9d8d7", "#d9d8d7", ];
function FgTransfer(props) {

const {selctType, selectedItem} = props;
useEffect(() => {
  console.log("selectedItem",selectedItem);
}, [selectedItem]);

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [defaultValues, setDefaultValues] = useState( props.selectedItem);
    const [selectedType, setSelectedType] = useState("");
    const [selectedCountry, setSelectedCountry] = useState("");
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
                legend:"FG Transfer From", 
                title: "Customer Name",
                type: "text",
                name: "customerName",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer From", 
                title: "Order Number",
                type: "text",
                name: "orderNumber",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer From", 
                title: "Product",
                type: "text",
                name: "product",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer From", 
                title: "GSM",
                type: "text",
                name: "gsm",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer From", 
                title: "Size A",
                type: "text",
                name: "sizeA",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer From", 
                title: "Size B",
                type: "text",
                name: "sizeB",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer From", 
                title: "Stock Quantity",
                type: "text",
                name: "stockQuantity",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer From", 
                title: "Serial Number",
                type: "text",
                name: "serialNumber",
                contains: "text",
                inpprops: {},
              },
            
          




              {
                legend:"FG Transfer To", 
                title: "Customer Name",
                type: "text",
                name: "customerName",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer To", 
                title: "Order Number",
                type: "text",
                name: "orderNumber",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer To", 
                title: "Product",
                type: "text",
                name: "product",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer To", 
                title: "GSM",
                type: "text",
                name: "gsm",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer To", 
                title: "Size A",
                type: "text",
                name: "sizeA",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer To", 
                title: "Size B",
                type: "text",
                name: "sizeB",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer To", 
                title: "Stock Quantity",
                type: "text",
                name: "stockQuantity",
                contains: "text",
                inpprops: {},
              },
              {
                legend:"FG Transfer To", 
                title: "Serial Number",
                type: "text",
                name: "serialNumber",
                contains: "text",
                inpprops: {},
              },
            
    
        {
          type: "hidden",
          name: "id",
          contains: "text",
          inpprops: {
            minlength: 0,
            maxlength: 999999,
          },
        },
        
      ],
    };
      
    const validateValues = async (param1, param2) => {
      if (param1) {
          setSelectedType(param1);
      }
      if (param2) {
          if (param2 === "India") {
              setDefaultValues({"customerCategory": "Domestic",id:selectedItem.id});
          } else {
              setDefaultValues({"customerCategory": "Export",id:selectedItem.id});
          }
      }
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
      validateValues(watchValues[0], watchValues[1]);
      setPrevWatchValues([...watchValues]);
    }
  }
    
    async function onSubmit(values) {
        props.customerSave({...values});
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Transfer Order"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    rowcolumns={rowcolumns}
                   watchFields={["customerType","country"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName="Save"

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default FgTransfer;


