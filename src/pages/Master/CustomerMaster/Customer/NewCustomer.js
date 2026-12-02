import React, { useState, useEffect, useCallback, useRef } from 'react';
import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';
import api from '../../../../Api';


const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];
function NewCustomer(props) {

  const { selctType, selectedItem } = props;
  useEffect(() => {
    console.log("country Props ====>", props.country);
  }, [props.country]);

  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [initialDealer, setInitialDealer] = useState([{ value: "", label: "Select" }]);
  const [payTerms, setPayTerms] = useState([{ value: "", label: "Select" }]);
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [defaultValues, setDefaultValues] = useState(props.selectedItem);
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
          // { value: "Sub Entity", label: "Sub Entity" },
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
          validationProps: "Customer Name is Required"

        },
        // {
        //   title: "Customer Code",
        //   type: "text",
        //   name: "customerCode",
        //   contains: "text",
        //   inpprops: {

        //   },
        // },
        {
          title: "Country",
          type: "searchSingleSelect",
          name: "country",
          contains: "searchSingleSelect",
          options: props.country,
          validationProps: "Country is Required"
        },
        {
          title: "Dealer Name",
          type: "searchSingleSelect",
          name: "dealerId",
          contains: "searchSingleSelect",
          options: initialDealer,
          validationProps: "Dealer Name is Required"
        },
      ] : selectedType === "Sub Entity" || selctType === "Sub Entity" ? [
        {
          title: "Sub Dealer Name",
          type: "text",
          name: "customerName",
          contains: "text",
          inpprops: {
          },
          validationProps: "Sub Dealer Name is Required"
        },
        // {
        //   title: "Customer Code",
        //   type: "text",
        //   name: "customerCode",
        //   contains: "text",
        //   inpprops: {
        //   },
        // },
        {
          title: "Country",
          type: "searchSingleSelect",
          name: "country",
          contains: "searchSingleSelect",
          options: props.country,
          validationProps: "Country is Required"
        },
        {
          title: "Dealer Name",
          type: "searchSingleSelect",
          name: "dealerId",
          contains: "searchSingleSelect",
          options: initialDealer,
          validationProps: "Dealer Name is Required"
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
            validationProps: "Dealer Name is Required"
          },
          // {
          //   title: "Direct Customer Code",
          //   type: "text",
          //   name: "customerCode",
          //   contains: "text",
          //   inpprops: {

          //   },
          // },
          {
            title: "Country",
            type: "searchSingleSelect",
            name: "country",
            contains: "searchSingleSelect",
            options: props.country,
            validationProps: "Country is Required"
          },
        ] : [


          {
            title: "Dealer Name",
            type: "text",
            name: "customerName",
            contains: "text",
            inpprops: {
            },
            validationProps: "Dealer Name is Required"
          },
          // {
          //   title: "Dealer Code",
          //   type: "text",
          //   name: "customerCode",
          //   contains: "text",
          //   inpprops: {

          //   },
          // },
          {
            title: "Country",
            type: "searchSingleSelect",
            name: "country",
            contains: "searchSingleSelect",
            options: props.country,
            validationProps: "Country is Required"
          },
        ]),

      ]),




      {
        title: "Region",
        type: "searchSingleSelect",
        name: "region",
        contains: "searchSingleSelect",
        options: props.region,
        validationProps: "Region is Required"
      },
      //    {
      //   title: "Credit Limit Value (INR)",
      //   type: "text",
      //   name: "creditLimitValue",
      //   contains: "text",
      //   inpprops: {

      //   },
      // },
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
        validationProps: "Customer GST No is Required"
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
        // validationProps: "Email Id is Required"
      },
      {
        title: "Address",
        type: "textarea",
        name: "customerAddress",
        contains: "textarea",
        inpprops: {
          md: 8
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
        title: "Pincode",
        type: "text",
        name: "pincode",
        contains: "text",
        inpprops: {
        },
        validationProps: "Pincode is Required"
      },
      // {
      //   title: "Customer Category",
      //   type: "disabled",
      //   name: "customerCategory",
      //   contains: "text",
      //   inpprops: {
      //   },
      // },
      // {
      //   title: "Customer Segment",
      //   type: "select",
      //   name: "customerSegment",
      //   contains: "Select",
      //   options: props.segment
      // },
      {
        title: "Payment Terms",
        type: "searchSingleSelect",
        name: "paymentTerms",
        contains: "searchSingleSelect",
        options: payTerms,
        validationProps: "Payment Terms is Required"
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
        title: "Bank Name",
        type: "text",
        name: "bankName",
        contains: "text",
        inpprops: {
        },
      },
      {
        title: "Bank Account Name",
        type: "text",
        name: "bankUserName",
        contains: "text",
        inpprops: {
        },
      },
      {
        title: "Bank Account No",
        type: "text",
        name: "accountNo",
        contains: "text",
        inpprops: {
        },
      },
      {
        title: "IFSC Code",
        type: "text",
        name: "ifscCode",
        contains: "text",
        inpprops: {
        },
      },
      
       {
        title: "Sales Executive",
        type: "searchSingleSelect",
        name: "userId",
        contains: "searchSingleSelect",
        options: props?.userNames,
        inpprops: {
        },
        validationProps: "Sales Executive is Required"
      },
      {
        title: "Price Type",
        type: "select",
        name: "priceType",
        contains: "select",
        options:[{value:"RegionWise",label:"RegionWise"},{value:"UserWise",label:"UserWise"}],
      },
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
        setDefaultValues({ "customerCategory": "Domestic", id: selectedItem.id });
        setInitialDealer([{ value: "", label: "Select" }, ...props?.initialDealer?.filter(p => p.customerCategory === "Domestic").map(({ id, customerName }) => ({
          value: id,
          label: customerName
        }))])
        const initialPaymentTerms = await post(api + `/paymentTermsForCO/getPaymentTermsByOrderType/${"Domestic"}`, { "rand": Math.random() });
        console.log("ini===>", initialPaymentTerms)
        if (initialPaymentTerms.length > 0) {
          setPayTerms([
            { value: "", label: "Select" },
            ...(initialPaymentTerms || []).map(({ paymentTerms }) => ({
              value: paymentTerms,
              label: paymentTerms,
            })),
          ]);
        }
        else {
          setPayTerms([{ value: "", label: "Select" }])
        }
      } else {
        setDefaultValues({ "customerCategory": "Export", id: selectedItem.id });
        setInitialDealer([{ value: "", label: "Select" }, ...props?.initialDealer?.filter(p => p.customerCategory !== "Domestic").map(({ id, customerName }) => ({
          value: id,
          label: customerName
        }))])
        const initialPaymentTerms = await post(api + `/paymentTermsForCO/getPaymentTermsByOrderType/${"Export"}`, { "rand": Math.random() });
        if (initialPaymentTerms.length > 0) {
          setPayTerms([
            { value: "", label: "Select" },
            ...(initialPaymentTerms || []).map(({ paymentTerms }) => ({
              value: paymentTerms,
              label: paymentTerms,
            })),
          ]);
        }
        else {
          setPayTerms([{ value: "", label: "Select" }])
        }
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

  const validateCustomerNameAndGstNo = (val) => {
    if (props?.allCustomers?.some(p => p.customerName?.toLowerCase().trim() === val.customerName?.toLowerCase().trim())) {
      AlertHandler("Customer Name Already Exist", "danger");
      return true;
    } if (props?.allCustomers?.some(p => p.customerGst?.toLowerCase().trim() === val.customerGst?.toLowerCase().trim())) {
      AlertHandler("Customer GST No Already Exist", "danger");
      return true;
    }
    // if (props?.allCustomers?.some(p => p.emailId?.toLowerCase().trim() === val.emailId?.toLowerCase().trim())) {
    //   AlertHandler("Customer Email ID Already Exist", "danger");
    //   return true;
    // }
    return false;
  }

  const validateCustomerNameAndGstNoForEdit = (val) => {
    if (props?.allCustomers?.some(p => p.customerName?.toLowerCase().trim() === val.customerName?.toLowerCase().trim() && p.id != val.id)) {
      AlertHandler("Customer Name Already Exist", "danger");
      return true;
    } if (props?.allCustomers?.some(p => p.customerGst?.toLowerCase().trim() === val.customerGst?.toLowerCase().trim() && p.id != val.id)) {
      AlertHandler("Customer GST No Already Exist", "danger");
      return true;
    }
    // if (props?.allCustomers?.some(p => p.emailId?.toLowerCase().trim() === val.emailId?.toLowerCase().trim() && p.id != val.id)) {
    //   AlertHandler("Customer Email ID Already Exist", "danger");
    //   return true;
    // }
    return false;
  }

  async function onSubmit(values) {
    if (!values.id) {
      if (validateCustomerNameAndGstNo(values)) {
        setDefaultValues(values);
        return;
      }
    } else {
      if (validateCustomerNameAndGstNoForEdit(values)) {
        setDefaultValues(values);
        return;
      }
    }
    props.customerSave({ ...values });

  }

  // && p.customerType !== "Customer"

  return (
    <div className={classes.container}>
      <Popupcard
        title="Customer Details"

      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          // rowcolumns={rowcolumns}
          watchFields={["customerType", "country"]}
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


