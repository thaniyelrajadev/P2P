import React, { useState, useEffect, useCallback , useContext} from "react";
import CreateForm from "../../../Components/Forms/CreateForm";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import { Row,Button,Modal } from 'react-bootstrap'
import AuthContext from "../../../store/auth-context";
import Ctheme from "../../../Components/Ctheme/Ctheme";
import SimpleCard from "../../../UI/cards/SimpleCard";
import { alertActions } from "../../../store/alert-slice";
import { useSelector, useDispatch } from "react-redux";
import classes from "../ServicePo/serviceItems.module.css";
import ServiceItems from "./ServiceItems";


const styles = {
  upper: {
    
    padding: "0", // Add the padding property here
  },
  upperRow: {
    margin: '.5rem .5rem 0 .5rem',
    padding: '0 1rem 0 1rem',
    backgroundColor: Ctheme.colors.dg,
    borderRadius:'1rem'
  },
  uppertitle: {
    borderBottomLeftRadius: '0',
    borderBottomRightRadius: '0',
    backgroundColor:Ctheme.colors.ttle,
  },
};
const rowWiseFields = 3;
const rowColors = ["#fff"];
const suppliers =[];
const custs = [];

function ServiceEntry(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [requestNo,setRequestNo]= useState(props.reqNo);
  //const[rowData,setRowData]=useState({});
  const [companyId,setCompanyId]=useState(0)
  const [suppId,setSuppId]=useState(0)
  const dispatch = useDispatch();
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  
  const [showFormParams,setShowformparams]=useState({
    showForm:false,
    selectedForm:<></>,
    selectedItem:{ id:0,
        productName: "",
        cusName: "",  
        part: "",
        quantity: "",
        cost: ""
        }
})

const AlertHandler = (alertContent, alertType) => {
  dispatch(
    alertActions.showAlertHandler({
      showAlert: !showAlert,
      alertMessage: alertContent,
      alertVariant: alertType,
    })
  );
};


const hideFormHandler=()=>{
  setShowformparams({...showFormParams,
      showForm:false,
      selectedForm:"",
      selectedItem:{...showFormParams.selectedItem,...{ id:0,
          productName: "",
          cusName: "",
          part: "",
          quantity: "",
          cost: "",
          }}
  })
 
  }

  
  function onSubmit(values) {
    
    console.log(values);
  
  }

  const template = {
    heading: "New Sales Invoice Entry",
    fields: [
      {
        title: "PO Date",
        type: "date",
        name: "poDate",
        contains: "date",
        validationProps: "Po Date is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },{
        title: "Company",
        type: "select",
        name: "companyId",
        contains: "Select",
        options: [
          { value: "", label: "Select" },
        { value: "Cumpany 1", label: "Cumpany 1" },
        { value: "Cumpany 2", label: "Cumpany 2" },
       
      ]
      },
      {
        title: "Supplier",
        type: "select",
        name: "supplierId",
        contains: "Select",
        options: [
          { value: "", label: "Select" },
        { value: "Supplier 1", label: "Supplier 1" },
        { value: "Supplier 2", label: "Supplier 2" },
       
      ]
      },{
        title: "Delivery Address",
        type: "textarea",
        name: "deliveryAddress",
        contains: "textarea",
        validationProps: "Delivery Address is required",
        inpprops: {
          md:4
        },
      },{
        title: "Payment Terms",
        type: "select",
        name: "paymentTerms",
        validationProps: "Please select Payment Terms",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Advance_Payment", label: "Advance Payment" },
          { value: "LC", label: "LC" },
          { value: "CAD", label: "CAD" },
          { value: "Immediate_After_Delivery", label: "Immediate After Delivery" },
          { value: "Seven_Days_Credit_From_Dod", label: "7 Days Credit From DOD" },
          { value: "Fifteen_Days_Credit_From_Dod", label: "15 Days Credit From DOD" },
          { value: "Thirty_Days_Credit_From_Dod", label: "30 Days Credit From DOD" },
          { value: "FourtyFive_Days_Credit_From_Dod", label: "45 Days Credit From DOD" },
          { value: "Ninety_Days_Credit_From_Dod", label: "90 Days Credit From DOD" },
        ],
      },{
        title: "Payment Remarks",
        type: "textarea",
        name: "paymentRemarks",
        contains: "textarea",
        validationProps: "Delivery Address is required",
        inpprops: {
          md:4
        },
      },{
        title: "Delivery Terms",
        type: "select",
        name: "deliveryTerms",
        validationProps: "Please select Delivery Terms",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "DAP", label: "DAP" },
          { value: "Ex_works", label: "Ex Works" },
          { value: "CIF", label: "CIF" },
          { value: "C_And_F", label: "C&F" },
          { value: "FOB", label: "FOB" },
          { value: "DDP", label: "DDP" },
          { value: "DDU", label: "DDU" }
        ],
      },{
        type: "hidden",
         name: 'userId',
         contains:"hidden",
         
          },{
            type: "hidden",
             name: 'termsAndConId',
             contains:"hidden",
             value:1,
              },
    
    ],
  };
  
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log('logged')
   
  }
  const navTemplate = {
    heading: "Sales Invoice",
    fields: [
    
    ],
  };
  return (
    <div className={!props.popClass &&  classes.entryMaincontainer} >
   {/*  <><NavCreateForm template={navTemplate}
      bottonShow={true}/>
       </> */}

   { <Modal size="xl" show={showFormParams.showForm} onHide={hideFormHandler} >
        <Modal.Header closeButton >
          <Modal.Title style={{textAlign:"center"}}>Enter Po Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>}
      <div className={!props.popClass && classes.bookingContainer}>
    <CreateForm
      template={template}
      rowwise={rowWiseFields}
      rowColors={rowColors}
      watchFields={["supplierId","companyId"]}
      validate={validate}
      onSubmit={onSubmit}
      onCancel={props.onCancel}
      
    
      btButtons={<><ServiceItems
        
        />
        <Row className="col-12 d-flex justify-content-end">
              <Button type="submit" name="save" variant="primary" className={classes.btnEx}>
                Submit
              </Button>
              <Button  type="submit" name="draft" variant="secondary" className={classes.btnEx}>
                Save Draft
              </Button>
              <Button variant="danger" name="clear"  type="button" className={classes.btnEx}>
                Cancel
              </Button>
            </Row>
        </>}
    ></CreateForm>
    </div>
    </div>
   
  );
}




export default ServiceEntry;


