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
import NewRegion from './NewRegion';
import RegionTable from './Table/RegionTable';
import NewTerms from './NewTerms';
import NewDiscount from './NewDiscount';
import CreateForm from '../../../Components/Forms/CreateForm';
import NewTable from "../../../Components/NewTable/NewTable";




const rowWiseFields = 4;

function RegionMaster(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [regions,setRegions] = useState ([]);

  


  const loadInitialRegion = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialRegions = await get(api+"/regionMaster/regionMaster");
    if (response.ok) setRegions(initialRegions);
    console.log("iNrEGION",initialRegions)
    console.log(initialRegions)
  }, [get, response]);

  useEffect(() => { loadInitialRegion() }, [loadInitialRegion]) // componentDidMount

  const  regionSave = async (Region)=>{
    const newRegion = await post(api+'/regionMaster/create', Region)
    if (response.ok) {
      if(Region.id){
        setRegions(regions.map((reg) => reg.id === Region.id ? Region : reg))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Region Updated Successfully","success")
      }else{
        setRegions([...regions, newRegion])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Region Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Customer Details Failed To Save","danger")
    }
  }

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


  const actions = ["Add","Edit","NewTerms","NewDiscount"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
     if (action === "Add") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '34%',
            modalLeft: '31%',
            selectedForm: (
              <NewRegion
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                regionSave = {regionSave}
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "Edit") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '34%',
            modalLeft: '31%',
            selectedForm: (
              <NewRegion
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                regionSave = {regionSave}
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "NewTerms") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '34%',
            modalLeft: '31%',
            selectedForm: (
              <NewTerms
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                regionSave = {regionSave}
                regionId={item.id}
              />
            ),
            showModal: true,
          })
        );
      }
      else if (action === "NewDiscount") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '68%',
          modalLeft: '16%',
            selectedForm: (
              <NewDiscount
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                //regionSave = {regionSave}
                regionId={item.id}
              />
            ),
            showModal: true,
          })
        );
      }
    };
    

  const template = {
  //  heading: "Region Search",
    fields: [
      {   
        
        
        title: "Region Name",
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
     {/*  <SimpleCard
      >
        <NavCreateForm
          AddbuttonName="Add"
            onHeaderClick={showFormHandler({}, "Add")}
          bottonShow={showModal}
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
        title="Region Search"
        buttonName="Add"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search" /> </SearchCard>


      <SimpleCard md={12}>
   
<Table cols={RegionTable(showFormHandler, actions)}
          data={regions} striped
          rows={10} /> 
      </SimpleCard> */}

      <NewTable
                  cols={RegionTable(
                    showFormHandler,
                    actions
                    
                  )}
                  data={regions}
                  striped
                  
                  rows={25}
                  title="Region Search"
                  showPlusCircle={true}
                  handleAddClick={showFormHandler({},"Add")}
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

export default RegionMaster;


