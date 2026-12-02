import React, { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import api, { downloadLink } from '../../../../Api';
import useFetch, { Provider } from "use-http";
import { modalActions, NewTable, useHistory } from '../../../../Components/CommonImports/CommonImports';
import ApprovalDiscountTable from './ApprovalDiscountTable';
import DiscountHistory from '../DIscountHistory/DiscountHistory';
import { saveAs } from "file-saver"

function ApprovalDiscount(props) {

  const { get, post, response } = useFetch({ data: [] });
  const [data, setData] = useState([]);
  const history = useHistory();
  const activityId = useSelector((state) => state.sideBar.activityId);
  const [customerName, setCustomerName] = useState([{ value: "", label: "Select" }]);
  const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
  const [discountStatus, setDiscountStatus] = useState([{ value: "", label: "Select" }]);
  const [approvalDiscountStatus, setApprovalDiscountStatus] = useState([{ value: "", label: "Select" }]);
  const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);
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
    {
      label: "Approval Status",
      name: "requestDiscountApprovalStatusId",
      type: "select",
      options: approvalDiscountStatus
    },
    {
      label: "Status",
      name: "requestDiscountStatusId",
      type: "select",
      options: discountStatus
    },
    {
      name: "activityId",
      type: "hidden",
    }
  ];

  const handleDealerChange = async (dealerId) => {
    const customerList = await post(api + `/customerMaster/listByDearlerAndDirectId`, { "dealerId": dealerId });
    if (response.ok && customerList.length > 0) {
      setCustomerName([{ value: "", label: "Select" }, ...customerList])
    } else {
      setCustomerName([{ value: "", label: "Select" }])
    }
  }

  const [filters, setFilters] = useState(filtersData ? {
    fromdate: filtersData?.fromDate || '',
    todate: filtersData?.todate || '',
    dealerDirectCustomer: filtersData?.dealerDirectCustomer || '',
    customer: filtersData?.customer || '',
    requestDiscountApprovalStatusId: filtersData?.requestDiscountApprovalStatusId || '',
    requestDiscountStatusId: filtersData?.requestDiscountStatusId || '',
    activityId: filtersData?.activityId || ''
  } : {
    fromDate: '',
    toDate: '',
    dealerDirectCustomer: '',
    customer: '',
    requestDiscountApprovalStatusId: '',
    requestDiscountStatusId: '',
    activityId: ''
  });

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
    const obj = await post(api + "/requestDiscountHdr/search", { ...filters, "rand": Math.random() });
    if (obj.length > 0) {
      if (filters?.requestDiscountApprovalStatusId === 40) {
        setData(obj?.filter(p => p.requestDiscountApprovalStatusId === 40))
      } else
        setData(obj?.filter(p => p.requestDiscountApprovalStatusId !== 40))
    } else {
      setData([])
    }
    handleClose();
  };

  const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }]);

  const loadInitialCustomers = useCallback(async () => {
    // loadData
    const obj = await post(api + "/requestDiscountHdr/loadAllData", { "rand": Math.random() })
    if (obj.length > 0) {
      // const filteredData = obj.filter(p => p.requestDiscountApprovalStatusId === 10);
       const filteredData = obj.filter(p => !p.updated);
      setData(filteredData)
    }

    const products = await post(api + `/productGroup/getAllProductGroupsDTO`, { "rand": Math.random() })
    if (products.length > 0) {
      setProductCategory([...productCategory, ...products])
    }

    const initialConsignee = await get(api + `/customerMaster/loadDealerAndDirectOptionsMappedWithSalesUser?rand=${Math.random()}`);
    if (initialConsignee.length > 0) {
      setConsigneName([...consigneName, ...initialConsignee])
    }

    const loadDiscountStatus = await post(api + "/requestDiscountHdr/loadReqDiscountStatus", { "rand": Math.random() });
    if (loadDiscountStatus.length > 0)
      setDiscountStatus([...discountStatus, ...loadDiscountStatus])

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

  const handleAddClick = () => {
    history.push("/master/discountMaster", { action: "Create" });

  }

  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Edit") {
      history.push("/master/discountMaster", {
        item: {
          ...item,
        },
        productCategory1: productCategory,
        action: "Edit"
      });
      // setComponentProps({
      //   item: {
      //     ...item,
      //   },
      //   productCategory1: productCategory,
      //   action: "Edit"
      // });
      // setSelectedDevPath("/master/discountMaster");
    }
    if (action === "Req") {
      const applicableFromDate = new Date(item?.applicableToDate);
      applicableFromDate.setDate(applicableFromDate.getDate() + 1);
      history.push("/master/discountMaster", {
        item:
        {
          ...item,
          applicableFromDate: applicableFromDate.toISOString().split('T')[0],
          applicableToDate: "",
          requestDate: new Date().toISOString().split('T')[0],
        },
        productCategory1: productCategory,
        action: "CopyReq"
      });
      // setComponentProps({
      //   item:
      //   {
      //     ...item,
      //     applicableFromDate: applicableFromDate.toISOString().split('T')[0],
      //     applicableToDate: "",
      //     requestDate: new Date().toISOString().split('T')[0],
      //   },
      //   productCategory1: productCategory,
      //   action: "CopyReq"
      // });
      // setSelectedDevPath("/master/discountMaster");
    } else if (action === "History") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '90%',
          modalLeft: '7%',
          selectedForm: (
            <DiscountHistory
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            />
          ),
          showModal: true,
        })
      );
    }
  };

  const handleExcelDownload = async () => {
    if (data.length > 0) {
      const obj = await post(api + "/requestDiscountHdr/excelReport", { ...filters, "rand": Math.random() });
      if (response.ok) {
        const blob = await response.blob();
        const fileName = "DiscountStructure.xlsx";
        saveAs(blob, fileName);
      } else {
        AlertHandler("Failed To Download", "danger")
      }
    } else {
      AlertHandler("Data Not Found", "danger")
    }
  }

  return (
    <div className={classes.container} >
      <SimpleCard md={12}>
        <NewTable cols={ApprovalDiscountTable(showFormHandler)}
          data={data} striped
          rows={25}
          title={"Request Discount"}
          // showExcelIcon={true}
          // handleExcelIcon={handleExcelDownload}
          showPlusCircle={true}
          // showPrintIcon={true}
          // handlePrintIcon={() => handlePrintIcon()}
          handleAddClick={() => handleAddClick()}
          searchFields={searchFields}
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
    </div>
  );
}

export default ApprovalDiscount;


