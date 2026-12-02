import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import NavCreateForm from '../../../Components/Forms/NavCreateForm';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import { Col, Row } from "react-bootstrap";
import UnitMasterTable from './Table/UnitMasterTable';
import PriceUpload from './PopUp/PriceUpload';
import { format } from 'date-fns';
import CreateForm from '../../../Components/Forms/CreateForm';
import NewStatus from '../PriceApproval/NewStatus';
import NewTable from "../../../Components/NewTable/NewTable";





const rowWiseFields = 4;

function UnitMasterMenu(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [isRequestInProgress, setIsRequestInProgress] = useState(false);
  const [regions,setRegions] = useState ([{unitname:"PM 1"},
  {unitname:"PM 2"},
  {unitname:"PM 3"},
  {unitname:"PM 4"},
  {unitname:"PM 5"},
  {unitname:"Export"},]);

  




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



  const saveDetails = async (order,action) => {
    const regionRates = "/regionrates/upload";
    const discountRates = "/discountMaster/upload";
    const orderapi = action === "Priceupload" ? regionRates : discountRates;
    
    const formData = new FormData();
    const currentDate = new Date();
    const formattedDate = format(currentDate, 'MMMM-yy');
    formData.append("month", formattedDate);
    formData.append("file", order.file[0]);
  
    // Set a flag to track whether the request is in progress
    let isRequestInProgress = true;
    setIsRequestInProgress(true)
    // Show "Please wait" message if Sendingrequest is true
    if (isRequestInProgress) {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Uploading the file. Please wait...", "info");
    }
  
    // Send the request
    const returnObject = await post(api + orderapi, formData);
  
    // Clear the flag since the request is complete
   console.log("return",returnObject)
  
    // Check if the request was successful
    if (response.ok) {
      isRequestInProgress = false;
      setIsRequestInProgress(false)
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Uploaded the file successfully", "success");
    } else {
      isRequestInProgress = false;
      setIsRequestInProgress(false)
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Failed to upload", "danger");
    }
  };
  


  const actions = ["Priceupload", "TermsUpload","NewStatus"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Priceupload") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
             modalWidth: '48%',
             modalLeft: '26%', 
             selectedForm: (
              <PriceUpload
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveDetails={saveDetails}
                action={action}
               uploadTitle="Price Upload"
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "TermsUpload") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '48%',
            modalLeft: '26%',
            selectedForm: (
              <PriceUpload
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                saveDetails={saveDetails}
                action={action}
                uploadTitle="Terms Upload"
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "NewStatus") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '48%',
            modalLeft: '26%',
            selectedForm: (
              <NewStatus
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
              
              />
            ),
            showModal: true,
          })
        );
      }
    };
    

  const template = {
   // heading: "Unit Search",
    fields: [
       
      {   
        title: "Unit Name",
        type: "text",
        name: "unitSqft",
        contains: "text",
        inpprops: {},
    },
    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [
     
    ],
  };


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
   


  }

  function onSubmit(values) {
    console.log(values);
    

  }
  
  
  return (
    <div className={classes.container} >
    {/*   <SimpleCard
      >
        <NavCreateForm
          AddbuttonName=""
            onHeaderClick={showFormHandler({}, "Add")}
          bottonShow={true}
          template={template}
          rowwise={rowWiseFields}
          //watchFields={["region"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Submit"

        ></NavCreateForm>

      </SimpleCard> */}
       {/* <SearchCard
        title="Unit Search"
        buttonName=""
       
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search" /> </SearchCard>



      <SimpleCard md={12}>
   
<Table cols={UnitMasterTable(showFormHandler, actions)}
          data={regions} striped
          rows={10} /> 
      </SimpleCard>*/}


        <NewTable
            cols={UnitMasterTable(
              showFormHandler,
              actions
              
            )}
            data={regions}
            striped
            
            rows={25}
            title="Unit Search"
            showPlusCircle={true}
            // handleAddClick={showFormHandler({},"Add")}
            template={template}           
            rowwise={rowWiseFields}       
            validate={validate}           
            onSubmit={onSubmit}           
            onCancel={props.onCancel}     
            buttonName="Search"
          />
    </div>
  );
}

export default UnitMasterMenu;






