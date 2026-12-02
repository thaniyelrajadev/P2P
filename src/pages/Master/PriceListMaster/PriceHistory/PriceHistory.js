import classes from '../../Master.module.css';
import Popupcard from '../../../../UI/cards/Popupcard';
import { useCallback, useEffect, useState } from 'react';
import { alertActions, api, modalActions, NewTable, useFetch, useHistory } from '../../../../Components/CommonImports/CommonImports';
import PriceHistoryTable from "./PriceHistoryTable"
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';

function PriceHistory(props) {

  const { get, post, response, loading, error } = useFetch({ data: [] });
  const history = useHistory();
  const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }])
  const [data, setData] = useState([]);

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

  const loadInitialData = useCallback(async () => {
    const obj = await post(api + "/priceListMaster/getPriceListHistoryByProductCategoryAndRegion/", { ...props?.selectedItem, "rand": Math.random() });
    if (obj.length > 0) {
      setData(obj)
    }

    const initialProductGroup = await post(api + "/productGroup/getAllProductGroupsDTO", { "rand": Math.random() });
    if (initialProductGroup.length > 0) {
      setProductCategory([{ value: "", label: "Select" }, ...initialProductGroup]);
    }

  }, [])

  const showFormHandler = (item, action) => () => {
    if (action === "Price") {
      dispatch(modalActions.hideModalHandler())
       history.push("/master/priceUpload", {
        item: item,
        productCategory1: productCategory,
        isView: true,
       })
      // history.push("/master/priceUpload", {
      //   item: item,
      //   disable: true,
      //   showApproval: true,
      //   productCategory1: productCategory
      // })
    } else if (action === "Edit") {
      dispatch(modalActions.hideModalHandler())
      history.push("/master/priceUpload", {
        item: { ...item, catName: item?.productGroup?.groupName },
        productCategory1: productCategory,
        isEdit: true
      })
    }
  }

  return (
    <div className={classes.container}>
      <Popupcard
        title={`Product Category : ${props?.selectedItem?.productGroup?.groupName} || Region : ${props?.selectedItem?.regionName} - Price History`}
      >
        <NewTable
          data={data}
          cols={PriceHistoryTable(showFormHandler)}
          rows={20}
        />
      </Popupcard>
    </div>
  );
}

export default PriceHistory;


