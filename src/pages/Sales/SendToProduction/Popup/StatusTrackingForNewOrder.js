import React, { useState, useEffect, useCallback, useMemo } from 'react';
import useFetch from 'use-http';
import Spinner from "../../../../Components/loader/Spinner";
import * as FaIcons from 'react-icons/fa';
import classes from "../../CoDetails/StatusTracking.module.css";
import bookingImg from '../../../../images/bookingImg.jpg'
import PlannedImg from '../../../../images/PlannedImg2.png'
import ProducedImg from '../../../../images/Jumbo_roll.jpg'
import ConvertedImg from '../../../../images/Converted.jpg'
import DispatchedImg from '../../../../images/DispatchImg.png'
import api from '../../../../Api';

function StatusTrackingForNewOrder({ selectedItem, changedNo }) {
  const [data, setData] = useState([]);
  const [waiting, setWaiting] = useState(false);
  const { post } = useFetch({ data: [] });

  useEffect(() => {
    loadInitialData();
  }, [changedNo]);

  const loadInitialData = useCallback(async () => {
    setWaiting(true);
    const updatedData = {
      ...selectedItem,
      // itemCode: "GHN250BDL09180685P",
      // unit:"PM 2",
      // soHdr: {...selectedItem.soHdr,soNo:"SP-06595"},
      random: Math.random()
    }
    const obj = await post(api + `/soHdr/getAllOrderItemStatusByIndentNoAndItemCode`, updatedData);
    if (obj.length > 0) {
      setData([{ status: "Booked", totalKgs: selectedItem?.quantity
       }, ...obj].filter(p => p.status !== "Wherehouse-FG" && p.status !== "Finished"));
    }
    setWaiting(false);
  }, [changedNo, selectedItem, post]);

  // Assign default icons dynamically if your data doesn't contain them
  const getStepIcon = (status) => {
    switch (status.toLowerCase()) {
      case "booked": return <img src={bookingImg} width={"65px"} height={"50px"} style={{ borderRadius: "10px" }} />;
      case "planned": return <img src={PlannedImg} width={"65px"} height={"50px"} style={{ borderRadius: "10px" }} />;
      case "produced": return <img src={ProducedImg} width={"65px"} height={"50px"} style={{ borderRadius: "10px" }} />;
      case "converted": return <img src={ConvertedImg} width={"65px"} height={"50px"} style={{ borderRadius: "10px" }} />;
      case "dispatched": return <img src={DispatchedImg} width={"65px"} height={"50px"} style={{ borderRadius: "10px" }} />;
      default: return <FaIcons.FaClipboardList />; // fallback icon
    }
  };

  // Assign random/light colors dynamically
  const getRandomColor = (index) => {
    const colors = ["#ff6b6b", "#6bc1ff", "#6bff95", "#ffd36b", "#c56bff", "#ffa36b"];
    return colors[index % colors.length];
  };

  const bookedQty = useMemo(() => {
    return data.find((p) => p.status === "Booked")?.totalKgs || 0;
  }, [data]);

  const getStatusText = (step) => {
    const actualQty = step?.status === "Booked" ?  step?.totalKgs : (step?.totalKgs)/1000;
    if (step.status === "Booked") return "Completed"; // Always 100%
    if (!bookedQty) return "Pending";

    const percent = (actualQty / bookedQty) * 100;
    if (actualQty === 0) return "Pending";
    if (percent >= 95) return "Completed";
    return "In Progress";
  };

  return (
    <>
      {waiting ? <Spinner /> : (
        <div className={classes.statusWrapper}>
          <h4 className={classes.title}>
            {`Item-${selectedItem?.product?.quality} || GSM-${selectedItem?.gsm} || SizeA-${selectedItem?.sizeA} || SizeB-${selectedItem?.sizeB}`}
          </h4>
          <div className={classes.trackingContainer}>
            {data && data.map((step, index) => {
              const statusText = getStatusText(step);

              return (
                <div key={step.status} className={`${classes.step} ${classes.activeStep}`}>
                  <div className={classes.iconWrapper} >
                    {getStepIcon(step.status)}
                  </div>
                  <div className={classes.stepContent}>
                    <h5>{step.status.toUpperCase()}</h5>
                    <p className={classes.kgs}>
                      Total MT : {
                        step.status === "Booked" ? step.totalKgs?.toFixed(2) :
                          // step.totalKgs?.toFixed(2)
                          (step.totalKgs / 1000)?.toFixed(2)
                      }
                    </p>
                    {/* {active ? <p className={classes.completed} style={{color:"green",fontWeight:"bold"}}>Completed</p> : <p>Pending</p>} */}
                    <p
                      className={classes.completed}
                      style={{
                        color:
                          statusText === "Completed"
                            ? "green"
                            : statusText === "In Progress"
                              ? "orange"
                              : "gray",
                        fontWeight: "bold",
                      }}
                    >
                      {statusText}
                    </p>
                  </div>
                  {index < data.length - 1 && <div className={classes.verticalLine}></div>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

export default StatusTrackingForNewOrder;