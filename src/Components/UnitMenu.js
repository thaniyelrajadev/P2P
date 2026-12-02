import React, { useState, useEffect, useContext } from "react";
import { useFetch } from "use-http";
import api from "../Api";
import AuthContext from "../store/auth-context";
import { Container, Row, Col, Card } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useHistory } from "react-router-dom";
import { unitActions } from "../store/unit-slice";

function UnitMenu() {
  const dispatch = useDispatch();
  const history = useHistory();
  const [hoverId, setHoverId] = useState(null);
  const accents = ["#ef4444", "#a855f7", "#06b6d4", "#22c55e", "#f59e0b"];

  // Static array of units as requested
  // const units = [
  //   {
  //     unitName: "PM  1",
  //     unitId: "1",
  //     details: "PM 1 details, Ex; Location - Satyamangalam",
  //   },
  //   { unitName: "PM  2", unitId: "2", details: "PM 2 details" },
  //   { unitName: "PM  3", unitId: "3", details: "PM 3 details" },
  //   { unitName: "PM  4", unitId: "4", details: "PM 4 details" },
  //   { unitName: "PM  5", unitId: "5", details: "PM 5 details" },
  // ];

  const authCtx = useContext(AuthContext);
  const { post, response } = useFetch(api);
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = authCtx.userId || localStorage.getItem("userId");

  useEffect(() => {
    const loadUnits = async () => {
      try {
        const res = await post("/users/getUserUnits", {
          userId: Number(userId),
        });
        setUnits(response.ok && Array.isArray(res) ? res : []);
      } catch (err) {
        setUnits([]);
      } finally {
        setLoading(false);
      }
    };
    if (userId) loadUnits();
    else setLoading(false);
  }, [userId, post, response]);

  const handleUnitSelect = (unit) => {
    // Store selected unit in Redux
    dispatch(unitActions.setSelectedUnit(unit));
    localStorage.setItem("selectedUnit", JSON.stringify(unit));
    // Navigate to process modules
    history.push("/processModule");
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflowY: "auto",
        background: "#080f1c",
        padding: "40px 56px",
      }}
    >
      <h2
        style={{
          color: "#fff",
          fontWeight: 800,
          margin: 0,
          textAlign: "center",
        }}
      >
        Select a Unit
      </h2>
      <p
        style={{
          color: "#7b8494",
          fontWeight: 600,
          margin: "8px 0 32px",
          textAlign: "center",
        }}
      >
        {loading
          ? "Loading units..."
          : `${units.length} units · Select a unit to explore`}
      </p>

      {!loading && units.length === 0 && (
        <div style={{ color: "#7b8494", textAlign: "center" }}>
          No units assigned
        </div>
      )}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 20,
          maxWidth: 895,
          margin: "0 auto",
        }}
      >
        {units.map((unit, i) => {
          const c = accents[i % accents.length];
          const hover = hoverId === unit.unitId;
          return (
            <div
              key={unit.unitId}
              onClick={() => handleUnitSelect(unit)}
              onMouseEnter={() => setHoverId(unit.unitId)}
              onMouseLeave={() => setHoverId(null)}
              style={{
                width: 285,
                minHeight: 130,
                padding: "20px 16px",
                textAlign: "center",
                cursor: "pointer",
                borderRadius: 16,
                background: `linear-gradient(135deg, #0f1726, ${c}1a)`,
                border: `1px solid ${hover ? c : "#1e2738"}`,
                boxShadow: hover ? `0 0 24px ${c}40` : "none",
                transition: "all 0.2s ease",
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  margin: "0 auto 14px",
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: `${c}26`,
                  border: `1px solid ${c}`,
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: 20,
                }}
              >
                {unit.unitName.replace(/\s+/g, "")}
              </div>

              {/* <div style={{ color: "#fff", fontWeight: 700 }}>
                {unit.unitName}
              </div> */}

              {/* <div
                style={{
                  color: c,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  marginTop: 12,
                }}
              >
                {unit.details}
              </div> */}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default UnitMenu;
