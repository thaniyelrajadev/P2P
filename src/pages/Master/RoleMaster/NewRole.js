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


const rowWiseFields = 1;

function NewRole(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [data,setData]=useState([])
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


    const actions = ["Add","AddBooking","status","payment","document"];
    const showFormHandler = (item, action) => () => {
      console.log(action);
      
    };

   
  const template = {
    fields: [
      {
        title: "Role Name",
        type: "text",
        name: "roleName",
        contains: "text",
        inpprops: {
          minlength: 4,
          maxlength: 80,
        },
      },
      {
        title: "arivedTime", //  "arrivedTime": "2024-05-20T12:46:00.000Z"
        type: "datepicker",
        name: "arivedTime",
        contains: "datetime-local",
        inpprops: {
          minlength: 4,
          maxlength: 80,
        },
      },
  /*    {
        title: "Estimated Start Date",
        type: "datepicker",
        name: "fromDate",
        contains: "date",
        inpprops: {
            format: "dd/mm/yy",
        },
    },
     {
        title: "time", //  "arrivedTime": "2024-05-20T12:46:00.000Z"
        type: "datepicker",
        name: "receivedTime",
        contains: "time",
        inpprops: {
          minlength: 4,
          maxlength: 80,
        },
      }, */
      {
        type: "hidden",
        name: "roleId",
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
      //  props.roleSave({...values});
      console.log("dtepicker",values)
      }
    

    return (
        <div className={classes.container}>
            <Popupcard
                title="Add Role" 

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                  /*   defaultValues={{ arivedTime: "2024-05-26"}} */
                    buttonName="Save"

                ></CreateForm>


            </Popupcard>

        </div>
    );
}

export default NewRole;


