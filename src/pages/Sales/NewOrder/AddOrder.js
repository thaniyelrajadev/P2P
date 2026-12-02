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
import OrderItems from './OrderItems';
import Instruction from './popup/Instruction';
import { Button, Col, Row } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import { format } from 'date-fns';
import OrderGridTable from './Table/OrderGridTable';
import Table from '../../../Components/tables/Table';
import SearchCard from '../../../UI/cards/SearchCard';
import OfficeUse from './OfficeUse';




const rowWiseFields = 4;
const rowColors = ["#fff"];
function AddOrder(props) {


  //const selectedItem = JSON.parse(props.location.state.selectedItem);

  const userType = localStorage.getItem("userType")
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [selectedItem, setSelectedItem] = useState({});
  const [data, setData] = useState([]);
  const [defaultValues, setDefaultValues] = useState({ purchaseDate: new Date().toISOString().split('T')[0] });
  const [orderItems, setOrderItems] = useState([]);
  const [companyName, setCompanyName] = useState([{ value: "", label: "Select" }]);
  const machineNames = localStorage.getItem('machineName');
  const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
    value: machine,
    label: machine,
  })) : [];

  const [unit, setUnit] = useState([{ value: '', label: 'Select' }, ...machineNamesArray]);

  const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
  const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
  const [quality, setQuality] = useState([{ value: "", label: "Select" }]);
  const [commentsVal, setCommentsVal] = useState({ comments: '', ccDate: '' });
  const [range, setRange] = useState([]);
  const [payTerms, setPayTerms] = useState([{ value: "", label: "Select" }]);
  const [selectedPODate, setSelectedPODate] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [orderTypes,setOrderTypes]=useState("")
  const [orderReset, setOrderReset] = useState(false);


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

  const loadInitialCustomers = useCallback(async () => {
    const initialUnit = await get(api + "/unitmaster/loadOptions");
    const initialCust = await get(api + "/customerMaster/loadCustomerOptions");
    const initialConsignee = await get(api + "/customerMaster/loadDealerAndDirectOptions");
    const initialPaymentTerms = await get(api + "/patmentTerms/loadOptions");
    const initialQuality = await get(api + "/productMaster/loadQualityOptions");
    if (response.ok) {
      setUnit([...unit, ...initialUnit])
      setCustomerName([...customerName, ...initialCust])
      setConsigneName([...consigneName, ...initialConsignee])
      setPayTerms([...payTerms, ...initialPaymentTerms])
      setQuality([...quality, ...initialQuality]);
    }
  }, [get, response]);

  useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers])

  const loadInitialRanges = useCallback(async (machine) => {
    const initialreg = await post(api + `/productMaster/listByMachineName`, { "machineName": machine });
    if (response.ok) {
      setRange(initialreg)
    }
  }, [post]);

  const saveOrder = (values) => {
    console.log("recieved uniwue id", values.uniqueId)
    if (values.id) {
      // Update existing row
      setOrderItems(orderItems.map((ord) => (ord.uniqueId === values.uniqueId ? values : ord)));
    } else {
      // Generate a unique uniqueIdentifier for the new row
      const newRowId = orderItems.length + 1;
      // Add the identifier to the values object
      const newRow = { ...values, id: newRowId };

      // Update order items state with new order
      setOrderItems([...orderItems, newRow]);
    }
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
      if(!selectedCategory && !orderTypes){
        AlertHandler("Please Choose Order Type")
         dispatch(modalActions.hideModalHandler())
        return;
      }
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '68%',
          modalLeft: '16%',
          selectedForm: (
            <OrderItems
              saveOrder={saveOrder}
              onCancel={props.onCancel}
              orderItems={orderItems}
              selectedPODate={selectedPODate}
              selectedUnit={selectedUnit}
              handleEdit={handleEdit}
              quality={quality}
              range={range}
              selectedCategory={(selectedCategory!=null && selectedCategory!=""?selectedCategory:orderTypes)}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "Delete") {
      // Update the state with the selected item
      setSelectedItem({ ...item });
      handleEdit(action, item)
    }
    else if (action == "Edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '68%',
          modalLeft: '16%',
          selectedForm: (
            <OrderItems
              saveOrder={saveOrder}
              selectedItem={item}
              onCancel={props.onCancel}
              orderItems={orderItems}
              selectedPODate={selectedPODate}
              selectedUnit={selectedUnit}
              handleEdit={handleEdit}
              quality={quality}
              range={range}
              selectedCategory={selectedCategory}
            />
          ),
          showModal: true,
        })
      );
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

  const template = {
    fields: [

      /* {   legend:"Customer Details",
       title: "Company",
       type: 'select',
           name: 'company',
           contains: 'Select',
           options: [
              
             { value: 'Sripathi Paper & Boards Pvt Ltd', label: 'Sripathi Paper & Boards Pvt Ltd' },
             { value: 'Company 2', label: 'Company 2' },
            

           ]
   }, */
      //Comment by Lokesh
      ...(userType == "Internal" ? [{
        // legend: "Customer Details",
        title: 'Unit',
        type: 'select',
        name: 'unit',
        contains: 'Select',
        options: unit,
        validationProps:"Unit is Required"
      },] : []),
      {
        // legend: "Customer Details",
        title: "PO Number",
        type: "text",
        name: "poNumber",
        contains: "text",
        defaultValue: 100,
        inpprops: {},
         validationProps:"Po No is Required"
      },
      {
        // legend: "Customer Details",
        title: "PO Date",
        type: "date",
        name: "purchaseDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },

      },

      ...(userType == "Internal" ? [{
        // legend: "Customer Details",
        title: "Dealer Name / Direct Customer",
        type: 'select',
        name: 'dealerDirectCustomer',
        contains: 'Select',
        options: consigneName,
        validationProps: "Value is required",
      },
      {
        // legend: "Customer Details",
        title: "Address",
        type: "textarea",
        name: "address2",
        contains: "textarea",
        //validationProps: "projectDescribtion is required",
        inpprops: {
          md: 3
        },
      },

      {
        // legend: "Customer Details",
        title: "GST Number",
        type: "text",
        name: "gstNumber2",
        contains: "text",
        inpprops: {},
      },
      {
        // legend: "Customer Details",
        title: "Customer",
        type: 'select',
        name: 'customer',
        contains: 'Select',
        options: customerName,
        validationProps: "Value is required",
      },
      {
        // legend: "Customer Details",
        title: "Address",
        type: "textarea",
        name: "address1",
        contains: "textarea",

        inpprops: {
          md: 3
        },
      },

      {
        // legend: "Customer Details",
        title: "GST Number",
        type: "text",
        name: "gstNumber1",
        contains: "text",
        inpprops: {},
      },] : []),

      {
        // legend: "Customer Details",
        title: "Delivery Address",
        type: "textarea",
        name: "deliveryAddress",
        contains: "textarea",
        //validationProps: "projectDescribtion is required",
        inpprops: {
          md: 3
        },
      },
      {
        // legend: "Customer Details",
        title: "Order Type",
        type: 'select',
        name: 'orderType',
        contains: 'Select',
        options: [
          { value: '', label: 'Select' },
          { value: 'Export', label: 'Export' },
          { value: 'Domestic', label: 'Domestic' },
        ],
         validationProps:"Order Type is Required"
      },
      {
        // legend: "Customer Details",
        title: "Payment Terms",
        type: "select",
        name: "paymentTerms",
        contains: "Select",
        options: payTerms,
         validationProps:"Payment Terms is Required"
      },
      {
        // legend: "Customer Details",
        title: "Insurance",
        type: 'select',
        name: 'insurance',
        contains: 'Select',
        options: [
          { value: '', label: 'Select' },
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' },
        ],
         validationProps:"Insurance is Required"
      },

    ],
  };
  const loadCust = async (consignee, customer, purchaseDate, unitName,orderTyped) => {
    console.log("consignee", consignee)
    console.log("customer", customer)
    console.log("purchaseDate", purchaseDate)
    console.log("unitName", unitName)
    if (consignee) {
      const consigneeResponse = await get(api + `/customerMaster/${consignee}`);
      const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": consignee });
      if (consigneeResponse) {
        console.log("consigneeResponse", consigneeResponse)
        setDefaultValues((prev) => ({
          ...prev,
          address2: consigneeResponse.customerAddress,
          gstNumber2: consigneeResponse.customerGst,
        }));
        if (selectedCategory !== consigneeResponse.customerCategory
          && consigneeResponse.customerCategory !== "" && consigneeResponse.customerCategory !== undefined) {
          setSelectedCategory(consigneeResponse.customerCategory);
        }
      }
      if (customerList) {
        console.log("customerList", customerList)
        setCustomerName([{ value: "", label: "Select" }, ...customerList])
      }

    }
    if (customer) {
      const customerResponse = await get(api + `/customerMaster/${customer}`);
      if (response.ok) {
        console.log("customerResponse", customerResponse)
        setDefaultValues((prev) => ({
          ...prev,
          address1: customerResponse.customerAddress,
          gstNumber1: customerResponse.customerGst,
          orderType: customerResponse.customerCategory
        }));
        if (selectedCategory !== customer && customerResponse.customerCategory !== "" && customerResponse.customerCategory !== undefined) {
          setSelectedCategory(customerResponse.customerCategory);
        }
      }
      else { console.log("Customer Details Fetch Failed") }
    }

    if (purchaseDate) {
      setSelectedPODate(purchaseDate)
    }

    if (unitName) {
      console.log("unitName", unitName);
      loadInitialRanges(unitName)
      const qualityByUnit = await get(api + `/productMaster/listQualityByUnit/${unitName}`);
      if (qualityByUnit && response.ok) {

        setQuality([{ value: "", label: "Select" }, ...qualityByUnit]);
      }
    }
    if(orderTyped)
      setOrderTypes(orderTyped)
  };

  const roleSave = async (Role) => {
    // Check if orderItems has at least one item
    if (orderItems.length < 1) {
      AlertHandler("Order Items should have at least one item", "danger");
      return;
    }
    //  const updatedValues = { ...Role, comments: commentsVal.comments, ccDate:commentsVal.ccDate, orderItems: orderItems };
    const updatedValues = { ...Role, coDetails: orderItems, orderStatusId: 1 };

    setData(updatedValues)
    console.log("updatedval====>", updatedValues);
    const newRole = await post(api + '/api/orders/create', updatedValues);
    console.log("newRole", newRole);
    if (response.ok) {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Order Saved Successfully", "success");

      // Reset all default values except for purchaseDate
      setDefaultValues({ purchaseDate: defaultValues.purchaseDate, unit: "", poNumber: "", dealerDirectCustomer: "", address2: "", gstNumber2: "", customer: "", address1: "", gstNumber1: "", deliveryAddress: "", orderType: "", paymentTerms: "", insurance: "" });
      // setCommentsVal({ comments: '', ccDate: '' });
      setOrderItems([]);
      setOrderReset(true);

    } else {
      AlertHandler("Failed To Save", "danger");
      // Reset all default values except for purchaseDate
      setDefaultValues({ purchaseDate: defaultValues.purchaseDate, unit: "", poNumber: "", dealerDirectCustomer: "", address2: "", gstNumber2: "", customer: "", address1: "", gstNumber1: "", deliveryAddress: "", orderType: "", paymentTerms: "", insurance: "" });
      // setCommentsVal({ comments: '', ccDate: '' });
      setOrderItems([]);
      setOrderReset(true);
    }

  }

  /* const comWatchedValues = (values) => {
    // setCommentsVal({ ...commentsVal, comments: values[0], ccDate: values[1] });

    console.log("comments",commentsVal)
  }; */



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
      loadCust(watchValues[0], watchValues[1], watchValues[2], watchValues[3],watchValues[4]);
      setSelectedUnit(watchValues[3]);
      setPrevWatchValues([...watchValues]);
    }
  }

  /*function validate(watchValues, errorMethods) {
      let { errors, setError, clearErrors } = errorMethods;

     if (watchValues[0] != "" ) {
        
         loadCust(watchValues[0], watchValues[1], watchValues[3]);
        
      }
     else if (watchValues[1] != "" ) {
       
         loadCust(watchValues[0], watchValues[1], watchValues[3]);
     }
        else if (watchValues[2] != "" ) {
       
          setSelectedPODate(watchValues[2]); // Set the selected PO date
        }
        else if (watchValues[3] != "" ) {
          
          setSelectedUnit(watchValues[3]);
          loadCust(watchValues[0], watchValues[1], watchValues[3]); // Set the selected PO date
        }
      


  }
  */
  const validateOrder = (value) => {
    return orderItems.some(p => p.productQuality == value.productQuality && p.gsm == value.gsm && p.sizeA == value.sizeA && p.sizeB == value.sizeB)

  }

  const handleEdit = (action, rowData) => {

    if (action === "Delete") {
      setOrderItems(orderItems => (
        orderItems.filter(obj => obj.uniqueId != rowData.uniqueId)
      ));
    }
    if (action === "Add") {
      const valid = validateOrder(rowData)
      if (!valid) {
        setOrderItems([...orderItems, rowData]);
        AlertHandler("Item Saved Successfully", "success")
      } else {
        AlertHandler("Duplicate Not Allowed", "danger")
      }

    }

    if (action === "Edit") {
      setOrderItems(orderItems.map((ord) => (ord.uniqueId == rowData.uniqueId ? rowData : ord)));
      AlertHandler("Item Updated Successfully", "success");
      dispatch(modalActions.hideModalHandler())
    }
  }

  function onSubmit(values) {
    console.log(values);
    const updatedValues = { ...values, company: "Sripathi Paper & Boards Pvt Ltd", orderStatusId: 1 };
    roleSave(updatedValues);
  }


  return (
    <div className={classes.container}>
      <SearchCard title="Customer Details" showBut={false}>

        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          rowColors={rowColors}
          watchFields={["dealerDirectCustomer", "customer", "purchaseDate", "unit","orderType"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
          btButtons={
            <>
              <Row className="">
                <Col md={3}></Col>
                < Col className="d-flex justify-content-end">
                  <Button onClick={showFormHandler({}, "item")} name="Search" variant="secondary" className='m-1'>
                    Add Product
                  </Button>
                </Col>
              </Row>
              <div style={{ paddingRight:"10px", marginTop: "5px"}}>
                <Table data={orderItems} cols={OrderGridTable(showFormHandler, actions)} rows={5} title={"Order Item"}></Table>
                <Button onClick={showFormHandler({}, "Instruction")} style={{ marginTop: "25px" }}>Instruction</Button>
              </div >
            </>
          }
          buttonName="Save"

        ></CreateForm>
      </SearchCard>
    </div>
  );
}
export default AddOrder;


