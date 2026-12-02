import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';


const rowWiseFields = 2;
const rowcolumns = [2, 2, 3, 3, 3];
function NewRegion(props) {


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




    const template = {
        fields: [
          {
            title: "Region",
            type: "text",
            name: "regionName",
            contains: "text",
            inpprops: {
             
            },
          },
         
          
          {
            title: "Group",
            type: "text",
            name: "groupName",
            contains: "text",
            inpprops: {
             
            },
          },
          {
            title: "State",
            type: "text",
            name: "stateName",
            contains: "text",
            inpprops: {
             
            },
          },
          {
            title: "Country Name",
            type: "text",
            name: "countryName",
            contains: "text",
            inpprops: {
             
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
      
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;




    }
    async function onSubmit(values) {
        props.regionSave({...values});
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="New Region"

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

export default NewRegion;


