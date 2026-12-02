import { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, { downloadLink } from '../../../../Api';
import useFetch, { Provider } from "use-http";
import KYCApprovalTable from './Table/KYCApprovalTable'
import { NewTable } from '../../../../Components/CommonImports/CommonImports';
import FileUpload from './Popup/FileUpload';
import { filterActions } from '../../../../store/filter-slice';

const rowWiseFields = 4;
function KycApproval(props) {


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [data, setData] = useState([]);
  const activityId = useSelector((state) => state.sideBar.activityId);
  const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);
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
    const initialCusts = await get(api + `/customerMaster/customerMaster?random=${Math.random()}`);
    if (initialCusts.length > 0) {
      const filteredData = initialCusts.filter(p => p.kycStatus === "Inprogress");
      if (filtersData && filtersData?.activityId === activityId) {
        const filtered = filteredData.filter((item) => {
          return Object.entries(filtersData).every(([key, value]) => {
            if (["activityId"].includes(key)) return true;
            if (value === "" || value === null || value === undefined) return true;

            const itemValue = item[key] !== null && item[key] !== undefined ? item[key].toString().toLowerCase() : "";
            const filterValue = value.toString().toLowerCase();
            return itemValue.includes(filterValue);
          });
        });
        setData(filtered);
      }
      else
        setData(filteredData);
    }
  }, []);

  useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount

  const handleApprove = async (values) => {
    setData(values);
  }

  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "kyc") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <FileUpload
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              // handleApprove={handleApprove}
              setData={setData}
              entryId={item?.id}
              // entryType={"Customer Kyc"}
               entryType={item?.customerType}
              title={`KYC Documents For ${item?.customerName}`}
              showApproval={true}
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

  const handleApplyFilter = async () => {
    const orderapi = "/customerMaster/searchCustomers";
    const returnObject = await post(api + orderapi, { ...filters, "random": Math.random() });
    if (returnObject.length > 0) {
      const filteredData = returnObject.filter(p => p.kycStatus === "Inprogress")
      setData(filteredData);
    } else {
      setData([])
    }
    dispatch(
      filterActions.setFilters({
        ...filters, activityId: activityId
      })
    )
    handleClose();
  };

  return (
    <div className={classes.container} >
      <SimpleCard md={12}>
        <NewTable cols={KYCApprovalTable(showFormHandler)}
          data={data}
          rows={25}
          striped
          title={data.length > 0 ? `KYC Approval` : "No KYC is Pending For Approval"}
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
      </SimpleCard>
    </div>
  );
}

export default KycApproval;






