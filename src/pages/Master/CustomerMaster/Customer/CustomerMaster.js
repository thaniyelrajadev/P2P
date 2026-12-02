import React, { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, { downloadLink } from '../../../../Api';
import useFetch, { Provider } from "use-http";
import CustomerTable from './Table/CustomerTable';
import NewCustomer from './NewCustomer';
import OtpEmail from '../../UserMaster/OtpEmail';
import OTPVerification from './OTPVerification';
import CustomerLogin from './CustomerLogin';
import FileUpload from "./Popup/FileUpload"
import OtherContacts from "./Popup/OtherContacts"
import { NewTable, useHistory } from '../../../../Components/CommonImports/CommonImports';
import AddDeliveryAddress from './Popup/AddDeliveryAddress';
import { filterActions } from '../../../../store/filter-slice';
import AddSalesExecutive from './Popup/AddSalesExecutive';
import AddPriceList from './Popup/AddPriceList';

const rowWiseFields = 4;

function CustomerMaster(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });

  const [customers, setCustomers] = useState([]);
  const activityId = useSelector((state) => state.sideBar.activityId);
  const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);

  const [country, setCountry] = useState([{ value: "", label: "Select" }]);
  const [region, setRegion] = useState([{ value: "", label: "Select" }]);
  const [segment, setSegment] = useState([{ value: "", label: "Select" }]);
  const [payTerms, setPayTerms] = useState([{ value: "", label: "Select" }]);
  const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
  const [userNames, setUserNames] = useState([{ value: "", label: "Select" }]);
  const [initialDealer, setInitialDealer] = useState([]);
  const [allCustomers, setAllCustomers] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const searchFields = [
    { label: "Customer Name", name: "customerName", type: "text", required: true },
    {
      name: "activityId",
      type: "hidden",
    }
  ];
  const [filters, setFilters] = useState(filtersData ? {
    customerName: filtersData?.customerName || '',
    activityId: filtersData?.activityId || ''
  } : {
    customerName: '',
    activityId: ''
  });

  const handleFilterClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const history = useHistory();

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleApplyFilter = async () => {
    const orderapi = "/customerMaster/searchCustomers";
    const returnObject = await post(api + orderapi, { ...filters, "random": Math.random() });
    if (returnObject.length > 0) {
      setCustomers(returnObject)
    } else {
      setCustomers([])
    }
    dispatch(
      filterActions.setFilters({
        ...filters, activityId: activityId
      })
    )
    handleClose();
  };

  const loadInitialCustomers = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadUser = await post(api+`/users/loadOptionsBasedOnRoleWise`,{rand: Math.random()});
    const initialCusts = await get(api + `/customerMaster/customerMaster?random=${Math.random()}`);
    const initialDealer = await get(api + `/customerMaster/loadDealerOptions?random=${Math.random()}`);
    const initialDealerObj = await get(api + `/customerMaster/loadInitialDealerObj?random=${Math.random()}`);
    const initialCountry = await get(api + `/country/loadOptions?random=${Math.random()}`);
    const initialRegion = await get(api + `/regionMaster/loadOptions?random=${Math.random()}`);
    const initialSegment = await get(api + `/customerSegment/loadOptions?random=${Math.random()}`);
    const loadAllCustomers = await post(api + "/customerMaster/loadAllCustomers", { "rand": Math.random() });
    const initialPaymentTerms = await post(api + "/paymentTermsForCO/getAllPaymentTerms", { "rand": Math.random() });
    console.log("initialSegment", initialPaymentTerms)

    if (loadAllCustomers.length > 0)
      setAllCustomers(loadAllCustomers)

    if (initialCountry) {
      setCountry([...country, ...initialCountry])
    }

    if (initialRegion) {
      setRegion([...region, ...initialRegion])
    }

    if (initialSegment) {
      setSegment([...segment, ...initialSegment])

    }
    if(loadUser.length>0){
      setUserNames([{value:"",label:"Select"},...loadUser])
    }

    if (initialPaymentTerms) {

      setPayTerms([...payTerms, ...initialPaymentTerms])
    }
    if (initialCusts.length > 0) {
      if (filtersData && filtersData?.activityId === activityId) {
        const filtered = initialCusts.filter((item) => {
          return Object.entries(filtersData).every(([key, value]) => {
            if (["activityId"].includes(key)) return true;
            if (value === "" || value === null || value === undefined) return true;

            const itemValue = item[key] !== null && item[key] !== undefined ? item[key].toString().toLowerCase() : "";
            const filterValue = value.toString().toLowerCase();
            return itemValue.includes(filterValue);
          });
        });
        setCustomers(filtered);
      }
      else
        setCustomers(initialCusts);
      setConsigneName([...consigneName, ...initialDealer])
    }

    if (initialDealerObj.length > 0) {
      setInitialDealer(initialDealerObj)
    }
  }, [get, response]);

  useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount


  const   customerCreate = async (Customer) => {
    const customerData = Number(Customer.id) > 0 ? Customer : { ...Customer, active: true, custStatus: "Created", kycStatus: "Pending" };

    console.log("receivedcust", customerData)

    const newCustomer = await post(api + '/customerMaster/create', customerData)
    console.log("newCustomer", newCustomer)
    if (response.ok) {
      if (customerData.id) {
        setCustomers(customers.map((cust) => cust.id === customerData.id ? customerData : cust))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Updated Successfully", "success")
      } else {
        setCustomers([...customers, newCustomer])
        dispatch(modalActions.hideModalHandler())
        AlertHandler(<p>Customer Created Successfully. <br /> Confirmation Mail with OTP has been sent to customer , Please collect the OTP & verify email</p>, "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Customer Details Failed To Save", "danger")
    }
  }

  const customerSave = async (Customer) => {
    const customerData = Number(Customer.id) > 0 ? Customer : { ...Customer, active: true };

    console.log("receivedcust", customerData)
    const newCustomer = await post(api + '/customerMaster/create', customerData)
    console.log("newCustomer", newCustomer)
    if (response.ok) {
      if (customerData.id) {
        setCustomers(customers.map((cust) => cust.id === customerData.id ? customerData : cust))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Updated Successfully", "success")
      } else {
        setCustomers([...customers, newCustomer])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Created Succesfully", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Customer Details Failed To Save", "danger")
    }
  }

  const customerSaveEdit = async (Customer) => {
    const customerData = Number(Customer.id) > 0 ? Customer : { ...Customer, active: true };

    console.log("receivedcust", customerData)
    const newCustomer = await post(api + '/customerMaster/customerSaveEdit', customerData)
    console.log("newCustomer", newCustomer)
    if (response.ok) {
      if (customerData.id) {
        setCustomers(customers.map((cust) => cust.id === newCustomer.id ? newCustomer : cust))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Updated Successfully", "success")

      } else {
        setCustomers([...customers, newCustomer])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Customer Created Succesfully", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Customer Details Failed To Save", "danger")
    }
  }

  const customerOtpSave = async (Customer) => {

    const newCustomer = await post(api + '/customerMaster/verify-otp', { ...Customer, custStatus: "Email Verified" })

    if (response.ok) {
      setCustomers(customers.map((cust) => cust.id === Customer.id ? { ...Customer, custStatus: "Email Verified" } : cust))
      dispatch(modalActions.hideModalHandler())
      AlertHandler("OTP Verified Successfully", "success")


    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("The OTP you entered is incorrect.", "danger");

    }
  }

  const ResendOtp = async (Customer) => {

    const newCustomer = await post(api + '/customerMaster/resentotp', { ...Customer, rand:Math.random() })
    if (response.ok) {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("OTP has been Resent to this email", "success")
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Failed to Send OTP to this email.", "danger");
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

  const handleApprove = async (values) => {
    const obj = await post(api + `/customerMaster/approveKyc`, values);
    if (response.ok) {
      setCustomers(prev => prev.map(p => p.id === obj.id ? obj : p))
      AlertHandler("KYC Completed", "success")
    } else {
      AlertHandler("KYC Failed Verification", "danger")
    }
  }

  const actions = ["Add", "Edit", "ResentOTP", "OTPVerification"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '48%',
          modalLeft: '26%',
          selectedForm: (
            <NewCustomer
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              customerSave={customerCreate}
              country={country}
              consigneName={consigneName}
              region={region}
              segment={segment}
              payTerms={payTerms}
              initialDealer={initialDealer}
              customers={customers}
              allCustomers={allCustomers}
              userNames={userNames}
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
          modalWidth: '48%',
          modalLeft: '26%',
          selectedForm: (
            <NewCustomer
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              customerSave={customerSaveEdit}
              country={country}
              consigneName={consigneName}
              region={region}
              segment={segment}
              payTerms={payTerms}
              selctType={item.customerType}
              initialDealer={initialDealer}
              customers={customers}
              allCustomers={allCustomers}
              userNames={userNames}
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "ResentOTP") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '27%',
          modalLeft: '38%',
          selectedForm: (
            <OtpEmail
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              customerSave={ResendOtp}
              country={country}
              consigneName={consigneName}
              region={region}
              segment={segment}
              payTerms={payTerms}
              selctType={item.customerType}
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "OTPVerification") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '33%',
          modalLeft: '30%',
          selectedForm: (
            <OTPVerification
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              customerSave={customerOtpSave}
              country={country}
              consigneName={consigneName}
              region={region}
              segment={segment}
              payTerms={payTerms}
              selctType={item.customerType}
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "login") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },

            selectedForm: (
              <CustomerLogin
                onCancel={() => dispatch(modalActions.hideModalHandler())}
                selectedItem={{ ...item }}
                setCustomer={setCustomers}
              />
            ),
            showModal: true,
          })
        );
    } else if (action === "kyc") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <FileUpload
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              handleApprove={handleApprove}
              entryId={item?.id}
              // entryType={"Customer Kyc"}
              entryType={item?.customerType}
              title={`KYC Documents For ${item?.customerName}`}
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "otherContacts") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '60%',
          modalLeft: '17%',
          selectedForm: (
            <OtherContacts
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "addDeliveryAddress") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '60%',
          modalLeft: '17%',
          selectedForm: (
            <AddDeliveryAddress
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            />
          ),
          showModal: true,
        })
      );
    }
    else if(action === "SalesUser"){
       dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '65%',
          modalLeft: '15%',
          selectedForm: (
            <AddSalesExecutive
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              userNames={userNames}
              showForm={false}
            />
          ),
          showModal: true,
        })
      );
    }
     else if(action === "price"){
       dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '65%',
          modalLeft: '15%',
          selectedForm: (
            <AddPriceList
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              showForm={false}
            />
          ),
          showModal: true,
        })
      );
    }
    // else if(action === "discount"){
    //   history.push("/master/discountMaster",{item:item});
    // }
    
  };


  const template = {
    // heading: "Customer Search",
    fields: [
      {


        title: "Customer Name",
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
        title="Customer Search"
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
          buttonName="Search" /> </SearchCard> */}

      <SimpleCard md={12}>
        <NewTable cols={CustomerTable(showFormHandler, actions,(()=> AlertHandler("Please Verify Kyc Documents to create customer portal login.", "danger")))}
          data={customers} striped
          rows={25}
          title={"Customer Search"}
          showPlusCircle={true}
          handleAddClick={showFormHandler({}, "Add")}
          searchFields={searchFields}
          handleFilterClick={handleFilterClick}
          anchorEl={anchorEl}
          handleClose={handleClose}
          filters={filters}
          handleFilterChange={handleFilterChange}
          setFilters={setFilters}
          handleApplyFilter={handleApplyFilter}
          filterColor={filters?.customerName ? "red" : "green"}
        />

        {/* <Table cols={CustomerTable(showFormHandler, actions)}
          data={customers} striped
          rows={10} /> */}
      </SimpleCard>
    </div>
  );
}

export default CustomerMaster;


