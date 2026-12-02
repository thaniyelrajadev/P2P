import React, { useMemo, useState } from "react";
import {
  Card,
  Checkbox,
  Typography,
  Button,
  IconButton,
  TextField,
  MenuItem,
  Paper,
  ClickAwayListener
} from "@mui/material";
import { FaFilter } from "react-icons/fa";
import VisibilityIcon from "@mui/icons-material/Visibility";

import dummyData from "./dummyData";
import {
  groupByMA,
  groupBySet,
  getMAHeader
} from "./helpers";
import styles from "./ChildProductionAssigning.module.css";

import ViewProductionPreview from "./ViewProductionPreview";
import ChildProductionPreview from "./ChildProductionPreview";

const ScheduleProduction = () => {
  /**
   * ----------------------------------
   * Navigation & View Filter States
   * ----------------------------------
   */
  const [previewRows, setPreviewRows] = useState([]);
  const [previewHeader, setPreviewHeader] = useState(null);
  const [showViewPreview, setShowViewPreview] = useState(false);
  const [showProductionPreview, setShowProductionPreview] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  // Production Plan Date State
  const [productionDate, setProductionDate] = useState("");

  const [filter, setFilter] = useState({ ccDate: "", productGroup: "", maNo: "" });
  const [searchFilter, setSearchFilter] = useState({ ccDate: "", productGroup: "", maNo: "" });

  /**
   * ----------------------------------
   * Selection Engine State
   * Maps maNo to granular structural data
   * ----------------------------------
   */
  const [selectedData, setSelectedData] = useState({});

  const groupedMA = useMemo(() => groupByMA(dummyData), []);

  const sortedMAs = useMemo(() => {
    return Object.entries(groupedMA).sort(
      ([, rowsA], [, rowsB]) =>
        new Date(getMAHeader(rowsA).oldestCCDate) - new Date(getMAHeader(rowsB).oldestCCDate)
    );
  }, [groupedMA]);

  const productGroups = useMemo(() => {
    return [...new Set(Object.values(groupedMA).map(rows => getMAHeader(rows).productGroup))];
  }, [groupedMA]);

  /**
   * Internal helper to compute live matching child reels for an entry row
   */
  const calculateChildReelsCount = (maRows, targetSets, selectAll) => {
    if (selectAll) return maRows.length;
    
    const groupedSets = groupBySet(maRows);
    let count = 0;
    targetSets.forEach(setNo => {
      if (groupedSets[setNo]) {
        count += groupedSets[setNo].length;
      }
    });
    return count;
  };

  /**
   * ----------------------------------
   * Action / Input Handlers
   * ----------------------------------
   */

  // Toggles the row inclusion status
  const handleMASelection = (maNo, maRows) => {
    setSelectedData(prev => {
      const updated = { ...prev };
  
      if (updated[maNo]) {
        delete updated[maNo];
      } else {
        const totalSets = Object.keys(groupBySet(maRows)).length;
  
        updated[maNo] = {
          selectedQty: totalSets,
          resolvedSets: Array.from(
            { length: totalSets },
            (_, i) => i + 1
          ),
          childReelsCount: maRows.length,
          error: ""
        };
      }
  
      return updated;
    });
  };

  const handleSetQtyChange = (maNo, maRows, value, totalSets) => {
    const qty = parseInt(value, 10);
  
    if (value === "") {
      setSelectedData(prev => ({
        ...prev,
        [maNo]: {
          ...prev[maNo],
          selectedQty: "",
          resolvedSets: [],
          childReelsCount: 0,
          error: ""
        }
      }));
      return;
    }
  
    if (isNaN(qty) || qty < 1 || qty > totalSets) {
      setSelectedData(prev => ({
        ...prev,
        [maNo]: {
          ...prev[maNo],
          selectedQty: value,
          error: `Allowed quantity is between 1 and ${totalSets} only.`,
          resolvedSets: [],
          childReelsCount: 0
        }
      }));
      return;
    }
  
    const selectedSets = Array.from(
      { length: qty },
      (_, index) => index + 1
    );
  
    const childReelsCount = calculateChildReelsCount(
      maRows,
      selectedSets,
      qty === totalSets
    );
  
    setSelectedData(prev => ({
      ...prev,
      [maNo]: {
        ...prev[maNo],
        selectedQty: qty,
        resolvedSets: selectedSets,
        childReelsCount,
        error: ""
      }
    }));
  };

  /**
   * ----------------------------------
   * Dynamic Metrics Aggregator
   * ----------------------------------
   */
  const summaryMetrics = useMemo(() => {
    let selectedMAsCount = 0;
    let selectedSetsCount = 0;
    let selectedChildReelsCount = 0;
    let selectedTotalWeight = 0;

    Object.entries(selectedData).forEach(([maNo, config]) => {
      const maRows = groupedMA[maNo];
      if (!maRows) return;
      
      const header = getMAHeader(maRows);
      selectedMAsCount += 1;
      selectedSetsCount += config.resolvedSets.length;
      selectedChildReelsCount += config.childReelsCount;

      // Extract raw numeric mass value safely to avoid NaN issues
      const numericWeight = parseFloat(header.totalWeight) || 0;
      const totalSetsAvailable = header.totalSets || 1;

      // Proportional scale calculation if user selects partial set limits
      const allocatedWeight = (numericWeight / totalSetsAvailable) * config.resolvedSets.length;
      selectedTotalWeight += allocatedWeight;
    });

    return {
      selectedMAsCount,
      selectedSetsCount,
      selectedChildReelsCount,
      selectedTotalWeight
    };
  }, [selectedData, groupedMA]);

  const handleSaveAll = () => {
    if (!productionDate) {
      alert("Please select a Production Date before saving your configurations.");
      return;
    }
    if (Object.keys(selectedData).length === 0) {
      alert("Please select at least one row item.");
      return;
    }
    console.log(`Saving configs for production date ${productionDate}: `, selectedData);
    alert(`Production Schedule configurations saved successfully for ${productionDate}!`);
  };

  const handleView = (maRows) => {
    const groupedSets = groupBySet(maRows);
    const firstSetNo = Object.keys(groupedSets)[0];
    setPreviewRows(groupedSets[firstSetNo]);
    setPreviewHeader(getMAHeader(maRows));
    setShowViewPreview(true);
  };

  if (showViewPreview) {
    return <ViewProductionPreview rows={previewRows} header={previewHeader} onBack={() => setShowViewPreview(false)} />;
  }

  if (showProductionPreview) {
    return (
      <ChildProductionPreview
        rows={previewRows}
        onBack={() => setShowProductionPreview(false)}
        onApprove={() => alert("Production Order Finalized")}
      />
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <div className={styles.topLeftHeaderGroup}>
          <Typography className={styles.headerTitle}>Schedule Production</Typography>
          <TextField
            type="date"
            label="Production Date"
            size="small"
            value={productionDate}
            onChange={(e) => setProductionDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            className={styles.productionDatePicker}
            sx={{
              '& .MuiInputBase-input': {
                padding: '8.5px 14px',
              }
            }}
          />
        </div>

        <div className={styles.filterContainer}>
          <IconButton onClick={() => setShowFilter(!showFilter)}>
            <FaFilter style={{ color: "#1976d2" }} />
          </IconButton>
          {showFilter && (
            <ClickAwayListener onClickAway={() => setShowFilter(false)}>
              <Paper className={styles.filterPopup}>
                <TextField
                  type="date"
                  label="CC Date"
                  size="small"
                  value={searchFilter.ccDate}
                  onChange={(e) => setSearchFilter({ ...searchFilter, ccDate: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
                <TextField
                  select
                  label="Product Group"
                  size="small"
                  value={searchFilter.productGroup}
                  onChange={(e) => setSearchFilter({ ...searchFilter, productGroup: e.target.value })}
                  fullWidth
                >
                  <MenuItem value="">All</MenuItem>
                  {productGroups.map(group => <MenuItem key={group} value={group}>{group}</MenuItem>)}
                </TextField>
                <TextField
                  label="MA Number"
                  size="small"
                  value={searchFilter.maNo}
                  onChange={(e) => setSearchFilter({ ...searchFilter, maNo: e.target.value })}
                  fullWidth
                />
                <div className={styles.filterButtonGroup}>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      const empty = { ccDate: "", productGroup: "", maNo: "" };
                      setSearchFilter(empty);
                      setFilter(empty);
                      setShowFilter(false);
                    }}
                    className={styles.clearBtn}
                  >
                    Clear
                  </Button>
                  <Button variant="contained" onClick={() => { setFilter(searchFilter); setShowFilter(false); }} className={styles.searchBtn}>
                    Search
                  </Button>
                </div>
              </Paper>
            </ClickAwayListener>
          )}
        </div>
      </div>

      <div className={styles.maTableWrapper}>
        <table className={styles.maTable}>
          <thead>
            <tr>
              <th>Select</th>
              <th>MA No</th>
              <th>Plan Date</th>
              <th>Product Group</th>
              <th>Product</th>
              <th>GSM</th>
              <th>Available Sets</th>
              <th>Type Custom Sets</th>
              <th>Selected Child Reels</th>
              <th>Total Weight (kg)</th>
              <th>View</th>
            </tr>
          </thead>
          <tbody>
            {sortedMAs.map(([maNo, maRows]) => {
              const header = getMAHeader(maRows);
              const isChecked = !!selectedData[maNo];
              const rowConfig = selectedData[maNo] || {
                selectedQty: "",
                resolvedSets: [],
                childReelsCount: 0,
                error: ""
              };
              return (
                <tr key={maNo}>
                  <td>
                    <Checkbox
                      checked={isChecked}
                      onChange={() => handleMASelection(maNo, maRows)}
                    />
                  </td>
                  <td>{header.maNo}</td>
                  <td>{header.oldestCCDate}</td>
                  <td>{header.productGroup}</td>
                  <td>{header.product}</td>
                  <td>{header.gsm}</td>
                  <td>{header.totalSets}</td>
                  <td>
                    <TextField
                      size="small"
                      disabled={!isChecked}
                      value={rowConfig.selectedQty}
                      onChange={(e) =>
                        handleSetQtyChange(
                          maNo,
                          maRows,
                          e.target.value,
                          header.totalSets
                        )
                      }
                      error={!!rowConfig.error}
                      helperText={rowConfig.error || `Available: ${header.totalSets}`}
                      placeholder="Enter Sets"
                      inputProps={{
                        inputMode: "numeric",
                        pattern: "[0-9]*",
                        style: { textAlign: "center" }
                      }}
                    />
                  </td>
                  <td>{isChecked ? rowConfig.childReelsCount : 0}</td>
                  <td>{header.totalWeight}</td>
                  <td>
                    <IconButton color="primary" onClick={() => handleView(maRows)}>
                      <VisibilityIcon />
                    </IconButton>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer Metrics Panel */}
      <Card className={styles.footer}>
        <div className={styles.summary}>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Selected MA</span>
            <span className={styles.summaryValue}>{summaryMetrics.selectedMAsCount}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Selected Set</span>
            <span className={styles.summaryValue}>{summaryMetrics.selectedSetsCount}</span>
          </div>
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Selected Child Reel</span>
            <span className={styles.summaryValue}>{summaryMetrics.selectedChildReelsCount}</span>
          </div>
          {/* RENDER DYNAMIC SELECTED TOTAL MASS SCALE */}
          <div className={styles.summaryItem}>
            <span className={styles.summaryLabel}>Selected Weight</span>
            <span className={styles.summaryValue} style={{ color: '#2e7d32' }}>
              {summaryMetrics.selectedTotalWeight.toFixed(2)} kg
            </span>
          </div>
        </div>

        <div className={styles.buttonGroup}>
          <Button variant="outlined" onClick={() => setSelectedData({})}>
            Clear
          </Button>
          <Button variant="contained" color="success" onClick={handleSaveAll}>
            Save All
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ScheduleProduction;