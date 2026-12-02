import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Clock } from "lucide-react";
import styles from "./ApprovalPage.module.css"; // Import CSS module
import { Button } from "react-bootstrap";
import api from "../../../../Api";
import * as FaIcons from 'react-icons/fa';
import { alertActions, useDispatch, useFetch, useHistory, useSelector } from "../../../../Components/CommonImports/CommonImports";

export default function ApprovalPage(props) {

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const dispatch = useDispatch();
  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };

  const history = useHistory()
  const { get, post, response, loading, error, put } = useFetch({ data: [] });
  const [approved, setApproved] = useState(props?.selectedItem?.orderStatusId >= 3);
  const [defaultValue, setDefaultValue] = useState(props?.selectedItem ? props?.selectedItem : {});

  const handleApprove = async () => {
    const obj = await post(api + `/api/orders/approveOrder`, { ...defaultValue, "Id": Math.random() })
    if (response.ok) {
      setDefaultValue({ ...obj });
      setTimeout(() => {
        // props?.setSelectedDevPath("/sales/confirmOrder")
        history.push("/sales/confirmOrder")
      }, 1000);
      // setTimeout(() => {
      //    history.push({
      //   pathname: '/sales/confirmOrder',
      //   state: { data1:[obj] }
      // });
      // }, 1000);
      setApproved(true)
    }
  };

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
            <div className="d-flex justify-content-end align-items-start gap-2">
              <FaIcons.FaRupeeSign
                className="text-primary fs-4"
                title="View Payments"
                style={{ cursor: "pointer" }}
                onClick={() => AlertHandler("This feature is currently under maintenance.", "success")}
              />
              <FaIcons.FaExclamationCircle
                className="text-danger fs-4"
                title="Pending Order"
                style={{ cursor: "pointer" }}
                onClick={() => AlertHandler("This feature is currently under maintenance.", "success")}
              />
            </div>
            <div className="flex justify-center mb-15 text-purple-700">
              <Clock className="w-12 h-12 animate-pulse" />
            </div>
            <h1 className="text-2xl font-bold text-purple-800 mb-3">
              Order Pending Approval
            </h1>
            {/* {userType=="ClientUser"?(<></>):( */}
            <><p className="text-gray-700 text-md mb-6">
              Please review and approve the order.
            </p>
              <Button variant="primary"
                onClick={handleApprove}
                disabled={props?.selectedItem ? (props?.selectedItem?.orderStatusId > 1 ? false : true) : true}
              >
                Approve Order
              </Button></>
            {/* )} */}
          </>
        ) : (
          <>
            <div className="flex justify-center mb-4 text-green-600">
              <CheckCircle className="w-14 h-14 animate-bounce " />
            </div>
            <h1 className="text-2xl font-bold text-green-700 mb-3">
              Order Approved!
            </h1>
            <p className="text-gray-700 text-md mb-2 mr-15]">
              <span className="font-semibold">Approved By:</span>{defaultValue?.approvedBy}
            </p>
            <p className="text-gray-700 text-md">
              <span className="font-semibold">Approved Date:</span>{" "}
              {new Date(defaultValue?.approvedDate).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </>
        )}

      </motion.div>
    </motion.div>
  );
}