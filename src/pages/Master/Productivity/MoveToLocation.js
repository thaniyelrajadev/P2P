import React, { useState } from "react";
import {
  FaCheckCircle,
  FaWarehouse,
  FaMapMarkerAlt,
} from "react-icons/fa";
import classes from "./MovePalletAllocation.module.css";

const zones = {
  "Zone-A": ["A-01-01", "A-01-02", "A-01-03", "A-01-04"],
  "Zone-B": ["B-01-01", "B-01-02", "B-02-01", "B-02-02"],
  "Zone-C": ["C-01-01", "C-02-01", "C-03-01", "C-04-01"],
};

const initialData = [
  {
    palletNo: "PLT240001",
    orderNo: "ORD1001",
    customer: "ABC Printing",
    product: "Maplitho",
    gsm: 70,
    size: "23 × 36",
    weight: 845,
    zone: "Zone-A",
    location: "A-01-03",
    checkedIn: false,
  },
  {
    palletNo: "PLT240002",
    orderNo: "ORD1002",
    customer: "ABC Printing",
    product: "Maplitho",
    gsm: 70,
    size: "23 × 36",
    weight: 812,
    zone: "Zone-A",
    location: "A-01-04",
    checkedIn: false,
  },
  {
    palletNo: "PLT240003",
    orderNo: "ORD1003",
    customer: "Global Papers",
    product: "Art Paper",
    gsm: 120,
    size: "25 × 36",
    weight: 720,
    zone: "Zone-C",
    location: "C-02-01",
    checkedIn: true,
  },
];

const PalletLocationAllocation = () => {
  const [rows, setRows] = useState(initialData);

  const updateZone = (index, zone) => {
    const data = [...rows];
    data[index].zone = zone;
    data[index].location = "";
    setRows(data);
  };

  const updateLocation = (index, location) => {
    const data = [...rows];
    data[index].location = location;
    setRows(data);
  };

  const handleCheckIn = (index) => {
    const data = [...rows];

    if (!data[index].zone || !data[index].location) {
      alert("Select Zone & Location");
      return;
    }

    data[index].checkedIn = true;
    setRows(data);
  };

  return (
    <div className={classes.container}>
      <div className={classes.header}>
        <h4>
          Move To FgLocation
        </h4>
      </div>

      <div className={classes.tableWrapper}>
        <table className={classes.table}>
          <thead>
            <tr>
              <th>Pallet</th>
              <th>Order</th>
              <th>Customer</th>
              <th>Product</th>
              <th>GSM</th>
              <th>Size</th>
              <th>Weight</th>
              <th>Zone</th>
              <th>Location</th>
              <th>Status</th>
              <th width="140">Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((item, index) => (
              <tr
                key={item.palletNo}
                className={
                  item.checkedIn ? classes.completedRow : ""
                }
              >
                <td>{item.palletNo}</td>
                <td>{item.orderNo}</td>
                <td>{item.customer}</td>
                <td>{item.product}</td>
                <td>{item.gsm}</td>
                <td>{item.size}</td>
                <td>{item.weight} kg</td>

                <td>
                  <select
                    disabled={item.checkedIn}
                    value={item.zone}
                    onChange={(e) =>
                      updateZone(index, e.target.value)
                    }
                  >
                    <option value="">Select</option>

                    {Object.keys(zones).map((zone) => (
                      <option key={zone}>{zone}</option>
                    ))}
                  </select>
                </td>

                <td>
                  <select
                    disabled={item.checkedIn}
                    value={item.location}
                    onChange={(e) =>
                      updateLocation(index, e.target.value)
                    }
                  >
                    <option value="">Select</option>

                    {item.zone &&
                      zones[item.zone].map((loc) => (
                        <option key={loc}>{loc}</option>
                      ))}
                  </select>
                </td>

                <td>
                  {item.checkedIn ? (
                    <span className={classes.completed}>
                      Completed
                    </span>
                  ) : (
                    <span className={classes.pending}>
                      Pending
                    </span>
                  )}
                </td>

                <td>
                  <button
                    disabled={item.checkedIn}
                    className={
                      item.checkedIn
                        ? classes.completedBtn
                        : classes.checkBtn
                    }
                    onClick={() => handleCheckIn(index)}
                  >
                    <FaCheckCircle />

                    {item.checkedIn
                      ? "Completed"
                      : "Check In"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PalletLocationAllocation;