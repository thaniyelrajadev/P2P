import React, { useState, useEffect,useCallback } from 'react';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, {downloadLink} from '../../../Api';
import useFetch, { Provider } from "use-http";
import NavCreateForm from '../../../Components/Forms/NavCreateForm';
import ApprovalTable from './Table/ApprovalTable';
import NewStatus from './NewStatus';
import ReviseDatePdf from './Popup/ReviseDatePdf';
import CreateForm from '../../../Components/Forms/CreateForm';
import SearchCard from '../../../UI/cards/SearchCard';

const rowWiseFields = 3;

function ApprovalSearch(props) {
 
  const [data, setData] = useState([ ]);
  const [updateDate, setUpdateDate] = useState({});
  const [isRequestInProgress, setIsRequestInProgress] = useState(false);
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
  

  const loadInitialRegion = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialRegions = await get(api+"/regionMaster/regionMaster");
    const lastUpdatedDate = await post(api+`/approval/getLastUpdateDate`,{"regionName": "Chennai", "unitName": "PM 1"});

    const oldPriceLoadOptions = await post(api+`/approval/getLastUpdateDate`,{"regionName": "Chennai", "unitName": "PM 1"});

  
    console.log("lastUpdatedDate", lastUpdatedDate);
    if (initialRegions){

      setData([
      /*  { regionName: "Export" },
        { regionName: "Over All" }, */
        ...initialRegions,
      ]);
    
if (lastUpdatedDate){
   setUpdateDate({"priceRevisedDate":lastUpdatedDate})}
    }
  }, [get, post, response]);

  useEffect(() => { loadInitialRegion() }, [loadInitialRegion]) // componentDidMount


  const handlePrint = async (item, unitVal) => {
    //
    const { regionName, countryName } = item;
    
    const Domestic = '/approval/report';
    const Export = '/approval/export-report'
    const printApi = countryName === 'India' ? Domestic : Export;
    
    
   try{
        const approval = await post(api + printApi,
        {"regionName":regionName, 
        "unitName":unitVal, 
        "priceRevisedDate": updateDate.priceRevisedDate,
        "random":Math.random()
        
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
 
  const actions = ["approval","print","viewRevisedPdf"];
  const showFormHandler = (item, action, unitVal) => () => {
    console.log(action);
    if (action === "approval") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '38%',
            modalLeft: '31%',
           
            selectedForm: (
              <NewStatus
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                region={item.regionName}
                unit={unitVal}

              />
            ),
            showModal: true,
          })
        );
      }   else if (action === "print") {
        console.log("printreceived")
        handlePrint(item, unitVal)
      }
    
      else if (action === "viewRevisedPdf") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '38%',
            modalLeft: '31%',
           
            selectedForm: (
              <ReviseDatePdf
                onCancel={()=>dispatch(modalActions.hideModalHandler())}
                selectedItem={{...item}}
                region={item.regionName}
                unit={unitVal}

              />
            ),
            showModal: true,
          })
        );
      } 
  };
  
  const template = {
    //heading:"Approval Search",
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

 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    

   

  }

  function onSubmit(values) {
    console.log(values);
   
    
  }
  const machineNames = localStorage.getItem('machineName');
  const columnsToShow = [...machineNames.split(','),"Region"]
  
  return (
    
    <div className={classes.container}>
     {/*  <SimpleCard 
      
        
        >
        <NavCreateForm
        AddbuttonName=""
          onHeaderClick={showFormHandler({}, "Add")}
          template={template}
          rowwise={rowWiseFields}
         validate={validate}
         onSubmit={onSubmit}
          onCancel={props.onCancel}
               buttonName="Search"
               bottonShow={true}
        ></NavCreateForm>
   
   </SimpleCard> */}
    <SearchCard
        title="Approval Search"
        buttonName="Add"
      
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Save" /> </SearchCard>



   <SimpleCard md={12}>
    
               <Table cols={ApprovalTable(showFormHandler, actions,columnsToShow)} 
          data={data} 
          approvalDate={updateDate.priceRevisedDate}
            striped
                  rows={25} />
        
  </SimpleCard> 
    </div>
  );
}

export default ApprovalSearch;


