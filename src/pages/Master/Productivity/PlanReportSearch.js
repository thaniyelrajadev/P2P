
import React, { useEffect, useState } from "react";
import styles from "./ChildProductionAssigning.module.css";
import api from "../../../Api";
import { useFetch } from "use-http";
import NewTable from "../../../Components/NewTable/NewTable";
import { useSelector, useDispatch } from "react-redux";
import { generateToken } from "../../../Components/GenerateToken";
import Spinner from "../../../Components/loader/Spinner";
import loadMapReportTable from "./Table/loadMapReportTable";
import { saveAs } from "file-saver";
import { alertActions } from "../../../store/alert-slice";
import { Button, TextField } from "@mui/material";

const PlanReportSearch = () => {
    const activityTittle = useSelector(
        (state) => state.sideBar.activityTittle
    );

    const dispatch = useDispatch();

    const [sortedMAs, setSortedMAs] = useState([]);
    const [defaultValues, setDefaultValues] = useState(null);
    const [prodOptions, setProdOptions] = useState([]);
    const [statusOptions, setStatusOptions] = useState([]);
    const [selectedRows, setSelectedRows] = useState([]);
    const [productionDate, setProductionDate] = useState("");
    const [waiting, setWaiting] = useState(false);

    const {
        post,
        response
    } = useFetch({ data: [] });

    const [showAlert] = useSelector((state) => [
        state.alertProps.showAlert
    ]);

    const AlertHandler = (alertContent, alertType) => {
        dispatch(
            alertActions.showAlertHandler({
                showAlert: true,
                alertMessage: alertContent,
                alertVariant: alertType
            })
        );
    };

    // Unique key for each grouped report row.
    // The original production date is part of the key because it is
    // required to identify the database records that must be updated.
    const getRowKey = (row) =>
        JSON.stringify([
            row.plantId,
            row.productionDate,
            row.product,
            row.gsm
        ]);

    // Select or deselect one grouped report row.
    const handleToggleSelect = (row) => {
        const rowKey = getRowKey(row);

        setSelectedRows((previousRows) => {
            const alreadySelected = previousRows.some(
                (selectedRow) => getRowKey(selectedRow) === rowKey
            );

            if (alreadySelected) {
                return previousRows.filter(
                    (selectedRow) => getRowKey(selectedRow) !== rowKey
                );
            }

            return [...previousRows, row];
        });
    };

    // Fetch grouped production report.
    const fetchAllProdList = async () => {
        setWaiting(true);

        try {
            const payload = {
                plantId: "1",
                random: generateToken()
            };

            const res = await post(
                api + "/machineOrder/listAllReportGrouped",
                payload
            );

            if (Array.isArray(res)) {
                setSortedMAs(res);
            } else {
                setSortedMAs([]);
            }

            setSelectedRows([]);
        } catch (err) {
            console.error("Error fetching production report:", err);
            setSortedMAs([]);
            setSelectedRows([]);
            AlertHandler("Failed to load production report.", "danger");
        } finally {
            setWaiting(false);
        }
    };

    // Fetch report and product filter options on initial load.
    useEffect(() => {
        const initialize = async () => {
            setWaiting(true);

            try {

              const res = await post(
                api + "/statusMaster/loadOptionsActive",
                {
                    statusType: "MachineOrderMySQL",
                    statusSubTypeList: ["orderOpt"],
                    random: generateToken()
                }
            );
            
            console.log("res status ==>", res);
            
            if (Array.isArray(res)) {
                setStatusOptions([...res,{value: "", label : "ALL"}]);
            } else {
                setStatusOptions([]);
            }
                const reportPayload = {
                    plantId: "1",
                    maStatusId: "51",
                    random: generateToken()
                };

                const report = await post(
                    api + "/machineOrder/listAllReportGrouped",
                    reportPayload
                );

                setSortedMAs(
                    Array.isArray(report) ? report : []
                );

                const productOptions = await post(
                    api + "/machineOrder/optionsproducts",
                    { plantId: "1" }
                );

                if (Array.isArray(productOptions)) {
                    setProdOptions([
                        { value: "", label: "All" },
                        ...productOptions
                    ]);
                } else {
                    setProdOptions([
                        { value: "", label: "All" }
                    ]);
                }


                
            } catch (err) {
                console.error("Error initializing production report:", err);
                setSortedMAs([]);
                setProdOptions([
                    { value: "", label: "All" }
                ]);
            } finally {
                setWaiting(false);
            }
        };

        initialize();
    }, []);

    const template = {
      fields: [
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
              title: "Product",
              type: "select",
              name: "product",
              contains: "select",
              options: prodOptions
          },
          {
              title: "GSM",
              type: "text",
              name: "gsm",
              contains: "text",
          },{
            title: "Status",
            type: "select",
            name: "maStatusId",
            contains: "select",
            options: statusOptions
        },
      ],
  };



    // Search report using the selected filters.
    const searchDetails = async (values) => {
        setWaiting(true);

        try {
          const payload = {
            ...values,
            plantId: 1,
            maStatusId:
                values.maStatusId === "" ||
                values.maStatusId === null ||
                values.maStatusId === undefined
                    ? null
                    : Number(values.maStatusId),
            random: generateToken()
        };
        console.log("payload ====>", payload)

            if (values.clicked === "excel") {
                const returnObject = await post(
                    api + "/machineOrder/createPlanGroupReportExcel",
                    payload
                );

                if (response.ok && returnObject) {
                    const blob = await response.blob();

                    const now = new Date();
                    const pad = (value) =>
                        String(value).padStart(2, "0");

                    const fileName =
                        "Report_" +
                        pad(now.getDate()) +
                        "-" +
                        pad(now.getMonth() + 1) +
                        "-" +
                        now.getFullYear() +
                        "_" +
                        pad(now.getHours()) +
                        "-" +
                        pad(now.getMinutes()) +
                        "-" +
                        pad(now.getSeconds()) +
                        ".xlsx";

                    saveAs(blob, fileName);
                } else {
                    AlertHandler("Failed to export report.", "danger");
                }

                return;
            }

            const res = await post(
                api + "/machineOrder/listAllReportGrouped",
                payload
            );

            if (Array.isArray(res)) {
                setSortedMAs(res);
            } else {
                setSortedMAs([]);
            }

            // Clear selections when the report data changes.
            setSelectedRows([]);
        } catch (err) {
            console.error("Error searching production report:", err);
            AlertHandler("Failed to fetch production report.", "danger");
        } finally {
            setWaiting(false);
        }
    };

    const onSubmit = async (values) => {
        setDefaultValues(values);
        await searchDetails(values);
    };

    const validate = (values) => {
        const errors = {};

        if (
            values.fromDate &&
            values.toDate &&
            values.fromDate > values.toDate
        ) {
            errors.toDate =
                "To Date should be greater than From Date";
        }

        return errors;
    };

    // Export report to Excel.
    const exportExcel = () => {
        const isAnyFieldFilled = defaultValues
            ? Object.values(defaultValues).some(
                (value) =>
                    value !== undefined &&
                    value !== null &&
                    value !== "" &&
                    value !== "0" &&
                    value !== "Select"
            )
            : false;

        if (!isAnyFieldFilled) {
            AlertHandler(
                "Please fill at least one filter field before exporting Excel.",
                "danger"
            );
            return;
        }

        searchDetails({
            ...defaultValues,
            clicked: "excel"
        });
    };

    // Update production date for all database records matching
    // the selected grouped rows.
    const handleUpdatePlan = async () => {
        if (selectedRows.length === 0) {
            AlertHandler(
                "Please select at least one report row.",
                "danger"
            );
            return;
        }

        if (!productionDate) {
            AlertHandler(
                "Please select the new production date.",
                "danger"
            );
            return;
        }

        const selectedGroups = selectedRows.map((row) => ({
            plantId: row.plantId,
            productionDate: row.productionDate,
            product: row.product,
            gsm: row.gsm
        }));

        setWaiting(true);

        try {
            const payload = {
                productionDate: productionDate,
                selectedGroups: selectedGroups
            };

            const result = await post(
                api + "/machineOrder/updateProductionDate",
                payload
            );

            if (!response.ok) {
                const errorMessage =
                    typeof result === "string"
                        ? result
                        : "Failed to update production date.";

                AlertHandler(errorMessage, "danger");
                return;
            }

            AlertHandler(
                "Production date updated successfully.",
                "success"
            );

            setSelectedRows([]);
            setProductionDate("");

            // Reload using the current report filters.
            await searchDetails(defaultValues || {});
        } catch (err) {
            console.error("Error updating production date:", err);
            AlertHandler(
                "Failed to update production date.",
                "danger"
            );
        } finally {
            setWaiting(false);
        }
    };

    // Select all currently displayed report rows.
    const handleSelectAll = () => {
        setSelectedRows((previousRows) => {
            const allSelected = sortedMAs.length > 0 &&
                sortedMAs.every((row) =>
                    previousRows.some(
                        (selectedRow) =>
                            getRowKey(selectedRow) === getRowKey(row)
                    )
                );

            if (allSelected) {
                return previousRows.filter(
                    (selectedRow) =>
                        !sortedMAs.some(
                            (row) =>
                                getRowKey(row) === getRowKey(selectedRow)
                        )
                );
            }

            const selectedMap = {};

            previousRows.forEach((row) => {
                selectedMap[getRowKey(row)] = row;
            });

            sortedMAs.forEach((row) => {
                selectedMap[getRowKey(row)] = row;
            });

            return Object.values(selectedMap);
        });
    };

    return (
        <div className={styles.container}>
            {waiting && <Spinner />}

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                    marginBottom: "16px"
                }}
            >
                <TextField
                    label="New Production Date"
                    type="date"
                    size="small"
                    value={productionDate}
                    onChange={(event) =>
                        setProductionDate(event.target.value)
                    }
                    InputLabelProps={{
                        shrink: true
                    }}
                />

                <Button
                    variant="contained"
                    onClick={handleUpdatePlan}
                    disabled={
                        waiting ||
                        selectedRows.length === 0 ||
                        !productionDate
                    }
                >
                    Update Plan ({selectedRows.length})
                </Button>

                <Button
                    variant="outlined"
                    onClick={() => setSelectedRows([])}
                    disabled={
                        waiting || selectedRows.length === 0
                    }
                >
                    Clear Selection
                </Button>

                <Button
                    variant="outlined"
                    onClick={handleSelectAll}
                    disabled={waiting || sortedMAs.length === 0}
                >
                    {sortedMAs.length > 0 &&
                    sortedMAs.every((row) =>
                        selectedRows.some(
                            (selectedRow) =>
                                getRowKey(selectedRow) === getRowKey(row)
                        )
                    )
                        ? "Deselect All"
                        : "Select All"}
                </Button>
            </div>

            <NewTable
                cols={loadMapReportTable(
                    selectedRows,
                    handleToggleSelect
                )}
                data={sortedMAs}
                striped
                rows={25}
                title={activityTittle}
                showPlusCircle={false}
                template={template}
                validate={validate}
                onSubmit={onSubmit}
                buttonName="Search"
                showExcelIcon={true}
                handleExcelIcon={exportExcel}
            />
        </div>
    );
};

export default PlanReportSearch;
