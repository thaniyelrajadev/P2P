import React, { useState, useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import { useFetch } from "use-http";
import NewTable from "../../../Components/NewTable/NewTable";
import api from "../../../Api";
import { generateToken } from "../../../Components/GenerateToken";
import Spinner from "../../../Components/loader/Spinner";
import { alertActions } from "../../../store/alert-slice";
import {
  Paper,
  //   Badge,
  //   Button,
  //   Dialog,
  //   DialogTitle,
  //   DialogContent,
  //   DialogActions,
} from "@mui/material";
import ConfirmDialog from "../../../Components/ConfirmDialog";
import { useSelector } from "react-redux";
import LoadManageMaColumns from "./LoadManageMaColumns";

// const PLANT_ID = 1;

const ManageMa = () => {
  const dispatch = useDispatch();
  const selectedUnit = useSelector((state) => state.unitProps.selectedUnit);
  const plantId = selectedUnit?.unitId;
  const { post, response } = useFetch(api);

  const [waiting, setWaiting] = useState(false);
  const [maList, setMaList] = useState([]);
  const [prodOptions, setProdOptions] = useState([]);
  const [searchFilters, setSearchFilters] = useState({});
  //   const [selectedMaRows, setSelectedMaRows] = useState([]);
  //   const [confirmOpen, setConfirmOpen] = useState(false);

  const [cancelRow, setCancelRow] = useState(null);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [revokeRow, setRevokeRow] = useState(null);
  const [revokeOpen, setRevokeOpen] = useState(false);

  const AlertHandler = useCallback(
    (alertContent, alertType) => {
      dispatch(
        alertActions.showAlertHandler({
          showAlert: true,
          alertMessage: alertContent,
          alertVariant: alertType,
        }),
      );
    },
    [dispatch],
  );

  const fetchMaList = useCallback(
    async (filters = {}) => {
      if (!plantId) return;
      setWaiting(true);
      try {
        // const payload = {
        //   plantId: Number(plantId),
        //   random: generateToken(),
        //   ...filters,
        // };
        const res = await post("/machineOrder/listManageMa", {
          plantId: Number(plantId),
          random: generateToken(),
          ...filters,
        });
        setMaList(Array.isArray(res) ? res : []);
      } catch (err) {
        console.error("Failed to fetch MA list:", err);
        setMaList([]);
        AlertHandler("Failed to load MA data.", "danger");
      } finally {
        setWaiting(false);
      }
    },
    [plantId, post, AlertHandler],
  );

  useEffect(() => {
    fetchMaList();
  }, [fetchMaList]);

  useEffect(() => {
    const fetchOptions = async () => {
      if (!plantId) return;
      try {
        const productRes = await post("/machineOrder/optionsproducts", {
          plantId: String(plantId),
        });
        setProdOptions(
          Array.isArray(productRes)
            ? [{ value: "", label: "All" }, ...productRes]
            : [{ value: "", label: "All" }],
        );
      } catch (err) {
        console.error("Failed to load product options:", err);
      }
    };
    fetchOptions();
  }, [plantId, post]);

  const onSearchSubmit = async (values) => {
    const clean = {
      ...values,
      maStatusId: values.maStatusId ? Number(values.maStatusId) : null,
    };
    setSearchFilters(clean);
    await fetchMaList(clean);
  };

  //   const handleToggleMa = (row) =>
  //     setSelectedMaRows((prev) =>
  //       prev.some((m) => m.manufacturingAdviceNo === row.manufacturingAdviceNo)
  //         ? prev.filter(
  //             (m) => m.manufacturingAdviceNo !== row.manufacturingAdviceNo,
  //           )
  //         : [...prev, row],
  //     );

  //   const handleSelectAll = () => {
  //     const sel = maList.filter((m) => Number(m.maStatusId) === 52);
  //     setSelectedMaRows((prev) => (prev.length === sel.length ? [] : sel));
  //   };

  const handleCancelMa = async (remark) => {
    const maNo = cancelRow?.manufacturingAdviceNo;
    const maStatusId = Number(cancelRow?.maStatusId);
    setCancelOpen(false);
    if (!maNo || !maStatusId) return;
    setWaiting(true);
    try {
      const res = await post("/machineOrder/cancelMa", {
        maNos: [maNo],
        maStatusId,
        closeRemark: remark,
        plantId: Number(plantId),
      });
      if (!response.ok) {
        AlertHandler(
          typeof res === "string" && res ? res : "Failed to cancel MA.",
          "danger",
        );
        return;
      }
      AlertHandler(
        typeof res === "string" && res ? res : "MA cancelled successfully.",
        "success",
      );
      await fetchMaList(searchFilters);
    } catch (err) {
      AlertHandler("Failed to cancel MA.", "danger");
    } finally {
      setWaiting(false);
    }
  };

  const handleRevokeMa = async () => {
    const maNo = revokeRow?.manufacturingAdviceNo;
    setRevokeOpen(false);
    if (!maNo) return;
    setWaiting(true);
    try {
      const res = await post("/machineOrder/revokeMa", {
        maNos: [maNo],
        plantId: Number(plantId),
      });
      if (!response.ok) {
        AlertHandler(
          typeof res === "string" && res ? res : "Failed to revoke MA.",
          "danger",
        );
        return;
      }
      AlertHandler("MA revoked successfully.", "success");
      await fetchMaList(searchFilters);
    } catch (err) {
      AlertHandler("Failed to revoke MA.", "danger");
    } finally {
      setWaiting(false);
    }
  };

  const validateSearch = (values) => {
    const errors = {};
    if (values.fromDate && values.toDate && values.fromDate > values.toDate) {
      errors.toDate = "To Date should be greater than From Date";
    }
    return errors;
  };

  const template = {
    fields: [
      {
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: { format: "dd/mm/yy" },
      },
      {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: { format: "dd/mm/yy" },
      },
      {
        title: "Product",
        type: "select",
        name: "product",
        contains: "select",
        options: prodOptions,
      },
      {
        title: "GSM",
        type: "text",
        name: "gsm",
        contains: "text",
      },
      {
        title: "Status",
        type: "select",
        name: "maStatusId",
        contains: "select",
        options: [
          { value: "", label: "All" },
          { value: "51", label: "Planned" },
          { value: "117", label: "Closed" },
        ],
      },
    ],
  };

  return (
    <div style={{ padding: "20px", width: "100%", boxSizing: "border-box" }}>
      {waiting && <Spinner />}

      <Paper elevation={0} style={{ padding: "16px", borderRadius: "8px" }}>
        <div style={{ width: "100%", overflowX: "auto" }}>
          {/* {selectedMaRows.length > 0 && (
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginBottom: 8,
              }}
            >
              <Button
                variant="contained"
                color="error"
                size="small"
                startIcon={
                  <Badge badgeContent={selectedMaRows.length} color="warning">
                    <Cancel fontSize="small" />
                  </Badge>
                }
                onClick={() => setConfirmOpen(true)}
                style={{ textTransform: "none", fontWeight: 600 }}
              >
                Cancel MA
              </Button>
            </div>
          )} */}
          <NewTable
            title="Manage MA"
            customTitle={true}
            cols={LoadManageMaColumns(
              (row) => {
                setCancelRow(row);
                setCancelOpen(true);
              },
              (row) => {
                setRevokeRow(row);
                setRevokeOpen(true);
              },
            )}
            // cols={LoadManageMaColumns((row) => setCancelRow(row))}
            // cols={loadManageMaColumns(
            //   selectedMaRows,
            //   handleToggleMa,
            //      handleSelectAll,
            //      maList,
            // )}
            data={maList}
            striped
            rows={15}
            showPlusCircle={false}
            template={template}
            validate={validateSearch}
            onSubmit={onSearchSubmit}
            buttonName="Search"
            showExcelIcon={false}
          />

          {/* {selectedMaRows.length > 0 && (
            <div
              style={{
                position: "sticky",
                bottom: 0,
                display: "flex",
                justifyContent: "flex-end",
                padding: "10px 16px",
                background: "#fff",
                borderTop: "1px solid #dedede",
                zIndex: 5,
              }}
            >
              <Button
                variant="contained"
                color="error"
                size="small"
                onClick={() => setConfirmOpen(true)}
                startIcon={
                  <Badge badgeContent={selectedMaRows.length} color="warning">
                    <Cancel fontSize="small" />
                  </Badge>
                }
                style={{ textTransform: "none", fontWeight: 600 }}
              >
                <Cancel />
              </Button>
            </div>
          )} */}

          <ConfirmDialog
            open={cancelOpen}
            severity="critical"
            title="Cancel MA"
            message={`Cancel MA ${cancelRow?.manufacturingAdviceNo}? You can revoke it later from the Closed list.`}
            confirmText="Yes, Cancel"
            remark
            onConfirm={handleCancelMa}
            onClose={() => setCancelOpen(false)}
          />

          <ConfirmDialog
            open={revokeOpen}
            severity="moderate"
            title="Revoke MA"
            message={`Revoke MA ${revokeRow?.manufacturingAdviceNo}? It will move back to Planned.`}
            confirmText="Yes, Revoke"
            onConfirm={handleRevokeMa}
            onClose={() => setRevokeOpen(false)}
          />
        </div>
      </Paper>
    </div>
  );
};

export default ManageMa;
