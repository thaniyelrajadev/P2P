import React, { useState, useEffect, useCallback } from 'react';
import classes from "../../../Sales/AddOrder/Wizard.module.css";
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api from '../../../../Api';
import useFetch, { Provider } from "use-http";
import DiscountMasterTable from './DiscountMasterTable';
import CreateForm from '../../../../Components/Forms/CreateForm';
import { useLocation } from 'react-router-dom/cjs/react-router-dom.min';
import * as FaIcons from "react-icons/fa";
import { Button, NewTable, useHistory } from '../../../../Components/CommonImports/CommonImports';
import SlabRange from './Popup/SlabRange';
import DiscountApproval from '../../ApprovalDiscountMaster/ApprovalDiscount/DiscountApproval';
import styles from "../../../Sales/AddOrder/Preview.module.css"
import ApprovalHistory from './Popup/ApprovalHistory';

const rowColors = ["#fff"];
const rowWiseFields = 4;
const rowWiseFields1 = 4;
function DiscountMaster(props) {

  const userType = localStorage.userType;
  const history = useHistory();
  const { get, post, response, loading, error, put } = useFetch({ data: [] });
  const location = useLocation();
  const { item, showApproval = false, productCategory1, action, isView = false } = location.state || {}
  const [defaultValues, setDefaultValues] = useState(item ? { ...item, version: item?.version + 1 } : { requestDate: new Date().toISOString().split('T')[0] });
  const [enableOrderItems, setEnableOrderItems] = useState((action !== "CopyReq" && action !== "Create") ? true : false);
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [productCategory, setProductCategory] = useState(productCategory1 ? productCategory1 : [{ value: "", label: "Select" }]);
  const [prevWatchValues1, setPrevWatchValues1] = useState([]);
  const [product, setProduct] = useState([{ value: "", label: "Select" }]);
  const [discountBasis, setDiscountBasis] = useState(true)
  const [discountType, setDiscountType] = useState("Standard Discount")
  const [defaultValues1, setDefaultValues1] = useState({})
  const [defaultValues2, setDefaultValues2] = useState({})
  const [showSlab, setShowSlab] = useState(false);
  const [enableDiscountName, setEnableDiscountName] = useState(false)
  const [selectedDevPath, setSelectedDevPath] = useState(null)
  const [componentProps, setComponentProps] = useState({})
  const [discountNames, setDiscountNames] = useState([{ value: "", label: "Select" }, { value: "Others", label: "Others" }])
  const [dispatchLocation, setDispatchLocation] = useState([{ value: "", label: "Select" }])
  const [requestDiscountId, setRequestDiscountId] = useState(item ? item?.requestDiscountId : "")
  const [data, setData] = useState([]);
  const [reqHist, setReqHist] = useState([
    // {
    //   id:1,
    //   dealerDirectCustomer:"Lokesh"
    // }
  ]);
  const [reqHdr, setReqHdr] = useState([])
  const [enableEdit, setEnableEdit] = useState((data.length > 0) ? false : true);

  const [appHist, setAppHist] = useState([
    {
      approvedOn: "2025-08-26",
      approvedBy: "Lokesh G",
      approvalRemarks: "Testing Purpose 12",
    },
    {
      approvedOn: "2025-08-26",
      approvalRemarks: "Testing",
      approvedBy: "Rajesh G",
    },
    {
      approvalRemarks: "Testing12",
      approvedOn: "2025-08-26",
      approvedBy: "Raj"
    }
  ])

  useEffect(() => {
    if (item) {
      setDefaultValues(prev => ({ ...prev, ...item, version: item?.version + 1 }));
    }
  }, [item]);

  const [customer, setCustomer] = useState([{ value: "", label: "Select" }]);
  const [discountBasiss, setDiscountBasiss] = useState([{ value: "", label: "Select" }]);
  const [discountTypes, setDiscountTypes] = useState([{ value: "", label: "Select" }]);
  const [showErrorForInvalidDate, setShowErrorForInvalidDate] = useState(false)
  const [slabEntries, setSlabEntries] = useState([])

  const [unit, setUnit] = useState([
    { value: "", label: "Select" },
    { value: "PM 1", label: "PM 1" },
    { value: "PM 2", label: "PM 2" },
    { value: "PM 3", label: "PM 3" },
    { value: "PM 4", label: "PM 4" },
    { value: "PM 5", label: "PM 5" }]);

  const [gsm, setGsm] = useState([
    { value: "", label: "Select" }
    // { value: "40-50", label: "40-50" },
    // { value: "51-60", label: "51-60" },
    // { value: "61-70", label: "61-70" },
    // { value: "All Ranges", label: "All Ranges" }
  ])

  const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);

  const loadInitialCustomers = useCallback(async () => {

    if (requestDiscountId) {
      const initalData = await post(api + `/requestDiscountDetail/getDiscountDetailByRequestDiscountId/${requestDiscountId}`, { rand: Math.random() });
      if (initalData.length > 0) {
        if (action === "CopyReq") {
          setEnableEdit(true)
          const item = initalData[0];
          const gsmvalues = item?.includesAllGsm === "Yes" ? [{ value: "All Ranges", label: "All GSM" }] : item?.gsmRanges
            ? item?.gsmRanges?.map(val => ({
              value: val,
              label: val
            })) : [];

          const productQuality = item?.includesAllProducts === "Yes" ? [{ value: 1000, label: "All Products" }] : item?.quality
            ? item?.quality?.map(val => ({
              value: val.value,
              label: val.label
            })) : [];

          const obj = await post(api + "/discountMaster/loadDiscountTypeDTO", { "rand": Math.random() })
          if (obj.length > 0) {
            if (item?.discountBasisId == 1) {
              const updatedData = obj?.filter(p => p.value != 3)
              setDiscountTypes([{ value: "", label: "Select" }, ...updatedData])
            }
            else {
              setDiscountTypes([{ value: "", label: "Select" }, ...obj])
            }
          }
          setDefaultValues1({ ...item, gsmRanges: gsmvalues, quality: productQuality });
          setSlabEntries(item?.slabEntries)
        } else {
          setEnableEdit(false)
          setData([...initalData]);
        }
      }

      const obj = await post(api + `/requestDiscountHdr/getReqDiscountHistory/${requestDiscountId}`, { "rand": Math.random() })
      if (obj.length > 0) {
        setDefaultValues2(obj?.[0]?.requestDiscountHeaderTransaction);
        setReqHist([obj?.[0]])
      }
    }

    const requestHdr = await post(api + "/requestDiscountHdr/loadData", { rand: Math.random() });
    if (requestHdr.length > 0)
      setReqHdr(requestHdr);

    const products = await post(api + `/productGroup/getAllProductGroupsDTO`, { "rand": Math.random() })
    if (products.length > 0) {
      setProductCategory([{ value: "", label: "Select" }, ...products])
    }

    const initialConsignee = await get(api + `/customerMaster/loadDealerAndDirectOptions?rand=${Math.random()}`);
    if (initialConsignee.length > 0) {
      setConsigneName([{ value: "", label: "Select" }, ...initialConsignee])
    }

    const initalDiscountName = await post(api + `/discountName/getAllDiscountName`, { rand: Math.random() });
    if (initalDiscountName.length > 0) {
      setDiscountNames([{ value: "", label: "Select" }, ...initalDiscountName, { value: "Others", label: "Others" }])
    }

    const discountBasi = await post(api + `/requestDiscountBasis/loadDTO`, { rand: Math.random() });
    if (discountBasi.length > 0) {
      setDiscountBasiss([{ value: "", label: "Select" }, ...discountBasi])
    }

    const loc = await post(api + `/requestDiscountHdr/getDispatchLocations`, { rand: Math.random() });
    if (loc.length > 0) {
      setDispatchLocation([{ value: "", label: "Select" }, ...loc])
    }

  }, []);

  useEffect(() => { loadInitialCustomers() }, []) // componentDidMount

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

  const [step, setStep] = useState(1);

  const showFormHandler = (item, action1) => async () => {
    console.log(action1);
    if (action1 === "Edit") {
      setEnableEdit(true);

      const gsmvalues = item?.includesAllGsm === "Yes" ? [{ value: "All Ranges", label: "All GSM" }] : item?.gsmRanges
        ? item?.gsmRanges?.map(val => ({
          value: val,
          label: val
        })) : [];

      const productQuality = item?.includesAllProducts === "Yes" ? [{ value: 1000, label: "All Products" }] : item?.quality
        ? item?.quality?.map(val => ({
          value: val.value,
          label: val.label
        })) : [];

      // setDiscountBasis(item?.discountBasisId == 1);
      const obj = await post(api + "/discountMaster/loadDiscountTypeDTO", { "rand": Math.random() })
      if (obj.length > 0) {
        if (item?.discountBasisId == 1) {
          const updatedData = obj?.filter(p => p.value != 3)
          setDiscountTypes([{ value: "", label: "Select" }, ...updatedData])
        }
        else {
          setDiscountTypes([{ value: "", label: "Select" }, ...obj])
        }
      }
      // setDiscountType(obj?.find(p => p?.value == item?.discountTypesId)?.label);

      setDefaultValues1({ ...item, gsmRanges: gsmvalues, quality: productQuality });
    }
    else if (action1 === "slab") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '45%',
          modalLeft: '30%',
          selectedForm: (
            <SlabRange
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              step={step}
              setData={setData}
              data={data}
              slabEntries={slabEntries}
              setSlabEntries={setSlabEntries}
              action={action}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action1 === "Ack") {
      const obj = await post(api + `/requestDiscountHdr/updateStatus/${item?.requestDiscountId}`, { "rand": Math.random() })
      if (response.ok) {
        setDefaultValues({ ...obj });
        AlertHandler("Thank You", "success");
        if (obj?.isAllApproved === "Yes") {
          // history.push("/master/approvalPrice")
          history.push("/sales/customerOrder");
        } else
          history.push("/master/publishDiscount")
      }
    }
    else if (action1 === "History") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '75%',
          modalLeft: '15%',
          selectedForm: (
            <ApprovalHistory
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              reqHist={reqHist}
            />
          ),
          showModal: true,
        })
      );
    }
  };

  const template = {
    fields: [
      {
        title: "Dealer Name",
        type: 'searchSingleSelect',
        name: 'dealerDirectCustomer',
        contains: 'searchSingleSelect',
        options: consigneName,
        validationProps: "Dealer is required",
      },
      {
        title: "Customer",
        type: 'searchSingleSelect',
        name: 'customer',
        contains: 'searchSingleSelect',
        options: customer,
        validationProps: "Customer is required",
      },
      {
        title: "Product Category",
        type: 'select',
        name: 'productCategoryId',
        contains: 'select',
        options: defaultValues?.requestDiscountId ? [{ value: defaultValues?.productCategoryId, label: defaultValues?.productGroupMaster?.groupName }] : productCategory,
        validationProps: "Product Category is required",
      },
      ...(showApproval ? [
        {
          title: "Discount Name",
          type: "disabled",
          name: "discountName",
          contains: "text",
          value: defaultValues?.discountName === "Others" ? defaultValues?.discountName1 : defaultValues?.discountName
        }
      ] : [{
        title: "Discount Name",
        type: "searchSingleSelect",
        name: "discountName",
        contains: "searchSingleSelect",
        options: discountNames,
        validationProps: "Discount Name is Required"
      },
      ...(enableDiscountName ? [
        {
          title: "Discount Name",
          type: "text",
          name: "discountName1",
          contains: "text",
          inpprops: {},
          validationProps: "Discount Name is Required"
        },
      ] : [])]),
      {
        title: "Discount Type",
        type: 'select',
        name: 'discountType',
        contains: 'select',
        options: [{ value: "Both", label: "Both" },
        { value: "Sheet", label: "Sheet" },
        { value: "Reel", label: "Reel" }
        ],
      },
      {
        title: "Dispatch Location",
        type: 'searchSingleSelect',
        name: 'dispatchLocationGroupId',
        contains: 'searchSingleSelect',
        options: dispatchLocation,
        validationProps: "Dispatch Location is Required"
      },
      {
        title: "Applicable From Date",
        type: 'date',
        name: 'applicableFromDate',
        contains: 'date',
        validationProps: "Applicable From Date is Required",
        inpprops: {
          format: "dd/mm/yy"
        },
      },
      {
        title: "Applicable To Date",
        type: 'date',
        name: 'applicableToDate',
        contains: 'date',
        inpprops: {
          format: "dd/mm/yy",
          dateValidation: showErrorForInvalidDate,
          errorMsg: "To-Date Cannot be Less Than or Equal to From-Date"
        },
        validationProps: "Applicable To Date is Required"
      },
      {
        title: "Req. Date",
        type: "disabled",
        name: "requestDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy"
        },
        validationProps: "Req. Date is Required"
      },
      {
        title: "Reason For The Discount",
        type: "textarea",
        name: "reasonForTheDiscount",
        contains: "textarea",
        inpprops: {},
        // validationProps: "Req. Remarks is Required"
      },
    ]
  };
  const template3 = {
    fields: [
      {
        legend: "History",
        title: "Applicable From Date",
        type: 'date',
        name: 'applicableFromDate',
        contains: 'date',
        validationProps: "Applicable From Date is Required",
        inpprops: {
          format: "dd/mm/yy"
        },
      },
      {
        legend: "History",
        title: "Applicable To Date",
        type: 'date',
        name: 'applicableToDate',
        contains: 'date',
        inpprops: {
          format: "dd/mm/yy",
        },
        validationProps: "Applicable To Date is Required"
      },
      {
        legend: "History",
        title: "Req. Date",
        type: "disabled",
        name: "requestDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy"
        },
        validationProps: "Req. Date is Required"
      },
      {
        legend: "History",
        title: "Reason For The Discount",
        type: "textarea",
        name: "reasonForTheDiscount",
        contains: "textarea",
        inpprops: {},
        // validationProps: "Req. Remarks is Required"
      },
    ]
  };

  const template1 = {
    fields: [
      {
        title: "Discount Basis",
        type: 'select',
        name: 'discountBasisId',
        contains: 'select',
        options: discountBasiss,
        // [
        //   { value: "Percentage Based Discount", label: 'Percentage Based Discount' },
        //   { value: "Per MT Based Discount", label: 'Per MT Based Discount' },
        // ],
        validationProps: "Discount Basis is Required"
      },
      {
        title: "Discount Type",
        type: 'select',
        name: 'discountTypeId',
        contains: 'select',
        options: discountTypes,
        validationProps: "Discount Type is Required"
        // [
        //   { value: "Standard Discount", label: 'Standard Discount' },
        //   { value: "Qty Based Discount", label: 'Qty Based Discount' },
        //   ...(!discountBasis ? [{ value: "Slab Based Discount", label: 'Slab Based Discount' }] : [])
        // ],
      },
      ...((discountType === "Slab Based Discount"
      ) ? [{
        title: "Slab Type",
        type: 'select',
        name: 'slabType',
        contains: 'select',
        options: [
          { value: "Cumulative", label: 'Cumulative' },
          { value: "Incremental", label: 'Incremental' },
        ],
      }] : []),
      ...((discountBasis && (["Standard Discount", "Qty Based Discount"].includes(discountType))) ? [{
        title: "Discount %",
        type: 'text',
        name: 'discountPercentage',
        contains: 'text',
        inpprops: {
          min: 0.1
        },
        validationProps: "Discount % is Required"
      }] : (!discountBasis && (["Standard Discount", "Qty Based Discount"].includes(discountType))) ? [
        {
          title: "Discount Per MT (DPMT)",
          type: 'text',
          name: 'discountPerMt',
          contains: 'text',
          inpprops: {
            min: 1
          },
          validationProps: "Discount Per MT is Required"
        }
      ] : []),
      ...((["Standard Discount", "Qty Based Discount"].includes(discountType)) ? [{
        title: "Specific Volume Limit (SVL)",
        type: 'number',
        name: 'specificVolumeLimit',
        contains: 'number',
        inpprops: {
          // min:1
        },
      }] : []),
      ...((["Slab Based Discount", "Qty Based Discount"].includes(discountType)) ? [{
        title: "Minimum Monthly Qty (MMQ)",
        type: 'text',
        name: 'minimumMonthlyQty',
        contains: 'text',
        inpprops: {
          min: 1
        },
        validationProps: "Minimum Monthly Qty is Required"
      }] : []),
      {
        title: "Discount Mode",
        type: 'select',
        name: 'discountMode',
        contains: 'select',
        options: [
          { value: "Invoice", label: 'Invoice' },
          { value: "Credit Note", label: 'Credit Note' },
        ],
      },
      // {
      //   title: "No Of Days (NOD)",
      //   type: "text",
      //   name: "noOfDays",
      //   contains: "text",
      //   inpprops: {},
      //   validationProps: "No Of Days is Required"
      // },
      // {
      //   title: "Product",
      //   type: 'mulitioptions',
      //   name: 'productIds',
      //   contains: 'mulitioptions',
      //   options: product,
      //   inpprops: {
      //     isAvailable: selectedProduct,
      //     errorMsg: "This Product Already available."
      //   },
      //   validationProps: "Product is Required"
      // },
      {
        title: "Product",
        type: 'searchMultipleSelected',
        name: 'quality', //productIds
        contains: 'searchMultipleSelected',
        options: product,
        inpprops: {
        },
        validationProps: "Product is Required"
      },
      {
        title: "GSM Range",
        type: 'searchMultipleSelected',
        name: 'gsmRanges',
        contains: 'searchMultipleSelected',
        options: gsm,
        inpprops: {
        },
        validationProps: "GSM Range is required",
      },
      {
        title: "Next Review Date",
        type: "date",
        name: "nextReviewDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy"
        },
        validationProps: "Next Review Date is Required"
      },
      {
        title: "Remarks",
        type: "textarea",
        name: "remarks",
        contains: "textarea",
        inpprops: {},
        // validationProps: "Req. Remarks is Required"
      },
    ],
  };

  const loadCust = async (dealer, productCategory, discountName, fromDate, toDate) => {

    if (dealer) {
      const initialCustomer = await post(api + `/customerMaster/listByDearlerAndDirectIdForPriceList/${dealer}`, { "rand": Math.random() });
      if (initialCustomer.length > 0) {
        setCustomer([{ value: "", label: "Select" }, { value: dealer, label: 'Self' }, ...initialCustomer])
      } else {
        setCustomer([{ value: dealer, label: 'Self' }, { value: "", label: "Select" }])
      }
    }
    if (productCategory) {
      const obj = await post(api + `/productMaster/listOfQualityByProductCategoryId/${productCategory}`, { "rand": Math.random() });
      if (obj.length > 0) {
        setProduct([{ value: 1000, label: "All Products" }, ...obj])
      }
    }
    setEnableDiscountName(discountName === "Others")

    if (fromDate && toDate) setShowErrorForInvalidDate(new Date(fromDate) >= new Date(toDate))
  }

  const loadCust1 = async (discountBasiss, discountTypess, ids, gsmRan) => {
    setDiscountBasis(discountBasiss == 1);
    const obj = await post(api + "/discountMaster/loadDiscountTypeDTO", { "rand": Math.random() })
    if (obj.length > 0) {
      if (discountBasiss == 1) {
        const updatedData = obj?.filter(p => p.value != 3)
        setDiscountTypes([{ value: "", label: "Select" }, ...updatedData])
      }
      else {
        setDiscountTypes([{ value: "", label: "Select" }, ...obj])
      }
    }
    setDiscountType(obj?.find(p => p?.value == discountTypess)?.label);
    setShowSlab(discountTypess == 3);
    await handleProductSelection(ids, defaultValues, gsmRan)
  }

  const handleProductSelection = async (selectedProducts = [], defaultValues = {}, gsmRan = []) => {
    try {
      if (!selectedProducts || selectedProducts.length === 0) {
        const obj = await post(`${api}/productMaster/listOfQualityByProductCategoryId/${defaultValues?.productCategoryId}`, { rand: Math.random() });
        if (obj.length > 0) setProduct([{ value: 1000, label: "All Products" }, ...obj]);
        setGsm([{ value: "", label: "Select" }]);
        // return;
      }

      // All Products selected
      else if (selectedProducts.length === 1 && selectedProducts[0]?.value === 1000) {
        setProduct([{ value: 1000, label: "All Products" }]);
        setGsm([{ value: "All Ranges", label: "All GSM" }]);
        // return;
      }

      // Multiple/single products selection
      else {
        if (selectedProducts.length >= 1 && selectedProducts[0]?.value !== 1000) {
          setProduct(prev => prev.filter(p => p.value !== 1000));
        }
        const productIds = selectedProducts?.map(p => p.value);
        const obj = await post(`${api}/productMaster/getMultipleProductGroups?rand=${Math.random()}`, productIds);
        if (obj?.retValues?.status === 1) {
          const { products, gsmRanges, multipleGroups } = obj.retValues;
          // setProduct(products);
          const isAllGsmSelected = gsmRan?.length > 0 && gsmRan[0]?.value === "All Ranges";
          if (isAllGsmSelected || multipleGroups) {
            // Different groups ? only "All GSM"
            setGsm([{ value: "All Ranges", label: "All GSM" }]);
          } else if (gsmRan?.length > 0 && gsmRan[0]?.value !== "All Ranges") {
            setGsm([...gsmRanges]);
          }
          else {
            setGsm([{ value: "All Ranges", label: "All GSM" }, ...gsmRanges]);
          }
        }
      }

    } catch (error) {
      console.error("Error fetching GSM ranges:", error);
      setGsm([{ value: "", label: "Select" }]);
    }
  };


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    if (
      watchValues
        .some((value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
        )
    ) {
      loadCust(watchValues[0], watchValues[1], watchValues[2], watchValues[3], watchValues[4]);
      setPrevWatchValues([...watchValues]);
    }
  }

  function validate1(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    if (
      watchValues
        .some((value, index) =>
          value !== prevWatchValues1[index] &&
          value !== "" &&
          value !== undefined
        )
    ) {
      loadCust1(watchValues[0], watchValues[1], watchValues[2], watchValues[3]);
      setPrevWatchValues1([...watchValues]);
    }
  }

  async function onSubmit(values) {
    values.discountName1 = values.discountName === "Others" ? values.discountName1 : ""
    if (defaultValues?.requestDiscountId) {
      if (values.discountName1 && discountNames.some(p => p.value.toLowerCase().trim() === values.discountName1.toLowerCase().trim() && defaultValues?.requestDiscountId != values.requestDiscountId)) {
        AlertHandler("Discount Name Must be Unique", "danger")
        setDefaultValues({ ...values })
        return;
      }
    }
    else if (values.discountName1 && discountNames.some(p => p.value.toLowerCase().trim() === values.discountName1.toLowerCase().trim())) {
      AlertHandler("Discount Name Must be Unique", "danger")
      setDefaultValues({ ...values })
      return;
    }
    if (action === "CopyReq") {
      if (values.requestDiscountId) setRequestDiscountId(values.requestDiscountId);
      setDefaultValues({ ...values, requestDiscountId: "" })
      setEnableOrderItems(true);
      setStep(2);
    } else {
      if (values.requestDiscountId) {
        const orderApi = "/requestDiscountHdr/update";
        const obj = await put(api + orderApi, { ...values, "rand": Math.random() })
        if (response.ok) {
          setEnableOrderItems(true);
          setDefaultValues({ ...obj });
          setRequestDiscountId(obj.requestDiscountId)
          setStep(2);
        } else {
          setDefaultValues({ ...values })
          AlertHandler("Failed to Update Discount", "danger")
        }
      } else {
        setEnableOrderItems(true);
        setDefaultValues({ ...values });
        setStep(2);
      }
    }
  }

  if (selectedDevPath && props?.componentMap[selectedDevPath]) {
    const SelectedComponent = props?.componentMap[selectedDevPath];
    return (
      <SelectedComponent selectedDevPath={selectedDevPath} componentMap={props?.componentMap} setSelectedDevPath={setSelectedDevPath} {...componentProps} />
    );
  }

  async function onSubmit1(values) {

    if (action === 'CopyReq') {
      const orderApi = "/requestDiscountDetail/create"
      const updatedValues = {
        ...values,
        requestDiscountDetailId: "",
        gsmRanges: values.gsmRanges?.map(p => p.value),
        quality: values.quality,
        requestDiscountHeader: defaultValues,
        slabEntries: values?.discountTypeId == 3 ? (action === "Edit" ? data?.[0]?.slabEntries : slabEntries || []) : [],
        "rand": Math.random(),
      };
      const obj = await post(api + orderApi, updatedValues)
      if (response.ok) {
        setData([...data, obj]);
        setRequestDiscountId(obj?.requestDiscountHeader?.requestDiscountId);
        AlertHandler("New Discount Created Successfully", "success");
        setEnableEdit(false)
        setDefaultValues1({});
        history.push("/master/requestDiscount")
      }
      else {
        setDefaultValues1({ ...values });
        AlertHandler(obj?.message, "danger")
      }
    } else {
      if (values.requestDiscountDetailId) {
        const orderApi = "/requestDiscountDetail/update";
        const updatedValues = {
          ...values,
          requestDiscountHeader: { ...values?.requestDiscountHeader, version: values?.requestDiscountHeader?.version + 1 },
          requestDiscountId,
          gsmRanges: values.gsmRanges?.map(p => p.value),
          slabEntries: values?.discountTypeId == 3 ? (action === "Edit" ? data?.[0]?.slabEntries : slabEntries || []) : [],
          "rand": Math.random(),
        };
        const obj = await put(api + orderApi, updatedValues)
        if (response.ok) {
          if (values.requestDiscountDetailId) {
            setData(prev => prev.map(p => p.requestDiscountDetailId == obj.requestDiscountDetailId ? obj : p))
            AlertHandler("New Discount Updated Successfully", "success");
            history.push("/master/requestDiscount")
          }
          setEnableEdit(false)
          setDefaultValues1({});
        } else {
          setDefaultValues1({ ...values });
          AlertHandler(obj?.message, "danger")
        }
      } else {
        const orderApi = "/requestDiscountDetail/create"
        const updatedValues = {
          ...values,
          requestDiscountId: "",
          gsmRanges: values.gsmRanges?.map(p => p.value),
          requestDiscountHeader: defaultValues,
          slabEntries: values?.discountTypeId == 3 ? (action === "Edit" ? data?.[0]?.slabEntries : slabEntries || []) : [],
          "rand": Math.random(),
        };
        const obj = await post(api + orderApi, updatedValues)
        if (response.ok) {
          setData([...data, obj])
          AlertHandler("New Discount Created Successfully", "success")
          setEnableEdit(false)
          setDefaultValues1({});
          setRequestDiscountId(obj?.requestDiscountHeader?.requestDiscountId);
          history.push("/master/requestDiscount")
        } else {
          setDefaultValues1({ ...values });
          AlertHandler(obj?.message, "danger")
        }
      }
    }
  }

  const handleNext = () => step < steps.length && setStep(step + 1);
  const handleBack = () => step > 1 && setStep(step - 1);

  const formatDateTime = (date) => {
    return new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const renderContent = () => {

    if (!showApproval) {
      switch (step) {
        case 1:
          return <><CreateForm
            template={template}
            rowwise={rowWiseFields}
            watchFields={["dealerDirectCustomer", "productCategoryId", "discountName", "applicableFromDate", "applicableToDate"]}
            rowColors={rowColors}
            validate={validate}
            onSubmit={onSubmit}
            onCancel={props.onCancel}
            defaultValues={defaultValues}
            buttonName={"Save"}
          />
          </>;
        case 2:
          return <>
            {((data.length > 0 && !enableEdit)) ? <></> : <CreateForm
              template={template1}
              rowwise={rowWiseFields1}
              watchFields={["discountBasisId", "discountTypeId", "quality", "gsmRanges"]}
              rowColors={rowColors}
              validate={validate1}
              onSubmit={onSubmit1}
              onCancel={props.onCancel}
              defaultValues={defaultValues1}
              btButtons={
                showSlab ? (
                  (() => {
                    const items = action === "Edit" ? data?.[0]?.slabEntries || [] : slabEntries || [];
                    const hasEntries = items.length > 0;

                    return (
                      <div style={{ marginTop: "8px" }}>

                        {hasEntries ? (
                          <>
                            <label
                              style={{
                                display: "block",
                                fontWeight: "600",
                                color: "#333",
                                marginBottom: "4px",
                              }}
                            >
                              Slab Entries:
                            </label>
                            <span
                              style={{ color: "blue", cursor: "pointer" }}
                              onClick={showFormHandler(defaultValues1, "slab")}
                            >
                              {items.map((item, index) => (
                                <span
                                  key={index}
                                  style={{
                                    whiteSpace: "nowrap",
                                    color: "blue",
                                    cursor: "pointer",
                                  }}
                                >
                                  {item}
                                  {index < items.length - 1 && ","}
                                  <br />
                                </span>
                              ))}
                            </span></>
                        ) : (
                          <><Button
                            variant='primary'
                            onClick={showFormHandler(defaultValues1, "slab")}
                          >
                            Slab Entry
                          </Button><br /><br /></>
                        )}
                      </div>
                    );
                  })()
                ) : null
              }
              buttonName={(showSlab && !(action === "Edit" ? (data?.[0]?.slabEntries &&
                data[0].slabEntries.length > 0) : (slabEntries?.length > 0))) ? "" : "Save"}
            />}
            <NewTable data={data} cols={DiscountMasterTable(showFormHandler, true, data)} rows={5} ></NewTable>
          </>;
        default:
          return null;
      }
    } else {
      switch (step) {

        case 1:
          const previewData = [
            ...(userType !== "ClientUser" ? [{ label: "Dealer Name", value: defaultValues?.dealers?.customerName }] : []),
            { label: "Customer", value: defaultValues?.customers?.customerName },
            { label: "Product Category", value: defaultValues?.productGroupMaster?.groupName },
            { label: "Discount Name", value: defaultValues?.discountName === "Others" ? defaultValues?.discountName1 : defaultValues?.discountName },
            { label: "Discount Type", value: defaultValues?.discountType },
            { label: "App. From date", value: defaultValues?.applicableFromDate },
            { label: "App. To date", value: defaultValues?.applicableToDate },
            {
              label: "Req. date", value: defaultValues.createdOn ? new Date(defaultValues.createdOn).toLocaleString("en-GB", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true,
              }) : ""
            },
          ];
          const filteredPreivewData = previewData.filter(item => item.value);
          const isEven = (filteredPreivewData.length) % 2 === 0;
          const isEven1 = (filteredPreivewData.length) % 2 === 0;
          const lastRow = { label: "Reason For the Discount", value: defaultValues?.reasonForTheDiscount };
          const lastRow1 = { label: "Dispatch Location", value: defaultValues?.dispatchLocationGroupMaster?.groupName };
          return <>
            <div className={styles.tableWrapper}>
              {filteredPreivewData
                .map((item, index) => (
                  <React.Fragment key={index}>
                    <div className={`${styles.tableCell} ${styles.labelCell}`}>{item.label}</div>
                    <div className={`${styles.tableCell} ${styles.valueCell}`}>
                      {item.value || <em>Not Provided</em>}
                    </div>
                  </React.Fragment>
                ))}
              {lastRow.value && isEven && (<>
                <div className={styles.fullWidthLabel}>{lastRow.label}</div>
                <div className={styles.fullWidthValue}>
                  {lastRow.value || <em>Not Provided</em>}
                </div></>)}
              {lastRow.value && !isEven && (<>
                <div className={`${styles.tableCell} ${styles.labelCell}`}>{lastRow.label}</div>
                <div className={`${styles.tableCell} ${styles.valueCell}`}>
                  {lastRow.value || <em>Not Provided</em>}
                </div></>)}
              {lastRow1.value && isEven1 && (<>
                <div className={styles.fullWidthLabel}>{lastRow1.label}</div>
                <div className={styles.fullWidthValue}>
                  {lastRow1.value || <em>Not Provided</em>}
                </div></>)}
              {lastRow1.value && !isEven1 && (<>
                <div className={`${styles.tableCell} ${styles.labelCell}`}>{lastRow1.label}</div>
                <div className={`${styles.tableCell} ${styles.valueCell}`}>
                  {lastRow1.value || <em>Not Provided</em>}
                </div></>)}
            </div>
            <div>

              <NewTable data={data} cols={DiscountMasterTable(showFormHandler, false, data, reqHist)} rows={10} title={reqHist.length > 0 ? "Changed Discount" : "New Discount"}></NewTable>
            </div>

            {/* {(reqHist.length > 0) &&
              <div>
                <div className={classes.greenHeader} style={{ maxWidth: "1150px" }}>
                  Previous Discount
                </div>
                <div className={styles.tableWrapper}>
                  {filteredPreivewData1
                    .map((item, index) => (
                      <React.Fragment key={index}>
                        <div className={`${styles.tableCell} ${styles.labelCell}`}>{item.label}</div>
                        <div className={`${styles.tableCell} ${styles.valueCell}`}>
                          {item.value || <em>Not Provided</em>}
                        </div>
                      </React.Fragment>
                    ))}
                </div>

                <NewTable data={reqHist} cols={DiscountMasterTable(showFormHandler, false, reqHist)} rows={10} ></NewTable>
              </div>
            } */}

            {(userType !== "ClientUser" && !isView) && (<DiscountApproval processName={"Request Discount"} processId={defaultValues?.requestDiscountId} />)}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                margin: "15px",
              }}
            >
              {/* Left Side - Published */}
              {defaultValues?.publishedBy && defaultValues?.publishedOn ? (
                <div style={{ marginBottom: "10px" }}>
                  {defaultValues?.requestDiscountApprovalStatusId < 50 ? (
                    <>
                      <span>
                        Previously Published By:{" "}
                        <strong>{defaultValues?.publishedBy}</strong>
                      </span>
                      <br />
                      <span>
                        Previously Published On:{" "}
                        <strong>{formatDateTime(defaultValues?.publishedOn)}</strong>
                      </span>
                    </>
                  ) : (
                    <>
                      <span>
                        Published By: <strong>{defaultValues?.publishedBy}</strong>
                      </span>
                      <br />
                      <span>
                        Published On:{" "}
                        <strong>{formatDateTime(defaultValues?.publishedOn)}</strong>
                      </span>
                    </>
                  )}
                </div>
              ) : (
                <div />
              )}

              {/* Right Side - Acknowledged */}
              {defaultValues?.requestDiscountApprovalStatusId === 60 && defaultValues?.acknowledgedBy && defaultValues?.acknowledgedOn ? (
                <div style={{ marginBottom: "16px", marginTop: "8px", marginRight: "5px" }}>
                  <>
                    <span>
                      Acknowledged By: <strong>{defaultValues?.acknowledgedBy}</strong>
                    </span>
                    <br />
                    <span>
                      Acknowledged On:{" "}
                      <strong>{formatDateTime(defaultValues?.acknowledgedOn)}</strong>
                    </span>
                  </>
                </div>
              ) : (
                <div />
              )}

              {/* Acknowledge button for ClientUser (right side if no acknowledged data) */}
              {userType === "ClientUser" &&
                (defaultValues?.requestDiscountApprovalStatusId !== 60) && (
                  <div style={{ marginLeft: "auto", marginBottom: "20px", marginTop: "5px" }}>
                    <Button
                      variant="primary"
                      onClick={showFormHandler(defaultValues, "Ack")}
                    >
                      Acknowledge
                    </Button>
                  </div>
                )}
            </div>
          </>
        default:
          return null;
      }
    }
  };

  const steps =
    showApproval ? [{ title: `Discount Structure For ${defaultValues?.discountName === "Others" ? defaultValues?.discountName1 : defaultValues?.discountName}`, icon: <FaIcons.FaEye color="#474746" /> }] : [
      { title: "Discount Header", icon: <FaIcons.FaMoneyBillWave color="#474746" /> },
      { title: "Discount Details", icon: <FaIcons.FaMoneyBillWave color="#474746" /> },
    ]

  const totalSteps = steps.length;
  const completedPercent = ((step - 1) / (totalSteps - 1)) * 100;

  const disabledSteps = [];
  if ((!enableOrderItems && !showApproval)) {
    disabledSteps.push(2);
  }
  const isNextDisabled = disabledSteps.includes(step + 1);

  return (
    <div className={classes.wizardContainer}>
      {(userType !== "ClientUser" && !showApproval) && (<div className={classes.stepper}>
        <div className={classes.stepLineTrack}></div>
        <div
          className={classes.stepLineOverlay}
          style={{ width: `${completedPercent}%` }}
        ></div>
        {steps.map((s, index) => {
          const current = index + 1;
          const isActive = step === current;
          const isDisabled = disabledSteps.includes(current);
          return (
            <div
              className={`${classes.stepItem} ${isDisabled ? classes.disabledStep : ""}`}
              key={current}
              onClick={!isDisabled ? () => setStep(current) : undefined}
              style={{
                cursor: isDisabled ? "not-allowed" : "pointer",
                pointerEvents: isDisabled ? "none" : "auto",
                color: isDisabled && "grey"
              }}
            >
              <div
                className={`${classes.stepIcon} ${isActive ? classes.activeIcon : ""} ${isDisabled ? classes.disabledIcon : ""
                  }`}
              >
                {s.icon}
              </div>
              <div
                className={`${classes.stepLabel} ${isActive ? classes.activeLabel : ""} ${isDisabled ? classes.disabledLabel : ""
                  }`}
              >
                {s.title}
              </div>
            </div>
          );
        })}
      </div>)}

      {/* Wizard Card */}
      <div className={classes.wizardCard} style={{ maxWidth: "1150px" }}>
        <div className={classes.greenHeader} style={{ maxWidth: "1150px" }}>
          {steps[step - 1].title}

        </div>

        <div className={classes.stepContent} style={{ maxWidth: "1150px", backgroundColor: "white" }}>
          {renderContent()}
        </div>
      </div>

      {/* Buttons */}
      {(userType !== "ClientUser" && !showApproval) && (<div className={classes.stepButtons}>
        <button onClick={handleBack} disabled={step === 1}>
          Back
        </button>
        <button onClick={handleNext} disabled={step === totalSteps || isNextDisabled}>
          Next
        </button>
      </div>)}
    </div>
  );
}

export default DiscountMaster;


