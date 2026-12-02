import React, { useState, useEffect, useCallback } from "react";

import OrderTable from "./PoItemsTable";
import classes from "./orders.module.css";
import { saveAs } from "file-saver";

import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../store/modal-Slice";
import { alertActions } from "../../../store/alert-slice";

import useFetch from "use-http";
import api, { downloadLink } from "../../../Api";

import NewTable from "../../../Components/NewTable/NewTable";
import CreateForm from "../../../Components/Forms/CreateForm";
import SearchCard from "../../../UI/cards/SearchCard";
import Spinner from "../../../Components/loader/Spinner";
import ViewPoGrn from "./ViewPoGrn";
import Popupcard from "../../../UI/cards/Popupcard";

const rowWiseFields = 4;

const actions = ["poForm", "grnEntry", "poApproval", "viewQuotes"];

function GrnTallyExcelUpload({ onUpload }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;

    try {
      setUploading(true);
      await onUpload(file);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Popupcard title="Upload GRN Tally Excel">
      <div className="p-3">
        <label className="form-label">Select Excel File</label>

        <input
          type="file"
          accept=".xlsx,.xls"
          className="form-control"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />

        <div className="d-flex justify-content-end mt-4">
          <button
            type="button"
            className="btn btn-primary"
            disabled={!file || uploading}
            onClick={handleUpload}
          >
            {uploading ? "Uploading..." : "Upload Excel"}
          </button>
        </div>
      </div>
    </Popupcard>
  );
}

