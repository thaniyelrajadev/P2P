import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import classes from "./StatusTracking.module.css";
import { useCallback, useEffect, useState } from 'react';
import useFetch from 'use-http';
import api from '../../../Api';
import { Col, Row } from 'react-bootstrap';
import Popupcard from '../../../UI/cards/Popupcard';


function StatusTrackingForCO(props) {

    const [data, setData] = useState([])
    const [order, setOrder] = useState(props?.statusOrder)
    const { get, post, cache, response, loading, error } = useFetch({ data: [] });
    useEffect(() => {
        loadInitialData()
    }, [props.changedNo])

    const loadInitialData = useCallback(async () => {
        const orderItem = props?.selectedItem;
        const obj = await post(api + `/api/orderItemsForTest/getAllOrderItemStatusByIndentNoAndItemCode`, { ...orderItem, id: Math.random() })
        if (response.ok) {
            setData(obj)
        }
    }, [props.changedNo])

    return (
        <div className={classes.container}>
            <Popupcard title={`Item-${props?.selectedItem?.productQuality} || GSM-${props?.selectedItem?.gsm} || SizeA-${props?.selectedItem?.sizeA} || SizeB-${props?.selectedItem?.sizeB}`}>
          
                    <VerticalTimeline layout="1-column-left" className={`${classes.customLine} compact-timeline`}>
                        {
                            (() => {
                                const grouped = new Map();

                                for (const status of order) {
                                    const groupKey = status.statusGroup;
                                    const matchingItem = data.find(d => d.status === status.status);

                                    if (!grouped.has(groupKey)) {
                                        grouped.set(groupKey, { status, item: matchingItem });
                                    } else {
                                        const existing = grouped.get(groupKey);
                                        if (!existing.item && matchingItem) {
                                            grouped.set(groupKey, { status, item: matchingItem });
                                        }
                                    }
                                }

                                return Array.from(grouped.values()).map(({ status, item }) => {
                                    const iconColors = {
                                        "Order": "green",
                                        "Deckle Matched": "green",
                                        "Produced": "green",
                                        "Re-Winded": "yellow",
                                        "Sheating": "yellow",
                                        "Wherehouse-FG": "grey",
                                        "Dispatched": "grey"
                                    };

                                    const background = iconColors[status.statusGroup] || "lightgray";
                                    const textColor = background === "yellow" ? "#000" : "#fff";

                                    return (
                                        <VerticalTimelineElement
                                            key={status.rowId}
                                            contentStyle={{
                                                marginTop: "-22px",
                                                width: "100%",
                                                height: "70px",
                                                border: "none",
                                                boxShadow: "none",
                                            }}
                                            // iconStyle={{
                                            //     background,
                                            //     color: textColor,
                                            //     display: 'flex',
                                            //     justifyContent: 'center',
                                            //     alignItems: 'center',
                                            //     fontSize: '25px',
                                            //     fontWeight: 'bold',
                                            // }}
                                             iconStyle={{
                                                    background,
                                                    color: textColor,
                                                    display: 'flex',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                    fontSize: '22px',       // Icon text size
                                                    fontWeight: 'bold',
                                                    width: '34px',          // Smaller circle
                                                    height: '34px',         // Smaller circle
                                                    marginTop: '8px',       // Optional: Adjust position if needed
                                                }}
                                            icon={<div>{status.statusGroup === "Deckle Matched" ? "M" : status.statusGroup?.charAt(0).toUpperCase()}</div>}
                                        >
                                            <div style={{ marginTop: "-15px" }}>
                                                <h5 style={{ color: "#DC143C", fontWeight: "bold" }}>{status.statusGroup}<span style={{  fontSize: "15px",color:"black" }}>{` : ${item?.status || "N/A"}`}</span></h5>
                                               
                                                <p style={{ marginTop: "-4px", fontWeight: "bold", fontSize: "15px",marginBottom:"5px" }}>
                                                    {item?.remarks || "N/A"}
                                                </p>
                                            </div>
                                        </VerticalTimelineElement>
                                    );
                                });
                            })()
                        }
                    </VerticalTimeline>
            </Popupcard>
            </div>
    )
}

