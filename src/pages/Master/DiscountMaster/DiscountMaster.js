import React, { useState, useEffect, useCallback } from 'react';
import classes from "../../Sales/AddOrder/Wizard.module.css";
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import DiscountMasterTable from './DiscountMasterTable';
import CreateForm from '../../../Components/Forms/CreateForm';
import { useLocation } from 'react-router-dom/cjs/react-router-dom.min';
import * as FaIcons from "react-icons/fa";
import { Button, NewTable, useHistory } from '../../../Components/CommonImports/CommonImports';
import GsmRange from './Popup/GsmRange';
import SlabRange from './Popup/SlabRange';
import AddProduct from './Popup/AddProducts';

const rowColors = ["#fff"];
const rowWiseFields = 4;
const rowWiseFields1 = 5;
const rowWiseFields2 = 5;
const rowWiseFields3 = 5;
const rowWiseFields4 = 5;
function DiscountMaster(props) {

  const { get, post, response, loading, error } = useFetch({ data: [] });
  const history = useHistory();
  const [enableOrderItems,setEnableOrderItems]=useState(false);
  const location = useLocation();
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }]);
  const [prevWatchValues4, setPrevWatchValues4] = useState([]);
  const [defaultValues, setDefaultValues] = useState({ requestDate: new Date().toISOString().split('T')[0] })
  const [product, setProduct] = useState([{ value: "", label: "Select" }]);
  const [defaultValues1, setDefaultValues1] = useState({})
  const [defaultValues2, setDefaultValues2] = useState({})
  const [defaultValues3, setDefaultValues3] = useState({})
  const [defaultValues4, setDefaultValues4] = useState({})
  const { item } = location.state || {}
  const [data, setData] = useState([
    {
      unit: "PM 2",
      discountPercentage: "4",
      noOfDays: "25",
      ratePerMt: "750",
      minMonthlyQty: "100",
      customers: { customerName: "Lokesh G" },
      impact: "Credit Note",
      productMaster:{quality:"Nano Deluxe"},
      gsmRange:"40-50"
    },
    {
      unit: "PM 3",
      discountPercentage: "2",
      noOfDays: "35",
      ratePerMt: "750",
      minMonthlyQty: "100",
      customers: { customerName: "Rajes G" },
      impact: "Credit Note",
       productMaster:{quality:"Nano Super"},
      gsmRange:"51-60"
    },
    {
      unit: "PM 1",
      discountPercentage: "5",
      noOfDays: "15",
      ratePerMt: "750",
      minMonthlyQty: "100",
      customers: { customerName: "Ganesh G" },
      impact: "Credit Note",
      productMaster:{quality:"Nano Gloss"},
      gsmRange:"61-70"
    },
  ]);
  const [data2, setData2] = useState([
    {
      unit: "PM 2",
      discountPercentage: "4",
      noOfDays: "25",
      ratePerMt: "750",
      minMonthlyQty: "100",
      customers: { customerName: "Lokesh G" },
      impact: "Invoice",
      productMaster:{quality:"Nano Deluxe"},
      gsmRange:"40-50"
    },
    {
      unit: "PM 3",
      discountPercentage: "2",
      noOfDays: "35",
      ratePerMt: "3500",
      minMonthlyQty: "250",
      customers: { customerName: "Rajes G" },
      impact: "Invoice",
       productMaster:{quality:"Nano Super"},
      gsmRange:"51-60"
    },
    {
      unit: "PM 1",
      discountPercentage: "5",
      noOfDays: "15",
      ratePerMt: "2500",
      minMonthlyQty: "450",
      customers: { customerName: "Ganesh G" },
      impact: "Invoice",
      productMaster:{quality:"Nano Gloss"},
      gsmRange:"61-70"
    },
  ])
  const [data3, setData3] = useState([
    {
      unit: "PM 2",
      discountPercentage: "4",
      noOfDays: "25",
      ratePerMt: "750",
      minMonthlyQty: "100",
      customers: { customerName: "Lokesh G" },
      impact: "Credit Note",
      productMaster:{quality:"Nano Deluxe"},
      gsmRange:"40-50"
    },
    {
      unit: "PM 3",
      discountPercentage: "2",
      noOfDays: "35",
      ratePerMt: "750",
      minMonthlyQty: "100",
      customers: { customerName: "Rajes G" },
      impact: "Credit Note",
       productMaster:{quality:"Nano Super"},
      gsmRange:"51-60"
    },
    {
      unit: "PM 1",
      discountPercentage: "5",
      noOfDays: "15",
      ratePerMt: "750",
      minMonthlyQty: "100",
      customers: { customerName: "Ganesh G" },
      impact: "Credit Note",
      productMaster:{quality:"Nano Gloss"},
      gsmRange:"61-70"
    },
  ])
  const [data4, setData4] = useState([
    {
      unit: "PM 2",
      discountPercentage: "4",
      noOfDays: "25",
      ratePerMt: "750",
      minMonthlyQty: "100",
      customers: { customerName: "Lokesh G" },
      impact: "Credit Note",
      productMaster:{quality:"Nano Deluxe"},
      gsmRange:"40-50"
    },
    {
      unit: "PM 3",
      discountPercentage: "2",
      noOfDays: "35",
      ratePerMt: "750",
      minMonthlyQty: "100",
      customers: { customerName: "Rajes G" },
      impact: "Credit Note",
       productMaster:{quality:"Nano Super"},
      gsmRange:"51-60"
    },
    {
      unit: "PM 1",
      discountPercentage: "5",
      noOfDays: "15",
      ratePerMt: "750",
      minMonthlyQty: "100",
      customers: { customerName: "Ganesh G" },
      impact: "Credit Note",
      productMaster:{quality:"Nano Gloss"},
      gsmRange:"61-70"
    },
  ])
  const [customer, setCustomer] = useState([{ value: "", label: "Select" }]);
  const [slabType, setSlabType] = useState("Cumulative")

  const [unit, setUnit] = useState([
    { value: "", label: "Select" },
    { value: "PM 1", label: "PM 1" },
    { value: "PM 2", label: "PM 2" },
    { value: "PM 3", label: "PM 3" },
    { value: "PM 4", label: "PM 4" },
    { value: "PM 5", label: "PM 5" }]);

    const [gsm,setGsm]= useState([
      { value: "", label: "Select" },
      {value:"40-50",label:"40-50"},
      {value:"51-60",label:"51-60"},
      {value:"61-70",label:"61-70"},
    ])

  const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }]);

  const loadInitialCustomers = useCallback(async () => {

    // const initialCustomer = await post(api + `/customerMaster/listByDearlerAndDirectIdForPriceList/${item?.id}`,{"rand":Math.random()});
    // if (initialCustomer.length > 0) {
    //   setCustomer([{ value: "", label: "Select" }, ...initialCustomer])
    // }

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

  const [step, setStep] = useState(1);

  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Edit") {
      switch (step) {
        case 2:
          setDefaultValues1({ ...item });
          break;
        case 3:
          setDefaultValues2({ ...item });
          break;
        case 4:
          setDefaultValues3({ ...item });
          break;
        case 5:
          setDefaultValues4({ ...item });
          break;
        default:
          break;
      }
    }
    else if (action === "gsm") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '35%',
          modalLeft: '30%',
          selectedForm: (
            <GsmRange
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "slab") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '60%',
          modalLeft: '21%',
          selectedForm: (
            <SlabRange
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            />
          ),
          showModal: true,
        })
      );
    }
    // else if (action === "status") {
    //   dispatch(
    //     modalActions.showModalHandler({
    //       selectedData: { ...item },
    //       modalWidth: '25%',
    //       modalLeft: '35%',
    //       selectedForm: (
    //         <StatusMaster
    //           onCancel={() => dispatch(modalActions.hideModalHandler())}
    //           selectedItem={{ ...item }}
    //         />
    //       ),
    //       showModal: true,
    //     })
    //   );
    // }
    else if (action === "product") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '30%',
          modalLeft: '30%',
          selectedForm: (
            <AddProduct
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            />
          ),
          showModal: true,
        })
      );
    }
  };

  const template = {
    fields: [
      ...(step != 6 ? [{
        title: "Dealer/Direct Customer",
        type: "searchSingleSelect",
        name: "dealerDirectCustomer",
        contains: "searchSingleSelect",
        options: consigneName,
        validationProps: "Dealer is Required"
      },
      {
        title: "Product Category",
        type: 'select',
        name: 'productCategoryId',
        contains: 'select',
        options: productCategory,
        validationProps: "Product Category is required",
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
          format: "dd/mm/yy"
        },
        validationProps: "Applicable To Date is Required"
      },
      {
        title: "Req. Date",
        type: "date",
        name: "requestDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy"
        },
        validationProps: "Req. Date is Required"
      },
      {
        title: "Req. Remarks",
        type: "textarea",
        name: "requestRemarks",
        contains: "textarea",
        inpprops: {},
        validationProps: "Req. Remarks is Required"
      },
      {
        title: "Target Qty",
        type: "text",
        name: "targetQty",
        contains: "text",
        inpprops: {},
        validationProps: "Target Qty is Required"
      },
      ] : [
        {
          title: "Req. Date",
          type: "date",
          name: "requestDate",
          contains: "date",
          inpprops: {
            format: "dd/mm/yy"
          },
        },
        {
          title: "Req. Remarks",
          type: "textarea",
          name: "requestRemarks",
          contains: "textarea",
          inpprops: {},
        },
        {
          title: "Target Qty",
          type: "text",
          name: "targetQty",
          contains: "text",
          inpprops: {},
        },
      ]),
    ]
  };

  const template1 = {
    fields: [
      {
        title: "Discount %",
        type: 'text',
        name: 'discountPercentage',
        contains: 'text',
        inpprops: {},
        validationProps: "Discount % is Required"
      },
      {
        title: "No Of Days",
        type: "text",
        name: "noOfDays",
        contains: "text",
        inpprops: {},
        validationProps: "No Of Days is Required"
      },
      {
        title: "Impact",
        type: "select",
        name: "impact",
        contains: "select",
        options: [{ value: "Credit Note", label: "Credit Note" }]
      },
      {
        title: "Product",
        type: 'searchSingleSelect',
        name: 'productId',
        contains: 'searchSingleSelect',
        options: product,
        validationProps: "Discount % is Required"
      },
      {
        title: "GSM Range",
        type: 'select',
        name: 'gsmRange',
        contains: 'select',
        options: gsm,
        validationProps: "GSM Range is required",
      },
    ],
  };

  const template2 = {
    fields: [
      {
        title: "Dealer Customer",
        type: "searchSingleSelect",
        name: "customer",
        contains: "searchSingleSelect",
        options: customer,
        validationProps: "Customer is Required"
      },
      {
        title: "Rate Per MT",
        type: 'text',
        name: 'ratePerMt',
        contains: 'text',
        inpprops: {},
        validationProps: "Rate Per MT is Required"
      },
      {
        title: "Impact",
        type: "select",
        name: "impact",
        contains: "select",
        options: [{ value: "Invoice", label: "Invoice" }]
      },
      {
        title: "Product",
        type: 'searchSingleSelect',
        name: 'productId',
        contains: 'searchSingleSelect',
        options: product,
        validationProps: "Discount % is Required"
      },
      {
        title: "GSM Range",
        type: 'select',
        name: 'gsmRange',
        contains: 'select',
        options: gsm,
        validationProps: "GSM Range is required",
      },
    ],
  };

  const template3 = {
    fields: [
      {
        title: "Rate Per MT",
        type: 'text',
        name: 'ratePerMt',
        contains: 'text',
        inpprops: {},
        validationProps: "Rate Per MT is Required"
      },
      {
        title: "Min. Monthly Qty",
        type: "text",
        name: "minMonthlyQty",
        contains: "text",
        inpprops: {},
        validationProps: "Min. Monthly Qty is Required"
      },
      {
        title: "Impact",
        type: "select",
        name: "impact",
        contains: "select",
        options: [{ value: "Credit Note", label: "Credit Note" }]
      },
      {
        title: "Product",
        type: 'searchSingleSelect',
        name: 'productId',
        contains: 'searchSingleSelect',
        options: product,
        validationProps: "Discount % is Required"
      },
      {
        title: "GSM Range",
        type: 'select',
        name: 'gsmRange',
        contains: 'select',
        options: gsm,
        validationProps: "GSM Range is required",
      },
    ],
  };

  const template4 = {
    fields: [
      {
        title: "Slab Type",
        type: "select",
        name: "slabType",
        contains: "select",
        options: [{ value: "Cumulative", label: "Cumulative" }, { value: "Incremental", label: "Incremental" }]
      },
      {
        title: "Min. Monthly Qty",
        type: "text",
        name: "minMonthlyQty",
        contains: "text",
        inpprops: {},
        validationProps: "Min. Monthly Qty is Required"
      },
      {
        title: "Impact",
        type: "select",
        name: "impact",
        contains: "select",
        options: [{ value: "Credit Note", label: "Credit Note" }]
      },
      {
        title: "Product",
        type: 'searchSingleSelect',
        name: 'productId',
        contains: 'searchSingleSelect',
        options: product,
        validationProps: "Discount % is Required"
      },
      {
        title: "GSM Range",
        type: 'select',
        name: 'gsmRange',
        contains: 'select',
        options: gsm,
        validationProps: "GSM Range is required",
      },
    ],
  };

  const loadCust = async (dealer, productCategory) => {

    if (dealer) {
      const initialCustomer = await post(api + `/customerMaster/listByDearlerAndDirectIdForPriceList/${dealer}`, { "rand": Math.random() });
      if (initialCustomer.length > 0) {
        setCustomer([{ value: "", label: "Select" }, ...initialCustomer])
      } else {
        setCustomer([{ value: "", label: "Select" }])
      }
    }
    if (productCategory) {
      const obj = await post(api + `/productMaster/listQualityByProductCategoryId/${productCategory}`, { "rand": Math.random() })
      if (obj.length > 0)
        setProduct([...obj, { value: 100, label: "All Products" }])
    }
  }

  const loadCust4 = async (slabTypes) => {
    setSlabType(slabTypes)
  }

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
      loadCust(watchValues[0], watchValues[1]);
      setPrevWatchValues([...watchValues]);
    }
  }

  function validate1(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }

  function validate4(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    if (
      watchValues
        .some((value, index) =>
          value !== prevWatchValues4[index] &&
          value !== "" &&
          value !== undefined
        )
    ) {
      loadCust4(watchValues[0]);
      setPrevWatchValues4([...watchValues]);
    }
  }

  async function onSubmit(values) {
    AlertHandler("Request Discount is Created Successfully", "success");
    setEnableOrderItems(true)
  }

  async function onSubmit1(values) {
    setData([...data, values])
    setDefaultValues1({})
  }

  async function onSubmit2(values) { }

  async function onSubmit3(values) { }

  async function onSubmit4(values) { }

  async function onSubmit5(values) { }

  const handleNext = () => step < steps.length && setStep(step + 1);
  const handleBack = () => step > 1 && setStep(step - 1);

  const renderContent = () => {
    switch (step) {
      case 1:
        return <><CreateForm
          template={template}
          rowwise={rowWiseFields}
          watchFields={["dealerDirectCustomer", "productCategoryId"]}
          rowColors={rowColors}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
          buttonName={"Save"}
        />
        </>;
      case 2:
        return <><CreateForm
          template={template1}
          rowwise={rowWiseFields1}
          rowColors={rowColors}
          validate={validate1}
          onSubmit={onSubmit1}
          onCancel={props.onCancel}
          defaultValues={defaultValues1}
          buttonName={"Save"}
        />
          <NewTable data={data} cols={DiscountMasterTable(showFormHandler, step)} rows={5} ></NewTable>
        </>;
      case 3:
        return <><CreateForm
          template={template2}
          rowwise={rowWiseFields2}
          rowColors={rowColors}
          validate={validate1}
          onSubmit={onSubmit2}
          onCancel={props.onCancel}
          defaultValues={defaultValues2}
          buttonName={"Save"}
        />
          <NewTable data={data2} cols={DiscountMasterTable(showFormHandler, step)} rows={5} ></NewTable>
        </>;
      case 4:
        return <><CreateForm
          template={template3}
          rowwise={rowWiseFields3}
          rowColors={rowColors}
          validate={validate1}
          onSubmit={onSubmit3}
          onCancel={props.onCancel}
          defaultValues={defaultValues3}
          buttonName={"Save"}
        />
          <NewTable data={data3} cols={DiscountMasterTable(showFormHandler, step)} rows={5} ></NewTable>
        </>;
      case 5:
        return <><CreateForm
          template={template4}
          rowwise={rowWiseFields4}
          rowColors={rowColors}
          watchFields={["slabType"]}
          validate={validate4}
          onSubmit={onSubmit4}
          onCancel={props.onCancel}
          defaultValues={defaultValues4}
          buttonName={"Save"}
        />
          <NewTable data={data4} cols={DiscountMasterTable(showFormHandler, step)} rows={5} ></NewTable>
        </>;
      case 6:
        return <><CreateForm
          template={template}
          rowwise={rowWiseFields}
          rowColors={rowColors}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
          btButtons={
            <>
              <div>
                <NewTable data={data} cols={DiscountMasterTable(showFormHandler, 2, false)} rows={5} title={"Cash Discount"}></NewTable></div>
              <div><NewTable data={data} cols={DiscountMasterTable(showFormHandler, 3, false)} rows={5} title={"Consumer Discount"}></NewTable></div>
              <div><NewTable data={data} cols={DiscountMasterTable(showFormHandler, 4, false)} rows={5} title={"Qty Discount"}></NewTable></div>
              <div> <NewTable data={data} cols={DiscountMasterTable(showFormHandler, 5, false)} rows={5} title={`Dealer Margin ${slabType ? `- ${slabType}` : ""}`}></NewTable></div>
              <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", marginTop: "15px", marginRight: "30px", marginBottom: "10px" }}>
                <Button type='submit' variant="primary">Verify</Button>
              </div>
            </>
          }
        // buttonName="Save"
        />
        </>
      default:
        return null;
    }
  };

  const steps =
    [
      { title: "Discount Request", icon: <FaIcons.FaMoneyBillWave color="#474746" /> },
      { title: "Cash Discount", icon: <FaIcons.FaMoneyBillWave color="#474746" /> },
      { title: "Consumer Discount", icon: <FaIcons.FaUser color="#474746" /> },
      { title: "Qty Discount", icon: <FaIcons.FaBoxes color="#474746" /> },
      {
        title: <span style={{ textWrap: "nowrap" }}>{`Dealer Margin ${slabType ? `- ${slabType}` : ""}`}</span>,
        icon: <FaIcons.FaChartBar color="#474746" />,
      },
      { title: "Review", icon: <FaIcons.FaEye color="#474746" /> }
    ]

  const totalSteps = steps.length;
  const completedPercent = ((step - 1) / (totalSteps - 1)) * 100;

  const disabledSteps = [];
  if (!enableOrderItems) {
    disabledSteps.push(2, 3, 4, 5, 6);
  } 
  const isNextDisabled = disabledSteps.includes(step + 1);

  return (
    <div className={classes.wizardContainer}>
      <FaIcons.FaHome
        className={classes.addIconTopRight}
        title="Go Back"
        style={{
          fontSize: "35px",
          cursor: "pointer",
          color: "#007bff",
          filter: "drop-shadow(0 0 1px #007bff)",
          backgroundColor: "white",
          borderRadius: "50px",
          width: "40px",
          height: "40px",
          padding: "8px 3px"
        }}
        onClick={() => history.push("/master/approvalDiscount")}
      />
      <div className={classes.stepper}>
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
      </div>

      {/* Wizard Card */}
      <div className={classes.wizardCard} style={{ maxWidth: "950px" }}>
        <div className={classes.greenHeader} style={{ maxWidth: "950px" }}>
          {steps[step - 1].title}

        </div>

        <div className={classes.stepContent} style={{ maxWidth: "950px", backgroundColor: "white" }}>
          {renderContent()}
        </div>
      </div>

      {/* Buttons */}
      <div className={classes.stepButtons}>
        <button onClick={handleBack} disabled={step === 1}>
          Back
        </button>
        <button onClick={handleNext} disabled={step === totalSteps || isNextDisabled}>
          Next
        </button>
      </div>
    </div>
  );
}

export default DiscountMaster;


