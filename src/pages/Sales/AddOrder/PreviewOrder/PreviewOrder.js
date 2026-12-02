import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard, NewTable, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, MaterialItemForm
} from '../../../../Components/CommonImports/CommonImports'
import PreviewOrderTable from './PreviewOrderTable';

function PreviewOrder(props) {

  const { get, post, response, loading, error, put } = useFetch({ data: [] });
  const [data, setData] = useState(props?.orderItems || [])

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

  const showFormHandler = (item, action) => async () => {
    if (action == "Edit") {
     
    }
  }

  return (
    <>
        {/* <CreateForm /> */}
        <NewTable cols={PreviewOrderTable(showFormHandler,props?.defaultValues)}
          data={data}
          striped
          rows={100}
        />
    </>
  );
}

export default PreviewOrder;


