import React, { useCallback, useEffect, useRef, useState,useContext } from "react";
import classes from "./DelChellan.module.css";
import * as FaIcons from "react-icons/fa";
import CreateForm from '../../Components/Forms/CreateForm';
import { Button, Row, Table, alertActions, api, useDispatch, useFetch, useHistory, useSelector } from "../../Components/CommonImports/CommonImports";
import { useLocation } from "react-router-dom/cjs/react-router-dom.min";
import { DelChellanTable } from "./DelChellanTable";
import { generateToken } from "../../Components/GenerateToken";
import { values } from "faker/lib/locales/az/commerce/color";
import PoItemsDcTable from "./PoItemsDcTable";
import NewTable from "../../Components/NewTable/NewTable";

const rowWiseFieldsWiz = 4;
const rowWiseFields = 4;
const rowColors = ["#00000"];
const SHOW_STEPPER = true;

const DispatchForm = (props) => {
    const location = useLocation();


    const {
    
        selectedItemsWiz =false,
       
        
    } = location.state || props || {};
    
    

const[defaultValues,setDefaultValues]=useState(selectedItemsWiz ? selectedItemsWiz : {})


const [step, setStep] = useState(1);


  
  const [waiting, setWaiting]=useState(false);
  const activityId = useSelector((state) => state.sideBar.activityId);
  const activityTittle = useSelector((state) => state.sideBar.activityTittle);
  

const { get, post, response, loading, error } = useFetch({ data: [] });
  


const history = useHistory()
const dispatch = useDispatch();



const pathName = location.pathname;

const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
  state.alertProps.showAlert,
  state.alertProps.alertMessage,
  state.alertProps.alertVariant,
]);

const [showModal, selectedForm, selectedData] = useSelector((state) => [
  state.modalProps.showModal,
  state.modalProps.selectedForm,
  state.modalProps.selectedData,
]);


const AlertHandler = (alertContent, alertType) => {
  dispatch(
    alertActions.showAlertHandler({
      showAlert: !showAlert,
      alertMessage: alertContent,
      alertVariant: alertType,
    })
  );
};






      const returnTemplate = {
        fields: [
            {
                title: "Transportation Mode",
                type: "text",
                name: "transMode",
                contains: "text",
                inpprops: {
                 },
              },{
                title: "Transport Company",
                type: "text",
                name: "transCompany",
                contains: "text",
                inpprops: {
                 },
              },{
                title: "Transport Company",
                type: "text",
                name: "vechicleNo",
                contains: "text",
                inpprops: {
                 },
              },  {
                title: "Dispatch Date",
                type: "date",
                name: "dipactchDate",
                contains: "date",
                inpprops: {
                  format: "dd/mm/yy",
                        },
              },{
                title: "As Instructed By",
                type: "text",
                name: "instructBy",
                contains: "text",
                inpprops: {
                 },
              }
         
        ],
      };
      
      function validate(watchValues, methods) {
        const { setValue } = methods;
      
      }
      
  
         
        const actions = ["edit"];

        const showFormHandler = (item, action) => () => {

           

        }


  
  async function onSubmitReturn(values) {
   await UpdateTransport(values)
  }
  


  const UpdateTransport = async (values) => {

    console.log(" sent values ====>", values)
    const returnObject = await post(
      api + "/dcChellan/updateTransport",
      values
    );
console.log("retunItem",returnObject)


  if(returnObject){
    AlertHandler("Tranport Details updated", "success");
    history.push("/common/Dc");
  }else{
      // throw new Error(retunItem?.message || "Failed to update received qty");
      AlertHandler(returnObject?.error || "Failed to update", "danger");
    }
  
    
  };


  const allSteps = [
   
    {
      id: "Dispatch",
      title: "Dispatch",
      icon: <FaIcons.FaList />,
      render: () => (
        <>
         
            <CreateForm
              key="Dispatch"
              template={returnTemplate}
              rowwise={rowWiseFieldsWiz}
              rowColors={rowColors}
              validate={validate}
              onSubmit={onSubmitReturn}
              onCancel={props.onCancel}
              defaultValues={defaultValues}
              buttonName="Save"
            />
        


        </>
      ),
    },
  ].filter(Boolean);
  

  const steps = allSteps;

  
const renderContent = () => steps[step - 1]?.render?.() || null;




  const progress = SHOW_STEPPER == false ? 0 : ((step - 1) / (steps.length - 1)) * 100;



  const requestsave = async (values) => {
    console.log(" values ====>", values)
   
  let poApi = null;


  const payload = {
    ...values
    
  };


    const newPo = await post(api + poApi, payload);  

    console.log("newPo",  newPo)
  
    if (response.ok) {
  
      AlertHandler("Saved Successfully", "success");
  
  
  
        history.push("/common/Dc")
        
     
            
        
    } else {
    
      AlertHandler(newPo?.error || "Failed To Save", "danger");
  
    
  
        history.push("/common/Dc")
        
    
    }
     
  };

  


  return (
    <div className={classes.wizardContainer}>
   
      {/* ---------- CARD ---------- */}
      <div className={classes.wizardCard}>
        <div className={classes.greenHeader}>
        <div className={classes.headerTitle}>
  {steps[step - 1]?.title}
</div>


        </div>

        {/* ---------- STEP CONTENT ---------- */}
        <div className={classes.stepContent}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};


export default DispatchForm
