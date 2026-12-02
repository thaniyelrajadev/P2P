import React, { useState, useEffect, useCallback, useRef } from "react";
import { useLocation } from "react-router-dom";
import  Stepper from "../../Components/Stepper"; // your stepper component
import Table from "../../Components/tables/Table";
import * as FaIcons from "react-icons/fa";
import classes from "./DelChellan.module.css";
import { ApproveDcItemTable } from "./ApproveDcItemTable";
import IapprovalTable from "../ApprovalPageCommon/IapprovalTable";
import GatePassApproveTable from "./GatePassApproveTable";
import { useSelector } from "react-redux";
import api from "../../Api";
import { useFetch } from "use-http";
import { useDispatch } from "react-redux";
import { alertActions } from "../../store/alert-slice";
import ApproveTable from "../../Components/ApproveTable/ApproveTable";
import ApprovalLoader from "../../Components/ApproveTable/ApprovalLoader";
import ApprovalSuccessTick from "../../Components/ApproveTable/ApprovalSuccessTick";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

const ApproveGatePass = () => {

  const location = useLocation();
  const history = useHistory()
  const {
    selectedItemsWiz = {},
    selectedItemsListWiz = [],
  } = location.state || {};


  const { get, post, response, loading, error } = useFetch();
  const [defaultValues, setDefaultValues] = useState({});
  const [items, setItems] = useState([]);
  const [approvals, setApprovals] = useState([]);
  const [isApproving, setIsApproving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [actionType, setActionType] = useState("success"); // default to success
  const [approvalName, setApprovalName] = useState(""); // add this

  const remarksRef = useRef(null)

  const loadInitialCustomers = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedcusts = await post(api+"/approvalHist/listApprovals",{processName:selectedItemsWiz?.processName,approvalProcessId:selectedItemsWiz?.chellanId,random:Math.random()});
    
    if(response.ok && loadedcusts.length > 0){

    setApprovals(loadedcusts);
   
    }
    
  }, []);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData1] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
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

   useEffect(() => { loadInitialCustomers() }, [])

  useEffect(() => {

    if (selectedItemsWiz) {
      setDefaultValues(selectedItemsWiz);
    }

    if (selectedItemsListWiz) {
      const mappedItems = selectedItemsListWiz.map((item, index) => ({
        ...item,
        uniqueId: index + 1,
      }));
      setItems(mappedItems);
    }

  }, [selectedItemsWiz, selectedItemsListWiz]);


  const canUserApprove = (approvals, userId, roleId, department) => {
    if (!approvals || approvals.length === 0) return false;
  
    return approvals.some((rowData) => {
      if (rowData.isApproved === 1 || rowData.isCancelled === 1) return false;
      if (rowData.showApproval !== 1) return false;
  
      const auth = rowData.authoriy;
  
      if (auth.approvalType === "Role Wise") {
  
        if (auth.isDepartmentSpecific === "Yes") {
  
          if (!department.split(',').includes(`${rowData.departmentId}`)) {
            return false;
          }
  
          if (auth.roleId.toString().split(",").includes(roleId)) {
            return true;
          }
  
          if (
            auth.secondaryStatus === "Yes" &&
            auth.secondaryUserId.split(",").includes(userId)
          ) {
            return true;
          }
  
        } else {
  
          if (auth.roleId.split(",").includes(roleId)) {
            return true;
          }
  
          if (
            auth.secondaryStatus === "Yes" &&
            auth.secondaryUserId.split(",").includes(userId)
          ) {
            return true;
          }
  
        }
  
      } else {
  
        if (auth.userId.split(",").includes(userId)) {
          return true;
        }
  
        if (
          auth.secondaryStatus === "Yes" &&
          auth.secondaryUserId.split(",").includes(userId)
        ) {
          return true;
        }
  
      }
  
      return false;
    });
  };


  


  const allSteps = [
    {
      id: "transport",
      title: "Transport Details",
      icon: <FaIcons.FaTruck />,
      render: () => (
        <table className={classes.table}>
          <tbody>

            <tr>
              <td><b>Type</b></td>
              <td>{defaultValues?.chellanType || "-"}</td>

              <td><b>Company</b></td>
              <td>{defaultValues?.company?.companyName || "-"}</td>

              <td><b>Supplier</b></td>
              <td>{defaultValues?.supplier?.supplierName || defaultValues?.toCompany?.companyName || "-"}</td>
            </tr>

            <tr>
              <td><b>Chellan Date</b></td>
              <td>{defaultValues?.chellanDate || "-"}</td>

              <td><b>Tax</b></td>
              <td>{defaultValues?.taxRate || "-"}</td>

              <td><b>Supply Place</b></td>
              <td>{defaultValues?.supplyPlace || "-"}</td>
            </tr>

            <tr>
              <td><b>Eway Bill</b></td>
              <td>{defaultValues?.ewayBillNo || "-"}</td>

              <td><b>PO / JO No</b></td>
              <td>{defaultValues?.poJoNo || "-"}</td>

              <td><b>Expected Duration</b></td>
              <td>{defaultValues?.excpDuration || "-"}</td>
            </tr>

          </tbody>
        </table>
      ),
    },

    {
      id: "items",
      title: "Gate Pass Items",
      icon: <FaIcons.FaList />,
      render: () => {
        console.log("Gate Pass Items Step Clicked");
        console.log("Items State:", items);
    
        return (
          <ApproveTable
            data={items}
            cols={ApproveDcItemTable()}
            striped
            rows={50}
          />
        );
      },
    },
     {
      id: "approvals",
      title: "Approvals",
      icon: <FaIcons.FaCheckCircle />,
      render: () => {
        const allowApprove = canUserApprove(
          approvals,
          localStorage.userId,
          localStorage.roleId,
          localStorage.departmentIds
        );

        const approvalRow = approvals.find(
          (row) => row.showApproval === 1 && row.isApproved === 0 && row.isCancelled === 0
        );

        const handleApprovalAction = async (approvalRow, action) => {
          if (!approvalRow) return;

          setIsApproving(true);
          setApprovalName(approvalRow?.authoriy?.approvalStatusName || "Approved");

 

          const payload = {
            approvalHistoryId: approvalRow.approvalHistoryId,
            isApproved: action === "approve" ? 1 : 0,
            isCancelled: action === "reject" ? 1 : 0,
            approvedBy: localStorage.userId,
            // ? read current textarea value on submit
            approverRemarks: remarksRef.current?.value || "",
            id: approvalRow.id,
          };

          try {
            
            const orderapi = "/approvalHist/updateRgpNrgpApproval";
    const returnObject = await post(api + orderapi, payload);
            await new Promise((resolve) => setTimeout(resolve, 1000));

            if (returnObject?.error) {
              console.error("Backend Error:", returnObject.error);
              setActionType("error");
              setIsApproving(false);
              setShowSuccess(true);
             
            } else {
              // successful approval/reject
              setActionType(action === "reject" ? "success" : "success");
              setIsApproving(false);
              setShowSuccess(true);
            }
          } catch (err) {
            console.error("Approval Error:", err);
          } finally {
            setIsApproving(false);
          }
        };

        return (
          <>
            <ApproveTable data={approvals} cols={GatePassApproveTable()} rows={10} />

            {allowApprove && approvalRow && (
              <div className={classes.approveWrapper} style={{ flexDirection: "column", gap: "10px" }}>
                <textarea
                  ref={remarksRef}
                  className={classes.remarksInput}
                  placeholder="Enter remarks here..."
                  rows={3}
                  style={{ width: "300px", padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
                />

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    className={classes.approveBtn}
                    onClick={() => handleApprovalAction(approvalRow, "approve")}
                  >
                    <FaIcons.FaCheckCircle className={classes.approveIcon} />
                    {approvalRow?.authoriy?.approvalName || "Approve"}
                  </button>

                  <button
                    className={classes.rejectBtn}
                    onClick={() => handleApprovalAction(approvalRow, "reject")}
                  >
                    <FaIcons.FaTimesCircle className={classes.rejectIcon} />
                    Reject
                  </button>
                </div>
              </div>
            )}
          </>
        );
      },
    },
  ];


  return (
    <div className={classes.container}>
      <ApprovalLoader show={isApproving} />
      <ApprovalSuccessTick
  show={showSuccess}
  type={actionType} // "success" for approve, "error" for reject
  message={
    actionType === "error"
      ? "Failed To Save"
      : `${approvalName} Successfully`
  }
  seconds={2}
  onComplete={() => history.push("/common/Dc")}
/>
      <Stepper steps={allSteps} />
    </div>
  );
};

export default ApproveGatePass;