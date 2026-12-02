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

function OtpEmail(props) {
const {roles} = props

    const { get, post, response, loading, error } = useFetch({ data: [] });
   
    const [data,setData]=useState([])
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [userType, setUserType] = useState("");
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
        title: "Email",
        type: "text",
        name: "emailId",
        contains: "text",
        inpprops: {
            maxlength: 80,
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address",
            },
          },
      },
      
      {
        type: "hidden",
        name: "id",
        contains: "text",
        inpprops: {
         
        },
      },

      
    ],
  };

  const validateValues = async (userType, param2) => {
   
}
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
   //   setUserType(watchValues[0])
      setPrevWatchValues([...watchValues]);
    }
  }
    async function onSubmit(values) {
     /*  const { userName, personName, departsId, machineName, email, phoneNo, roleId, id } = values;
      const dataToSubmit = {
          userName,
          personName,
          departsId,
          machineName,
          email,
          phoneNo,
          roleId,
          id
      };
      console.log("dataToSubmit", dataToSubmit); */
        props.customerSave({...values});
      console.log("values",values)
      }
    

    return (
        <div className={classes.container}>
            <Popupcard
                title="OTP" 

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                  /*   watchFields={["userType"]} */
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

export default OtpEmail;