function POSearch(props) {
  const { get, post, response } = useFetch({ data: [] });

  // PO table data
  const [po, setPo] = useState([]);

  // Loading
  const [waiting, setWaiting] = useState(false);

  // Existing states
  const [selectedItems, setSelecetedItems] = useState([]);
  const [loadState, setLoadState] = useState(Math.random());
  const [searchPoNo, setSearchPoNo] = useState("");
  const [selectedChecks, setSelectedChecks] = useState(0);

  const [suppliers, setSuppliers] = useState([{ value: "0", label: "Select" }]);

  const [materials, setMaterials] = useState([{ value: "0", label: "Select" }]);

  const [requestNo, setRequestNo] = useState(0);

  const [company, setCompany] = useState([{ value: "", label: "Select" }]);

  const [poType, setPoType] = useState();

  const [costCenter, setCostCenter] = useState([
    { value: "0", label: "Select" },
  ]);

  const [matcategory, setMatcategory] = useState([
    { value: "0", label: "Select" },
  ]);

  const [suppId, setSuppId] = useState(0);

  const getLast30Days = () => {
    const date = new Date();
    date.setDate(date.getDate() - 30);
    return date.toISOString().split("T")[0];
  };

  const [defaultValue, setDefaultValue] = useState({
    fromDate: getLast30Days(),
    status: "HO_Approved",
  });

  const [totalElements, setTotalElements] = useState(0);

  const [currentPage, setCurrentPage] = useState(0);

  const [pageSize, setPageSize] = useState(25);

  // Store the last applied search filters.
  // Page changes use these filters.
  const [searchValues, setSearchValues] = useState({
    status: "HO_Approved",
  });

  const activityId = useSelector((state) => state.sideBar.activityId);

  const [showModal, selectedForm, selectedData] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
  ]);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const dispatch = useDispatch();

  const updateItems = (item, action) => {
    if (action === "update") {
      console.log("updated from selected");

      setSelecetedItems(
        selectedItems.map((matReq) =>
          matReq.purchaseRequestId === item.purchaseRequestId ? item : matReq,
        ),
      );
    }
  };

  // const searchDetails = async (values, page = 0, size = 25) => {
  //   setWaiting(true);

  //   try {
  //     const orderapi = `/poMaster/searchPoItems?page=${page}&size=${size}`;

  //     const returnObject = await post(api + orderapi, {
  //       ...values,
  //       random: Math.random(),
  //     });

  //     console.log("API Response:", returnObject);

  //     // Spring Boot Page response
  //     const poItems = Array.isArray(returnObject)
  //       ? returnObject
  //       : returnObject?.content || [];

  //     // Total database records
  //     const total = Array.isArray(returnObject)
  //       ? returnObject.length
  //       : (returnObject?.totalElements ?? 0);

  //     setPo(poItems);

  //     setTotalElements(total);

  //     setCurrentPage(page);

  //     setPageSize(size);

  //     console.log("PO Items:", poItems);
  //     console.log("Total Elements:", total);
  //     console.log("Current Page:", page);
  //     console.log("Page Size:", size);
  //   } catch (error) {
  //     console.error("Error fetching PO items:", error);

  //     setPo([]);

  //     setTotalElements(0);
  //   } finally {
  //     setWaiting(false);
  //   }
  // };
  const searchDetails = async (values) => {
    setWaiting(true);

    try {
      const orderapi = `/poMaster/searchPoItems`;

      const returnObject = await post(api + orderapi, {
        ...values,
        random: Math.random(),
      });

      const poItems = Array.isArray(returnObject) ? returnObject : [];

      setPo(poItems);
      setTotalElements(poItems.length);

      console.log("PO Items:", poItems);
      console.log("Total Elements:", poItems.length);
    } catch (error) {
      console.error("Error fetching PO items:", error);
      setPo([]);
      setTotalElements(0);
    } finally {
      setWaiting(false);
    }
  };

  // PAGE CHANGE

  const handleServerPageChange = (page, size) => {
    console.log("Page changed:", page);
    console.log("Page size:", size);

    searchDetails(searchValues, page, size);
  };

  // const loadInitialData = useCallback(async () => {
  //   try {
  //     const initialValues = {
  //       status: "HO_Approved",
  //       random: Math.random(),
  //     };

  //     setSearchValues(initialValues);

  //     // Load initial page from backend
  //     await searchDetails(initialValues, 0, 25);

  //     // Load suppliers
  //     const loadedsuppliers = await get(api + "/supplier/loadOptions");

  //     // Load companies
  //     const loadedCompany = await get(api + "/company/loadOptions");

  //     // Load cost centers
  //     const loadedcosts = await get(api + "/costCenter/loadOptions");

  //     // Load material categories
  //     const loadedCats = await get(api + "/materialCategory/loadOptions");

  //     // Load materials
  //     const loadedmaterials = await get(api + "/material/loadOptions");

  //     if (response.ok) {
  //       setSuppliers((prev) => [...prev, ...(loadedsuppliers || [])]);

  //       setMaterials((prev) => [...prev, ...(loadedmaterials || [])]);

  //       setCompany((prev) => [...prev, ...(loadedCompany || [])]);

  //       setCostCenter((prev) => [...prev, ...(loadedcosts || [])]);

  //       setMatcategory((prev) => [...prev, ...(loadedCats || [])]);
  //     }
  //   } catch (error) {
  //     console.error("Error loading initial data:", error);
  //   }
  // }, [get, post]);
  const loadInitialData = useCallback(async () => {
    try {
      const fromDate = new Date();

      fromDate.setDate(fromDate.getDate() - 30);

      const initialValues = {
        fromDate: fromDate.toISOString().split("T")[0],
        status: "HO_Approved",
        random: Math.random(),
      };

      setSearchValues(initialValues);

      await searchDetails(initialValues);

      // Load suppliers
      const loadedsuppliers = await get(api + "/supplier/loadOptions");

      // Load companies
      const loadedCompany = await get(api + "/company/loadOptions");

      // Load cost centers
      const loadedcosts = await get(api + "/costCenter/loadOptions");

      // Load material categories
      const loadedCats = await get(api + "/materialCategory/loadOptions");

      // Load materials
      const loadedmaterials = await get(api + "/material/loadOptions");

      if (response.ok) {
        setSuppliers((prev) => [...prev, ...(loadedsuppliers || [])]);
        setMaterials((prev) => [...prev, ...(loadedmaterials || [])]);
        setCompany((prev) => [...prev, ...(loadedCompany || [])]);
        setCostCenter((prev) => [...prev, ...(loadedcosts || [])]);
        setMatcategory((prev) => [...prev, ...(loadedCats || [])]);
      }
    } catch (error) {
      console.error("Error loading initial data:", error);
    }
  }, [get, post]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      }),
    );
  };

  const handleDownload = async (documentName) => {
    window.open(
      `${downloadLink}Generated/${documentName}`,
      "_blank",
      "noreferrer",
    );
  };
  const poNoTemplate = {
    fields: [
      {
        title: "PO Number",
        type: "text",
        name: "poNo",
        contains: "text",
      },
    ],
  };
  const template = {
    fields: [
      // {
      // title: "PO Number",
      // type: "text",
      // name: "poNo",
      // contains: "text",
      // },
      {
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      },
      {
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
      },
      {
        title: "PO Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
          {
            value: "Created",
            label: "Created",
          },
          {
            value: "Purchase_Approved",
            label: "Purchase_Approved",
          },
          {
            value: "Commercial_Approved",
            label: "Commercial_Approved",
          },
          {
            value: "HO_Approved",
            label: "Ho Approved",
          },
          {
            value: "Finance_Approved",
            label: "Finance_Approved",
          },
          {
            value: "Approved",
            label: "Approved",
          },
          {
            value: "Closed",
            label: "Closed",
          },
          {
            value: "Rejected",
            label: "Rejected",
          },
          {
            value: "Cancelled",
            label: "Cancelled",
          },
          {
            value: "Commercial_And_Purchase_Approved",
            label: "Commercial And Purchase Approved",
          },
          {
            value: "Draft_Po",
            label: "Draft Po",
          },
          {
            value: "Select",
            label: "All",
          },
        ],
      },
      {
        title: "Company",
        type: "select",
        name: "companyId",
        contains: "Select",
        options: company,
      },
      {
        title: "Cost Center",
        type: "select",
        name: "costCenter",
        contains: "Select",
        options: costCenter,
      },
      {
        title: "Material Category",
        type: "searchSingleSelect",
        name: "category",
        contains: "searchSingleSelect",
        options: matcategory,
      },
      {
        title: "Materials",
        type: "searchSingleSelect",
        name: "materialId",
        contains: "searchSingleSelect",
        options: materials,
      },
    ],
  };

  const showFormHandler = (item, action, poType) => () => {
    if (action === "grnEntry") {
      if (item.poType === "PO" || item.poType === "Jo_Purchase_Order") {
        // Existing GRN entry logic
      } else {
        // Existing other PO type logic
      }
    } else if (action === "viewPo") {
      handleDownload(item.fileName);
    } else if (action === "viewGrn") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: {
            ...item,
          },
          modalWidth: "72%",
          modalLeft: "16%",
          selectedForm: (
            <ViewPoGrn
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{
                ...item,
              }}
            />
          ),
          showModal: true,
        }),
      );
    }
  };

  // function onSubmit(values) {
  //   // const fromDate = values.fromDate
  //   //   ? values.fromDate
  //   //   : new Date(new Date().setDate(new Date().getDate() - 30))
  //   //       .toISOString()
  //   //       .split("T")[0];
  //   const fromDate= values.fromDate || null;
  //   const updatedValues = {
  //     ...values,
  //     fromDate: fromDate,
  //     random: Math.random(),
  //   };

  //   // Store filters for pagination
  //   setSearchValues(updatedValues);

  //   // Search starts from first page
  //   searchDetails(updatedValues, 0, pageSize);
  // }

  function onSubmit(values) {
    const updatedValues = {
      ...values,
      fromDate: values.fromDate || null,
      toDate: values.toDate || null,
      random: Math.random(),
    };

    setSearchValues(updatedValues);

    searchDetails(updatedValues);
  }

  const searchByPoNo = async (values, page = 0, size = pageSize) => {
    setWaiting(true);

    try {
      const orderapi = `/poMaster/searchPoItemsByPoNo?page=${page}&size=${size}`;

      const returnObject = await post(api + orderapi, {
        poNo: values.poNo,
        random: Math.random(),
      });

      const poItems = Array.isArray(returnObject)
        ? returnObject
        : returnObject?.content || [];

      const total = Array.isArray(returnObject)
        ? returnObject.length
        : (returnObject?.totalElements ?? 0);

      setPo(poItems);
      setTotalElements(total);
      setCurrentPage(page);
      setPageSize(size);
    } catch (error) {
      console.error("PO Number search failed:", error);
      setPo([]);
      setTotalElements(0);
    } finally {
      setWaiting(false);
    }
  };
  const onPoNoSubmit = (values) => {
    setSearchPoNo(values.poNo);
    searchByPoNo(values, 0, pageSize);
  };

  const loadMaterials = async (category) => {
    try {
      const material = await post(api + "/material/loadOptionsByCategory", {
        category: category,
      });

      if (response.ok) {
        setMaterials([
          {
            value: "",
            label: "Select",
          },
          ...(material || []),
        ]);
      }
    } catch (error) {
      console.error("Error loading materials:", error);
    }
  };

  function validate(watchValues, errorMethods) {
    const { errors, setError, clearErrors } = errorMethods;

    console.log("logged");

    if (
      watchValues[0] !== "" &&
      Number(watchValues[0]) !== Number(suppId) &&
      watchValues[0] !== null &&
      watchValues[0] !== undefined &&
      watchValues[0] !== 0
    ) {
      setSuppId(Number(watchValues[0]));

      loadMaterials(Number(watchValues[0]));
    }
  }
  const handleExcelUpload = async (selectedFile) => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const result = await post(api + "/grn-tally/import", formData);

      if (response.ok) {
        AlertHandler(
          `${result?.message || "Excel upload successful."} ${result?.recordsImported ?? 0} records imported.`,
          "success",
        );

        await searchDetails(searchValues);
        dispatch(modalActions.hideModalHandler());
      } else {
        AlertHandler(result?.message || "Excel upload failed", "danger");
      }
    } catch (error) {
      AlertHandler("Excel upload failed", "danger");
    }
  };
  const handleUploadIcon = () => {
    dispatch(
      modalActions.showModalHandler({
        showModal: true,
        modalWidth: "850px",
        modalLeft: "calc(50% - 425px)",
        selectedData: {},
        selectedForm: <GrnTallyExcelUpload onUpload={handleExcelUpload} />,
      }),
    );
  };

  const filterFields = [
    "itemName",
    "poMaster.poNo",
    "poMaster.supplier.supplierName",
  ];
  const excelTemplateDownload = async () => {
    const fileName = "PoGrnTallyExcelTemplate.xlsx";
    const template = await post(api + `/grn-tally/GrnTallyExcelFormat`, {
      id: Math.random(),
    });
    if (response.ok) {
      const blob = await response.blob();
      saveAs(blob, fileName);
    }
  };

  return (
    <div className={classes.container}>
      {waiting && <Spinner />}

      {/* <SearchCard title="PO Items Search" bottonShow={true}>
        <CreateForm
          template={poNoTemplate}
          onSubmit={onPoNoSubmit}
          buttonName="Search"
        />
      </SearchCard> */}

      <NewTable
        cols={OrderTable(showFormHandler, actions, activityId)}
        data={po}
        striped
        rows={pageSize}
        // serverPagination={true}
        // onServerPageChange={handleServerPageChange}
        // totalElements={totalElements}
        template={template}
        validate={validate}
        onSubmit={onSubmit}
        defaultValues={defaultValue}
        onCancel={props.onCancel}
        showUploadIcon={activityId === 265}
        handleUploadIcon={handleUploadIcon}
        showTemplateIcon={activityId === 265}
        handleTemplateIcon={excelTemplateDownload}
      />
    </div>
  );
}

export default POSearch;
