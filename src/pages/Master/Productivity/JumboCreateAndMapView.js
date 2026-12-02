import React, { useState } from "react";
import classes from "../../PurchasePages/PurchaseRequest/MaterialWiz.module.css";
import { Button } from "../../../Components/CommonImports/CommonImports";
import NewTable from "../../../Components/NewTable/NewTable";
import JumboCreateAndMapViewTable from "./JumboCreateAndMapViewTable";

const headerData = {
  rollNo: "R001",
  date: "04-07-2026",
  time: "08:00",
  shift: "A",
  startTime: "08:00",
  endTime: "16:00",
  theoreticalProduction: 1200,
  shiftProduction: 1185,
};

const initialItems = [
  {
    id: 1,
    maNumber: "MA001",
    balanceSets: 5,
    gsm: 180,
    currentSet: 1,
    speed: 320,
    theoreticalDraw: 1200,
    shift: "A",
    status: "Active",
  },
  {
    id: 2,
    maNumber: "MA002",
    balanceSets: 4,
    gsm: 180,
    currentSet: 2,
    speed: 315,
    theoreticalDraw: 1195,
    shift: "A",
    status: "Active",
  },
  {
    id: 3,
    maNumber: "MA003",
    balanceSets: 3,
    gsm: 180,
    currentSet: 3,
    speed: 330,
    theoreticalDraw: 1215,
    shift: "A",
    status: "Active",
  },
];

const JumboCreateAndMapView = () => {
  const [items, setItems] = useState(initialItems);

  const rejectRow = (id) => {
    const updated = items.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          status: "Rejected",
        };
      }
      return item;
    });

    setItems(updated);
  };

  return (
    <div className={classes.wizardContainer}>
      <div className={classes.wizardCard}>
        <h3>Jumbo Details</h3>

        <hr />

        <div className="row">
          <div className="col-md-3">
            <b>Roll No</b>
          </div>
          <div className="col-md-3">{headerData.rollNo}</div>

          <div className="col-md-3">
            <b>Date</b>
          </div>
          <div className="col-md-3">{headerData.date}</div>
        </div>

        <div className="row mt-2">
          <div className="col-md-3">
            <b>Time</b>
          </div>
          <div className="col-md-3">{headerData.time}</div>

          <div className="col-md-3">
            <b>Shift</b>
          </div>
          <div className="col-md-3">{headerData.shift}</div>
        </div>

        <div className="row mt-2">
          <div className="col-md-3">
            <b>Start Time</b>
          </div>
          <div className="col-md-3">{headerData.startTime}</div>

          <div className="col-md-3">
            <b>End Time</b>
          </div>
          <div className="col-md-3">{headerData.endTime}</div>
        </div>

        <div className="row mt-2">
          <div className="col-md-3">
            <b>Theoretical Production</b>
          </div>
          <div className="col-md-3">
            {headerData.theoreticalProduction}
          </div>

          <div className="col-md-3">
            <b>Shift Production</b>
          </div>
          <div className="col-md-3">{headerData.shiftProduction}</div>
        </div>

        <hr />

        <NewTable
          title="Roll Items"
          cols={JumboCreateAndMapViewTable({
            rejectRow,
          })}
          data={items}
          rows={10}
          showExcelIcon={false}
        />

        <div className="text-right mt-3">
          <Button
            variant="secondary"
            onClick={() => window.history.back()}
          >
            Back
          </Button>
        </div>
      </div>
    </div>
  );
};

export default JumboCreateAndMapView;