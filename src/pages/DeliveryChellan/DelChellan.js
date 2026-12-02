import React, { useCallback, useEffect, useRef, useState, useContext } from "react";
import classes from "./DelChellan.module.css";
import * as FaIcons from "react-icons/fa";
import CreateForm from '../../Components/Forms/CreateForm';
import { Button, Row, Table, alertActions, api, useDispatch, useFetch, useHistory, useSelector } from "../../Components/CommonImports/CommonImports";
import { useLocation } from "react-router-dom/cjs/react-router-dom.min";
import { DelChellanTable } from "./DelChellanTable";
import { generateToken } from "../../Components/GenerateToken";
import { values } from "faker/lib/locales/az/commerce/color";
import PoItemsDcTable from "./PoItemsDcTable";
import NewTable from "../../Components/NewTable/NewTable";
import Spinner from "../../Components/loader/Spinner";

const rowWiseFieldsWiz = 4;
const rowWiseFields = 4;
const rowColors = ["#00000"];
const SHOW_STEPPER = true;

const DelChellan = (props) => {
  const location = useLocation();


  const {

    selectedItemsListWiz = false,
    selectedItemsWiz = false,
    isReturn = false,
    dcTypeWiz = false,
    isJoWiz = false,
    suppliersWiz = false,
    companyWiz = false

  } = location.state || props || {};



  const [defaultValues, setDefaultValues] = useState(selectedItemsWiz ? selectedItemsWiz : {})
  const [emptyAddDefaults, setEmptyAddDefaults] = useState({})
  const [editdefaultValues, setEditDefaultValues] = useState({})
  const [returnDefaultValues, setReturnDefaultValues] = useState({})
  const [step, setStep] = useState(1);

  const [isAdd, setIsAdd] = useState(true);
  const [isInternalCompany, setIsInternalCompany] = useState(false);


  const [selectedItems, setSelectedItems] = useState(selectedItemsListWiz ? selectedItemsListWiz?.map((item, index) => ({
    ...item,
    uniqueId: index + 1, // Adding uniqueID starting from 1
  })) : []);
  const [selectedChecks, setSelectedChecks] = useState(0);
  const [company, setCompany] = useState(companyWiz ? [{ value: "", label: "Select" }, ...companyWiz] : [{ value: "", label: "Select" }])
  const [suppliers, setSuppliers] = useState(suppliersWiz ? [{ value: "", label: "Select" }, ...suppliersWiz] : [{ value: "", label: "Select" }])
  const [products, setProducts] = useState([{ value: "Select", label: "Select" }]);
  const [customers, setCustomers] = useState([{ value: "Select", label: "Select" }]);
  const [waiting, setWaiting] = useState(false);
  const activityId = useSelector((state) => state.sideBar.activityId);
  const activityTittle = useSelector((state) => state.sideBar.activityTittle);
  const [materials, setMaterials] = useState([{ value: "0", label: "Select" }])
  const [costCenter, setCostCenter] = useState([{ value: "0", label: "Select" }])
  const [matcategory, setMatcategory] = useState([{ value: "0", label: "Select" }])

  const [uomOpt, setUomOpt] = useState([{ value: "0", label: "Select" }])

  const [joList, setJoList] = useState([]);

  const { get, post, response, loading, error } = useFetch({ data: [] });

  const [prevSearchWatchValues, setPrevSearchWatchValues] = useState([]);

  const [prevChellanWatchValues, setPrevChellanWatchValues] = useState([]);

  const history = useHistory()
  const dispatch = useDispatch();



  const pathName = location.pathname;

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
  ]);


  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };



  const totalTaxableValue = selectedItems.reduce(
    (sum, item) => sum + (Number(item.taxValue) || 0),
    0
  );
  const isEwayRequired = totalTaxableValue > 50000;

