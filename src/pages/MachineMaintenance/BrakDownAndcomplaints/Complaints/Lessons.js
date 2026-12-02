import React, { useState, useEffect,useCallback } from 'react';
import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../Maintenance.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, {downloadLink} from '../../../../Api';
import useFetch, { Provider } from "use-http";
import LessonsTable from "./Table/LessonsTable";
import Popupcard from '../../../../UI/cards/Popupcard';
import Table from '../../../../Components/tables/Table';
import PopupSimpleCard from '../../../../UI/cards/PopupSimpleCard';


const rowWiseFields = 4;

function Lessons(props) {
 
    const [data, setData] = useState([]);

  const { get, post, response, loading, error } = useFetch({ data: [] });
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData,modalWidth,modalLeft] = useSelector((state) => [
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
            title: "Date",
            type: "date",
            name: "date",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
                    },
          },
          {
            title: "Lessons",
            type: "text",
            name: "recReference",
            contains: "text",
            inpprops: {
              minlength: 1,
              maxlength: 80,
              
            },
            
          },
          {
            title: "Learnt",
            type: "text",
            name: "recReference",
            contains: "text",
            inpprops: {
              minlength: 1,
              maxlength: 80,
              
            },
            
          }
    ],
  };

 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    

   

  }

  function onSubmit(values) {
    console.log(values);
   
    setData([...data,values])
  }
  
  return (
    <div className={classes.container}>
      <Popupcard
        title="Lessons"
       
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
         validate={validate}
         onSubmit={onSubmit}
          onCancel={props.onCancel}
               buttonName="Submit"
     
        ></CreateForm>
<PopupSimpleCard>
<Table cols={LessonsTable()} 
         data={data}  striped
                  rows={10} />
                  </PopupSimpleCard>
      </Popupcard>
  
    </div>
  );
}

export default Lessons;


