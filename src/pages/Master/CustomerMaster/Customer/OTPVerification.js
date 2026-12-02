import React, { useState, useEffect, useCallback, useRef } from 'react';
import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';
import api from "../../../../Api"


const rowWiseFields = 1;

function OTPVerification(props) {
  const { roles } = props

  const { get, post, response, loading, error } = useFetch({ data: [] });

  const [data, setData] = useState([])
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [userType, setUserType] = useState("");

  useEffect(() => {
    loadInitialData()
  }, [])

  const loadInitialData = useCallback(async () => {
    const obj = await post(api + `/customerMaster/getAllKycDocuments`, { "rand": Math.random() });
    if (obj.length > 0)
      setData(obj)
  }, [])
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


  const actions = ["Add", "AddBooking", "status", "payment", "document"];
  const showFormHandler = (item, action) => () => {
    console.log(action);

  };


  const template = {
    fields: [

      {
        title: "OTP",
        type: "text",
        name: "otp",
        contains: "text",
        inpprops: {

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
    props.customerSave({ ...values });
    console.log("values", values)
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
          btButtons={
            <div style={{
              backgroundColor: "#f9f9f9",
              padding: "16px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              maxWidth: "500px"
            }}>
              <p style={{ fontWeight: "bold", color: "#333", marginBottom: "8px" }}>
                Notes:
              </p>
              <p style={{ marginBottom: "12px", color: "#555" }}>
                An email will be sent to the customer Requesting the following KYC documents:
              </p>

              {data.length > 0 ? (
                <ol style={{ paddingLeft: "20px", color: "#444" }}>
                  {data.map((p, index) => (
                    <li key={index} style={{ marginBottom: "6px" }}>
                      {p.fileName}
                    </li>
                  ))}
                </ol>
              ) : (
                <p style={{ fontStyle: "italic", color: "#999" }}>No documents required.</p>
              )}
            </div>
          }
        ></CreateForm>


      </Popupcard>

    </div>
  );
}

export default OTPVerification;