const isEwayMissing =
  isEwayRequired &&
  (!defaultValues?.ewayBillNo ||
    defaultValues?.ewayBillNo.toString().trim() === "");

  const searchTemplate = {
    fields: [
      {
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      }, {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      },
      {
        title: "Supplier",
        type: "searchSingleSelect",
        name: "supplierId",
        contains: "searchSingleSelect",
        options: suppliers,
      }, {
        title: "PO Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
          { value: "Created", label: "Created" },
          { value: "Purchase_Approved", label: "Purchase_Approved" },
          { value: "Commercial_Approved", label: "Commercial_Approved" },
          { value: "HO_Approved", label: "Ho Approved" },
          { value: "Finance_Approved", label: "Finance_Approved" },
          { value: "Approved", label: "Approved" },
          { value: "Closed", label: "Closed" },
          { value: "Rejected", label: "Rejected" },
          { value: "Cancelled", label: "Cancelled" },
          { value: "Commercial_And_Purchase_Approved", label: "Commercial And Purchase Approved" },
          { value: "Draft_Po", label: "Draft Po" },
          { value: "Select", label: "All" },

        ],
      }, {
        title: "Company",
        type: "select",
        name: "companyId",
        contains: "Select",
        options: company,
      }, {
        title: "Cost Center",
        type: "select",
        name: "costCenter",
        contains: "Select",
        options: costCenter,
      }, {
        title: "Material Category",
        type: "searchSingleSelect",
        name: "category",
        contains: "searchSingleSelect",
        options: matcategory,
      }, {
        title: "Materials",
        type: "searchSingleSelect",
        name: "materialId",
        contains: "searchSingleSelect",
        options: materials,
      },
    ],
  };
  const template = {
    fields: [
      ...(dcTypeWiz == "RETURN" ? [
        {
          title: "From",
          type: "disabled",
          name: "supplierName",
          // validationProps: "Please select",
          contains: "Select",
          inpprops: {
          },
          value: defaultValues?.supplier?.supplierName
        }, {
          title: "To",
          type: "disabled",
          name: "companyname",

          contains: "text",
          inpprops: {
          },
          value: defaultValues?.company?.companyName
        },
      ] : [{
        title: "Type",
        type: "select",
        name: "chellanType",
        // validationProps: "Please select",
        contains: "Select",
        options: [
          { value: "Internal_Non_Returnable Conversion", label: "Internal_Non_Returnable Conversion" },
          { value: "Internal_Returnable Conversion", label: "Internal_Returnable Conversion" },
          { value: "External_Non_Returnable Conversion", label: "External_Non_Returnable Conversion" },
          { value: "External_Returnable Conversion", label: "External_Returnable Conversion" }
        ]

      },
      {
        title: "Company",
        type: "select",
        name: "companyId",
        validationProps: "Please select",
        contains: "Select",
        options: company
      }, ...(isInternalCompany ? [
        {
          title: "To",
          type: "select",
          name: "toCompanyId",
          // validationProps: "Please select",
          contains: "Select",
          options: company
        },
      ] : [
        {
          title: "Supplier Name",
          type: "select",
          name: "supplierId",
          validationProps: "Please select",
          contains: "Select",
          options: suppliers
        },
      ]),
      ]),
      {
        title: "Delivery Chellan",
        type: "date",
        name: "chellanDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      }, {
        title: "Applicable Tax Rate",
        type: "text",
        name: "taxRate",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Delivery Address",
        type: "text",
        name: "supplyPlace",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "E Way Bil No",
        type: "text",
        name: "ewayBillNo",
        contains: "text",
        validationProps: totalTaxableValue > 50000
  ? "E Way Bill No is Required"
  : false,
        inpprops: {
        },
      }, {
        title: "PO/JO NO",
        type: "text",
        name: "poJoNo",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Expect Return Date",
        type: "date",
        name: "excpDuration",
        contains: "date",
        inpprops: {
        },
      },
      {
        title: "Transportation Mode",
        type: "text",
        name: "transMode",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Transporter Name",
        type: "text",
        name: "transCompany",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Vechicle No",
        type: "text",
        name: "vechicleNo",
        contains: "text",
        inpprops: {
        },
      },
      //  {
      //   title: "Dispatch Date",
      //   type: "date",
      //   name: "dipactchDate",
      //   contains: "date",
      //   inpprops: {
      //     format: "dd/mm/yy",
      //           },
      // },
      {
        title: "Prepared By",
        type: "text",
        name: "instructBy",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Sending Through",
        type: 'text',
        name: 'sendingThrough',
        contains: "text",
        inpprops: {

         
        },
      },

      {
        title: "Nature Of Work (Refer to Notes feild in Po Items Summary)",
        type: 'textarea',
        name: 'remarks',
        contains: "textarea",
        inpprops: {

          md: 6
        },
      }



    ],
  };




  const productTemplate = {
    fields: [


      {
        title: 'Product Description',
        type: 'textarea',
        name: 'prodDesc',
        contains: "textarea",
        inpprops: {

          md: 6
        },
      },
                     /* {
                      title: "Weight (KGS)",
                      type: "text",
                      name: "weight",
                      contains: "text",
                      inpprops: {
                       },
                    },
               {
            title: "Total Weight",
            type: "disabled",
            name: "prodWeight",
            contains: "text",
            inpprops: {
             },
          }, */{
        title: "HSE/SAC Code",
        type: "text",
        name: "hseSacCode",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Uom",
        type: "select",
        name: "uomId",
        validationProps: "Please select",
        contains: "Select",
        options: uomOpt
      }, {
        title: "Qty",
        type: "text",
        name: "prodQty",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Rate",
        type: "text",
        name: "prodRate",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Total",
        type: "disabled",
        name: "taxValue",
        contains: "text",
        inpprops: {
        },
      },
     /*  {
        title: 'Purpose',
        type: 'textarea',
        name: 'prodPurpose',
        contains: "textarea",
        inpprops: {

          md: 6
        },
      },
 */

    ],
  };


  const editTemplate = {
    fields: [


      {
        title: 'Product Description',
        type: 'disabled',
        name: 'prodDesc',
        contains: "text",
        inpprops: {

        },
      }, {
        title: "HSE/SAC Code",
        type: "text",
        name: "hseSacCode",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Uom",
        type: "select",
        name: "uomId",
        validationProps: "Please select",
        contains: "Select",
        options: uomOpt
      }, {
        title: "Qty",
        type: "text",
        name: "prodQty",
        contains: "text",
        inpprops: {
          min: 0,
          max: editdefaultValues?.isAdd === "yes"
            ? editdefaultValues?.poItemsId && editdefaultValues?.initPoQty
              ? editdefaultValues.initPoQty
              : undefined
            : editdefaultValues?.poItemsId
              ? Math.max(
                0,
                (Number(editdefaultValues?.poItem?.poQty) || 0)
              )
              : undefined
        }

      }, {
        title: "Rate",
        type: "text",
        name: "prodRate",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Taxable Value",
        type: "disabled",
        name: "taxValue",
        contains: "text",
        inpprops: {
        },
      },
     /*  {
        title: 'Purpose',
        type: 'textarea',
        name: 'prodPurpose',
        contains: "textarea",
        inpprops: {

          md: 6
        },
      }, */


    ],
  };


  const returnTemplate = {
    fields: [


      {
        title: "product Qty",
        type: "disabled",
        name: "prodQty",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Returned Qty",
        type: "disabled",
        name: "returnDcReceivedQty",
        contains: "text",
        inpprops: {
        },
      }, {
        title: "Return Qty",
        type: "text",
        name: "receivedQty",
        contains: "text",
        inpprops: {
          min: 0,
          max: Math.max(
            0,
            (Number(returnDefaultValues?.prodQty) || 0) - (Number(returnDefaultValues?.returnDcReceivedQty) || 0)
          ),
        },
      }

    ],
  };
  const validateChellanType = async (type, toCompanyId, supplierId, setValue) => {

    const internalTypes = [
      "Internal_Non_Returnable Conversion",
      "Internal_Returnable Conversion"
    ];

    setIsInternalCompany(internalTypes.includes(type));

    if (toCompanyId) {
      let loadedprods = await post(api + "/company/getById", { "companyId": toCompanyId, "random": Math.random() });

      console.log("loadedprods ====>", loadedprods)
      if (response.ok) {
        setValue("supplyPlace", loadedprods?.companyAddress ?? "N/A", {
          shouldDirty: false,
          shouldTouch: false,
        });
      }
    }
    if (supplierId) {
      let loadedprods = await post(api + "/supplier/getById", { "supplierId": supplierId, "random": Math.random() });

      if (response.ok) {
        setValue("supplyPlace", loadedprods?.supplierAddress ?? "N/A", {
          shouldDirty: false,
          shouldTouch: false,
        });
      }
    }
  };


  function validateChellan(watchValues, methods) {
    const { setValue } = methods;

    const [chellanType, toCompanyId, supplierId] = watchValues;

    // skip initial edit load
    if (!prevChellanWatchValues.length) {
      setPrevChellanWatchValues([...watchValues]);
      return;
    }
    if (
      chellanType === prevChellanWatchValues[0]
      &&
      toCompanyId === prevSearchWatchValues[1]
      &&
      supplierId === prevSearchWatchValues[2]

    ) {
      return;
    }

    validateChellanType(
      chellanType, toCompanyId, supplierId,
      setValue
    );

    setPrevChellanWatchValues([...watchValues]);
  }


  const validateSearchValues = (qty, rate, setValue) => {

    const q = Number(qty) || 0;
    const r = Number(rate) || 0;

    /* setValue("prodWeight", w * q, {
      shouldDirty: false,
      shouldTouch: false,
    }); */

    setValue("taxValue", q * r, {
      shouldDirty: false,
      shouldTouch: false,
    });
  };

  function validate(watchValues, methods) {
    const { setValue } = methods;

    const [prodQty, prodRate] = watchValues;

    // skip initial edit load
    if (
      prodQty === prevSearchWatchValues[0] &&
      prodRate === prevSearchWatchValues[1]
    ) {
      return;
    }

    validateSearchValues(
      prodQty,
      prodRate,
      setValue
    );

    setPrevSearchWatchValues([...watchValues]);
  }


  function onSubmit(values) {
    setDefaultValues(prev => ({
      ...prev,
      ...values
    }));
    setStep(prevStep => {
      const nextStep = prevStep + 1;
      return nextStep <= steps.length ? nextStep : prevStep;
    });
  }


  function onSubmitItem(values) {
    const nextUniqueId = getNextUniqueId(selectedItems);

    setSelectedItems(prev => [...prev, {
      ...values, poItemsId: values.poItemsId || null,
      uniqueId: nextUniqueId
    }]);
  }


  const actions = ["edit"];

  const showFormHandler = (item, action) => () => {

    if (action == "add") {

      onCheckBoxEvent(item, action)
    } else if (action == "remove") {
      onCheckBoxEvent(item, action)
    } else if (action == "edit") {
      setEditDefaultValues(item)
      setIsAdd(false)
    } else if (action == "returnQty") {
      setReturnDefaultValues(item)
    }

  }


  const getNextUniqueId = (items) => {
    if (!items || items.length === 0) return 1;
    return Math.max(...items.map(i => i.uniqueId || 0)) + 1;
  };

  const onCheckBoxEvent = async (item, target) => {
    console.log("action =====>", target)

    if (target == "add") {


      const newPoNo = item?.poMaster?.poNo;
      const newCompanyId = item?.poMaster?.companyId;
      const newSupplierId = item?.poMaster?.supplierId;
      const newPoId = item?.poId;

      const remarks = item?.poMaster?.notes || ""
      console.log(" po masters==", item?.poMaster)
      console.log(" notes", remarks)
      if (selectedItems.length > 0) {

        const existingPoId = selectedItems[0]?.poId || selectedItems[0]?.poItem?.poId;

        if (existingPoId !== newPoId) {
          alert("All selected items must have the same PO No");
          return; //  STOP
        }
      }
      //  First ITEM ONWARDS
      else {
        console.log(" ne po no ==>", newPoNo)

        const poType = activityId === 210 ? 1 : activityId === 214 ? 2 : 0;

        if (newSupplierId) {
          let loadedprods = await post(api + "/supplier/getById", { "supplierId": newSupplierId, "random": Math.random() });




          setDefaultValues(prev => ({
            ...prev,
            poJoNo: newPoNo,
            "chellanType": "External_Returnable Conversion",
            supplierId: newSupplierId,
            companyId: newCompanyId,
            "poType": poType,
            "supplyPlace": loadedprods?.supplierAddress ?? "N/A",
            remarks: remarks
          }));

        }
      }

      setSelectedChecks(prev => prev + 1);
      setJoList(prevState =>
        prevState.map(req =>
          req.poItemsId === item.poItemsId
            ? { ...req, isChecked: true }
            : req
        )
      );

      const nextUniqueId = getNextUniqueId(selectedItems);

      // setSelectedItems(prevState => [
      //   ...prevState,
      //   { ...item,prodDesc:item?.itemName, prodWeight: 0,hseSacCode: "-", prodQty : item?.poQty - dcTotalQty || 0,initPoQty : item?.poQty || 0,uomId:"-",prodRate:0,taxValue:0,prodPurpose:"-", uniqueId: nextUniqueId, isAdd: "yes" },
      // ]);

      setSelectedItems(prevState => [
        ...prevState,
        {
          ...item,
          prodDesc: item?.itemName ?? "-",
          prodWeight: 0,
          hseSacCode: "-",
          prodQty: (item?.poQty ?? 0) - (item?.dcTotalQty ?? 0),
          initPoQty: item?.poQty ?? 0,
          uomId: item?.uom,
          prodRate: item?.unitPrice,
          taxValue: Number(item?.unitPrice) * Number((item?.poQty ?? 0) - (item?.dcTotalQty ?? 0)),
          prodPurpose: "-",
          uniqueId: nextUniqueId,
          isAdd: "yes",
        },
      ]);


    } else if (target === "remove") {
      console.log(" remove called")
      //  decrease checked count safely
      setSelectedChecks(prev => (prev > 0 ? prev - 1 : 0));

      //  uncheck JO
      setJoList(prevState =>
        prevState.map(req =>
          req.poItemsId === item.poItemsId
            ? { ...req, isChecked: false }
            : req
        )
      );

      //  remove item from selectedItems
      setSelectedItems(prevState =>
        prevState.filter(sel => sel.uniqueId !== item.uniqueId)
      );
    }
  }


  function onSearch(values) {

    const createdBy = Number(values.createdBy) > 0 ? values.createdBy : 0
    //  const fromDate = values.fromDate ? values.fromDate : last30Days
    values.created = createdBy
    const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0];

    values.fromDate = values.fromDate ? values.fromDate : fromDate


    values.random = Math.random();

    searchDetails(values);
  }



  const searchDetails = async (values) => {
    //  procMaps
    setWaiting(true)
    // const orderapi =  "/order/searchOrders";

    const orderapi = "/poMaster/searchRgpPoItems";
    const poType = activityId === 210 ? "PO" : "Service_Purchase_Order";
    // const orderapi =  "/jorder/searchJo";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, { ...values, "poType": poType });
    console.table(returnObject);
    console.log("====po item id", returnObject?.poItemsId)
    if (returnObject.length > 0) {
      setWaiting(false)
      setJoList(returnObject);
    } else {
      setWaiting(false)
      setJoList([])
    }


  };

  const onCancel = () => {
    console.log("Clicked")
  }

  function onSubmitEdit(values) {

    setSelectedItems(prev =>
      prev.map(item =>
        item.uniqueId === values.uniqueId
          ? { ...values }
          : item
      )
    );

    setEditDefaultValues({})
    setIsAdd(true)
  }

  function onSubmitReturn(values) {

    setSelectedItems(prev =>
      prev.map(item =>
        item.uniqueId === values.uniqueId
          ? { ...values }
          : item
      )
    );

    setReturnDefaultValues({})
    setIsAdd(true)
  }




  const allSteps = [
    (activityId === 210 || activityId === 214) && dcTypeWiz !== "RETURN" && {
      id: "jo",
      title: "JO Details",
      icon: <FaIcons.FaCogs />,
      render: () => (
        <NewTable
          cols={PoItemsDcTable(showFormHandler, actions, activityId)}
          data={joList}
          rows={10}
          template={searchTemplate}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSearch}
          onCancel={onCancel}
          buttonName="Search"
          showExcelIcon={false}
          striped
        />
      ),
    },
    {
      id: "transport",
      title: "Transport Details",
      icon: <FaIcons.FaCogs />,
      render: () => (
        <CreateForm
          key="transport"
          template={template}
          rowwise={rowWiseFieldsWiz}
          watchFields={["chellanType", "toCompanyId", "supplierId"]}
          validate={validateChellan}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
          buttonName="Save"
        />
      ),
    },
    {
      id: "products",
      title: "Products",
      icon: <FaIcons.FaList />,
      render: () => (
        <>
          {isReturn ? (
            <CreateForm
              key="edit-return"
              template={returnTemplate}
              rowwise={rowWiseFieldsWiz}
              rowColors={rowColors}
              validate={validate}
              onSubmit={onSubmitReturn}
              onCancel={props.onCancel}
              defaultValues={returnDefaultValues}
              buttonName="Save"
            />
          ) : isAdd ? (activityId == 214 || activityId == 210 ? (
            <CreateForm
              key="add-product"
              template={productTemplate}
              rowwise={rowWiseFieldsWiz}
              rowColors={rowColors}
              watchFields={["prodQty", "prodRate"]}
              validate={validate}
              onSubmit={onSubmitItem}
              onCancel={props.onCancel}
              defaultValues={emptyAddDefaults}
            // {...(activityId != 214 && { buttonName: "Save" })}
            />) : (
            <CreateForm
              key="add-product"
              template={productTemplate}
              rowwise={rowWiseFieldsWiz}
              rowColors={rowColors}
              watchFields={["prodQty", "prodRate"]}
              validate={validate}
              onSubmit={onSubmitItem}
              onCancel={props.onCancel}
              defaultValues={emptyAddDefaults}
              buttonName="Save"
            />
          )) : (
            <CreateForm
              key="edit-product"
              template={editTemplate}
              rowwise={rowWiseFieldsWiz}
              rowColors={rowColors}
              watchFields={["prodQty", "prodRate"]}
              validate={validate}
              onSubmit={onSubmitEdit}
              onCancel={props.onCancel}
              defaultValues={editdefaultValues}
              buttonName="update"
            />
          )}

          <Table
            data={selectedItems}
            cols={DelChellanTable(showFormHandler, isReturn)}
            rows={50}
          />


<Row className="col-12 d-flex align-items-center">

{/* Left side messages */}
<div className="me-auto">

  {selectedItems.length === 0 && (
    <p className="text-danger mb-0">
      Please select at least one item before clicking Save.
    </p>
  )}

  {isEwayMissing && (
    <p className="text-danger mb-0">
      E Way Bill No is required when taxable value exceeds 50,000.
    </p>
  )}

</div>

{/* Right side button */}
<div className="d-flex justify-content-end">

  <Button
    type="button"
    name="save"
    variant="primary"
    className={classes.btnEx}
    onClick={() => handleFinalSubmit("save")}
    disabled={selectedItems.length === 0 || isEwayMissing}
  >
    Save All
  </Button>

</div>

</Row>

        </>
      ),
    },
  ].filter(Boolean);


  const steps = isReturn
    ? [allSteps[allSteps.length - 1]] // only last step
    : allSteps;


  const renderContent = () => steps[step - 1]?.render?.() || null;




  const progress = SHOW_STEPPER == false ? 0 : ((step - 1) / (steps.length - 1)) * 100;



  const requestsave = async (values) => {
    console.log(" values ====>", values)

    let poApi = null;

    if (dcTypeWiz === "SENT") {
      poApi = values?.chellanId
        ? "/dcChellan/edit"
        : "/dcChellan/save";
    }
    else if (dcTypeWiz === "RETURN") {
      poApi = values?.chellanId
        ? "/dcChellan/returnDcEdit"
        : "/dcChellan/return";
    }
    console.log(" api =====>", poApi)
    if (!poApi) {
      AlertHandler("Invalid DC Type", "danger");
      return;
    }

    const payload = {
      ...values,
      isJoChellan: values?.isJoChellan || isJoWiz || "",
    };

    console.log(" new po values ", payload)
    const newPo = await post(api + poApi, payload);

    console.log("newPo result", newPo)

    if (response.ok) {

      AlertHandler("Saved Successfully", "success");



      history.push("/common/Dc")




    } else {

      AlertHandler(newPo?.error || "Failed To Save", "danger");



      history.push("/common/Dc")


    }

  };



  const addReturnReceivedQty = async (items) => {

    console.log(" sent items ====>", items)
    const retunItem = await post(
      api + "/dcChellan/addReturnReceivedQty",
      items
    );



    if (response.ok) {
      AlertHandler("Return received qty updated", "success");
      history.push("/common/Dc");
    } else {
      // throw new Error(retunItem?.message || "Failed to update received qty");
      AlertHandler(retunItem?.error || "Failed to update received qty", "danger");
    }


  };




  const isSubmittingRef = useRef(false);


  const handleFinalSubmit = async (action) => {

    if (selectedItems.length === 0) {
      alert("Please select at least one item before clicking Save");
      return;
    }

    // Block double click immediately
    if (isSubmittingRef.current) return;

    isSubmittingRef.current = true;




    try {
      if (isReturn) {
        await addReturnReceivedQty(selectedItems);
      } else {

        const payload = {
          ...defaultValues,
          items: selectedItems
        };

        requestsave(payload)
      }

    } catch (err) {
      console.error(" Something", err);
      // AlertHandler("Something went wrong", "danger");
      isSubmittingRef.current = false;

    }
  };




  const handleStepClick = (targetStep) => {
    // safety: invalid index
    if (targetStep < 1 || targetStep > steps.length) return;

    // activityId = 172 allow ONLY first step
    if (activityId === 172) {
      if (targetStep === 1) {
        setStep(targetStep)
      }
      return;
    }

    // activityId = 210 allow step 1 & 2 only
    if (activityId === 210) {
      if (targetStep === 1 || targetStep === 2) {
        setStep(targetStep);
      }
      return;
    }

    // fallback (optional)
    setStep(targetStep);
  };



  const loadInitialData = useCallback(async () => {

    const today = new Date();

    const toDate = today.toISOString().split("T")[0];

    const from = new Date();
    from.setDate(today.getDate() - 120);
    const fromDate = from.toISOString().split("T")[0];

    const loadedsuppliers = await get(api + "/supplier/loadOptions");
    const loadedCompany = await get(api + "/company/loadOptions")
    const loadedcusts = await get(api + "/supplier/loadOptions");

    const orderapi = "/poMaster/searchPoItems";
    // const returnObject = await post(api + orderapi, {"poType" : "Jo_Purchase_Order", "fromDate": fromDate,"toDate" : toDate, "supplierId" : "0", "concernDepartment" : "Select", "status" : "Select", "materialId" : "0", "costCenter" : "Select"});

    // const uomoptApi =   "/uomMaster/loadOptionsString" ;
    const uomoptApi = "/uomMaster/loadOptions";
    const returnObject = await get(api + uomoptApi);


    const loadedcosts = await get(api + "/costCenter/loadOptions");
    const loadedCats = await get(api + "/materialCategory/loadOptions")
    const loadedmaterials = await get(api + "/material/loadOptions");
    console.log("returnObject  ===>", returnObject)


    if (returnObject) {
      setUomOpt([{ value: "", label: "Select" }, ...returnObject])
    }



    if (loadedmaterials) {
      setMaterials([...materials, ...loadedmaterials])
    }


    if (loadedcosts) {
      setCostCenter([...costCenter, ...loadedcosts])
    }

    if (loadedCats) {
      setMatcategory([...matcategory, ...loadedCats])

    }







    if (loadedsuppliers) {

      !suppliersWiz && setSuppliers([...suppliers, ...loadedsuppliers])
    }

    if (loadedCompany) {

      !companyWiz && setCompany([...company, ...loadedCompany])
    }

    if (loadedcusts) {

      !props?.loadedprods && setCustomers([...[{ value: "", label: "Select" }], ...loadedcusts])
    }



    // if(returnObject){

    //   setJoList(returnObject)
    // }



  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();

  }, []); // componentDidMount


  const handleGenerate = () => {
    if (selectedItems.length > 0) {
      setStep(prevStep => {
        const nextStep = prevStep + 1;
        return nextStep <= steps.length ? nextStep : prevStep;
      });
    } else {
      AlertHandler("Please Select Products", "danger");
    }

  }
  return (

    <div className={classes.wizardContainer}>
      {waiting && <Spinner />}
      {/* ---------- STEPPER ---------- */}
      {SHOW_STEPPER && !isReturn && steps.length > 0 && (
        <div className={classes.stepper}>
          <div className={classes.stepLineTrack} />
          <div
            className={classes.stepLineOverlay}
            style={{ width: `${progress}%` }}
          />

          {steps.map((s, i) => {
            const stepNumber = i + 1;

            return (
              <div
                key={i}
                className={classes.stepItem}
                onClick={() => handleStepClick(stepNumber)}

                style={{ cursor: "pointer" }}         // optional UX
              >
                <div
                  className={`${classes.stepIcon} ${step === stepNumber ? classes.activeIcon : ""
                    }`}
                >
                  {s.icon}
                </div>

                <div
                  className={`${classes.stepLabel} ${step === stepNumber ? classes.activeLabel : ""
                    }`}
                >
                  {s.title}
                </div>
              </div>
            );
          })}

        </div>
      )}
      {/* ---------- CARD ---------- */}
      <div className={classes.wizardCard}>
        <div className={classes.greenHeader}>
          <div className={classes.headerTitle}>
            {steps[step - 1]?.title}
          </div>


          {/* Icon only for Step 1 */}
          {step === 1 && activityId == 210 && !isReturn && (
            <FaIcons.FaCogs
              className={classes.generateIconInside}
              title="Generate"
              onClick={handleGenerate}
            />
          )}
        </div>

        {/* ---------- STEP CONTENT ---------- */}
        <div className={classes.stepContent}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};


export default DelChellan