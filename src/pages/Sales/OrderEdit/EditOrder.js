import React, { useState, useEffect, useCallback } from 'react';
import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Main.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';
import SimpleCard from '../../../UI/cards/SimpleCard';
import NavCreateForm from '../../../Components/Forms/NavCreateForm';
import Instruction from '../NewOrder/popup/Instruction';
import { Button, Col, Row } from 'react-bootstrap';
import CreateFormNew from '../../../Components/Forms/CreateFormNew';
import { useLocation } from 'react-router-dom';
import OrderGridTable from './Table/OrderGridTable';
import Table from '../../../Components/tables/Table';
import OfficeUse from '../NewOrder/OfficeUse';
import OrderItems from './OrderItems';

const rowColors = ["#f2f2f0"];

function EditOrder(props) {
  const userType = localStorage.getItem("userType")
  const { selectedItem, orderItems, reset, } = props;
  console.log(selectedItem);
  const { get, post, put, response, loading, error } = useFetch({ data: [] });
  const [data, setData] = useState([]);
  const [defaultValues, setDefaultValues] = useState(reset);
  const [saveOrderItems, setSaveOrderItems] = useState(orderItems.map((item, index) => ({
    ...item,
    uniqueId: index + 1, // Adding uniqueID starting from 1
  })));
  const [orderData,setOrderData]=useState({})

  const [unit, setUnit] = useState(props.unit);
  const [customerName, setCustomerName] = useState(props.customerName);
  const [consigneName, setConsigneName] = useState(props.consigneName);
  const [payTerms, setPayTerms] = useState(props.payTerms);
  const [selectedPODate, setSelectedPODate] = useState(selectedItem.purchaseDate);
  const [showOrderItem, setShowOrderItem] = useState(false);
  
  const rowWiseFields = showOrderItem ?2:4;

  const [selectedUnit, setSelectedUnit] = useState(selectedItem.unit);
  const [quality, setQuality] = useState(props.quality);
  const [commentsVal, setCommentsVal] = useState({ comments: '', ccDate: '' });
  const [selectedCust, setSelectedCust] = useState("");
  const [selectedCons, setSelectedCons] = useState("");
  const [range, setRange] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(orderItems.length > 0 ? orderItems[0].noOfSheets : "");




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


  const actions = ["Instruction"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Instruction") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '68%',
          modalLeft: '16%',
          selectedForm: (
            <Instruction
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
            //   saveDetails = {editDetails}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action == "item") {
      setShowOrderItem(true)
      setOrderData({})
      // dispatch(
      //   modalActions.showModalHandler({
      //     selectedData: { ...item },
      //     modalWidth: '68%',
      //     modalLeft: '16%',
      //     selectedForm: (
      //       <OrderItems
      //         saveOrder={saveOrder}
      //         onCancel={props.onCancel}
      //         orderItems={orderItems}
      //         selectedPODate={selectedPODate}
      //         selectedUnit={selectedUnit}
      //         handleEdit={handleEdit}
      //         quality={quality}
      //         range={range}
      //         selectedCategory={selectedCategory}
      //       />
      //     ),
      //     showModal: true,
      //   })
      // );
    }
    else if (action === "Delete") {
      handleEdit(action, item)
    }
    else if (action == "Edit") {
      setShowOrderItem(true)
       setOrderData(item)
      // dispatch(
      //   modalActions.showModalHandler({
      //     selectedData: { ...item },
      //     modalWidth: '68%',
      //     modalLeft: '16%',
      //     selectedForm: (
      //       <OrderItems
      //         saveOrder={saveOrder}
      //         selectedItem={item}
      //         onCancel={props.onCancel}
      //         orderItems={orderItems}
      //         selectedPODate={selectedPODate}
      //         selectedUnit={selectedUnit}
      //         handleEdit={handleEdit}
      //         quality={quality}
      //         range={range}
      //         selectedCategory={selectedCategory}
      //       />
      //     ),
      //     showModal: true,
      //   })
      // );
    }
    else if (action === "Office") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '48%',
          modalLeft: '26%',
          selectedForm: (
            <OfficeUse
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              handleEdit={handleEdit}
            />
          ),
          showModal: true,
        })
      );
    }
  }

  const fetchQualityByUnit = useCallback(async (unitName) => {
    try {

      const propsquality = await get(api + `/productMaster/listQualityByUnit/${unitName}`);
      if (response.ok) {
        setQuality([{ value: "", label: "Select" }, ...propsquality]);
      }
    } catch (error) {
      console.error("Error fetching quality by unit:", error);
    }
  }, [get]); // Only recreate the function if `get` changes


  const loadInitialRanges = useCallback(async (machine) => {
    const initialreg = await post(api + `/productMaster/listByMachineName`, { "machineName": machine });

    if (response.ok) {
      setRange(initialreg)
    }
  }, [post]);
  useEffect(() => {
    // Call the API with the default unit value
    if (defaultValues.unit) {
      fetchQualityByUnit(defaultValues.unit);
      loadInitialRanges(defaultValues.unit)
    }
  }, [defaultValues.unit, defaultValues.unit, fetchQualityByUnit]); // Trigger the effect whenever defaultValues.unit or fetchQualityByUnit changes



  const template = {
    fields: [
      /*    {   legend:"Customer Details",
          title: "Company",
          type: 'select',
              name: 'company',
              contains: 'Select',
              options: [
                 
                { value: 'Sripathi Paper & Boards Pvt Ltd', label: 'Sripathi Paper & Boards Pvt Ltd' },
                { value: 'Company 2', label: 'Company 2' },
               

              ]
      }, */
      // ...(userType == "Internal" ? [{
      //   legend: "Customer Details",
      //   title: 'Unit',
      //   type: 'select',
      //   name: 'unit',
      //   contains: 'Select',
      //   options: unit,
      // },] : []),
      {
        legend: "Customer Details",
        title: "PO Number",
        type: "text",
        name: "poNumber",
        contains: "text",
        inpprops: {},
      },
      {
        legend: "Customer Details",
        title: "PO Date",
        type: "date",
        name: "purchaseDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      },

      ...(userType == "Internal" ? [{
        legend: "Customer Details",
        title: "Dealer Name / Direct Customer",
        type: 'select',
        name: 'dealerDirectCustomer',
        contains: 'Select',
        options: consigneName,
      },
      {
        legend: "Customer Details",
        title: "Address",
        type: "textarea",
        name: "address2",
        contains: "textarea",
        //validationProps: "projectDescribtion is required",
        inpprops: {
          // md: 3
        },
      },

      {
        legend: "Customer Details",
        title: "GST Number",
        type: "text",
        name: "gstNumber2",
        contains: "text",
        inpprops: {},
      },
      {
        legend: "Customer Details",
        title: "Customer",
        type: 'select',
        name: 'customer',
        contains: 'Select',
        options: customerName,
      },
      {
        legend: "Customer Details",
        title: "Address",
        type: "textarea",
        name: "address1",
        contains: "textarea",

        inpprops: {
          // md: 3
        },
      }, {
        legend: "Customer Details",
        title: "GST Number",
        type: "text",
        name: "gstNumber1",
        contains: "text",
        inpprops: {},
      },] : []),

      {
        legend: "Customer Details",
        title: "Delivery Address",
        type: "textarea",
        name: "deliveryAddress",
        contains: "textarea",
        //validationProps: "projectDescribtion is required",
        inpprops: {
          md: 3
        },
      },
      // {
      //   legend: "Customer Details",
      //   title: "Order Type",
      //   type: 'select',
      //   name: 'orderType',
      //   contains: 'Select',
      //   options: [
      //     { value: '', label: 'Select' },
      //     { value: 'Export', label: 'Export' },
      //     { value: 'Domestic', label: 'Domestic' },


      //   ]
      // },
      // {
      //   legend: "Customer Details",
      //   title: "Payment Terms",
      //   type: "select",
      //   name: "paymentTerms",
      //   contains: "Select",
      //   options: payTerms
      // },
      // {
      //   legend: "Customer Details",
      //   title: "Insurance",
      //   type: 'select',
      //   name: 'insurance',
      //   contains: 'Select',
      //   options: [
      //     { value: '', label: 'Select' },
      //     { value: 'Yes', label: 'Yes' },
      //     { value: 'No', label: 'No' },

      //   ]
      // },
       /* {   legend:"Customer Details",
title: "Order Type",
type: 'select',
    name: 'orderType',
    contains: 'Select',
    options: [
      { value: '', label: 'Select' },
      { value: 'Export', label: 'Export' },
      { value: 'Domestic', label: 'Domestic' },
     

    ]
},
*/
    ],
  };
  /*
      useEffect(() => {
        if (selectedItem) {
            const { orderItems, ...rest } = selectedItem;
            console.log("neworderitems for edit",orderItems)
            console.log(" for edit",rest)
            setSaveOrderItems(orderItems);
            //reset.ccd=ccd.split('T')[0]                 
            setDefaultValues(rest);
          //  setData(rest);
        }
    }, [selectedItem]); */

  /*useEffect(() => {
    if (selectedItem) {
      const { orderItems, ...rest } = selectedItem;
       // Adding uniqueID to orderItems
      const orderItemsWithUniqueID = orderItems.map((item, index) => ({
        ...item,
        uniqueID: index + 1, // Adding uniqueID starting from 1
      }));
        setSaveOrderItems(orderItemsWithUniqueID);
      setDefaultValues(rest);
    }
  }, [selectedItem]); */
  /*  useEffect(() => {
 setCustomerName([{value:reset.customer,label:reset.customers.customerName}])
   }, [reset]);  */
  const loadCust = async (idOne, idTwo, PoDate, unitName) => {
    if (idOne) {
      const customerResponse = await get(api + `/customerMaster/${idOne}`);
      if (response.ok) {
        console.log("customerResponse", customerResponse)
        setDefaultValues({

          address1: customerResponse.customerAddress,
          gstNumber1: customerResponse.customerGst,
          orderType: customerResponse.customerCategory
        });

      }
      else { console.log("Customer Details Fetch Failed") }
    }


    if (idTwo) {
      const consigneeResponse = await get(api + `/customerMaster/${idTwo}`);
      const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": idTwo });
      if (consigneeResponse) {
        console.log("consigneeResponse", consigneeResponse)
        setDefaultValues({

          address2: consigneeResponse.customerAddress,
          gstNumber2: consigneeResponse.customerGst,

        });

      }
      if (customerList) {

        setCustomerName([{ value: "", label: "Select" }, ...customerList])
      }

    }


    if (PoDate) {
      setSelectedPODate(PoDate);

    }
    if (unitName) {
      loadInitialRanges(unitName)
      console.log("selected unit Name", unitName)


      setSelectedUnit(unitName);
      const qualityByUnit = await get(api + `/productMaster/listQualityByUnit/${unitName}`);
      if (qualityByUnit && response.ok) {
        console.log("selected unit qualityByUnitqualityByUnit", qualityByUnit)
        setQuality([{ value: "", label: "Select" }, ...qualityByUnit]);
      }
    }
  };
  /* const roleSave = async (Role) => {
     const updatedValues = { ...Role, comments: commentsVal.comments, ccDate: commentsVal.ccDate, orderItems: saveOrderItems };
   setData(updatedValues)
     console.log("sent data", updatedValues);
     const newRole = await put(api+'/api/orders/update', updatedValues);
     if (response.ok) {
       console.log("received data", updatedValues);
       dispatch(modalActions.hideModalHandler());
       AlertHandler("Order Updated Successfully", "success");
       console.log("newRole", newRole);
     } else {
       AlertHandler("Order Not Updated", "danger");
     }
   }
   */
  /*  const comWatchedValues = (values) => {
     setCommentsVal({ ...commentsVal, comments: values[0], ccDate: values[1] });
 
     console.log("comments", commentsVal)
     console.log("val", values)
   }; */

  const handleEdit = (action, rowData) => {

    if (action === "Delete") {
      setSaveOrderItems(saveOrderItems => (
        saveOrderItems.filter(obj => obj.uniqueId != rowData.uniqueId)
      ));
    }
    if (action === "Add") {
      // Find the maximum uniqueID
      const maxUniqueID = saveOrderItems.reduce((maxID, item) => Math.max(maxID, item.uniqueId), 0);
      // Assign a unique ID one higher than the maximum
      const newOrderItem = {
        ...rowData,
        uniqueId: maxUniqueID + 1
      };
      setSaveOrderItems([...saveOrderItems, newOrderItem]);
      setShowOrderItem(false)
    }

    if (action === "Edit") {
      setSaveOrderItems(saveOrderItems.map((ord) => (ord.uniqueId === rowData.uniqueId ? rowData : ord)));
      setShowOrderItem(false)
    }
  }


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

    if (watchValues[0] != "") {

      loadCust(watchValues[0], watchValues[1], watchValues[2], watchValues[3]);

    }
    else if (watchValues[1] != "") {

      loadCust(watchValues[0], watchValues[1], watchValues[2], watchValues[3]);
    }
    else if (watchValues[2] != "") {
      loadCust(watchValues[0], watchValues[1], watchValues[2], watchValues[3]);
    }
    else if (watchValues[3] != "") {


      loadCust(watchValues[0], watchValues[1], watchValues[2], watchValues[3]);
    }



  }

  const saveOrder = (values) => {
    // Update order items state with new order
    setSaveOrderItems([...saveOrderItems, values]);

  }
  function onSubmit(values) {

    if (values.clicked === "Save") {
      console.log("check values");
      //const updatedValues = { ...values, comments: commentsVal.comments, ccDate: commentsVal.ccDate, orderItems: saveOrderItems };
      const updatedValues = { ...values, coDetails: saveOrderItems };

      props.orderSave({ ...updatedValues });
    }

  }

  return (
    <div className={classes.container}>
      <Popupcard
        title="Existing Order"
      >
        <>
          <Row style={{ width: "100%" }}>

            <Col md={showOrderItem?6:12}>


              <CreateFormNew
                template={template}
                rowwise={rowWiseFields}
                // rowColors={rowColors}
                watchFields={["customer", "dealerDirectCustomer", "purchaseDate", "unit"]}
                validate={validate}
                onSubmit={onSubmit}
                onCancel={props.onCancel}
                defaultValues={defaultValues}
                btButtons={
                  <>
                    <Row className="">
                      < Col className="d-flex justify-content-end">
                        <Button onClick={showFormHandler({}, "item")} name="Search" variant="secondary" className='m-1'>
                          Add Product
                        </Button>
                      </Col>
                    </Row>
                    <div style={{ padding: "0 1.5rem", marginTop: "10px" }}>
                      <Table data={saveOrderItems} cols={OrderGridTable(showFormHandler, actions)} rows={5}></Table>
                      <Button onClick={showFormHandler({}, "Instruction")} style={{ marginTop: "25px" }}>Instruction</Button>
                    </div >
                  </>
                }
                buttonName="Save"
              //   btButtons=

              //   buttonName="Save"

              ></CreateFormNew>

            </Col>
            <Col md={6}>
              {showOrderItem && <OrderItems
                selectedItem={orderData}
                saveOrder={saveOrder}
                orderItems={saveOrderItems}
                //   commentWatchVal={comWatchedValues}
                handleEdit={handleEdit}
                defaultValues={defaultValues}
                selectedPODate={selectedPODate}
                selectedUnit={selectedUnit}
                quality={quality}
                range={range}
                selectedCategory={selectedCategory}
                changedNo={Math.random()}
              />}
            </Col>
          </Row></>


        {/*
<details  style={{ backgroundColor: 'white' }}>
  <summary>Instructions: ALL FIELDS ARE IMPORTANT AND NEEDS TO BE FILLED IN ORDER TO PROCESS THE ORDER</summary>
  
</details>

                      */}

        {/* <Button onClick={showFormHandler({}, "Instruction")}>Instruction</Button> */}


      </Popupcard>

    </div>
  );
}

export default EditOrder;


