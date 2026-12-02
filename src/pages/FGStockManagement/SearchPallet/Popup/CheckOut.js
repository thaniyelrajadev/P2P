import React, { useState, useEffect,useCallback } from 'react';
import {
  SearchCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm,Popupcard
  } from '../../../../Components/CommonImports/CommonImports'



const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];
function CheckOut(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [defaultValues, setDefaultValues] = useState( props.selectedItem);

    const [units, setUnits] = useState(props.units ? props.units :[{ value: "", label: "Select" }]);
    const [pallets, setPallets] = useState(props.pallets ? props.pallets :[{ value: "", label: "Select" }]);
    const [rack, setRack] = useState(props.rack ? props.rack :[{ value: "", label: "Select" }]);
    const [zone, setZone] = useState(props.zone ? props.zone : [{ value: "", label: "Select" }]);
    const [product, setProduct] = useState(props.product ? props.product : [{ value: "", label: "Select" }]);

    const [data, setData] = useState([]);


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
        title: 'Number Of Bundles',
        type: 'disabled',
        name: 'noBundles',
        contains: 'text',
       //  value:props.selectedItem.poInitialAmount,
        inpprops:{},
      },
      {   
        title: 'Balance Bundles',
        type: 'disabled',
        name: 'balanceBundles',
        contains: 'text',
        // value:props.selectedItem.balanceBundles,
        inpprops:{},
      },
      {
        title: "Bundles Taken",
        type: "text",
        name: "bundlesTaken",
        contains: "text",
        inpprops: {
          ...(props?.selectedItem?.balanceBundles >= 0 && {max: parseFloat(props.selectedItem.balanceBundles)}) ,
          isPositive : true
        },
      },
      {   
        title: 'Number Of Reams',
        type: 'disabled',
        name: 'noOfReams',
        contains: 'text',
       //  value:props.selectedItem.poInitialAmount,
        inpprops:{},
      },
      {   
        title: 'Balance Reams',
        type: 'disabled',
        name: 'balanceReams',
        contains: 'text',
        // value:props.selectedItem.balanceBundles,
        inpprops:{},
      },
      {
        title: "Reams Taken",
        type: "text",
        name: "reamsTaken",
        contains: "text",
        inpprops: {
          ...(props?.selectedItem?.balanceReams >= 0 && {max: parseFloat(props.selectedItem.balanceReams)}) ,
          isPositive : true
        },
      },
      {
        title: "Order Number",
        type: "text",
        name: "orderNumber",
        contains: "text",
        inpprops: {
         
        },
      },
      {
        title: "Remarks",
        type: "textarea",
        name: "checkOutRemarks",
        contains: "textarea",
        inpprops: {
            md: 8
        },
    },
    {
        type: "hidden",
        name: "transactionId",
        contains: "text",
        inpprops: {
          minlength: 0,
          maxlength: 999999,
        },
      },
      
       ],
      };
    
      
      const validateValues = async (bundlesTaken) => {

       if(bundlesTaken){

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
      validateValues(watchValues[0]);
      setPrevWatchValues([...watchValues]);
    }
  }
    
    /*
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;

        if (watchValues[0] != ""  && watchValues[0] != selectedType) {
          
          setSelectedType(watchValues[0]);
                 }
        if (watchValues[1] != ""  && watchValues[1] != selectedCountry) {
          
          setSelectedCountry(watchValues[1]);
          validateCountry(watchValues[1]);
        }


    } */

    

     
    async function onSubmit(values) {
        values.reamsTaken = !isNaN(parseFloat(values.reamsTaken)) && parseFloat(values.reamsTaken) > 0 
        ? parseFloat(values.reamsTaken) 
        : 0;
        values.balanceBundles=Number(values.balanceBundles)-Number(values.bundlesTaken)
        values.balanceReams=Number(values.balanceReams)-Number(values.reamsTaken)
        console.log("typeof values.balanceBundles",typeof values.balanceBundles,values.balanceBundles,values.transactionId)
        // values.totalWeight = (parseFloat(values.bundlesTaken) * parseFloat(values.bundleWeight)) + 
        // (parseFloat(values.reamsTaken) *( parseFloat(values.reamWeight) || 0));
        props.saveFunction({...values});
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                 title = {`Check Out Pallet - ${props.selectedItem?.rackMaster?.rackNumber ?? "N/A"}`}

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                   watchFields={["bundlesTaken"]}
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

export default CheckOut;


