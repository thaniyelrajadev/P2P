import React, { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import { modalActions, NewTable, useHistory } from '../../../Components/CommonImports/CommonImports';
import { filterActions } from '../../../store/filter-slice';
import ApprovalDiscountTable from './ApprovalDiscountTable';
import DiscountApproval from './DiscountApproval';
import AddDiscountMaster from '../DiscountMaster/AddDiscountMaster';

function ApprovalDiscount(props) {

  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data, setData] = useState([
    {
        dealers:{dealerDirectCustomer:"Lokesh G"},
        requestDate:"2025-08-26",
        requestRemarks:"Testing Purpose in Request Discount.",
        targetQty:400,
        status:"Created"
    },
    {
        dealers:{dealerDirectCustomer:"Global Polybags Industries Pvt Ltd"},
        requestDate:"2025-08-26",
        requestRemarks:"Testing Purpose in Request Discount.",
        targetQty:400,
        status:"Created"
    },
    {
        dealers:{dealerDirectCustomer:"Lokesh G"},
        requestDate:"2025-08-26",
        requestRemarks:"Testing Purpose in Request Discount.",
        targetQty:400,
        status:"Created"
    },
    {
        dealers:{dealerDirectCustomer:"Lokesh G"},
        requestDate:"2025-08-26",
        requestRemarks:"Testing Purpose in Request Discount.",
        targetQty:400,
        status:"Created"
    },
    {
        dealers:{dealerDirectCustomer:"Lokesh G"},
        requestDate:"2025-08-26",
        requestRemarks:"Testing Purpose in Request Discount.",
        targetQty:400,
        status:"Created"
    },
    {
        dealers:{dealerDirectCustomer:"Lokesh G"},
        requestDate:"2025-08-26",
        requestRemarks:"Testing Purpose in Request Discount.",
        targetQty:400,
        status:"Created"
    },
  ]);
  const activityId = useSelector((state) => state.sideBar.activityId);
  const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);
  const [anchorEl, setAnchorEl] = useState(null);
   const [customer, setCustomer] = useState([{ value: "", label: "Select" }]);

    const [gsm,setGsm]= useState([
      { value: "", label: "Select" },
      {value:"40-50",label:"40-50"},
      {value:"51-60",label:"51-60"},
      {value:"61-70",label:"61-70"},
    ])
  const searchFields = [
    { label: "From Date", name: "fromDate", type: "date", required: true },
    { label: "To Date", name: "toDate", type: "date"},
    {
      name: "activityId",
      type: "hidden",
    }
  ];
  const [filters, setFilters] = useState(filtersData ? {
    fromdate: filtersData?.fromDate || '',
    todate: filtersData?.todate || '',
    activityId: filtersData?.activityId || ''
  } : {
    fromDate: '',
    toDate:'',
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
    
    handleClose();
  };

  const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);
  const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }]);

  const loadInitialCustomers = useCallback(async () => {

    const initialConsignee = await get(api + `/customerMaster/loadDealerAndDirectOptions?rand=${Math.random()}`);
    if (initialConsignee.length > 0) {
      setConsigneName([{ value: "", label: "Select" }, ...initialConsignee])
    }

    const products = await post(api + `/productGroup/getAllProductGroupsDTO`, { "rand": Math.random() })
    if (products.length > 0) {
      setProductCategory([...productCategory, ...products])
    }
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

  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
       history.push("/master/discountMaster");
      // dispatch(
      //   modalActions.showModalHandler({
      //     selectedData: { ...item },
      //     modalWidth: '60%',
      //     modalLeft: '20%',
      //     selectedForm: (
      //       <AddDiscountMaster
      //         onCancel={() => dispatch(modalActions.hideModalHandler())}
      //         selectedItem={{ ...item }}
      //         consigneName = {consigneName}
      //         productCategory = {productCategory}
      //         gsm = {gsm}
      //       />
      //     ),
      //     showModal: true,
      //   })
      // );
    }
    else if (action === "Status") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '85%',
          modalLeft: '10%',
          selectedForm: (
            <DiscountApproval
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              processName="Request Discount"
              processId={item.id}
            />
          ),
          showModal: true,
        })
      );
    } 
    else if(action === "Edit"){
      history.push("/master/discountMaster",{item:item});
    }
    
  };

  return (
    <div className={classes.container} >
      <SimpleCard md={12}>
        <NewTable cols={ApprovalDiscountTable(showFormHandler)}
          data={data} striped
          rows={25}
          title={"Request Discount"}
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
          filterColor={filters?.fromDate ? "red" : "green"}
        />
      </SimpleCard>
    </div>
  );
}

export default ApprovalDiscount;


