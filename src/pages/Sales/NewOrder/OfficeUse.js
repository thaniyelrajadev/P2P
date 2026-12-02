import React, { useState, useEffect, useCallback, useRef } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateFormNew from '../../../Components/Forms/CreateFormNew';
import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Main.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';


const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];
function OfficeUse(props) {

const {handleEdit, selectedItem} = props;

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [defaultValues, setDefaultValues] = useState(selectedItem);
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
        title: "Sheets",
        type: "text",
        name: "noOfSheets",
        contains: "text",
        inpprops: {
         
        },
      },
      {
        title: "Ream Weight",
        type: "text",
        name: "reamWeight",
        contains: "text",
        inpprops: {
         
        },
      },
      {
        title: "Core ID",
        type: "select",
        name: "coreID",
        contains: "Select",
        options: [
            { value: "", label: "Select" },
          { value: "3", label: "3 inches" },
          { value: "6", label: "6 inches" },
          { value: "12", label: "12 inches" },
          
         
        ],
      },
      {
        title: "Ream OD",
        type: "select",
        name: "reamOD",
        contains: "Select",
        options: [
            { value: "", label: "Select" },
          { value: "90", label: "90 cms" },
          { value: "95", label: "95 cms" },
          { value: "100", label: "100 cms" },
          { value: "105", label: "105 cms" },
          { value: "110", label: "110 cms" },
          { value: "115", label: "115 cms" },
          { value: "120", label: "120 cms" },
          { value: "125", label: "125 cms" },
          { value: "130", label: "130 cms" },
          
         
        ],
      },
      {
        title: "Comments",
        type: "textarea",
        name: "comments",
        contains: "textarea",
     //   validationProps: "projectDescribtion is required",
        inpprops: {
            md: 4
        },
    },
    {
      title: "CC Date",
      type: "date",
      name: "ccDate",
      contains: "date",
      inpprops: {
          format: "dd/mm/yy",
      },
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
      try {
          // Call handleEdit function with the provided values
          await handleEdit("Edit", values);
  
          // If handleEdit completes successfully, call onCancel function
          props.onCancel();
      } catch (error) {
          // Handle any errors that occur during handleEdit
          console.error("Error occurred during handleEdit:", error);
      }
  }
  
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Office Use Only"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                 //  watchFields={["customerType","country"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName="Save Order"

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default OfficeUse;


