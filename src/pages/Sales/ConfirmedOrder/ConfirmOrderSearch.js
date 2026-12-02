import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm, MaterialItemForm,
  NewTable
} from '../../../Components/CommonImports/CommonImports'
import { useHistory } from '../../../Components/CommonImports/CommonImports';
import { useLocation } from 'react-router-dom/cjs/react-router-dom.min';
import CoHdrTable from '../CoHdr/Table/CoHdrTable';
import Comments from '../AddOrder/Comments/Comments';
import StatusForCancel from '../CoHdr/StatusForCancel';
import { filterActions } from '../../../store/filter-slice';

function ConfirmOrderSearch(props) {

  const { get, post, response, loading, error, put } = useFetch({ data: [] });
  const history = useHistory();
  const location = useLocation();
  const { data1 } = location.state || {};
  const [data, setData] = useState(data1 ? data1 : [])
  const machineNames = localStorage.getItem('machineName');
  const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
    value: machine,
    label: machine,
  })) : [];
  const [unit, setUnit] = useState([{ value: '', label: 'Select' }, ...machineNamesArray]);
  const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
  const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedDevPath, setSelectedDevPath] = useState(null)
  const [componentProps, setComponentProps] = useState({})
  const searchFields = [
    { label: "From Date", name: "fromDate", type: "date", required: true, },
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
        { value: 5, label: "Cancelled" }
      ]
    },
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

  useEffect(() => {
    loadInitialData();
  }, []);

  // const loadInitialData = useCallback(async () => {
  //   const obj = await post(api + "/api/orders/getAllOrderForCustomer", { "id": Math.random(), "viewAllOrders": true })
  //   if (response.ok && obj.length > 0) {

  //     if (filtersData && filtersData?.activityId === activityId) {

  //       if (filtersData?.dealerDirectCustomer && filtersData?.dealerDirectCustomer > 0) {
  //         const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": filtersData?.dealerDirectCustomer });
  //         if (response.ok && customerList.length > 0) {
  //           setCustomerName([{ value: "", label: "Select" }, ...customerList])
  //         } else {
  //           setCustomerName([{ value: "", label: "Select" }])
  //         }
  //       }

  //       const filtered = obj.filter((item) => {

  //         const purchaseDate = new Date(item.purchaseDate);
  //         const from = filtersData.fromDate ? new Date(filtersData.fromDate) : null;
  //         const to = filtersData.toDate ? new Date(filtersData.toDate) : null;

  //         if (from && purchaseDate < from) return false;
  //         if (to && purchaseDate > to) return false;

  //         const firstUnit = item.coDetails && item.coDetails.length > 0
  //           ? item.coDetails[0].unit
  //           : null;

  //         return Object.entries(filtersData).every(([key, value]) => {
  //           if (["activityId", "fromDate", "toDate"].includes(key)) return true;
  //           if (key === "unit") {
  //             if (!value) return true; // skip if unit filter is empty
  //             // Normalize to string and trim whitespace before comparing
  //             return String(firstUnit)?.toLowerCase()?.trim() === String(value)?.toLowerCase()?.trim();
  //           }
  //           if (value === "" || value === null || value === undefined) return true;
  //           return item[key] == value;
  //         });
  //       });
  //       setData(filtered);
  //     }
  //     else {
  //       const updatedData = obj.filter(p => (p.orderStatusId === 2))
  //       setData(updatedData)
  //     }
  //   }
  //   const initialConsignee = await get(api + "/customerMaster/loadDealerAndDirectOptions");
  //   if (initialConsignee.length > 0) {
  //     setConsigneName([...consigneName, ...initialConsignee])
  //   }
  // }, [data]);

  const loadInitialData = useCallback(async () => {
    const obj = await post(api + "/api/orders/getUnitWiseOrderForCustomer", { "id": Math.random() })
    if (response.ok && obj.length > 0) {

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
        const updatedData = obj.filter(p => (p.orderStatusId === 2))
        setData(updatedData)
      }
    }
    const initialConsignee = await get(api + "/customerMaster/loadDealerAndDirectOptions");
    if (initialConsignee.length > 0) {
      setConsigneName([...consigneName, ...initialConsignee])
    }
  }, [data]);

  const updateFunction = async (updatedValues, apiCall) => {
    const statusapi = '/api/orders/cancelOrder'
    const newOrder = await post(api + statusapi, updatedValues);
    if (response.ok) {
      setData(data.filter((dat) => dat.rowId !== updatedValues.rowId));
      dispatch(modalActions.hideModalHandler())
      if (updatedValues.orderStatusId == 1) {
        AlertHandler("Order Send Back for Modification", "success")
      } else
        AlertHandler("Order Successfully Cancelled", "success")
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Order Failed To Cancel", "danger")
    }
  }

  // if (selectedDevPath && props?.componentMap[selectedDevPath]) {
  //   const SelectedComponent = props?.componentMap[selectedDevPath];
  //   return (
  //     <SelectedComponent selectedDevPath={selectedDevPath} componentMap={props?.componentMap} setSelectedDevPath={setSelectedDevPath} {...componentProps} />
  //   );
  // }

  const showFormHandler = (item, action) => async () => {
    if (action == "Edit") {
      const { coDetails, ...rest } = item;
      // const coDetailIds = coDetails.map(p => p.rowId);
      // const scheduleItems = await post(api + `/schedule/getAllScheduleItemByCoDetailsId`, { coDetailIds: coDetailIds, "id": Math.random() });
      // history.push({
      //   pathname: '/sales/neworder',
      //   state: { selectedItem: item, orderItems1: coDetails, reset: rest, orderData: data,MoveToPage: 1 }
      // });
      // setSelectedDevPath("/sales/neworder")
      // setComponentProps({
      //   selectedItem: item,
      //   orderItems1: coDetails,
      //   reset: rest,
      //   orderData: data,
      //   disabledSave: true,
      //   MoveToPage: 1
      // })
      history.push("/sales/neworder", {
        selectedItem: item,
        orderItems1: coDetails,
        reset: rest,
        orderData: data,
        disabledSave: true,
        MoveToPage: 1
      })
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
  }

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
    const orderapi = "/api/orders/searchUnitWiseOrderDetailsForCustomer";
    const returnObject = await post(api + orderapi, { ...filters, orderStatusId: filters?.orderStatusId ? filters?.orderStatusId : 2, "rand": Math.random() });
    if (returnObject.length > 0) {
      // const filteredData = returnObject.filter(p => unit.some(prev => prev.value == p.unit))
      setData(returnObject)
    } else {
      setData([])
    }
    dispatch(
      filterActions.setFilters({
        ...filters, orderStatusId: filters?.orderStatusId ? filters?.orderStatusId : 2, activityId: activityId
      })
    )
    handleClose();
  };


  return (
    <div className={classes.container} >
      <SimpleCard md={12}>
        <NewTable cols={CoHdrTable(showFormHandler)}
          data={data}
          striped
          title={data.length > 0 ? `Confirm Order` : `No Order is Pending For Confirm`}
          searchFields={searchFields}
          handleFilterClick={handleFilterClick}
          anchorEl={anchorEl}
          handleClose={handleClose}
          filters={filters}
          handleFilterChange={handleFilterChange}
          setFilters={setFilters}
          handleApplyFilter={handleApplyFilter}
          handleDealerChange={handleDealerChange}
          filterColor={filters?.fromDate ? "red" : "green"}
          rows={25} />
      </SimpleCard>
    </div>
  );
}

export default ConfirmOrderSearch;


