import React, { useEffect, useState, useCallback } from "react";
import classes from "./DcReturnBatchView.module.css";
import { useFetch } from "use-http";
import api from "../../Api";
import { generateToken } from "../../Components/GenerateToken";
import { useLocation } from "react-router-dom";

const DcReturnBatchView = (props) => {

  const location = useLocation();

  const {
    selectedItemsWiz = false
  } = location.state || props || {};

  const { post } = useFetch({ data: [] });

  const [tab, setTab] = useState("approved");
  const [approvedData, setApprovedData] = useState([]);
  const [requestedData, setRequestedData] = useState([]);

/* const approvedData = [];

for (let b = 1; b <= 12; b++) {
  for (let m = 1; m <= 3; m++) {
    approvedData.push({
      batchNumber: "A-BATCH-" + b,
      approvalId: b * 10 + m,
      requestQty: 5 + m,
      approveQty: 5 + m,
      status: "Approved",
      dcItem: { prodDesc: "Material " + m }
    });
  }
}

  const requestedData = Array.from({ length: 12 }, (_, i) => ({
    batchNumber: "R-BATCH-" + (i + 1),
    approvalId: i + 100,
    requestQty: 5 + i,
    approveQty: 0,
    status: "Requested",
    dcItem: { prodDesc: "Material " + (i + 1) }
  }));
 */
  /* GROUP BY BATCH */

  const groupByBatch = (data) => {

    const grouped = {};

    data.forEach(item => {
      if (!grouped[item.batchNumber]) {
        grouped[item.batchNumber] = [];
      }

      grouped[item.batchNumber].push(item);
    });

    return grouped;
  };

  /* LOAD DATA */

   const loadData = useCallback(async () => {

    const apiUrl = "/dcChellan/getTransItemsWithStatus";

    const approved = await post(api + apiUrl, {
      chellanId: selectedItemsWiz?.chellanId,
      dcStatus: "Approved",
      random: generateToken()
    });

    const requested = await post(api + apiUrl, {
      chellanId: selectedItemsWiz?.chellanId,
      dcStatus: "Requested",
      random: generateToken()
    });

    if (approved) setApprovedData(approved);
    if (requested) setRequestedData(requested);

  }, [post, selectedItemsWiz]);

  useEffect(() => {
    loadData();
  }, [loadData]);
 
  /* RENDER BATCH TABLES */

  const renderBatchTables = (data) => {

    const grouped = groupByBatch(data);

    if (Object.keys(grouped).length === 0) {
      return <div className={classes.noData}>No Data Available</div>;
    }

    return Object.entries(grouped).map(([batchNo, rows]) => (

      <div key={batchNo} className={classes.batchCard}>

        <div className={classes.batchHeader}>
          Batch : {batchNo}
        </div>

        <table className={classes.batchTable}>

          <thead>
            <tr>
              <th>Material</th>
              <th>Request Qty</th>
              <th>Approved Qty</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {rows.map(row => (

              <tr key={row.approvalId}>

                <td>{row?.dcItem?.prodDesc}</td>

                <td>{row.requestQty}</td>

                <td>{row.approveQty}</td>

                <td>

                  <span
                    className={
                      row.status === "Approved"
                        ? classes.approved
                        : classes.pending
                    }
                  >
                    {row.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    ));
  };

  return (

    <div className={classes.container}>

      <div className={classes.card}>

        <div className={classes.header}>
          DC Return Batch Details
        </div>

        {/* Tabs */}

        <div className={classes.tabs}>

          <button
            className={`${classes.tabButton} ${tab === "approved" ? classes.activeTab : ""}`}
            onClick={() => setTab("approved")}
          >
            Approved Batches
          </button>

          <button
            className={`${classes.tabButton} ${tab === "requested" ? classes.activeTab : ""}`}
            onClick={() => setTab("requested")}
          >
            Requested Batches
          </button>

        </div>

        {/* Scrollable Batch Area */}

        <div className={classes.batchScroll}>

          {tab === "approved" && (
            <>
              <div className={classes.subHeader}>
                Approved Batchwise Data
              </div>

              {renderBatchTables(approvedData)}
            </>
          )}

          {tab === "requested" && (
            <>
              <div className={classes.subHeader}>
                Requested Batchwise Data
              </div>

              {renderBatchTables(requestedData)}
            </>
          )}

        </div>

      </div>

    </div>

  );

};

export default DcReturnBatchView;