import React, { useState, useEffect, useCallback, useMemo } from "react";
import useFetch from "use-http";
import Spinner from "../../../../Components/loader/Spinner"
import * as FaIcons from "react-icons/fa";
import classes from "../../CoDetails/StatusTracking.module.css";

import bookingImg from "../../../../images/bookingImg.jpg";
import PlannedImg from "../../../../images/PlannedImg2.png";
import ProducedImg from "../../../../images/Jumbo_roll.jpg";
import ConvertedImg from "../../../../images/Converted.jpg";
import DispatchedImg from "../../../../images/DispatchImg.png";

import api from "../../../../Api";

function StatusTracking({ selectedItem, changedNo }) {
  const [data, setData] = useState([]);
  const [waiting, setWaiting] = useState(false);
  const { post } = useFetch({ data: [] });

  const statusIcons = useMemo(
    () => ({
      booked: (
        <img src={bookingImg} width="65" height="50" style={{ borderRadius: "10px" }} />
      ),
      planned: (
        <img src={PlannedImg} width="65" height="50" style={{ borderRadius: "10px" }} />
      ),
      produced: (
        <img src={ProducedImg} width="65" height="50" style={{ borderRadius: "10px" }} />
      ),
      converted: (
        <img src={ConvertedImg} width="65" height="50" style={{ borderRadius: "10px" }} />
      ),
      dispatched: (
        <img src={DispatchedImg} width="65" height="50" style={{ borderRadius: "10px" }} />
      ),
    }),
    []
  );

  const colors = ["#ff6b6b", "#6bc1ff", "#6bff95", "#ffd36b", "#c56bff", "#ffa36b"];

  const loadInitialData = useCallback(async () => {
    setWaiting(true);
    const obj = await post(`${api}/soHdr/getAllOrderItemStatusByIndentNoAndItemCodeForCo`, {
      ...selectedItem,
      random: Math.random(),
    });

    if (obj.length > 0) {
      setData([
        { status: "Booked", totalKgs: selectedItem?.qty * 1000 },
        ...obj.filter((p) => p.status !== "Wherehouse-FG" && p.status !== "Finished"),
      ]);
    }
    setWaiting(false);
  }, [changedNo, selectedItem, post]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  // ? Booked qty reference
  const bookedQty = useMemo(() => {
    return data.find((p) => p.status === "Booked")?.totalKgs || 0;
  }, [data]);

  // ? Ensure qty never exceeds booked qty
  const getCappedQty = (step) => {
    // if (step.status.toLowerCase() === "booked") return step.totalKgs;
    // if(step.status.toLowerCase() === "planned") return step.totalKgs;
    // return Math.min(step.totalKgs, bookedQty);
    return step.totalKgs;
  };

  // ? Format qty in MT
  const formatQty = (step) => (getCappedQty(step) / 1000)?.toFixed(2);

  // ? Status text
  const getStatusText = (step) => {
    const actualQty = getCappedQty(step);

    if (step.status === "Booked") return "Completed"; // Always 100%
    if (!bookedQty) return "Pending";

    const percent = (actualQty / bookedQty) * 100;

    if (actualQty === 0) return "Pending";
    if (percent >= 95) return "Completed";
    return "In Progress";
  };

  return (
    <>
      {waiting ? (
        <Spinner />
      ) : (
        <div className={classes.statusWrapper}>
          <h4 className={classes.title}>
            {`Item-${selectedItem?.itemCode} || GSM-${selectedItem?.gsm} || SizeA-${selectedItem?.slength} || SizeB-${selectedItem?.sbreath}`}
          </h4>

          <div className={classes.trackingContainer}>
            {data.map((step, index) => {
              const icon = statusIcons[step.status.toLowerCase()] || <FaIcons.FaClipboardList />;
              const color = colors[index % colors.length];
              const statusText = getStatusText(step);

              return (
                <div key={step.status} className={`${classes.step} ${classes.activeStep}`}>
                  <div className={classes.iconWrapper} style={{ backgroundColor: color + "20" }}>
                    {icon}
                  </div>

                  <div className={classes.stepContent}>
                    <h5>{step.status.toUpperCase()}</h5>
                    <p className={classes.kgs}>Total MT : {formatQty(step)}</p>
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

export default StatusTracking;

// import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
// import 'react-vertical-timeline-component/style.min.css';
// import classes from "../../CoDetails/StatusTracking.module.css";
// import { useCallback, useEffect, useState } from 'react';
// import useFetch from 'use-http';
// import api from '../../../../Api';
// import { Col, Row } from 'react-bootstrap';
// import Spinner from "../../../../Components/Spinner"


// function StatusTracking(props) {

//     const [data, setData] = useState([])
//     const [order, setOrder] = useState(props?.statusOrder)
//     const [waiting, setWaiting] = useState(false)
//     const { get, post, cache, response, loading, error } = useFetch({ data: [] });
//     useEffect(() => {
//         loadInitialData()
//     }, [props.changedNo])

//     const loadInitialData = useCallback(async () => {
//         setWaiting(true)
//         const orderItem = props?.selectedItem;
//         const obj = await post(api + `/soHdr/getAllOrderItemStatusByIndentNoAndItemCode`, { ...orderItem, "random": Math.random() })
//         if (obj) {
//             setData(obj);
//             setWaiting(false)
//         } else {
//             setWaiting(false)
//         }
//     }, [props.changedNo])

//     return (
//         <>
//             {waiting ? <Spinner /> : 
//              (<div className={classes.border}>
//                 <div className={classes.compactTimeline}>
//                     <Row style={{ width: "100%" }} className={classes.topReduce}>

//                         <Col md={11}>
//                             <Row style={{ width: "118.5%" }}>
//                                 <Col md={22}>
//                                     <h4 className={classes.title} width={"180%"}> {`Item-${props?.selectedItem?.itemCode} || GSM-${props?.selectedItem?.gsm} || SizeA-${props?.selectedItem?.slength} || SizeB-${props?.selectedItem?.sbreath}`}</h4>
//                                 </Col>
//                             </Row>
//                             <VerticalTimeline layout="1-column-left" className={`${classes.customLine} compact-timeline`}>
//                                 {
//                                     (() => {
//                                         const grouped = new Map();

//                                         for (const status of order) {
//                                             const groupKey = status.statusGroupCp;
//                                             const matchingItem = data.find(d => d.status === status.statusGroupCp);

//                                             if (!grouped.has(groupKey)) {
//                                                 grouped.set(groupKey, { status, item: matchingItem });
//                                             } else {
//                                                 const existing = grouped.get(groupKey);
//                                                 if (!existing.item && matchingItem) {
//                                                     grouped.set(groupKey, { status, item: matchingItem });
//                                                 }
//                                             }
                                             
//                                         }

//                                         return Array.from(grouped.values())
//                                         .filter(({status})=>status.statusGroupCp !== "Wherehouse-FG")
//                                             .map(({ status, item }) => {
//                                                 const iconColors = {
//                                                     "Booked": "green",
//                                                     "Planned": "green",
//                                                     "Produced": "green",
//                                                     "Converted": "yellow",
//                                                     "Finished": "yellow",
//                                                     "Dispatched": "grey"
//                                                 };
//                                                 const background = iconColors[status.statusGroupCp] || "lightgray";
//                                                 const textColor = background === "yellow" ? "#000" : "#fff";

//                                                 return (
//                                                     <VerticalTimelineElement
//                                                         key={status.rowId}
//                                                         contentStyle={{
//                                                             marginTop: "-22px",
//                                                             width: "99%",
//                                                             height: "70px",
//                                                             border: "none",
//                                                             boxShadow: "none",
//                                                             backgroundColor: "rgb(246, 246, 246)"
//                                                         }}
//                                                         contentArrowStyle={{ borderRight: '2px solid  rgb(246, 246, 246)' }}
//                                                         iconStyle={{
//                                                             background,
//                                                             color: textColor,
//                                                             display: 'flex',
//                                                             justifyContent: 'center',
//                                                             alignItems: 'center',
//                                                             fontSize: '22px',
//                                                             fontWeight: 'bold',
//                                                             width: '34px',
//                                                             height: '34px',
//                                                         }}
//                                                         icon={<div>{status.statusGroupCp?.charAt(0).toUpperCase()}</div>}
//                                                     >
//                                                         <div style={{
//                                                             marginTop: "-15px",
//                                                             display: "flex",
//                                                             alignItems: "center",
//                                                             gap: "5px"
//                                                         }}>
//                                                             <h5 style={{
//                                                                 color: "#DC143C",
//                                                                 fontWeight: "bold",
//                                                                 margin: 0
//                                                             }}>
//                                                                 {status?.statusGroupCp}
//                                                             </h5>
//                                                             <p style={{
//                                                                 margin: 0,
//                                                                 fontWeight: "bold",
//                                                                 fontSize: "15px"
//                                                             }}>
//                                                                 :   {status.statusGroupCp === "Booked"
//                                                                     ? `${props?.selectedItem?.qty} MT`
//                                                                     : `${(item?.totalKgs)?.toFixed(2) || "0.00"} Kgs`
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                     </VerticalTimelineElement>
//                                                 );
//                                             });
//                                     })()
//                                 }
//                             </VerticalTimeline>
//                         </Col>
//                     </Row>
//                 </div>
//             </div>)
//             }
//         </>
//     )
// }

// export default StatusTracking;




// import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
// import 'react-vertical-timeline-component/style.min.css';
// import classes from "../../CoDetails/StatusTracking.module.css";
// import { useCallback, useEffect, useState } from 'react';
// import useFetch from 'use-http';
// import api from '../../../../Api';
// import { Col, Row } from 'react-bootstrap';
// import Spinner from "../../../../Components/Spinner"


// function StatusTracking(props) {

//     const [data, setData] = useState([])
//     const [order, setOrder] = useState(props?.statusOrder)
//     const [waiting, setWaiting] = useState(false)
//     const { get, post, cache, response, loading, error } = useFetch({ data: [] });
//     useEffect(() => {
//         loadInitialData()
//     }, [props.changedNo])

//     const loadInitialData = useCallback(async () => {
//         setWaiting(true)
//         const orderItem = props?.selectedItem;
//         const obj = await post(api + `/soHdr/getAllOrderItemStatusByIndentNoAndItemCode`, { ...orderItem, "random": Math.random() })
//         if (response.ok) {
//             setData(obj);
//             setWaiting(false)
//         } else {
//             setWaiting(false)
//         }
//     }, [props.changedNo])

//     return (
//         <>
//             {waiting && <Spinner />}
//             <div className={classes.border}>
//                 <div className={classes.compactTimeline}>
//                     <Row style={{ width: "100%" }} className={classes.topReduce}>

//                         <Col md={11}>
//                             <Row style={{ width: "118.5%" }}>
//                                 <Col md={22}>
//                                     <h4 className={classes.title} width={"180%"}> {`Item-${props?.selectedItem?.itemCode} || GSM-${props?.selectedItem?.gsm} || SizeA-${props?.selectedItem?.slength} || SizeB-${props?.selectedItem?.sbreath}`}</h4>
//                                 </Col>
//                             </Row>
//                             <VerticalTimeline layout="1-column-left" className={`${classes.customLine} compact-timeline`}>
//                                 {
//                                     (() => {
//                                         const grouped = new Map();

//                                         for (const status of order) {
//                                             const groupKey = status.statusGroup;
//                                             const matchingItem = data.find(d => d.status === status.statusGroup);


//                                             if (!grouped.has(groupKey)) {
//                                                 grouped.set(groupKey, { status, item: matchingItem });
//                                             } else {
//                                                 const existing = grouped.get(groupKey);
//                                                 if (!existing.item && matchingItem) {
//                                                     grouped.set(groupKey, { status, item: matchingItem });
//                                                 }
//                                             }
//                                         }

//                                         return Array.from(grouped.values())
//                                             .map(({ status, item }) => {
//                                                 const iconColors = {
//                                                     "Order": "green",
//                                                     "Deckle Matched": "green",
//                                                     "Produced": "green",
//                                                     "Re-Winded": "yellow",
//                                                     "Sheating": "yellow",
//                                                     "Wherehouse-FG": "grey",
//                                                     "Dispatched": "grey"
//                                                 };

//                                                 const background = iconColors[status.statusGroup] || "lightgray";
//                                                 const textColor = background === "yellow" ? "#000" : "#fff";

//                                                 return (
//                                                     <VerticalTimelineElement
//                                                         key={status.rowId}
//                                                         contentStyle={{
//                                                             marginTop: "-22px",
//                                                             width: "99%",
//                                                             height: "70px",
//                                                             border: "none",
//                                                             boxShadow: "none",
//                                                             backgroundColor: "rgb(246, 246, 246)"
//                                                         }}
//                                                         contentArrowStyle={{ borderRight: '2px solid  rgb(246, 246, 246)' }}
//                                                         iconStyle={{
//                                                             background,
//                                                             color: textColor,
//                                                             display: 'flex',
//                                                             justifyContent: 'center',
//                                                             alignItems: 'center',
//                                                             fontSize: '22px',
//                                                             fontWeight: 'bold',
//                                                             width: '34px',
//                                                             height: '34px',
//                                                         }}
//                                                         icon={<div>{status.statusGroup === "Deckle Matched" ? "M" : status.statusGroup?.charAt(0).toUpperCase()}</div>}
//                                                     >
//                                                         <div style={{
//                                                             marginTop: "-15px",
//                                                             display: "flex",
//                                                             alignItems: "center",
//                                                             gap: "5px"
//                                                         }}>
//                                                             <h5 style={{
//                                                                 color: "#DC143C",
//                                                                 fontWeight: "bold",
//                                                                 margin: 0
//                                                             }}>
//                                                                 {status.statusGroup}
//                                                             </h5>
//                                                             <p style={{
//                                                                 margin: 0,
//                                                                 fontWeight: "bold",
//                                                                 fontSize: "15px"
//                                                             }}>
//                                                                 :   {status.statusGroup === "Order"
//                                                                     ? `${props?.selectedItem?.qty} MT`
//                                                                     : `${(item?.totalKgs)?.toFixed(2) || "0.00"} Kgs`
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                     </VerticalTimelineElement>
//                                                 );
//                                             });
//                                     })()
//                                 }
//                             </VerticalTimeline>
//                         </Col>
//                     </Row>
//                 </div>
//             </div>
//         </>
//     )
// }

// export default StatusTracking;




// import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
// import 'react-vertical-timeline-component/style.min.css';
// import classes from "../../CoDetails/StatusTracking.module.css";
// import { useCallback, useEffect, useState } from 'react';
// import useFetch from 'use-http';
// import api from '../../../../Api';
// import { Col, Row } from 'react-bootstrap';


// function StatusTracking(props) {

//     const [data, setData] = useState([])
//     const [order, setOrder] = useState(props?.statusOrder)
//     const { get, post, cache, response, loading, error } = useFetch({ data: [] });
//     useEffect(() => {
//         loadInitialData()
//     }, [props.changedNo])

//     const loadInitialData = useCallback(async () => {
//         const orderItem = props?.selectedItem;
//         const obj = await post(api + `/soHdr/getAllOrderItemStatusByIndentNoAndItemCode`, { ...orderItem, "random": Math.random() })
//         if (response.ok) {
//             setData(obj)
//         }
//     }, [props.changedNo])

//     return (
//         <div className={classes.border}>
//             <div className={classes.compactTimeline}>
//                 <Row style={{ width: "100%" }} className={classes.topReduce}>

//                     <Col md={11}>
//                         <Row style={{ width: "118.5%" }}>
//                             <Col md={22}>
//                                 <h4 className={classes.title} width={"180%"}> {`Item-${props?.selectedItem?.itemCode} || GSM-${props?.selectedItem?.gsm} || SizeA-${props?.selectedItem?.slength} || SizeB-${props?.selectedItem?.sbreath}`}</h4>
//                             </Col>
//                         </Row>
//                         <VerticalTimeline layout="1-column-left" className={`${classes.customLine} compact-timeline`}>
//                             {
//                                 (() => {
//                                     const grouped = new Map();

//                                     for (const status of order) {
//                                         const groupKey = status.statusGroup;
//                                         const matchingItem = data.find(d => d.status === status.status);

//                                         if (!grouped.has(groupKey)) {
//                                             grouped.set(groupKey, { status, item: matchingItem });
//                                         } else {
//                                             const existing = grouped.get(groupKey);
//                                             if (!existing.item && matchingItem) {
//                                                 grouped.set(groupKey, { status, item: matchingItem });
//                                             }
//                                         }
//                                     }

//                                     return Array.from(grouped.values()).map(({ status, item }) => {
//                                         const iconColors = {
//                                             "Order": "green",
//                                             "Deckle Matched": "green",
//                                             "Produced": "green",
//                                             "Re-Winded": "yellow",
//                                             "Sheating": "yellow",
//                                             "Wherehouse-FG": "grey",
//                                             "Dispatched": "grey"
//                                         };

//                                         const background = iconColors[status.statusGroup] || "lightgray";
//                                         const textColor = background === "yellow" ? "#000" : "#fff";

//                                         return (
//                                             <VerticalTimelineElement
//                                                 key={status.rowId}

//                                                 contentStyle={{
//                                                     marginTop: "-22px",
//                                                     width: "99%",
//                                                     height: "70px",
//                                                     border: "none",
//                                                     boxShadow: "none",
//                                                     backgroundColor: "rgb(246, 246, 246)"
//                                                 }}
//                                                 contentArrowStyle={{ borderRight: '2px solid  rgb(246, 246, 246)' }}
//                                                 // iconStyle={{
//                                                 //     background,
//                                                 //     color: textColor,
//                                                 //     display: 'flex',
//                                                 //     justifyContent: 'center',
//                                                 //     alignItems: 'center',
//                                                 //     fontSize: '25px',
//                                                 //     fontWeight: 'bold',
//                                                 // }}
//                                                 iconStyle={{
//                                                     background,
//                                                     color: textColor,
//                                                     display: 'flex',
//                                                     justifyContent: 'center',
//                                                     alignItems: 'center',
//                                                     fontSize: '22px',       // Icon text size
//                                                     fontWeight: 'bold',
//                                                     width: '34px',          // Smaller circle
//                                                     height: '34px',         // Smaller circle
//                                                     marginTop: '8px',       // Optional: Adjust position if needed
//                                                 }}
//                                                 icon={<div>{status.statusGroup === "Deckle Matched" ? "M" : status.statusGroup?.charAt(0).toUpperCase()}</div>}
//                                             >
//                                                 <div style={{ marginTop: "-15px" }}>
//                                                     <h5 style={{ color: "#DC143C", fontWeight: "bold" }}>{status.statusGroup}<span style={{ fontSize: "15px", color: "black" }}>{` : ${item?.status || "N/A"}`}</span></h5>

//                                                     <p style={{ marginTop: "-4px", fontWeight: "bold", fontSize: "15px", marginBottom: "5px" }}>
//                                                         {item?.remarks || "N/A"}
//                                                     </p>
//                                                 </div>
//                                             </VerticalTimelineElement>
//                                         );
//                                     });
//                                 })()
//                             }
//                         </VerticalTimeline>
//                     </Col>
//                 </Row>
//             </div>
//         </div>
//     )
// }

// export default StatusTracking;

