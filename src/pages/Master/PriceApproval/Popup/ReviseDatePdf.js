import React, { useState, useEffect, useCallback, useRef } from 'react';
import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, { downloadLink } from '../../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';
import { format, parse, isValid } from 'date-fns';

const rowWiseFields = 1;
const rowcolumns = [2, 2, 3, 3, 3];
function ReviseDatePdf(props) {

const {selectedItem, region, unit} = props;

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [isRequestInProgress, setIsRequestInProgress] = useState(false);
    const [defaultValues, setDefaultValues] = useState( props.selectedItem);
    const [revisedDate,setRevisedDate]=useState([{ value: "", label: "Select" }]);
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


    const loadInitialPrice = useCallback(async () => {
        // const { ok } = response // BAD, DO NOT DO THIS
               const oldPriceLoadOptions = await post(api+`/approval/approvalLoadOptions`,{"regionName": region, "unitName": unit});
    
      
     
        if (response.ok){
    
            setRevisedDate([...revisedDate,...oldPriceLoadOptions])
      
        }
      }, [get, post, response]);
    
      useEffect(() => { loadInitialPrice() }, [loadInitialPrice]) // componentDidMount
    
    


    const template = {
      fields: [
        {
          title: "Revised Date",
          type: "select",
          name: "prevPrice",
          contains: "Select",
          options: revisedDate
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
  const handlePrint = async (values) => {
  
  const { regionName, countryName } = selectedItem;
 
    const Domestic = '/approval/report';
    const Export = '/approval/export-report'
    const printApi = countryName === 'India' ? Domestic : Export;
  
    
   try{
        const approval = await post(api + printApi,
        {"regionName":region, 
        "unitName":unit, 
        "priceRevisedDate": values.prevPrice
        
           }  );
         // Set a flag to track whether the request is in progress
    let isRequestInProgress = true;
    setIsRequestInProgress(true)
    if (isRequestInProgress) {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Downloading the file. Please wait...", "info");
    }
           if (response.ok){
            isRequestInProgress = false;
            setIsRequestInProgress(false)
            dispatch(modalActions.hideModalHandler());
            AlertHandler("Downloaded the file successfully", "success");
                      window.open(`${downloadLink}${approval}`, '_blank', 'noreferrer');
         
        } else {
          isRequestInProgress = false;
          setIsRequestInProgress(false)
          dispatch(modalActions.hideModalHandler());
          AlertHandler("Failed to Download", "danger");
        }
    } catch (error) {
        console.error("An error occurred:", error);
    }  

  
};
 
    async function onSubmit(values) {
        handlePrint({...values});
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="View Price"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                 
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                   // defaultValues={defaultValues}
                    buttonName="Save"

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default ReviseDatePdf;


