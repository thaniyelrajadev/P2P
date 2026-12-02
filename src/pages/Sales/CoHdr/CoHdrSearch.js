import React, { useState, useEffect, useCallback, Suspense } from 'react';
import {
  SearchCard, SimpleCard, CreateForm, NewTable, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, ApprovalForm, UploadForm,
  useHistory
} from '../../../Components/CommonImports/CommonImports'
import CoHdrTable from './Table/CoHdrTable';
import Status from '../NewOrder/popup/Status';
import Comments from "../AddOrder/Comments/Comments";
import { useLocation } from 'react-router-dom/cjs/react-router-dom.min';
import StatusForCancel from "./StatusForCancel"
import Spinner from '../../../Components/loader/Spinner';
import { filterActions } from '../../../store/filter-slice';
import { moduleActions } from '../../../store/module-slice';
import Instruction from '../NewOrder/popup/Instruction';
import InstructionForCustomer from './InstructionForCustomer';

function CoHdrSearch(props) {
  const userType = localStorage.getItem("userType")
  const location = useLocation();
  const { data1 } = location.state || {};
  const [data, setData] = useState(data1 ? data1 : []);
  const machineNames = localStorage.getItem('machineName');
  const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
    value: machine,
    label: machine,
  })) : [];
  const [unit, setUnit] = useState([{ value: '', label: 'Select' }, ...machineNamesArray]);
  const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
  const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
  const [payTerms, setPayTerms] = useState([{ value: "", label: "Select" }]);
  const [quality, setQuality] = useState([{ value: "", label: "Select" }]);
  const { get, post, response, loading, error, put } = useFetch({ data: [] });
  const [anchorEl, setAnchorEl] = useState(null);
  const [waiting, setWaiting] = useState(false)
  const [selectedDevPath, setSelectedDevPath] = useState(null)
  const [componentProps, setComponentProps] = useState({})
  const searchFields = [
    { label: "From Date", name: "fromDate", type: "date", required: true },
    { label: "To Date", name: "toDate", type: "date" },
    { label: "Unit", name: "unit", type: "text" },
    {
      label: "Dealer/Direct Cust",
      name: "dealerDirectCustomer",
      type: "select",
      // required:true,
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
    {
      label: "Status",
      name: "orderStatusId",
      type: "select",
      options: [
        { value: "", label: "Select" },
        ...(userType === "ClientUser"
          ? [
            { value: 0, label: "Draft" },
            { value: 1, label: "Created" },
            { value: 2, label: "Reviewed" },
            { value: 4, label: "Confirmed" }
          ]
          : []),
        { value: 5, label: "Cancelled" }
      ]
    },
    {
      name: "activityId",
      type: "hidden",
    }
  ];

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

  const history = useHistory()
  const userId = Number(localStorage.getItem("userId"));
  const activityId = useSelector((state) => state.sideBar.activityId);
  const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);

  const [filters, setFilters] = useState(filtersData ? {
    unit: filtersData?.unit || '',
    fromDate: filtersData?.fromDate || "",
    toDate: filtersData?.toDate || '',
    dealerDirectCustomer: filtersData?.dealerDirectCustomer || '',
    customer: filtersData?.customer || '',
    orderStatusId: filtersData?.orderStatusId || '',
    activityId: filtersData?.activityId || ''
  } : {
    unit: '',
    fromDate: '',
    toDate: '',
    dealerDirectCustomer: '',
    customer: '',
    orderStatusId: "",
    activityId: activityId || ''
  });

  const handleDealerChange = async (dealerId) => {
    const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": dealerId });
    if (response.ok && customerList.length > 0) {
      setCustomerName([{ value: "", label: "Select" }, { value: dealerId, label: "Self" }, ...customerList])
    } else {
      setCustomerName([{ value: "", label: "Select" }, { value: dealerId, label: "Self" }])
    }
  }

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

  // useEffect(() => {
  //   userType === "ClientUser" && dispatch(
  //     moduleActions.selectModuleId({
  //       moduleId: ""
  //     })
  //   );
  // }, [])

  const loadInitialData = useCallback(async () => {

    const initialUnit = await get(api + "/unitmaster/loadOptions");
    // const initialCust = await get(api + "/customerMaster/loadCustomerOptions");
    const initialConsignee = await get(api + "/customerMaster/loadDealerAndDirectOptions");
    const initialPaymentTerms = await get(api + "/patmentTerms/loadOptions");
    const initialQuality = await get(api + "/productMaster/loadQualityOptions");

    if (initialUnit.length > 0)
      setUnit([...unit, ...initialUnit])
    // setCustomerName([...customerName, ...initialCust])
    if (initialConsignee.length > 0)
      setConsigneName([...consigneName, ...initialConsignee])
    if (initialPaymentTerms.length > 0)
      setPayTerms([...payTerms, ...initialPaymentTerms])
    if (initialQuality.length > 0)
      setQuality([...quality, ...initialQuality]);
  }, [get, response]);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    loadData()
  }, []);

  // const showTermsAndConditions = () => {
  //   dispatch(
  //     modalActions.showModalHandler({
  //       selectedData: { },
  //       modalWidth: '68%',
  //       modalLeft: '16%',
  //       selectedForm: (
  //         <InstructionForCustomer
  //           onCancel={() => dispatch(modalActions.hideModalHandler())}
  //         />
  //       ),
  //       showModal: true,
  //     })
  //   );
  // }

  const loadData = useCallback(async () => {
    setWaiting(true)
    const obj = await post(api + "/api/orders/getAllOrderForCustomer", { "id": Math.random() })
    if (userType === "Internal" && obj.length > 0) {
      if (filtersData && filtersData?.activityId === activityId) {
        if (filtersData?.dealerDirectCustomer && filtersData?.dealerDirectCustomer > 0) {
          const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": filtersData?.dealerDirectCustomer });
          if (response.ok && customerList.length > 0) {
            setCustomerName([{ value: "", label: "Select" }, ...customerList])
          } else {
            setCustomerName([{ value: "", label: "Select" }])
          }
        }

        const filtered = obj.filter((item) => {

          const purchaseDate = new Date(item.purchaseDate);
          const from = filtersData.fromDate ? new Date(filtersData.fromDate) : null;
          const to = filtersData.toDate ? new Date(filtersData.toDate) : null;

          if (from && purchaseDate < from) return false;
          if (to && purchaseDate > to) return false;

          const firstUnit = item.coDetails && item.coDetails.length > 0
            ? item.coDetails[0].unit
            : null;

            if(item?.userType !== "Internal") return false;

          return Object.entries(filtersData).every(([key, value]) => {
            if (["activityId", "fromDate", "toDate"].includes(key)) return true;
            if (key === "unit") {
              if (!value) return true; // skip if unit filter is empty
              // Normalize to string and trim whitespace before comparing
              return String(firstUnit)?.toLowerCase()?.trim() === String(value)?.toLowerCase()?.trim();
            }
            if (value === "" || value === null || value === undefined) return true;
            return item[key] == value;
          });
        });
        setData(filtered);
      }
      else {
        const updatedData = obj.filter(p => (p.orderStatusId === 0 && p.userType === "Internal"))
        console.log("obj===>",updatedData)
        setData(updatedData)
      }
    } else if (userType === "ClientUser") {
      const initialCusts = await get(api + `/customerMaster/customerMaster?random=${Math.random()}`);
      if (initialCusts.length > 0) {
        // const showDisclaimar = initialCusts.find(p=>p.id == userId)?.disclaimer;
        // if(!showDisclaimar || showDisclaimar === "No") showTermsAndConditions();
        const subEntityIds = initialCusts
          .filter(p => p.dealerId == userId && p.customerType === "Sub Entity")
          .map(p => p.id);
        const dealerAndSubIds = [userId, ...subEntityIds];
        if (obj.length > 0) {
          const filteredData = obj.filter(
            p => dealerAndSubIds.includes(p.dealerDirectCustomer) &&
              (p.orderStatusId < 5)
          );
          setData(filteredData);
        }
      }
    }
    setWaiting(false)
  }, [])

  const updateFunction = async (updatedValues, apiCall) => {
    const statusapi = updatedValues?.orderStatusId == 1 ? `/api/orders/updatestatus` : '/api/orders/cancelOrder'
    const newOrder = await post(api + statusapi, updatedValues);
    if (response.ok) {
      if (updatedValues?.orderStatusId == 1) {
        const updatedData = data.map(p => p.rowId == newOrder.rowId ? newOrder : p);
        AlertHandler("Order Updated Successfully", 'success')
        // setTimeout(() => {
        //   history.push({
        //     pathname: '/sales/reviewOrder',
        //     state: { data1: updatedData }
        //   });
        // }, 2000);
        // setSelectedDevPath("/sales/reviewOrder")
        // userType !== "ClientUser" && history.push("/sales/reviewOrder");
        // setData(updatedData)
        setData(data.filter((dat) => dat.rowId !== updatedValues.rowId));
        // setComponentProps({})
      } else {
        setData(data.filter((dat) => dat.rowId !== updatedValues.rowId));
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Order Successfully Cancelled", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Order Failed To Cancel", "danger")
    }
  }


  // const history = useHistory();

  const showFormHandler = (item, action) => async () => {
    if (action === "Edit") {
      const { coDetails, ...rest } = item;
      // const coDetailIds = coDetails.map(p => p.rowId);
      // const scheduleItems = await post(api + `/schedule/getAllScheduleItemByCoDetailsId`, { coDetailIds:coDetailIds,id:Math.random() });
      // history.push({
      //   pathname: '/sales/neworder',
      //   state: { selectedItem: item, orderItems1: coDetails, reset: rest, orderData: data }
      // });
      //-------------------
      // setComponentProps({
      //   selectedItem: item,
      //   orderItems1: coDetails,
      //   reset: rest,
      //   orderData: data,
      // });
      // setSelectedDevPath("/sales/neworder");
      //------------------------------
      history.push('/sales/neworder', {
        selectedItem: item,
        orderItems1: coDetails,
        reset: rest,
        orderData: data,
      });
    }

    else if (action === "status") {
      const { coDetails, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '45%',
          modalLeft: '30%',
          selectedForm: (
            <Status
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              orderSave={updateFunction}
              orderItems={coDetails}
              defvalues={{ ...rest, orderStatusId: 5 }}
            />
          ),
          showModal: true,
        })
      );
    }

    else if (action === "Comments") {
      dispatch(
        modalActions.showModalHandler({
          modalWidth: '35%',
          modalLeft: '33%',
          selectedForm: (
            <Comments
              selectedItem={{ ...item }}
              onCancel={() => dispatch(modalActions.hideModalHandler())}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "cancel") {
      const { coDetails, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '45%',
          modalLeft: '30%',
          selectedForm: (
            <StatusForCancel
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              orderSave={updateFunction}
              orderItems={coDetails}
              defvalues={rest}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "updateStatus") {
      const prompt = window.confirm("Confirm You Want to Sent");
      if (prompt)
        updateFunction({ ...item, orderStatusId: 1 })
    }
  };

  const handleFilterClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    if (e.target.name === "dealerDirectCustomer") {
      handleDealerChange(e.target.value);
    }
  };


  const handleApplyFilter = async () => {
    const orderapi = "/api/orders/searchOrderDetailsForCustomer";
    const returnObject = await post(api + orderapi, {
      ...filters,
      ...(userType === "Internal" && {
        orderStatusId: filters?.orderStatusId ? filters?.orderStatusId : 0,
        userType
      }),
      "rand": Math.random()
    });
    if (returnObject.length > 0) {
      if (userType === "ClientUser") {
        setData(returnObject.filter(p => p.dealerDirectCustomer == userId && (
          filters?.orderStatusId == 5
            ? p.orderStatusId == 5
            : p.orderStatusId < 5
        )))
      } else
        setData(returnObject)
    } else {
      setData([])
    }
    userType !== "ClientUser" && dispatch(
      filterActions.setFilters({
        ...filters, orderStatusId: filters?.orderStatusId ? filters?.orderStatusId : 0, activityId: activityId
      })
    )
    handleClose();
  };

  // if (selectedDevPath && props?.componentMap[selectedDevPath]) {
  //   const SelectedComponent = props?.componentMap[selectedDevPath];
  //   return (
  //     <SelectedComponent selectedDevPath={selectedDevPath} componentMap={props?.componentMap} setSelectedDevPath={setSelectedDevPath} {...componentProps} />
  //   );
  // }

  const handleAddClick = async () => {
    if (userType === "ClientUser") {
      const obj = await post(api + `/requestDiscountHdr/getDiscountAndPriceValid/${localStorage.getItem("userId")}`, { "rand": Math.random() });
      if (obj?.message) {
        AlertHandler(obj?.message, "danger");
        return;
      }
    }
    history.push("/sales/neworder")
  }

  const handleEditForOrderNo = (action, orderNo, rowData) => {
    const updatedData = {
      ...rowData,
      orderId: orderNo
    }
    setData(prev => prev.map(p => p.rowId == rowData?.rowId ? updatedData : p));
  }

  const handleUpdateForOrderNo = async (rowData) => {
    const obj = await post(api + "/api/orders/updateOrderNo", { ...rowData, rand: Math.random() });
    if (response.ok) {
      setData(prev => prev.map(p => p.rowId === obj.rowId ? obj : p));
      AlertHandler("Order No Updated Successfully", "success")
    } else {
      AlertHandler("Failed to Update", "danger")
    }
  }

  return (
    <div className={classes.container} >
      {waiting && <Spinner />}
      <SimpleCard md={12}>
        <NewTable cols={CoHdrTable(showFormHandler, true, false, handleEditForOrderNo, handleUpdateForOrderNo)}
          data={data}
          rows={25}
          striped
          showPlusCircle={true}
          // showExcelIcon={true}
          // handleExcelIcon={}
          // showPrintIcon ={true}
          // handlePrintIcon={}
          title={userType === "ClientUser" ? "Book Order" : `Book For Customer`}
          searchFields={searchFields}
          handleFilterClick={handleFilterClick}
          anchorEl={anchorEl}
          handleClose={handleClose}
          filters={filters}
          handleFilterChange={handleFilterChange}
          setFilters={setFilters}
          handleApplyFilter={handleApplyFilter}
          handleAddClick={handleAddClick}
          handleDealerChange={handleDealerChange}
          filterColor={filters?.fromDate ? "red" : "green"}
        />
      </SimpleCard>
    </div>
  );
}

export default CoHdrSearch;

