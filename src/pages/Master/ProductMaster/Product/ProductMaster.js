import { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api from '../../../../Api';
import useFetch from "use-http";
import ProductTable from './Table/ProductTable';
import NewProduct from './NewProduct';
import AssignProduct from './Popup/AssignProduct';
import NewRegionRate from './Popup/NewRegionRate';
import Rms from './Popup/Rms';
import { NewTable } from '../../../../Components/CommonImports/CommonImports';
import { filterActions } from '../../../../store/filter-slice';

function ProductMaster(props) {

  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [product, setProduct] = useState([]);
  const [region, setRegion] = useState([{ value: "", label: "Select" }]);
  const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }]);
  const [gsmRangeGroup, setGsmRangeGroup] = useState([{ value: "", label: "Select" }]);
  const activityId = useSelector((state) => state.sideBar.activityId);
  const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);
  const [anchorEl, setAnchorEl] = useState(null);
  const searchFields = [
    {
      label: "Unit Name",
      type: "text",
      name: "machineName",
    },
    {
      label: "Product Code",
      type: "text",
      name: "productCode",
    },
    {
      name: "activityId",
      type: "hidden",
    }
  ];
  const [filters, setFilters] = useState(filtersData ? {
    machineName: filtersData?.machineName || '',
    productCode: filtersData?.productCode || '',
    activityId: filtersData?.activityId || ''
  } : {
    machineName: '',
    productCode: '',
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
  };

  const handleApplyFilter = async () => {
    const orderapi = "/productMaster/search";
    const returnObject = await post(api + orderapi, { ...filters, machineName: filters.machineName ? filters.machineName.trim() : "", productCode: filters?.productCode ? filters?.productCode.trim() : "", "rand": Math.random() });
    if (returnObject.length > 0) {
      setProduct(returnObject)
    } else {
      setProduct([])
    }
    dispatch(
      filterActions.setFilters({
        ...filters, activityId: activityId
      })
    )
    handleClose();
  };


  const loadInitialProduct = useCallback(async () => {

    const obj = await get(api + "/productMaster/productMaster")
    if (obj.length > 0) {
      if (filtersData && filtersData?.activityId === activityId) {
        const filtered = obj.filter((item) => {
          return Object.entries(filtersData).every(([key, value]) => {
            if (["activityId"].includes(key)) return true;
            if (value === "" || value === null || value === undefined) return true;
            if (typeof item[key] === "string" && typeof value === "string") {
              return item[key].toLowerCase().trim() === value.toLowerCase().trim()
            }
            return item[key] == value;
          });
        });
        setProduct(filtered);
      }
      else {
        setProduct(obj);
      }
    }

    //--------------------------------------------------------------------------
    const initialRegion = await get(api + "/regionMaster/loadOptions");
    if (initialRegion.length > 0) {
      setRegion([...region, ...initialRegion])
    }

    const products = await post(api + `/productGroup/getAllProductGroupsDTO`, { "rand": Math.random() })
    if (products.length > 0) {
      setProductCategory([...productCategory, ...products])
    }

    const gsmRan = await post(api + `/groupMaster/loadOptionsDTOForGsmrange`, { "rand": Math.random() })
    if (gsmRan.length > 0) {
      setGsmRangeGroup([{value:"",label:"Select"}, ...gsmRan])
    }
  }, [get, response]);

  useEffect(() => { loadInitialProduct() }, [loadInitialProduct]) // componentDidMount

  const ProductSave = async (Product) => {
    const newProduct = await post(api + '/productMaster/create', Product)
    if (response.ok) {
      if (Product.id) {
        setProduct(product.map((prod) => prod.id === Product.id ? newProduct : prod))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Product Updated Successfully", "success")
      } else {
        setProduct([...product, newProduct])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Product Created Succesfully", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Product Details Failed To Save", "danger")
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

  const actions = ["Add", "region", "Product", "Edit", "View", "Rms"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '48%',
          modalLeft: '26%',
          selectedForm: (
            <NewProduct
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              ProductSave={ProductSave}
              productCategory={productCategory}
              gsmRangeGroup = {gsmRangeGroup}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "region") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '68%',
          modalLeft: '18%',
          selectedForm: (
            <NewRegionRate
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              region={region}
              selectedItem={{ ...item }}
              productId={item.id}
              productCategory={productCategory}
            />
          ),
          showModal: true,
        })
      );
    }

    else if (action === "Product") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '38%',
          modalLeft: '31%',
          selectedForm: (
            <AssignProduct
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              ProductSave={ProductSave}
              productCategory={productCategory}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "Edit") {
      const initialColorShade = item?.colorShade
          ? item?.colorShade?.split(",").map(val => val.trim())
          : [];
      
        const selectedOptions = initialColorShade.map(val => ({
          value: val,
          label: val
        }));
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '48%',
          modalLeft: '26%',
          selectedForm: (
            <NewProduct
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item,colorShade:selectedOptions }}
              ProductSave={ProductSave}
              productCategory={productCategory}
               gsmRangeGroup = {gsmRangeGroup}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "View") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '48%',
          modalLeft: '26%',
          selectedForm: (
            <NewProduct
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              ProductSave={ProductSave}
              notButtonShow={true}
              productCategory={productCategory}
               gsmRangeGroup = {gsmRangeGroup}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "Rms") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '48%',
          modalLeft: '26%',
          selectedForm: (
            <Rms
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              ProductSave={ProductSave}
              productCategory={productCategory}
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
        <NewTable cols={ProductTable(showFormHandler, actions)}
          data={product} striped
          title="Product Search"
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
          filterColor={(filters?.machineName || filters?.productCode) ? "red" : "green"}
          rows={25} />
      </SimpleCard>
    </div>
  );
}

export default ProductMaster;


