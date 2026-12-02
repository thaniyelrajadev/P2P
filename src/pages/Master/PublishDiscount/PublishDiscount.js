import React, { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import { modalActions, NewTable, useHistory } from '../../../Components/CommonImports/CommonImports';
import PublishDiscountTable from './PublishDiscountTable';
import GeneralTermsAndConditions from './GeneralTermsAndConditions';

function PublishDiscount(props) {

  const userType = localStorage.userType;
  const { get, post, response, loading, error, put } = useFetch({ data: [] });
  const [data, setData] = useState([]);
  const activityId = useSelector((state) => state.sideBar.activityId);
  const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);
  const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
  const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
  // const [discountStatus, setDiscountStatus] = useState([{ value: "", label: "Select" }]);
  const [approvalDiscountStatus, setApprovalDiscountStatus] = useState([{ value: "", label: "Select" }]);
  const [anchorEl, setAnchorEl] = useState(null);
  const searchFields = [
    { label: "From Date", name: "fromDate", type: "date", required: false },
    { label: "To Date", name: "toDate", type: "date" },
    {
      label: "Dealer/Direct Cust",
      name: "dealerDirectCustomer",
      type: "select",
      options: consigneName,
      onchange: (e) => {
        const dealerId = e.target.value;
        handleDealerChange(dealerId)
      }
    },
    {
      label: "Customer Name",
      name: "customer",
      type: "select",
      // required:true,
      options: customerName
    },
    ...userType === "ClientUser" ? [] : [{
      label: "Approval Status",
      name: "requestDiscountApprovalStatusId",
      type: "select",
      options: approvalDiscountStatus
    }],
    // {
    //   label: "Status",
    //   name: "requestDiscountStatusId",
    //   type: "select",
    //   options: discountStatus
    // },
    {
      name: "activityId",
      type: "hidden",
    }
  ];

  const handleDealerChange = async (dealerId) => {
    const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": dealerId });
    if (response.ok && customerList.length > 0) {
      setCustomerName([{ value: "", label: "Select" }, { value: dealerId, label: "Self" }, ...customerList])
    } else {
      setCustomerName([{ value: "", label: "Select" }, { value: dealerId, label: "Self" }])
    }
  }

  const [filters, setFilters] = useState(filtersData ? {
    fromdate: filtersData?.fromDate || '',
    todate: filtersData?.todate || '',
    dealerDirectCustomer: filtersData?.dealerDirectCustomer || '',
    customer: filtersData?.customer || '',
    requestDiscountApprovalStatusId: filtersData?.requestDiscountApprovalStatusId || '',
    // requestDiscountStatusId: filtersData?.requestDiscountStatusId || '',
    activityId: filtersData?.activityId || ''
  } : {
    fromDate: '',
    toDate: '',
    dealerDirectCustomer: '',
    customer: '',
    requestDiscountApprovalStatusId: '',
    // requestDiscountStatusId: '',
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
    if (e.target.name === "dealerDirectCustomer") {
      handleDealerChange(e.target.value);
    }
  };

  const handleApplyFilter = async () => {
    const obj = await post(api + "/requestDiscountHdr/search", { ...filters, "rand": Math.random() });
    if (obj.length > 0) {
      if (userType === "ClientUser") {
        const filteredData = obj.filter(p => p.dealerDirectCustomer == localStorage.userId && (p.requestDiscountApprovalStatusId === 50 || p.requestDiscountApprovalStatusId === 60))
        setData(filteredData)
      }
      else {
        if (filters?.requestDiscountApprovalStatusId === 40) {
          setData(obj?.filter(p => p.requestDiscountApprovalStatusId === 40))
        } else
          setData(obj?.filter(p => p.requestDiscountApprovalStatusId !== 40))
      }
    } else {
      setData([])
    }
    handleClose();
  };

  const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }]);

  const loadInitialCustomers = useCallback(async () => {

    const obj = await post(api + "/requestDiscountHdr/loadData", { "rand": Math.random() })
    if (obj.length > 0) {
      if (userType === "ClientUser") {
        const filteredData = obj.filter(p => p.dealerDirectCustomer == localStorage.userId && (p.requestDiscountApprovalStatusId === 50 || p.requestDiscountApprovalStatusId === 60))
        setData(filteredData)
      } else {
        const filteredData = obj.filter(p => p.requestDiscountApprovalStatusId === 30)
        setData(filteredData)
      }
    }

    const products = await post(api + `/productGroup/getAllProductGroupsDTO`, { "rand": Math.random() })
    if (products.length > 0) {
      setProductCategory([...productCategory, ...products])
    }

    const initialConsignee = await get(api + `/customerMaster/loadDealerAndDirectOptionsMappedWithSalesUser?rand=${Math.random()}`);
    if (initialConsignee.length > 0) {
      setConsigneName([...consigneName, ...initialConsignee])
    }

    // const loadDiscountStatus =  await post(api+"/requestDiscountHdr/loadReqDiscountStatus",{"rand":Math.random()});
    // if(loadDiscountStatus.length>0)
    //   setDiscountStatus([...discountStatus,...loadDiscountStatus])

    const loadDiscountApprovalStatus = await post(api + "/requestDiscountHdr/loadReqDiscountApprovalStatus", { "rand": Math.random() });
    if (loadDiscountApprovalStatus.length > 0)
      setApprovalDiscountStatus([...approvalDiscountStatus, ...loadDiscountApprovalStatus])
  }, [get, response]);

  useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount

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

  const showFormHandler = (item, action) => async () => {
    console.log(action);
    if (action === "publish") {
      const isConfirm = window.confirm("Confirm you want to Publish");
      if (isConfirm) {
        const obj = await post(api + "/requestDiscountHdr/publishDiscount", { ...item, requestDiscountApprovalStatusId: 50, "rand": Math.random() });
        if (response.ok) {
          setData(prev => prev.map(p => p.requestDiscountId === obj.requestDiscountId ? obj : p));
          AlertHandler("Discount Published Successfully", "success")
        } else {
          AlertHandler("Failed To Publish", "danger")
        }
      }
    } else if (action === "view") {
      history.push("/master/discountMaster", {
        item: item,
        productCategory1: productCategory,
        disable: true,
        showApproval: true
      });
    } else if (action === "Terms") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '75%',
          modalLeft: '15%',
          selectedForm: (
            <GeneralTermsAndConditions
              onCancel={() => dispatch(modalActions.hideModalHandler())}
            />
          ),
          showModal: true,
        })
      );
    }
  };

  return (
    <div className={classes.container} >
      <SimpleCard md={12}>
        <NewTable cols={PublishDiscountTable(showFormHandler)}
          data={data} striped
          rows={25}
          title={userType === "ClientUser" ? "Discount Structure" : data.length > 0 ? "Publish Discount" : "No Discount is Pending For Publish"}
          searchFields={searchFields}
          // showDiscountIcon={true}
          // handleDiscountClick={showFormHandler({},"Terms")}
          handleFilterClick={handleFilterClick}
          anchorEl={anchorEl}
          handleClose={handleClose}
          filters={filters}
          handleFilterChange={handleFilterChange}
          setFilters={setFilters}
          handleApplyFilter={handleApplyFilter}
          filterColor={filters?.fromDate ? "red" : "green"}
        />
      </SimpleCard>
      {userType === "ClientUser" && (
        <div
          className="terms-container"
          style={{
            margin: "2.5rem",
            padding: "2rem",
            // maxWidth: "900px",
            backgroundColor: "#fafafa",
            border: "1px solid #ddd",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.08)",
            lineHeight: "1.7",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            color: "#333",
          }}
        >
          <h4
            style={{
              fontWeight: "700",
              color: "#0a4d8c",
              borderBottom: "2px solid #0a4d8c",
              paddingBottom: "5px",
              marginBottom: "1rem",
            }}
          >
            General Terms and Conditions
          </h4>
          <ol
            style={{
              paddingLeft: "1.5rem",
              marginBottom: "2rem",
              listStyleType: "decimal",
            }}
          >
            {[
              "Dealer margin will be applicable to dealers even in the case of direct billing sales made to customers.",
              "All quantity-based discounts will be calculated strictly on the basis of actual sales quantity. Order quantity will not be considered for discount eligibility.",
              "If a quantity discount is extended for sales made to a specific customer, the dealer must submit the e-invoices raised to that customer during the month. Based on these invoices, the discount credit note will be issued to the dealer.",
              "For direct billing to end customers, all applicable discounts will be passed on to the customer only.",
              'With regard to discounts mentioned under dealer and customer name "Dealer Name" - These Discounts are applicable for all dealer sales individually direct billing to third party.',

              "With regard to discounts mentioned under dealer and with specific customer name (Other than dealer name) - this discount is applicable only for sales made to this specific customer.",
              
              "Achievement of minimum monthly sales volume given in the discount form will be checked on a quarterly basis (i.e., 3-month volume to be achieved in a quarter).",

              "Cash discount can be availed if the customer pays the bill amount within 10 days from the date of Invoice. In case the 10th day false on a National Holiday or Sunday, payment can be done on next working day."
              // "With regard to discounts mentioned under dealer and customer name self - it is applicable for all dealer sales including end-consumer sales.",
              // "With regard to discounts mentioned under dealer and with specific customer name - this discount is applicable only for sales made to this specific customer.",

            ].map((text, index) => (
              <li
                key={index}
                style={{
                  marginBottom: "0.8rem",
                  transition: "background 0.3s",
                  padding: "0.3rem 0.6rem",
                  borderRadius: "6px",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#e6f0ff")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                {text}
              </li>
            ))}
          </ol>

          <h4
            style={{
              fontWeight: "700",
              color: "#0a4d8c",
              borderBottom: "2px solid #0a4d8c",
              paddingBottom: "5px",
              marginBottom: "1rem",
            }}
          >
            Quality Complaint  Credit Note Procedure
          </h4>
          <ol
            style={{
              paddingLeft: "1.5rem",
              listStyleType: "decimal",
            }}
          >
            <li
              style={{
                marginBottom: "0.8rem",
                padding: "0.3rem 0.6rem",
                borderRadius: "6px",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#e6f0ff")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <strong>Direct Billing:</strong> Credit notes will be issued to the end customer
              upon confirmation from Sripathi's Quality Team.
            </li>
            <li
              style={{
                marginBottom: "0.8rem",
                padding: "0.3rem 0.6rem",
                borderRadius: "6px",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#e6f0ff")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <strong>Indirect Billing:</strong> Dealers must obtain a confirmation letter from
              the end customer acknowledging receipt of compensation for the quality complaint.
              Once validated by Sripathi's Quality Control Team, the corresponding credit note
              will be issued to the dealer.
            </li>
          </ol>
        </div>
      )}
    </div>
  );
}

export default PublishDiscount;


