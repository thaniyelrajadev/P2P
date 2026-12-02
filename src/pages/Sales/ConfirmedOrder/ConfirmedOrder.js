import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Clock } from "lucide-react";
import styles from "./ConfirmedOrder.module.css"; // Import CSS module
import { Button } from "react-bootstrap";
import api from "../../../Api";
import { NewTable, useFetch, useHistory } from "../../../Components/CommonImports/CommonImports";
import OrderDetailsTable from "./OrderDetailsTable";

export default function ConfirmedOrder(props) {

  const history = useHistory();
  const { get, post, response, loading, error, put } = useFetch({ data: [] });
  // const [allConversionPointsFilled,setAllConverionPointsFilled]=useState(false);
  const allConversionPointsFilled = props?.orderItems?.length > 0
    && props.orderItems.every(item => item.conversionPoint !== null && item.conversionPoint !== undefined && item.conversionPoint !== '');
  const [approved, setApproved] = useState(props?.selectedItem?.orderStatusId === 4);
  const [defaultValue, setDefaultValue] = useState(props?.selectedItem ? props?.selectedItem : {})

  const handleApprove = async () => {
    const obj = await post(api + `/api/orders/confirmOrder`, { ...defaultValue, coDetails: props?.orderItems, "Id": Math.random() })
    if (obj) {
      setDefaultValue({ ...obj });
      setApproved(true);
      props?.handleFinalSubmit3(props?.selectedItem, props?.orderItems)
    }
  };

  const handleEditForReview = (action, newValue, rowData) => {
    props?.setOrderItems(prev => prev.map(p => p.uniqueId == rowData?.uniqueId ? { ...p, "conversionPoint": newValue } : p))
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className={`min-h-screen flex items-center justify-center p-4 relative overflow-hidden ${styles.animatedBg}`}
    >
      {/* Floating particles */}
      <div className="absolute w-full h-full pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className={styles.floatingCircle}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${3 + Math.random() * 3}s`,
              animationDelay: `${Math.random()}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center"
      >
        {!approved ? (
          <>
            <div className="flex justify-center mb-15 text-purple-700">
              <Clock className="w-12 h-12 animate-pulse" />
            </div>
            <h1 className="text-2xl font-bold text-purple-800 mb-3">
              Order Not Yet Confirmed
            </h1>
            {/* {userType=="ClientUser"?(<></>):( */}
            <>
              {allConversionPointsFilled ? (<><p className="text-gray-700 text-md mb-6">
                Please Confirm the order.
              </p>
                <Button variant="primary"
                  onClick={handleApprove}
                  disabled={(props?.selectedItem ? (props?.selectedItem?.orderStatusId > 1 ? false : true) : true)}
                >
                  Confirm Order
                </Button><br /><br /></>) : <p style={{ color: "red" }}>
                Please enter conversion points for all items before confirming.
              </p>}
              <NewTable cols={OrderDetailsTable(handleEditForReview, props?.conversionPoints)} data={props?.orderItems} rows={25} /><br />
              <p style={{ textAlign: "left" }}><strong style={{ textDecoration: "underline" }}>Notes</strong> : If you need to make any modification in the order, Before Confirmation, Change the Status To Created By Clicking on the Status Name in the Order List.</p>
            </>
            {/* )} */}
          </>
        ) : (
          <>
            <div className="flex justify-center mb-4 text-green-600">
              <CheckCircle className="w-14 h-14 animate-bounce " />
            </div>
            <h1 className="text-2xl font-bold text-green-700 mb-3">
              Order Confirmed!
            </h1>
            <p className="text-gray-700 text-md mb-2 mr-15]">
              <span className="font-semibold">Confirmed By:</span>{defaultValue?.confirmedBy}
            </p>
            <p className="text-gray-700 text-md">
              <span className="font-semibold">Confirmed Date:</span>{" "}
              {new Date(defaultValue?.confirmedDate).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <NewTable cols={OrderDetailsTable(handleEditForReview, props?.conversionPoints, true)} data={props?.orderItems} rows={25} /><br />
          </>
        )}

      </motion.div>
    </motion.div>
  );
}