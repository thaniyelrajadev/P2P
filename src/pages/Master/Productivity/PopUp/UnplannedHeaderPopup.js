import React, { useState, useEffect, useCallback } from "react";
import {
  Popupcard,
  CreateForm,
  classes,
  NewTable,
} from "../../../../Components/CommonImports/CommonImports";
import api from "../../../../Api";
import { useFetch } from "use-http";
import { generateToken } from "../../../../Components/GenerateToken";
import { FaEdit } from "react-icons/fa";

const rowWiseFields = 2;

function UnplannedHeaderPopup({
  selectedDate,
  plantId,
  onCancel,
  saveDetails,
  unplannedQuantity,
}) {
  const { post } = useFetch({ cachePolicy: false });

  const [productOptions, setProductOptions] = useState([]);
  const [gsmOptions, setGsmOptions] = useState([]);
  const [prevProduct, setPrevProduct] = useState("");
  const [unplannedList, setUnplannedList] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const fetchAllProductGsmOptions = async (currentProd = "") => {
    try {
      const payload = {
        plantId: Number(plantId),
        random: generateToken(),
      };

      const [productsRes, gsmsRes] = await Promise.all([
        post(api + "/machineOrder/options/products/all", {
          ...payload,
          product: "",
        }),
        post(api + "/machineOrder/options/gsms/all", {
          ...payload,
          product: currentProd,
        }),
      ]);

      const productsList = Array.isArray(productsRes)
        ? productsRes
        : productsRes?.data || productsRes?.result || [];

      const gsmsList = Array.isArray(gsmsRes)
        ? gsmsRes
        : gsmsRes?.data || gsmsRes?.result || [];

      setProductOptions([
        { label: "-- Select Product --", value: "" },
        ...productsList.map((item) => {
          const val =
            typeof item === "object"
              ? item.value || item.label || item.product
              : item;
          return { label: val, value: val };
        }),
      ]);

      setGsmOptions([
        { label: "-- Select GSM --", value: "" },
        ...gsmsList.map((item) => {
          const val =
            typeof item === "object"
              ? item.value || item.label || item.gsm
              : item;
          return { label: val, value: val };
        }),
      ]);
    } catch (err) {
      console.error("Failed to load all product/GSM options:", err);
      setProductOptions([{ label: "-- Select Product --", value: "" }]);
      setGsmOptions([{ label: "-- Select GSM --", value: "" }]);
    }
  };

  const fetchProductOptions = async () => {
    try {
      const payload = {
        plantId: Number(plantId),
        random: generateToken(),
        product: "",
      };

      const res = await post(
        api + "/machineOrder/options/products/all",
        payload,
        { cache: false },
      );
      const productsList = Array.isArray(res)
        ? res
        : res?.data || res?.result || [];

      setProductOptions([
        { label: "-- Select Product --", value: "" },
        ...productsList.map((item) => {
          const val =
            typeof item === "object"
              ? item.value || item.label || item.product
              : item;
          return { label: val, value: val };
        }),
      ]);
    } catch (err) {
      console.error("Failed to load products:", err);
      setProductOptions([{ label: "-- Select Product --", value: "" }]);
    }
  };

  useEffect(() => {
    fetchProductOptions();
    fetchAllProductGsmOptions();
  }, []);

  const fetchGsmOptionsOnly = async (selectedProduct, resetGsm = true) => {
    if (!selectedProduct) {
      setGsmOptions([]);
      return;
    }
    try {
      const payload = {
        plantId: Number(plantId),
        product: selectedProduct,
        random: generateToken(),
      };

      const gsmsRes = await post(
        api + "/machineOrder/options/gsms/all",
        payload,
        { cache: false },
      );
      const gsmsList = Array.isArray(gsmsRes)
        ? gsmsRes
        : gsmsRes?.data || gsmsRes?.result || [];

      setGsmOptions([
        { label: "-- Select GSM --", value: "" },
        ...gsmsList.map((item) => {
          const val =
            typeof item === "object"
              ? item.value || item.label || item.gsm
              : item;
          return { label: val, value: val };
        }),
      ]);

      if (resetGsm) {
        setFormValues((prev) => ({ ...prev, gsm: "" }));
      }
    } catch (err) {
      console.error("Failed to load gsm options:", err);
      setGsmOptions([]);
    }
  };

  // const fetchGsmOptionsOnly = async (selectedProduct) => {
  //   if (!selectedProduct) {
  //     setGsmOptions([]);
  //     return;
  //   }
  //   try {
  //     const payload = {
  //       plantId: Number(plantId),
  //       product: selectedProduct,
  //       random: generateToken(),
  //     };

  //     const gsmsRes = await post(
  //       api + "/machineOrder/options/gsms/all",
  //       payload,
  //       { cache: false },
  //     );
  //     const gsmsList = Array.isArray(gsmsRes)
  //       ? gsmsRes
  //       : gsmsRes?.data || gsmsRes?.result || [];

  //     setGsmOptions([
  //       { label: "-- Select GSM --", value: "" },
  //       ...gsmsList.map((item) => {
  //         const val =
  //           typeof item === "object"
  //             ? item.value || item.label || item.gsm
  //             : item;
  //         return { label: val, value: val };
  //       }),
  //     ]);

  //     setFormValues((prev) => ({ ...prev, gsm: "" }));
  //   } catch (err) {
  //     console.error("Failed to load gsm options:", err);
  //     setGsmOptions([]);
  //   }
  // };

  const fetchUnplannedList = useCallback(async () => {
    try {
      const payload = {
        plantId: Number(plantId),
        productionDate: selectedDate,
        random: generateToken(),
      };
      const res = await post(api + "/unplannedProductionPlan/list", payload, {
        cache: false,
      });
      // console.log("List response", res);
      setUnplannedList(
        Array.isArray(res) ? res : res?.data || res?.result || [],
      );
    } catch (err) {
      console.error("Failed to load unplanned list:", err);
      setUnplannedList([]);
    }
  }, [plantId, selectedDate, post]);

  useEffect(() => {
    fetchProductOptions();
    fetchUnplannedList();
  }, [fetchUnplannedList]);

  const totalAllocatedWeight = unplannedList.reduce((sum, item) => {
    if (
      editingId &&
      (item.unplannedProdPlanId === editingId || item.id === editingId)
    ) {
      return sum;
    }
    return sum + Number(item.weightMt || 0);
  }, 0);

  const maxTotalAllowed = Number(unplannedQuantity || 0).toFixed(2);
  const availableWeight = Math.max(
    0,
    maxTotalAllowed - totalAllocatedWeight,
  ).toFixed(2);

  const template = {
    fields: [
      // {
      //   title: "Plan Date",
      //   type: "date",
      //   name: "productionDate",
      //   contains: "date",
      //   inpprops: { format: "dd/mm/yy" },
      //   validationProps: "Plan Date is Required",
      // },
      {
        title: "Weight (MT)",
        type: "text",
        name: "weightMt",
        contains: "number",
        inpprops: {
          min: 0,
          max: availableWeight,
          placeholder: `Max available: ${availableWeight} MT`,
        },
        validationProps: "Weight is Required",
      },
      {
        title: "Production Date",
        type: "date",
        name: "productionDate",
        contains: "date",
        inpprops: { format: "dd/mm/yy", disabled: true },
        validationProps: "Production Date is Required",
      },
      {
        title: "Product Name",
        type: "select",
        name: "product",
        contains: "select",
        options: productOptions,
        inpprops: {
          onChange: (e) => {
            const val = e.target.value;
            console.log("Value", val);
            setFormValues((prev) => ({ ...prev, product: val }));
            fetchGsmOptionsOnly(val);
          },
        },
        validationProps: "Product is Required",
      },
      {
        title: "GSM",
        type: "select",
        name: "gsm",
        contains: "select",
        options: gsmOptions,
        validationProps: "GSM is Required",
      },
      {
        type: "hidden",
        name: "statusId",
        contains: "hidden",
        value: 110,
      },
    ],
  };

  const [formValues, setFormValues] = useState({
    productionDate: selectedDate || "",
    // shedDate: selectedDate || "",
    product: "",
    gsm: "",
    weightMt: "",
    statusId: 110,
  });

  function validate(watchValues, errorMethods) {
    const enteredWeight = Number(watchValues?.weightMt || 0);
    const maxAllowedWeight = Number(unplannedQuantity || 0);

    if (enteredWeight > Number(availableWeight)) {
      errorMethods.setError("weightMt", {
        type: "manual",
        message: `Entered weight cannot exceed available weight (${availableWeight} MT)`,
      });
    } else if (unplannedQuantity && enteredWeight > maxAllowedWeight) {
      errorMethods.setError("weightMt", {
        type: "manual",
        message: `Weight cannot be greater than unplanned quantity (${maxAllowedWeight})`,
      });
    } else {
      errorMethods.clearErrors("weightMt");
    }
  }

  async function onSubmit(values) {
    const enteredWeight = Number(values?.weightMt || 0);
    const maxAllowedWeight = Number(unplannedQuantity || 0);

    if (unplannedQuantity && enteredWeight > maxAllowedWeight) {
      return;
    }

    const payload = {
      ...(editingId ? { unplannedProdPlanId: editingId } : {}),
      productionDate: formValues.productionDate || selectedDate,
      product: values.product || formValues.product,
      gsm: values.gsm || formValues.gsm,
      weightMt: enteredWeight,
      plantId: Number(plantId),
      statusId: 110, // Created state
      random: generateToken(),
    };

    try {
      const endPoint = editingId
        ? api + "/unplannedProductionPlan/update"
        : api + "/unplannedProductionPlan/save";
      const res = await post(endPoint, payload);

      if (res) {
        saveDetails(res);
        setEditingId(null);
        fetchUnplannedList();
      }
    } catch (err) {
      console.error("Failed to save unplanned production plan:", err);
    }
  }

  const handleEditClick = async (row) => {
    setEditingId(row.unplannedProdPlanId || row.id);

    if (row.product) {
      setPrevProduct(row.product);
      await fetchGsmOptionsOnly(row.product, false);
    }

    setFormValues({
      productionDate: row.productionDate || selectedDate,
      product: row.product || "",
      gsm: row.gsm ?? "",
      weightMt: row.weightMt || "",
      statusId: row.statusId || 110,
    });
  };

  // const handleEditClick = (row) => {
  //   setEditingId(row.unplannedProdPlanId || row.id);
  //   if (row.product) {
  //     // console.log("Product", row.product);
  //     fetchGsmOptionsOnly(row.product);
  //   }
  //   setFormValues({
  //     productionDate: row.productionDate || selectedDate,
  //     product: row.product || "",
  //     gsm: row.gsm || "",
  //     weightMt: row.weightMt || "",
  //     statusId: row.statusId || 110,
  //   });
  // };

  const tableColumns = [
    {
      title: "PRODUCT",
      val: "product",
      render: (row) => row.product,
    },
    {
      title: "GSM",
      val: "gsm",
      render: (row) => row.gsm,
    },
    {
      title: "PROD DATE",
      val: "productionDate",
      render: (row) => row.productionDate,
    },
    {
      title: "WEIGHT (MT)",
      val: "weightMt",
      render: (row) => row.weightMt,
    },
    {
      key: "action",
      title: "ACTION",
      align: "center",
      render: (row) => (
        <button
          type="button"
          onClick={() => handleEditClick(row)}
          style={{
            background: "#e0f2fe",
            border: "1px solid #bae6fd",
            color: "#0369a1",
            borderRadius: "4px",
            padding: "4px 8px",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "11px",
          }}
        >
          <FaEdit style={{ background: "transparent" }} />
        </button>
      ),
    },
  ];

  // function onSubmit(values) {
  //   const enteredWeight = Number(values?.weightMt || 0);
  //   const maxAllowedWeight = Number(unplannedQuantity || 0);
  //   if (unplannedQuantity && enteredWeight > maxAllowedWeight) {
  //     return;
  //   }
  //   const payload = {
  //     ...formValues,
  //     ...values,
  //     productionDate: formValues.productionDate || selectedDate,
  //     product: values.product || formValues.product,
  //     gsm: values.gsm || formValues.gsm,
  //     weightMt: enteredWeight,
  //     plantId: Number(plantId),
  //     statusId: 110,
  //     random: generateToken(),
  //   };
  //   saveDetails(payload);
  // }

  return (
    <div className={classes.container}>
      <Popupcard title={`Allocate Unplanned production (${selectedDate})`}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            background: "#f1f5f9",
            padding: "10px 15px",
            borderRadius: "6px",
            marginBottom: "15px",
            fontSize: "13px",
            fontWeight: 600,
            color: "#334155",
          }}
        >
          <div>
            Total Qty:{" "}
            <span style={{ color: "#0284c7" }}>{maxTotalAllowed} MT</span>
          </div>
          <div>
            Allocated:{" "}
            <span style={{ color: "#d97706" }}>{totalAllocatedWeight} MT</span>
          </div>
          <div>
            Available:{" "}
            <span style={{ color: "#16a34a" }}>{availableWeight} MT</span>
          </div>
        </div>
        <CreateForm
          key={JSON.stringify(formValues)}
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={() => {
            setEditingId(null);
            setFormValues({
              productionDate: selectedDate || "",
              product: "",
              gsm: "",
              weightMt: unplannedQuantity,
              statusId: 110,
            });
            if (onCancel) onCancel();
          }}
          defaultValues={formValues}
          buttonName={editingId ? "Update" : "Allocate"}
        />
        <div style={{ marginTop: "20px" }}>
          <h4 style={{ marginBottom: "10px", color: "#334155" }}>
            Allocated List
          </h4>
          <NewTable
            cols={tableColumns}
            data={unplannedList}
            striped
            rows={5}
            showPlusCircle={false}
            showExcelIcon={false}
            emptyMessage="No unplanned allocations found for this date."
          />
        </div>
      </Popupcard>
    </div>
  );
}

export default UnplannedHeaderPopup;
