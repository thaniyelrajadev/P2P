import React, { useState, useEffect, useCallback } from "react";
import {
  Popupcard,
  classes,
  NewTable,
} from "../../../../Components/CommonImports/CommonImports";
import api from "../../../../Api";
import { useFetch } from "use-http";
import { generateToken } from "../../../../Components/GenerateToken";

function BacklogPopup({ selectedDate, plantId, onCancel }) {
  const { post } = useFetch({ cachePolicy: false });
  const [rows, setRows] = useState([]);

  const fetchBacklog = useCallback(async () => {
    try {
      const payload = {
        date: selectedDate,
        plantId: Number(plantId),
        random: generateToken(),
      };
      const res = await post(api + "/machineOrder/backlogDetails", payload, {
        cache: false,
      });
      setRows(Array.isArray(res) ? res : res?.data || res?.result || []);
    } catch (err) {
      console.error("Failed to load backlog details:", err);
      setRows([]);
    }
  }, [plantId, selectedDate, post]);

  useEffect(() => {
    fetchBacklog();
  }, [fetchBacklog]);

  const totalWeight = rows.reduce(
    (s, r) => s + Number(r.backlogWeight || 0),
    0,
  );
  const totalBalSets = rows.reduce((s, r) => s + Number(r.balSets || 0), 0);

  const tableColumns = [
    // { title: "MA NO", val: "maNo", render: (r) => r.maNo },
    { title: "PRODUCT", val: "product", render: (r) => r.product },
    { title: "GSM", val: "gsm", render: (r) => r.gsm },
    { title: "PROD DATE", val: "prodDate", render: (r) => r.prodDate },
    { title: "TOTAL SETS", val: "totalSets", render: (r) => r.totalSets },
    {
      title: "ASSIGNED SETS",
      val: "assignedSets",
      render: (r) => r.assignedSets,
    },
    { title: "BAL SETS", val: "balSets", render: (r) => r.balSets },
    {
      title: "BKLG WEIGHT (MT)",
      val: "backlogWeight",
      render: (r) => Number(r.backlogWeight || 0).toFixed(2),
    },
  ];

  return (
    <div className={classes.container}>
      <Popupcard title={`Backlog before ${selectedDate}`}>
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
            Total Backlog:{" "}
            <span style={{ color: "#dc2626" }}>
              {totalWeight.toFixed(2)} MT
            </span>
          </div>
          <div>
            Bal Sets: <span style={{ color: "#d97706" }}>{totalBalSets}</span>
          </div>
        </div>
        <NewTable
          cols={tableColumns}
          data={rows}
          striped
          rows={10}
          showPlusCircle={false}
          showExcelIcon={false}
          emptyMessage="No backlog found."
        />
        {/* <div style={{ marginTop: "12px", textAlign: "right" }}>
          <button type="button" onClick={onCancel}>
            Close
          </button>
        </div> */}
      </Popupcard>
    </div>
  );
}

export default BacklogPopup;