export default StatusTrackingForCO;















// import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
// import 'react-vertical-timeline-component/style.min.css';
// import classes from "./StatusTracking.module.css";
// import { useCallback, useEffect, useState } from 'react';
// import useFetch from 'use-http';
// import api from '../../../Api';
// import { Col, Row } from 'react-bootstrap';
// import Popupcard from '../../../UI/cards/Popupcard';


// function StatusTrackingForCO(props) {

//     const [data, setData] = useState([])
//     const [order, setOrder] = useState(props?.statusOrder)
//     const { get, post, cache, response, loading, error } = useFetch({ data: [] });
//     useEffect(() => {
//         loadInitialData()
//     }, [props.changedNo])

//     const loadInitialData = useCallback(async () => {
//         const orderItem = props?.selectedItem;
//         const obj = await post(api + `/api/orderItemsForTest/getAllOrderItemStatusByIndentNoAndItemCode`, { ...orderItem, id: Math.random() })
//         if (response.ok) {
//             setData(obj)
//         }
//     }, [props.changedNo])

//     return (
//         <div className={classes.container}>
//             <Popupcard title={`Item-${props?.selectedItem?.productQuality} || GSM-${props?.selectedItem?.gsm} || SizeA-${props?.selectedItem?.sizeA} || SizeB-${props?.selectedItem?.sizeB}`}>
//                     <VerticalTimeline layout="1-column-left" className={`${classes.customLine} compact-timeline`}>
//                         {
//                             (() => {
//                                 const grouped = new Map();

//                                 for (const status of order) {
//                                     const groupKey = status.statusGroup;
//                                     const matchingItem = data.find(d => d.status === status.status);

//                                     if (!grouped.has(groupKey)) {
//                                         grouped.set(groupKey, { status, item: matchingItem });
//                                     } else {
//                                         const existing = grouped.get(groupKey);
//                                         if (!existing.item && matchingItem) {
//                                             grouped.set(groupKey, { status, item: matchingItem });
//                                         }
//                                     }
//                                 }

//                                 return Array.from(grouped.values()).map(({ status, item }) => {
//                                     const iconColors = {
//                                         "Order": "green",
//                                         "Deckle Matched": "green",
//                                         "Produced": "green",
//                                         "Re-Winded": "yellow",
//                                         "Sheating": "yellow",
//                                         "Wherehouse-FG": "grey",
//                                         "Dispatched": "grey"
//                                     };

//                                     const background = iconColors[status.statusGroup] || "lightgray";
//                                     const textColor = background === "yellow" ? "#000" : "#fff";

//                                     return (
//                                         <VerticalTimelineElement
//                                             key={status.rowId}
//                                              contentClassName={classes.customContent}
                                           
//                                             iconStyle={{
//                                                 background,
//                                                 color: textColor,
//                                                 display: 'flex',
//                                                 justifyContent: 'center',
//                                                 alignItems: 'center',
//                                                 fontSize: '25px',
//                                                 fontWeight: 'bold',
//                                             }}
//                                             icon={<div>{status.statusGroup === "Deckle Matched" ? "M" : status.statusGroup?.charAt(0).toUpperCase()}</div>}
//                                         >
//                                             <div style={{ marginTop: "-15px" }}>
//                                                 <h5 style={{ color: "#DC143C", fontWeight: "bold" }}>{status.statusGroup}<span style={{  fontSize: "15px",color:"black" }}>{` : ${item?.status || "N/A"}`}</span></h5>
                                               
//                                                 <p style={{ marginTop: "-4px", fontWeight: "bold", fontSize: "15px",marginBottom:"5px" }}>
//                                                     {item?.remarks || "N/A"}
//                                                 </p>
//                                             </div>
//                                         </VerticalTimelineElement>
//                                     );
//                                 });
//                             })()
//                         }
//                     </VerticalTimeline>
//             </Popupcard>
//             </div>
//     )
// }

// export default StatusTrackingForCO;

