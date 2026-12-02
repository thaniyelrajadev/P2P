import React, { useState, useEffect, useCallback } from 'react';
import { useHistory } from "react-router-dom";
import SearchCard from '../../../UI/cards/SearchCard';
import NavCreateForm from '../../../Components/Forms/NavCreateForm';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Main.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import OrderTable from './Table/OrderTable';
import AddOrder from './AddOrder';
import Status from './popup/Status';
import EditOrder from '../OrderEdit/EditOrder';
import ccdFrom from './popup/CcdFrom';
import CcdFrom from "./popup/CcdFrom";
import CreateForm from '../../../Components/Forms/CreateForm';
import OrderItemSearch from "../OrderItem/OrderItemSearch"
import Popupcard from '../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import FilterComponent from './FilterComponent';
import * as FaIcons from 'react-icons/fa';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { Button } from 'react-bootstrap';
import { Popover, TextField, Toolbar } from '@mui/material';
import { NewTable } from '../../../Components/CommonImports/CommonImports';
import { filterActions } from '../../../store/filter-slice';

const rowWiseFields = 4;

function OrderSearch(props) {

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
  const [loadState, setLoadState] = useState(Math.random())
  const [showSearchBar, setShowSearchBar] = useState(false)
  const [showDrop, setShowDrop] = useState(true)
  const [showFilter, setShowFilter] = useState(false)
  const userType = localStorage.getItem('userType')
  const [searchText,setSearchText]=useState("")
  const searchFields = [
    // ...(userType === "ClientUser" ? []:[{
    //   label:"Data Type",
    //   name : "dataType",
    //   type:"select",
    //   required:true,
    //   options:[{value:"New",label:"New"},{value:"Old",label:"Old"}]
    // }]),
    { label: "From Date", name: "fromDate", type: "date",required:false },
    { label: "To Date", name: "toDate", type: "date",required:false },
    {name:"activityId",type:"hidden"}
  ];

  const [anchorEl, setAnchorEl] = useState(null);
  const activityId = useSelector((state) => state.sideBar.activityId);
    const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);
  
    const [filters, setFilters] = useState(filtersData ? {
      // dataType:filtersData?.dataType || "",
      fromDate: filtersData?.fromDate || "",
      toDate: filtersData?.toDate || '',
      activityId: filtersData?.activityId || ''
    } : {
      //  dataType:'Old',
      fromDate: '',
      toDate: '',
      activityId: activityId || ''
    });


  const [data, setData] = useState([]);

  const { get, post, put, response, loading, error } = useFetch({ data: [] });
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

  const history = useHistory();

  const loadInitialData = useCallback(async () => {
    // const obj = await post(api + `/api/orders/getAllOrder`, { "id": Math.random() })
    // if (response.ok && obj.length>0){
    //    if (filtersData && filtersData?.activityId === activityId) {
    //           const filtered = obj.filter((item) => {
    //             const purchaseDate = new Date(item.poDate);
    //             const from = filtersData.fromDate ? new Date(filtersData.fromDate) : null;
    //             const to = filtersData.toDate ? new Date(filtersData.toDate) : null;
    //             if (from && purchaseDate < from) return false;
    //             if (to && purchaseDate > to) return false;
      
    //             return Object.entries(filtersData).every(([key, value]) => {
    //               if (["activityId", "fromDate", "toDate","dataType"].includes(key)) return true;
    //               if (value === "" || value === null || value === undefined) return true;
    //               return item[key] == value;
    //             });
    //           });
    //           setData(filtered);
    //         }
    //         else {
    //    setData(obj)
    //  }
    // }

    const obj1 = await post(api + `/soHdr/getLastTwoMonthsHeaderDetails`, { "rand": Math.random() })
     if(obj1.length>0) setData(obj1)
  }, [get, post, response]);

  useEffect(() => { loadInitialData() }, [loadInitialData])

  const orderSave = async (updatedValues) => {


    const newOrder = await put(api + '/api/orders/update', updatedValues);
    console.log("updatedValues", updatedValues)
    if (response.ok) {

      if (updatedValues.rowId) {
        setData(data.map((dat) => dat.rowId === updatedValues.rowId ? updatedValues : dat))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Order Updated Successfully", "success")
      } else {
        setData([...data, newOrder])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Order Created Succesfully", "success")
      }

    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Customer Details Failed To Save", "danger")
    }
  }
  const updateFunction = async (updatedValues, apiCall) => {
    const commentsapi = '/api/orders/updatecommentsandccdate';
    const statusapi = '/api/orders/updatestatusandremarks'
    const saveApi = apiCall === 'comments' ? commentsapi : statusapi;
    const newOrder = await put(api + saveApi, updatedValues);
    console.log("saveapi", saveApi)
    if (response.ok) {
      if (updatedValues.status === "Cancel") {
        // Remove the order from the state if it's cancelled
        setData(data.filter((dat) => dat.rowId !== updatedValues.rowId));
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Order Successfully Canceled", "success")
      } else {
        if (updatedValues.rowId) {
          setData(data.map((dat) => dat.rowId === updatedValues.rowId ? newOrder : dat))
          dispatch(modalActions.hideModalHandler())
          AlertHandler("Order Updated Successfully", "success")
        } else {
          setData([...data, newOrder])
          dispatch(modalActions.hideModalHandler())
          AlertHandler("Order Created Succesfully", "success")
        }
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Order Details Failed To Save", "danger")
    }
  }


  const actions = ["Edit", "Add", "status", "CcDate"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
      history.push({
        pathname: '/sales/neworder',
        state: { selectedItem: JSON.stringify({ ...item }), orderSave: orderSave }
      });
    }
    else if (action === "Edit") {
      const { orderItems, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '78%',
          modalLeft: '14%',

          selectedForm: (
            <EditOrder
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              orderSave={orderSave}
              unit={unit}
              customerName={customerName}
              consigneName={consigneName}
              payTerms={payTerms}
              quality={quality}
              orderItems={orderItems}
              reset={rest}

            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "status") {
      const { orderItems, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '24%',
          modalLeft: '38%',

          selectedForm: (
            <Status
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              orderSave={updateFunction}
              orderItems={orderItems}
              defvalues={rest}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "CcDate") {
      const { orderItems, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '30%',
          modalLeft: '35%',

          selectedForm: (
            <CcdFrom
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              orderSave={updateFunction}
              orderItems={orderItems}
              defvalues={rest}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "items") {
       const { orderItems, ...rest } = item;
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '88%',
          modalLeft: '8%',
          selectedForm: (
            <OrderItemSearch
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            />
          ),
          showModal: true,
        })
      );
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
  };

  const handleApplyFilter = async() => {
    const orderapi = "/soHdr/searchOldOrders";
    const returnObject = await post(api + orderapi, {...filters,"rand":Math.random()});
    if (returnObject.length > 0) {
      setData(returnObject);
    } else {
      setData([])
    }
    // dispatch(
    //       filterActions.setFilters({
    //         ...filters, activityId: activityId
    //       })
    //     )
    handleClose();
  };


  return (
    <div className={classes.container}>
      <SimpleCard md={12}>
        <NewTable cols={OrderTable(showFormHandler, actions, userType)}
          data={data} striped
          title={"Track Non Portal Order"}
          rows={25} 
          searchFields={searchFields}
          handleClose={handleClose}
          filters={filters}
          setFilters={setFilters}
          handleApplyFilter={handleApplyFilter}
          handleFilterClick={handleFilterClick}
          anchorEl={anchorEl}
          handleFilterChange={handleFilterChange}
          filterColor={filters?.fromDate ? "red" : "green"}
          />

      </SimpleCard> 
    </div>
  );
}

export default OrderSearch;



{/* <SearchCard
        title="Order Search"
        buttonName=""
        showBody={false}
        bottonShow={false}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search" /> 
          </SearchCard> */}
{/* <h2 style={{textAlign:"center",backgroundColor:"blue",color:"white",padding:"10px 0px",margin:"0px 15px",borderRadius:"7px",fontFamily:"inherit",fontWeight:"bold"}}>Order Search</h2> */ }
{/* <SearchCard title="Order Search" showBut={false} /> */ }
{/* {showDrop && (
        <div className={classes.iconContainer}>
          <FaIcons.FaTint className={classes.waterDrop} style={{color:"blue"}}onClick={()=>{
            setShowSearchBar(true);
            setShowDrop(false)
          }}/>
        </div>
      )}
      {showSearchBar && <FilterComponent setShowSearchBar={setShowSearchBar} setShowDrop={setShowDrop}/>} */}
{/* */}


