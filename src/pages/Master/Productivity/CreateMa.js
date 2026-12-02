import React, { useState, useEffect, useCallback } from "react";
import {
  Typography,
  Button,
  TextField,
  Paper,
  CircularProgress,
  Badge,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import NewTable from "../../../Components/NewTable/NewTable";
import api from "../../../Api";
import { useFetch } from "use-http";
import { generateToken } from "../../../Components/GenerateToken";
import Spinner from "../../../Components/loader/Spinner";
import { alertActions } from "../../../store/alert-slice";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import CreateMaPopup from "./PopUp/CreateMaPopup";
import loadManualMaColumns from "./loadManualMaColumns";

const PLANT_ID = 1;

const CreateMa = () => {
  const dispatch = useDispatch();
  const selectedUnit = useSelector((state) => state.unitProps.selectedUnit);
  const plantId = selectedUnit?.unitId || PLANT_ID;
  const { post, response } = useFetch(api);

  const [waiting, setWaiting] = useState(false);
  const [maDataList, setMaDataList] = useState([]);
  const [selectedMaRows, setSelectedMaRows] = useState([]);
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [panelKey, setPanelKey] = useState(0);
  const [searchFilters, setSearchFilters] = useState({
    fromDate: "",
    toDate: "",
  });

  const handleSaveManualMa = async (savedData) => {
    try {
      const res = await post("/machineOrder/createManualMa", {
        plantId: Number(plantId),
        random: generateToken(),
        ...savedData,
      });

      if (response.ok) {
        // AlertHandler("Manual MA created successfully!", "success");
        AlertHandler(
          typeof res === "string" && res
            ? res
            : "Manual MA created successfully!",
          "success",
        );
        setShowAddPanel(false);
        fetchOldMaData(searchFilters);
      } else {
        // AlertHandler("Failed to create Manual MA.", "danger");
        AlertHandler(
          typeof res === "string" && res ? res : "Failed to create Manual MA.",
          "danger",
        );
      }
    } catch (err) {
      console.error("Error creating manual MA:", err);
      AlertHandler("Error during MA creation.", "danger");
    }
  };

  const handleSaveMix = async (d) => {
    try {
      const res = await post("/jumboMixMa/save", {
        plantId: Number(plantId),
        ...d,
      });
      if (response.ok) {
        AlertHandler(
          `Mix MA ${res?.manufacturingAdviceNo ?? ""} created successfully!`,
          "success",
        );
        setShowAddPanel(false);
      } else {
        AlertHandler("Failed to create Mix MA.", "danger");
      }
    } catch (err) {
      AlertHandler("Error during Mix MA creation.", "danger");
    }
  };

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

  const handleShowAddMaModal = () => {
    setPanelKey((k) => k + 1);
    setShowAddPanel(true);
  };

  const handleCloseAddPanel = () => {
    setShowAddPanel(false);
  };

  const fetchOldMaData = async (filters = {}) => {
    setWaiting(true);
    try {
      const payload = {
        plantId: Number(plantId),
        random: generateToken(),
        ...filters,
      };
      const res = await post("/machineOrder/listAllInitMa", payload);
      // setMaDataList(Array.isArray(res) ? res : []);
      const rows = Array.isArray(res) ? res : [];
      setMaDataList(
        rows.filter(
          (r) =>
            r.manualMaType === true ||
            r.manualMaType === 1 ||
            r.manualMaType === "true",
        ),
      );
    } catch (err) {
      console.error("Failed to fetch old MA data:", err);
      setMaDataList([]);
      AlertHandler("Failed to load MA data.", "danger");
    } finally {
      setWaiting(false);
    }
  };

  useEffect(() => {
    fetchOldMaData();
  }, [plantId]);

  const handleToggleMaSelect = (row) => {
    setSelectedMaRows((prev) => {
      const exists = prev.some(
        (m) => m.manufacturingAdviceNo === row.manufacturingAdviceNo,
      );
      if (exists) {
        return prev.filter(
          (m) => m.manufacturingAdviceNo !== row.manufacturingAdviceNo,
        );
      }
      return [...prev, row];
    });
  };

  const handleSelectAllMAs = () => {
    if (maDataList.length === 0) return;

    setSelectedMaRows((prev) => {
      const allSelected = maDataList.every((row) =>
        prev.some((m) => m.manufacturingAdviceNo === row.manufacturingAdviceNo),
      );
      return allSelected ? [] : [...maDataList];
    });
  };

  const onSearchSubmit = async (values) => {
    setSearchFilters(values);
    await fetchOldMaData(values);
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
    ],
  };

  return (
    <div style={{ padding: "20px", width: "100%", boxSizing: "border-box" }}>
      {waiting && <Spinner />}

      <div style={{ display: showAddPanel ? "none" : "block" }}>
        <Paper elevation={0} style={{ padding: "16px", borderRadius: "8px" }}>
          {/* <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
              borderBottom: "1px solid #e2e8f0",
              paddingBottom: "12px",
            }}
          >
            <Typography
              variant="h6"
              style={{ fontWeight: 700, color: "#0f172a" }}
            >
              Manual MA Creation (Using Old MA Data)
            </Typography>

            <div style={{ display: "flex", gap: "8px" }}>
              <Button
                variant="contained"
                size="small"
                disabled={selectedMaRows.length === 0}
                startIcon={
                  <Badge
                    badgeContent={selectedMaRows.length}
                    color="error"
                    invisible={selectedMaRows.length === 0}
                  >
                    <EventAvailableIcon fontSize="small" />
                  </Badge>
                }
                style={{ textTransform: "none", fontWeight: 600 }}
              >
                Create MA
              </Button>

              <Button
                variant="outlined"
                size="small"
                onClick={handleSelectAllMAs}
                disabled={maDataList.length === 0}
                startIcon={
                  maDataList.length > 0 &&
                  maDataList.every((row) =>
                    selectedMaRows.some(
                      (m) =>
                        m.manufacturingAdviceNo === row.manufacturingAdviceNo,
                    ),
                  ) ? (
                    <CheckBoxIcon fontSize="small" />
                  ) : (
                    <CheckBoxOutlineBlankIcon fontSize="small" />
                  )
                }
                style={{ textTransform: "none", borderColor: "#e2e8f0" }}
              >
                {maDataList.length > 0 &&
                maDataList.every((row) =>
                  selectedMaRows.some(
                    (m) =>
                      m.manufacturingAdviceNo === row.manufacturingAdviceNo,
                  ),
                )
                  ? "Deselect"
                  : "Select All"}
              </Button>

              <Button
                variant="outlined"
                size="small"
                onClick={() => setSelectedMaRows([])}
                disabled={selectedMaRows.length === 0}
                startIcon={<ClearAllIcon fontSize="small" />}
                style={{
                  textTransform: "none",
                  borderColor: "#e2e8f0",
                  color: selectedMaRows.length > 0 ? "#ef4444" : "#94a3b8",
                }}
              >
                Clear
              </Button>
            </div>
          </div> */}

          {/* NewTable Implementation */}
          <div style={{ width: "100%", overflowX: "auto" }}>
            <NewTable
              title="Create User MA"
              cols={loadManualMaColumns(
                selectedMaRows,
                handleToggleMaSelect,
                handleSelectAllMAs,
                maDataList,
                true,
              )}
              showPlusCircle={true}
              handleAddClick={handleShowAddMaModal}
              data={maDataList}
              striped
              rows={15}
              template={template}
              validate={validateSearch}
              onSubmit={onSearchSubmit}
              buttonName="Search"
              showExcelIcon={false}
            />
          </div>
        </Paper>
      </div>

      {showAddPanel && (
        <CreateMaPopup
          key={panelKey}
          plantId={plantId}
          saveMix={handleSaveMix}
          onCancel={handleCloseAddPanel}
          saveDetails={handleSaveManualMa}
        />
      )}
    </div>
  );
};

export default CreateMa;
