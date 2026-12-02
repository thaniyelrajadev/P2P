import React, { useState, useEffect, useCallback, useRef } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateFormNew from '../../../Components/Forms/CreateFormNew';
import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';


const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];
function NewCustomer(props) {

const {selctType, selectedItem} = props;
useEffect(() => {
  console.log("country Props ====>", props.country);
}, [props.country]);

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [defaultValues, setDefaultValues] = useState( props.selectedItem);
    const [selectedType, setSelectedType] = useState("");
    const [selectedCountry, setSelectedCountry] = useState("");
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




    const template = {
      fields: [
        {
          title: "Type",
          type: "select",
          name: "customerType",
          contains: "Select",
          options: [
            { value: "Dealer", label: "Dealer" },
            { value: "Customer", label: "Customer" },
            { value: "Direct Customer", label: "Direct Customer" },
            
            
           
          ],
        },
       
        ...(selectedType === "Customer" || selctType === "Customer" ? [
          {
            title: "Customer Name",
            type: "text",
            name: "customerName",
            contains: "text",
            inpprops: {
             
            },
            

          },
          {
            title: "Customer Code",
            type: "text",
            name: "customerCode",
            contains: "text",
            inpprops: {
              
            },
          },
         
          {
            title: "Dealer Name",
            type: "select",
            name: "dealerId",
            contains: "Select",
            options: props.consigneName
          },
        
         
         
         
          
      ] : [
        
        
        
...(selectedType === "Direct Customer" || selctType === "Direct Customer" ? [
  {
    title: "Direct Customer Name",
    type: "text",
    name: "customerName",
    contains: "text",
    inpprops: {
     
    },
  },
  {
    title: "Direct Customer Code",
    type: "text",
    name: "customerCode",
    contains: "text",
    inpprops: {
     
    },
  },
  ] :[
  

    {
      title: "Dealer Name",
      type: "text",
      name: "customerName",
      contains: "text",
      inpprops: {
       
      },
    },
    {
      title: "Dealer Code",
      type: "text",
      name: "customerCode",
      contains: "text",
      inpprops: {
       
      },
    },
  
  ]),
  
  ]),
  
      
        
        {
          title: "Country",
          type: "select",
          name: "country",
          contains: "Select",
          options: props.country
        },
        {
          title: "Region",
          type: "select",
          name: "region",
          contains: "Select",
          options: props.region,
        },
        {
          title: "Pan",
          type: "text",
          name: "pan",
          contains: "text",
          inpprops: {
           
          },
        },
        {
          title: "Gst",
          type: "text",
          name: "customerGst",
          contains: "text",
          inpprops: {
           
          },
        },
        {
          title: "Mobile No",
          type: "text",
          name: "mobileNo",
          contains: "text",
          inpprops: {
           
          },
          
        },
        {
          title: "Contact Person",
          type: "text",
          name: "contactPerson",
          contains: "text",
          inpprops: {
           
          },
        },
        {
          title: "Email Id",
          type: "text",
          name: "emailId",
          contains: "email",
          inpprops: {
           
          },
        },
        {
          title: "Address",
          type: "textarea",
          name: "customerAddress",
          contains: "textarea",
         
          inpprops: {
              md: 4
          },
      },
      {
        title: "State",
        type: "text",
        name: "custState",
        contains: "text",
        inpprops: {
         
        },
      },
        {
          title: "Customer Category",
          type: "disabled",
          name: "customerCategory",
          contains: "text",
          inpprops: {
           
          },
          
        },
        {
          title: "Customer Segment",
          type: "select",
          name: "customerSegment",
          contains: "Select",
          options: props.segment
        },
       {
          title: "Payment Terms",
          type: "select",
          name: "paymentTerms",
          contains: "Select",
          options: props.payTerms
        },
    /*    {
          title: "Inco Terms",
          type: "select",
          name: "incoTerms",
          contains: "Select",
          options: [
            { value: "", label: "Select" },
            { value: "EX-Works", label: "EX-Works" },
            { value: "Others", label: "Others" },
          
          ],
        }, */
        
        ...(props.selectedItem.id ? [
          {
              title: "Is Active",
              type: "select",
              name: "active",
              contains: "Select",
              options: [
                  { value: "Select", label: "Select" },
                  { value: true, label: "Yes" },
                  { value: false, label: "No" },
              ],
          }
      ] : []),
    
        {
          type: "hidden",
          name: "id",
          contains: "text",
          inpprops: {
            minlength: 0,
            maxlength: 999999,
          },
        },
        
      ],
    };
      
    const validateValues = async (param1, param2) => {
      if (param1) {
          setSelectedType(param1);
      }
      if (param2) {
          if (param2 === "India") {
              setDefaultValues({"customerCategory": "Domestic",id:selectedItem.id});
          } else {
              setDefaultValues({"customerCategory": "Export",id:selectedItem.id});
          }
      }
  };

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
      validateValues(watchValues[0], watchValues[1]);
      setPrevWatchValues([...watchValues]);
    }
  }
    
    /*
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;

        if (watchValues[0] != ""  && watchValues[0] != selectedType) {
          
          setSelectedType(watchValues[0]);
                 }
        if (watchValues[1] != ""  && watchValues[1] != selectedCountry) {
          
          setSelectedCountry(watchValues[1]);
          validateCountry(watchValues[1]);
        }


    } */
    async function onSubmit(values) {
        props.customerSave({...values});
     
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="New Customer"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                   watchFields={["customerType","country"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName="Save"

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default NewCustomer;


