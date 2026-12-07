import React, { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import useFetch from "use-http";

import { FiX, FiLoader, FiPlus, FiInfo } from "react-icons/fi";

import { FaBalanceScale, FaEdit, FaTrash } from "react-icons/fa";

import api from "../../../../Api";
import DataTable from "../DataTable";
import classes from "../ReassignRejectedJumbo.module.css";

// ============================================================
// COMPONENT
// ============================================================

const getExpectedLengthFrom = (rows, currentRollWghtId = null) => {
  const currentId =
    currentRollWghtId != null && currentRollWghtId !== ""
      ? Number(currentRollWghtId)
      : null;

  const previousRows = (Array.isArray(rows) ? rows : [])
    .filter((entry) => {
      if (entry.rollWghtId == null) return false;

      const id = Number(entry.rollWghtId);

      return Number.isFinite(id) && (currentId === null || id < currentId);
    })
    .sort((a, b) => Number(a.rollWghtId) - Number(b.rollWghtId));

  const previousRow =
    previousRows.length > 0 ? previousRows[previousRows.length - 1] : null;

  return previousRow?.lengthTo != null ? String(previousRow.lengthTo) : "0";
};

const RollWeightPopup = ({
  isOpen,
  onClose,
  currentJumbo,
  onChanged,
  readOnly = false,
}) => {
  const { get, post, response } = useFetch(api, {
    cachePolicy: "no-cache",
  });

  // ============================================================
  // STATES
  // ============================================================

  const [weightLoading, setWeightLoading] = useState(false);
  const [weightList, setWeightList] = useState([]);

  const [productOptions, setProductOptions] = useState([]);
  const [gsmOptions, setGsmOptions] = useState([]);

  const [gsmOptionsLoading, setGsmOptionsLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // ============================================================
  // REACT HOOK FORM
  // ============================================================

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      rollWghtId: null,
      jumboId: null,
      itemType: "Prime",
      lengthFrom: "",
      lengthTo: "",
      itemLenght: "",
      deckleWidth: "",
      calWeight: "",
      product: "",
      gsm: "",
      batchNo: "",
      speed: "",
      theoreticalDraw: "",
    },
  });

  const selectedType = watch("itemType") || "Prime";
  const selectedProduct = watch("product");
  const selectedWeightId = watch("rollWghtId");
  const isEditMode =
    selectedWeightId !== null &&
    selectedWeightId !== undefined &&
    selectedWeightId !== "";

  const isMix = selectedType === "Mix";

  // ============================================================
  // RESET FORM TO ADD MODE
  // ============================================================

  const resetAddForm = useCallback(
    (jumbo = currentJumbo, existingWeights = []) => {
      if (!jumbo) return;

      reset({
        rollWghtId: null,
        jumboId: jumbo.jumboId,
        itemType: "Prime",

        // Automatically use previous row's Length To.
        lengthFrom: getExpectedLengthFrom(existingWeights),

        lengthTo: "",
        itemLenght: "",
        deckleWidth: jumbo.deckleWidth ?? "",
        calWeight: "",
        product: "",
        gsm: "",
        batchNo: jumbo.batchNo || "",

        speed: "",
        theoreticalDraw: "",
      });

      setGsmOptions([]);
    },
    [currentJumbo, reset],
  );

  // ============================================================
  // FETCH WEIGHT DETAILS
  // ============================================================

  const fetchWeightsForJumbo = useCallback(
    async (jumboId) => {
      if (!jumboId) {
        setWeightList([]);
        return [];
      }

      setWeightLoading(true);

      try {
        const res = await get(
          `/rollitemweight/by-jumbo/${jumboId}?_t=${new Date().getTime()}`,
        );

        let list = [];

        if (Array.isArray(res)) {
          list = res;
        } else if (Array.isArray(res?.data)) {
          list = res.data;
        } else if (Array.isArray(res?.result)) {
          list = res.result;
        }

        setWeightList(list);

        return list;
      } catch (err) {
        console.error("Failed to load roll item weights:", err);

        setWeightList([]);

        return [];
      } finally {
        setWeightLoading(false);
      }
    },
    [get],
  );

  // ============================================================
  // FETCH PRODUCT OPTIONS
  // ============================================================

  const fetchProductOptions = useCallback(
    async (plantId) => {
      if (plantId == null) {
        setProductOptions([]);
        return;
      }

      try {
        const res = await post("/machineOrder/options/products/all", {
          plantId: Number(plantId),
        });

        let list = [];

        if (Array.isArray(res)) {
          list = res;
        } else if (res && Array.isArray(res.data)) {
          list = res.data;
        } else if (res && Array.isArray(res.result)) {
          list = res.result;
        }

        setProductOptions(list);
      } catch (err) {
        console.error("Failed to load product options:", err);
        setProductOptions([]);
      }
    },
    [post],
  );

  // ============================================================
  // FETCH GSM OPTIONS
  // ============================================================

  const fetchGsmOptions = useCallback(
    async (plantId, product) => {
      if (plantId == null || !product) {
        setGsmOptions([]);
        return;
      }

      setGsmOptionsLoading(true);

      try {
        const res = await post("/machineOrder/options/gsms/all", {
          plantId: Number(plantId),
          product: product,
        });

        let list = [];

        if (Array.isArray(res)) {
          list = res;
        } else if (res && Array.isArray(res.data)) {
          list = res.data;
        } else if (res && Array.isArray(res.result)) {
          list = res.result;
        }

        setGsmOptions(list);
      } catch (err) {
        console.error("Failed to load GSM options:", err);
        setGsmOptions([]);
      } finally {
        setGsmOptionsLoading(false);
      }
    },
    [post],
  );

  // ============================================================
  // PRODUCT CHANGE
  // ============================================================

  const handleProductChange = (e) => {
    const product = e.target.value;

    setValue("gsm", "", {
      shouldValidate: true,
      shouldDirty: true,
    });

    setValue("calWeight", "", {
      shouldValidate: true,
      shouldDirty: true,
    });

    setGsmOptions([]);

    if (product && currentJumbo?.plantId != null) {
      fetchGsmOptions(currentJumbo.plantId, product);
    }
  };

  // ============================================================
  // TYPE CHANGE
  // ============================================================

  const handleTypeChange = (e) => {
    const type = e.target.value;

    setValue("product", type === "Mix" ? "Mix Product" : "", {
      shouldValidate: true,
      shouldDirty: true,
    });

    setValue("gsm", "", {
      shouldValidate: true,
      shouldDirty: true,
    });

    setValue("calWeight", "", {
      shouldValidate: true,
      shouldDirty: true,
    });

    setGsmOptions([]);

    // Prime: User selects Product and GSM.
    // Mix: User enters Weight manually.
  };

  // ============================================================
  // CALCULATE ITEM LENGTH AND PRIME WEIGHT
  // ============================================================

  const calculateWeightValues = useCallback(() => {
    const fromValue = getValues("lengthFrom");
    const toValue = getValues("lengthTo");
    const widthValue = getValues("deckleWidth");
    const gsmValue = getValues("gsm");
    const typeValue = getValues("itemType") || "Prime";

    if (
      fromValue === "" ||
      toValue === "" ||
      fromValue == null ||
      toValue == null
    ) {
      setValue("itemLenght", "");

      if (typeValue === "Prime") {
        setValue("calWeight", "");
      }

      return;
    }

    const lengthFrom = Number(fromValue);
    const lengthTo = Number(toValue);

    if (
      !Number.isFinite(lengthFrom) ||
      !Number.isFinite(lengthTo) ||
      lengthFrom < 0 ||
      lengthTo < lengthFrom
    ) {
      setValue("itemLenght", "");

      if (typeValue === "Prime") {
        setValue("calWeight", "");
      }

      return;
    }

    const itemLength = lengthTo - lengthFrom;

    setValue("itemLenght", itemLength.toFixed(2), {
      shouldValidate: true,
      shouldDirty: true,
    });

    // Mix weight is entered manually.
    if (typeValue === "Mix") {
      return;
    }

    // Prime requires GSM and Width.
    if (
      widthValue === "" ||
      gsmValue === "" ||
      widthValue == null ||
      gsmValue == null
    ) {
      setValue("calWeight", "");
      return;
    }

    const deckleWidth = Number(widthValue);
    const gsm = Number(gsmValue);

    if (
      !Number.isFinite(deckleWidth) ||
      !Number.isFinite(gsm) ||
      deckleWidth <= 0 ||
      gsm <= 0
    ) {
      setValue("calWeight", "");
      return;
    }

    // Weight in MT.
    const calculatedWeight = (itemLength * deckleWidth * gsm) / 100000000;

    setValue("calWeight", calculatedWeight.toFixed(3), {
      shouldValidate: true,
      shouldDirty: true,
    });
  }, [getValues, setValue]);

  // ============================================================
  // INITIALIZE WHEN POPUP OPENS
  // ============================================================

  useEffect(() => {
    if (!isOpen || !currentJumbo?.jumboId) return;

    let cancelled = false;

    const initialize = async () => {
      // Initially reset to Add mode.
      resetAddForm(currentJumbo, []);

      setProductOptions([]);
      setGsmOptions([]);

      const [weights] = await Promise.all([
        fetchWeightsForJumbo(currentJumbo.jumboId),
        readOnly
          ? Promise.resolve()
          : fetchProductOptions(currentJumbo.plantId),
      ]);

      // Set the correct starting length using fetched rows.
      if (!cancelled) {
        resetAddForm(currentJumbo, weights);
      }
    };

    initialize();

    return () => {
      cancelled = true;
    };
  }, [
    isOpen,
    currentJumbo,
    resetAddForm,
    fetchWeightsForJumbo,
    fetchProductOptions,
    readOnly,
  ]);

  // ============================================================
  // SAVE / ADD / UPDATE
  // ============================================================

  const onSaveWeight = async (formData) => {
    if (!currentJumbo?.jumboId) return;

    setSaving(true);

    try {
      const itemType = formData.itemType || "Prime";
      const isMixType = itemType === "Mix";

      const lengthFrom = Number(formData.lengthFrom);
      const lengthTo = Number(formData.lengthTo);
      const deckleWidth = Number(currentJumbo.deckleWidth);

      if (!Number.isFinite(lengthFrom) || lengthFrom < 0) {
        window.alert("Please enter valid Length From.");
        return;
      }

      if (!Number.isFinite(lengthTo) || lengthTo < lengthFrom) {
        window.alert("Length To cannot be less than Length From.");
        return;
      }

      if (!Number.isFinite(deckleWidth) || deckleWidth <= 0) {
        window.alert("Deckle Width is not available.");
        return;
      }

      const itemLength = lengthTo - lengthFrom;

      let product = "";
      let gsm = null;
      let calculatedWeight = 0;

      if (isMixType) {
        // Mix: Fixed product and manual weight.
        product = "Mix Product";

        calculatedWeight = Number(formData.calWeight);

        if (!Number.isFinite(calculatedWeight) || calculatedWeight <= 0) {
          window.alert("Please enter a valid Mix weight.");
          return;
        }
      } else {
        // Prime: Product and GSM are mandatory.
        if (!formData.product) {
          window.alert("Please select Product.");
          return;
        }

        if (!formData.gsm) {
          window.alert("Please select GSM.");
          return;
        }

        const gsmValue = Number(formData.gsm);

        if (!Number.isFinite(gsmValue) || gsmValue <= 0) {
          window.alert("Please select a valid GSM.");
          return;
        }

        product = formData.product;
        gsm = String(formData.gsm);

        calculatedWeight = (itemLength * deckleWidth * gsmValue) / 100000000;
      }

      const payload = {
        rollWghtId: formData.rollWghtId ? Number(formData.rollWghtId) : null,

        jumboId: Number(currentJumbo.jumboId),

        itemType: itemType,

        lengthFrom: lengthFrom,

        lengthTo: lengthTo,

        itemLenght: Number(itemLength.toFixed(2)),

        deckleWidth: deckleWidth,

        calWeight: Number(calculatedWeight.toFixed(3)),

        product: product,

        gsm: gsm,

        batchNo: currentJumbo.batchNo || "",

        speed: formData.speed || null,

        theoreticalDraw: formData.theoreticalDraw || null,
      };

      const res = await post("/rollitemweight/save", payload);

      if (response.ok || res !== undefined) {
        const refreshedWeights = await fetchWeightsForJumbo(
          currentJumbo.jumboId,
        );

        // Reset to Add mode using the latest saved row.
        resetAddForm(currentJumbo, refreshedWeights);

        if (onChanged) {
          await onChanged();
        }
      }
    } catch (err) {
      console.error("Failed to save roll item weight:", err);
    } finally {
      setSaving(false);
    }
  };

  // ============================================================
  // EDIT EXISTING WEIGHT ROW
  // ============================================================

  const handleEditWeightRow = (entry) => {
    if (!entry) return;

    const itemType = entry.itemType || "Prime";

    if (
      itemType === "Prime" &&
      entry.product &&
      currentJumbo?.plantId != null
    ) {
      fetchGsmOptions(currentJumbo.plantId, entry.product);
    } else {
      setGsmOptions([]);
    }

    reset({
      rollWghtId: entry.rollWghtId ?? null,

      jumboId: entry.jumboId ?? currentJumbo?.jumboId,

      itemType: itemType,

      lengthFrom: entry.lengthFrom ?? "",

      lengthTo: entry.lengthTo ?? "",

      itemLenght: entry.itemLenght ?? "",

      deckleWidth: entry.deckleWidth ?? currentJumbo?.deckleWidth ?? "",

      calWeight: entry.calWeight ?? "",

      product: itemType === "Mix" ? "Mix Product" : (entry.product ?? ""),

      gsm: itemType === "Mix" ? "" : (entry.gsm ?? ""),

      batchNo: entry.batchNo ?? currentJumbo?.batchNo ?? "",

      speed: entry.speed ?? "",

      theoreticalDraw: entry.theoreticalDraw ?? "",
    });
  };

  // ============================================================
  // DELETE WEIGHT ROW
  // ============================================================

  // ============================================================
  // DELETE WEIGHT ROW
  // ============================================================

  const handleDeleteWeightRow = async (rollWghtId) => {
    if (!rollWghtId || !currentJumbo?.jumboId) return;

    const confirmed = window.confirm(
      "Do you want to delete this weight entry?",
    );

    if (!confirmed) return;

    try {
      const res = await post(`/rollitemweight/delete/${rollWghtId}`, {});

      if (response.ok || res !== undefined) {
        // Check which row is currently being edited.
        const currentFormWeightId = getValues("rollWghtId");

        // Fetch updated weight entries after deletion.
        const refreshedWeights = await fetchWeightsForJumbo(
          currentJumbo.jumboId,
        );

        // Reset form only when:
        // 1. Form is in Add mode, OR
        // 2. The currently edited row was deleted.
        if (
          !currentFormWeightId ||
          Number(currentFormWeightId) === Number(rollWghtId)
        ) {
          resetAddForm(currentJumbo, refreshedWeights);
        }

        // Refresh parent component data.
        if (onChanged) {
          await onChanged();
        }
      }
    } catch (err) {
      console.error("Failed to delete roll item weight:", err);
    }
  };

  // ============================================================
  // WEIGHT TABLE COLUMNS
  // ============================================================

  const weightColumns = [
    /* {
      key: "batchNo",
      label: "Lot No",
      render: (entry) => entry.batchNo || "-",
    }, */
    {
      key: "itemType",
      label: "Type",
      render: (entry) => entry.itemType || "Prime",
    },
    {
      key: "product",
      label: "Product",
      render: (entry) =>
        entry.itemType === "Mix" ? "Mix Product" : entry.product || "-",
    },
    {
      key: "gsm",
      label: "GSM",
      render: (entry) => (entry.itemType === "Mix" ? "-" : entry.gsm || "-"),
    },
    {
      key: "lengthFrom",
      label: "Length From",
      render: (entry) => (entry.lengthFrom != null ? entry.lengthFrom : "-"),
    },
    {
      key: "lengthTo",
      label: "Length To",
      render: (entry) => (entry.lengthTo != null ? entry.lengthTo : "-"),
    },
    {
      key: "itemLenght",
      label: "Item Length",
      render: (entry) =>
        entry.itemLenght != null ? Number(entry.itemLenght).toFixed(2) : "-",
    },
    {
      key: "deckleWidth",
      label: "Width (CM)",
      render: (entry) =>
        entry.deckleWidth != null ? Number(entry.deckleWidth).toFixed(2) : "-",
    },
    {
      key: "calWeight",
      label: "Weight (MT)",
      render: (entry) =>
        entry.calWeight != null ? Number(entry.calWeight).toFixed(3) : "-",
    },
    {
      key: "action",
      label: "Action",
      align: "center",
      render: (entry) => (
        <div className={classes["weight-row-actions"]}>
          <button
            type="button"
            className={classes["icon-btn"]}
            title="Edit Weight"
            onClick={() => handleEditWeightRow(entry)}
            style={{ color: "#2563eb" }}
          >
            <FaEdit style={{ color: "blue" }} size={15} />
          </button>

          <button
            type="button"
            className={`${classes["icon-btn"]} ${classes["danger"]}`}
            title="Delete Weight"
            onClick={() => handleDeleteWeightRow(entry.rollWghtId)}
            style={{ color: "#dc3545" }}
          >
            <FaTrash style={{ color: "red" }} size={14} />
          </button>
        </div>
      ),
    },
  ];

  const visibleWeightColumns = readOnly
    ? weightColumns.filter((c) => c.key !== "action")
    : weightColumns;

  // ============================================================
  // RETURN NULL WHEN CLOSED
  // ============================================================

  if (!isOpen || !currentJumbo) {
    return null;
  }

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <div className={classes["popup-overlay"]} onClick={onClose}>
      <div
        className={classes["popup-box"]}
        style={{
          width: "96%",
          maxWidth: "1250px",
          minWidth: 0,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* POPUP HEADER */}

        <div className={classes["popup-header"]}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <FaBalanceScale size={18} />

            <strong>
              Weight Details {" "}
              {currentJumbo.jumboNumber || currentJumbo.rollNo || "-"} /{" "}
              {currentJumbo.deckleWidth != null
                ? `Deckle - ${currentJumbo.deckleWidth} CM`
                : "-"}
            </strong>
          </div>

          <button
            type="button"
            onClick={onClose}
            title="Close"
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
            }}
          >
            <FiX size={18} />
          </button>
        </div>

        {/* POPUP BODY */}

        <div className={classes["popup-body"]}>
          {/* ADD / EDIT WEIGHT FORM */}
          {!readOnly && (
            <form
              onSubmit={handleSubmit(onSaveWeight)}
              className={classes["weight-entry-form"]}
            >
              <input type="hidden" {...register("rollWghtId")} />

              <input type="hidden" {...register("jumboId")} />

              {/* FORM HEADER */}

              {/* PARENT JUMBO INFORMATION */}

              {/* <div className={classes["weight-parent-info"]}>
              <div>
                <span>Roll Number</span>
                <strong>
                  {currentJumbo.jumboNumber ||
                    currentJumbo.rollNo ||
                    "-"}
                </strong>
              </div>

              <div>
                <span>Lot Number</span>
                <strong>
                  {currentJumbo.batchNo || "-"}
                </strong>
              </div>

              <div>
                <span>Deckle Width</span>
                <strong>
                  {currentJumbo.deckleWidth != null
                    ? `${currentJumbo.deckleWidth} CM`
                    : "-"}
                </strong>
              </div>
            </div>
 */}
              {/* ENTRY DETAILS */}

              <div className={classes["weight-section"]}>
                <div className={classes["weight-section-heading"]}></div>

                <div className={classes["weight-fields-grid"]}>
                  {/* TYPE */}

                  <div className={classes["weight-field"]}>
                    <label>
                      Type <span>*</span>
                    </label>

                    <select
                      {...register("itemType", {
                        required: "Type is required",
                        onChange: handleTypeChange,
                      })}
                    >
                      <option value="Prime">Prime</option>
                      <option value="Mix">Mix</option>
                    </select>

                    {errors.itemType && (
                      <small className={classes["weight-field-error"]}>
                        {errors.itemType.message}
                      </small>
                    )}
                  </div>

                  {/* PRODUCT */}

                  <div className={classes["weight-field"]}>
                    <label>
                      Product <span>*</span>
                    </label>

                    {isMix ? (
                      <input type="text" value="Mix Product" readOnly />
                    ) : (
                      <>
                        <select
                          {...register("product", {
                            required: "Product is required",
                            onChange: handleProductChange,
                          })}
                        >
                          <option value="">Select Product</option>

                          {productOptions.map((option, index) => (
                            <option
                              key={option.value || index}
                              value={option.value}
                            >
                              {option.label}
                            </option>
                          ))}
                        </select>

                        {errors.product && (
                          <small className={classes["weight-field-error"]}>
                            {errors.product.message}
                          </small>
                        )}
                      </>
                    )}
                  </div>

                  {/* GSM - PRIME ONLY */}

                  {!isMix && (
                    <div className={classes["weight-field"]}>
                      <label>
                        GSM <span>*</span>
                      </label>

                      <select
                        {...register("gsm", {
                          required: "GSM is required",
                          onChange: calculateWeightValues,
                        })}
                        disabled={!selectedProduct || gsmOptionsLoading}
                      >
                        <option value="">
                          {gsmOptionsLoading ? "Loading GSM..." : "Select GSM"}
                        </option>

                        {gsmOptions.map((option, index) => (
                          <option
                            key={option.value || index}
                            value={option.value}
                          >
                            {option.label}
                          </option>
                        ))}
                      </select>

                      {errors.gsm && (
                        <small className={classes["weight-field-error"]}>
                          {errors.gsm.message}
                        </small>
                      )}
                    </div>
                  )}

                  {/* SPEED */}

                  <div className={classes["weight-field"]}>
                    <label>Speed</label>

                    <input
                      type="text"
                      placeholder="Enter speed"
                      {...register("speed")}
                    />
                  </div>

                  {/* THEORETICAL DRAW */}

                  <div className={classes["weight-field"]}>
                    <label>Theoretical Draw</label>

                    <input
                      type="text"
                      placeholder="Enter theoretical draw"
                      {...register("theoreticalDraw")}
                    />
                  </div>

                  {/* LENGTH FROM */}

                  <div className={classes["weight-field"]}>
                    <label>
                      Length From <span>*</span>
                    </label>

                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Automatically assigned"
                      readOnly={!isEditMode}
                      title={
                        isEditMode
                          ? "Editable in Edit mode"
                          : "Automatically taken from previous weight entry"
                      }
                      style={{
                        background: isEditMode ? "#ffffff" : "#f1f5f9",
                        cursor: isEditMode ? "text" : "not-allowed",
                      }}
                      {...register("lengthFrom", {
                        required: "Length From is required",
                        min: {
                          value: 0,
                          message: "Length cannot be negative",
                        },
                        onChange: calculateWeightValues,
                      })}
                    />

                    <small>
                      {isEditMode
                        ? "Must match the previous entry's Length To"
                        : "Automatically assigned from the previous entry"}
                    </small>

                    {errors.lengthFrom && (
                      <small className={classes["weight-field-error"]}>
                        {errors.lengthFrom.message}
                      </small>
                    )}
                  </div>

                  {/* LENGTH TO */}

                  {/* LENGTH TO */}

                  <div className={classes["weight-field"]}>
                    <label>
                      Length To <span>*</span>
                    </label>

                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter end length"
                      {...register("lengthTo", {
                        required: "Length To is required",
                        min: {
                          value: 0,
                          message: "Length cannot be negative",
                        },
                        validate: (value) => {
                          const from = Number(getValues("lengthFrom"));
                          const to = Number(value);

                          return (
                            to >= from ||
                            "Length To cannot be less than Length From"
                          );
                        },
                        onChange: calculateWeightValues,
                      })}
                    />

                    <small>
                      {isEditMode
                        ? "Edit the ending length"
                        : "Enter the ending length for this new entry"}
                    </small>

                    {errors.lengthTo && (
                      <small className={classes["weight-field-error"]}>
                        {errors.lengthTo.message}
                      </small>
                    )}
                  </div>
                </div>
              </div>

              {/* CALCULATED DETAILS */}

              <div className={classes["weight-section"]}>
                <div className={classes["weight-section-heading"]}></div>

                <div className={classes["weight-calculation-grid"]}>
                  {/* ITEM LENGTH */}

                  <div className={classes["weight-calculation-card"]}>
                    <div className={classes["weight-calculation-label"]}>
                      Item Length
                    </div>

                    <div className={classes["weight-calculation-value"]}>
                      <input
                        type="number"
                        step="0.01"
                        readOnly
                        placeholder="0.00"
                        {...register("itemLenght")}
                      />

                      <span>CM</span>
                    </div>

                    <small>Length To - Length From</small>
                  </div>

                  {/* PARENT WIDTH */}

                  <div className={classes["weight-calculation-card"]}>
                    <div className={classes["weight-calculation-label"]}>
                      Deckle Width
                    </div>

                    <div className={classes["weight-calculation-value"]}>
                      <input
                        type="number"
                        step="0.01"
                        readOnly
                        {...register("deckleWidth")}
                      />

                      <span>CM</span>
                    </div>

                    <small>From Jumbo Roll</small>
                  </div>

                  {/* WEIGHT */}

                  <div
                    className={`${classes["weight-calculation-card"]} ${classes["weight-calculation-highlight"]}`}
                  >
                    <div className={classes["weight-calculation-label"]}>
                      {isMix ? "Mix Weight" : "Calculated Weight"}
                    </div>

                    <div className={classes["weight-calculation-value"]}>
                      <input
                        type="number"
                        step="0.001"
                        min="0.001"
                        placeholder="0.000"
                        readOnly={!isMix}
                        {...register("calWeight", {
                          required: "Weight is required",
                          min: {
                            value: 0.001,
                            message: "Weight must be greater than zero",
                          },
                        })}
                      />

                      <span>MT</span>
                    </div>

                    <small>
                      {isMix
                        ? "Enter Mix weight manually"
                        : "Automatically calculated using Length × Width × GSM"}
                    </small>

                    {errors.calWeight && (
                      <small className={classes["weight-field-error"]}>
                        {errors.calWeight.message}
                      </small>
                    )}
                  </div>
                </div>
              </div>

              {/* FORM FOOTER */}

              <div className={classes["weight-entry-footer"]}>
                <div className={classes["weight-entry-note"]}>
                  <FiInfo size={16} />

                  <span>
                    {isMix
                      ? "For Mix, enter the weight manually. Length is calculated automatically."
                      : "Prime weight is calculated using Length × Width × GSM."}
                  </span>
                </div>

                <div className={classes["weight-entry-actions"]}>
                  {selectedWeightId && (
                    <button
                      type="button"
                      className={classes["weight-reset-btn"]}
                      onClick={() => resetAddForm(currentJumbo, weightList)}
                    >
                      Cancel Edit
                    </button>
                  )}

                  <button
                    type="submit"
                    disabled={saving || isSubmitting || gsmOptionsLoading}
                    className={classes["weight-submit-btn"]}
                  >
                    {selectedWeightId ? (
                      <FaEdit size={14} />
                    ) : (
                      <FiPlus size={15} />
                    )}

                    {saving || isSubmitting
                      ? "Saving..."
                      : selectedWeightId
                        ? "Update Entry"
                        : "Add Weight Entry"}
                  </button>
                </div>
              </div>
            </form>
          )}
          {/* SAVED WEIGHT ENTRIES */}

          <div className={classes["weight-table-section"]}>
            {!readOnly && (
              <div className={classes["weight-table-heading"]}>
                <div>
                  <h4>Saved Weight Entries</h4>

                  <p>
                    {weightList.length}{" "}
                    {weightList.length === 1 ? "entry" : "entries"} added to
                    this roll
                  </p>
                </div>
              </div>
            )}
            {weightLoading ? (
              <div className={classes["popup-loading"]}>
                <FiLoader size={16} className={classes["spin-icon"]} />
                Fetching weight details...
              </div>
            ) : (
              <DataTable
                columns={visibleWeightColumns}
                data={weightList}
                rowKey={(entry) => entry.rollWghtId}
                emptyMessage="No weight details added yet. Add one above."
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RollWeightPopup;
