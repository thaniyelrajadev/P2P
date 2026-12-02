import React, { useCallback, useEffect, useState } from "react";
import * as FaIcons from "react-icons/fa";
import Table from "../../Components/tables/Table";
import CommonStepper from "../../Components/CommonStepper/CommonStepper";
import { DcReturnItemsTable } from "./DcReturnItemsTable";
import classes from "./DcReturnApproval.module.css";
import { useHistory, useLocation } from "react-router-dom/cjs/react-router-dom.min";
import { useFetch } from "use-http";
import api from "../../Api";
import { generateToken } from "../../Components/GenerateToken";
import ApprovalLoader from "../../Components/ApproveTable/ApprovalLoader";
import ApprovalSuccessTick from "../../Components/ApproveTable/ApprovalSuccessTick";



const DcReturnApproval = (props) => {


  const location = useLocation();


  const {

    selectedItemsListWiz = false,
    selectedItemsWiz = false,
    formType = "approve"
  } = location.state || props || {};


  const { get, post, response, loading, error } = useFetch({ data: [] });
  const history = useHistory()

  const [step, setStep] = useState(formType === "approve" ? 1 : 2);


  const [editingId, setEditingId] = useState(null);
  // const [reqData, setReqData] = useState([]);
  const [reqData, setReqData] = useState(selectedItemsListWiz ? selectedItemsListWiz : []);
  const [batchData, setBatchData] = useState([]);
  const [editQty, setEditQty] = useState("");
  const [editReqQty, setEditReqQty] = useState("");
  const [isApproving, setIsApproving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [actionType, setActionType] = useState("success");
  const [reloadKey, setReloadKey] = useState(0);

  const steps = [
    { title: "Return Items", icon: <FaIcons.FaBoxes /> },
    { title: "Batch Approval", icon: <FaIcons.FaCheckCircle /> }
  ];

  /* START EDIT */

  const startEdit = (row) => {
    console.log(row.approveQty, "approve ==>", row.approvalId)
    setEditingId(row.approvalId);
    setEditQty(row.approveQty);
  };
  const startReqEdit = (row) => {
    console.log(row.approveQty, "approve ==>", row.approvalId)
    setEditingId(row.approvalId);
    setEditReqQty(row.requestQty);
  };

  /* SAVE EDIT */

  /*  const saveEdit = async (approvalId)=>{
 const updateRow = {"approvalId":approvalId,approveQty:Number(editQty) }
     const updated = batchData.map(row =>
       row.approvalId === approvalId
         ? { ...row , approveQty:Number(editQty) }
         : row
     );
 
    await saveDetails(updateRow)
 
     setBatchData(updated);
     setEditingId(null);
   };
  */


  const saveEdit = async (approvalId) => {
    console.log("form type---", formType)

    let updateRow;
    const rowToEdit = batchData.find(r => r.approvalId === approvalId);

    if (formType === "approve") {

      updateRow = {
        approvalId: approvalId,
        approveQty: Number(editQty)
      };

      await saveApproveQty(updateRow);

    } else {
      const newReqQty = Number(editReqQty);
      const maxLimit = Number(rowToEdit?.dcItem?.prodQty || 0) - Number(rowToEdit?.dcItem?.returnDcReceivedQty || 0);

      if (newReqQty > maxLimit) {
        alert(`Invalid Request!. Product Qty: ${rowToEdit?.dcItem?.prodQty} |` + `Total Received: ${rowToEdit?.dcItem?.returnDcReceivedQty} ` + `Maximum allowed is ${maxLimit}`);
        return;
      }

      updateRow = {
        approvalId: approvalId,
        requestQty: Number(editReqQty)
      };

      await saveRequestQty(updateRow);

    }

    setEditingId(null);

  };


  const saveApproveQty = async (updated) => {
    //  procMaps
    setIsApproving(true)
    // const orderapi =  "/order/searchOrders";
    console.log("updated", updated)
    const orderapi = "/dcChellan/updateApproveQty";

    // const orderapi =  "/jorder/searchJo";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, updated);
    console.log("returnObject", returnObject);
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (response.ok) {
      const updatedData = batchData.map(row =>
        row.approvalId === updated.approvalId
          ? { ...row, approveQty: updated.approveQty }
          : row
      );
      setBatchData(updatedData);
      setActionType("success");
      setIsApproving(false);
      setShowSuccess(true);
    } else {
      setActionType("error");
      setIsApproving(false);
      setShowSuccess(true);
    }


  };


  const saveRequestQty = async (updated) => {

    setIsApproving(true);

    const orderapi = "/dcChellan/updateRequestQty";

    const returnObject = await post(api + orderapi, updated);
    console.log(" orderapi", orderapi)

    await new Promise((resolve) => setTimeout(resolve, 500));

    if (response.ok) {
      const updatedData = batchData.map(row =>
        row.approvalId === updated.approvalId
          ? { ...row, approveQty: updated.requestQty, requestQty: updated.requestQty }
          : row
      );

      setBatchData(updatedData);
      setActionType("success");
    } else {
      setActionType("error");
    }

    setIsApproving(false);
    setShowSuccess(true);

  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  /* APPROVE BATCH */

  const approveBatch = (batchNo) => {

    const loginUserId = localStorage.getItem("userId")
    const updateRow = { "batchNumber": batchNo, "approvedUserId": loginUserId, "random": generateToken() }
    saveBatchDetails(updateRow)

  };



  const saveBatchDetails = async (updated) => {
    //  procMaps
    setIsApproving(true)
    // const orderapi =  "/order/searchOrders";
    console.log("updated", updated)
    const orderapi = "/dcChellan/approveBatch";

    // const orderapi =  "/jorder/searchJo";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, updated);
    console.log("returnObject", returnObject);
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (response.ok) {
      const updatedObjList = batchData.map(row =>
        row.batchNumber === updated.batchNumber
          ? { ...row, status: "Approved" }
          : row
      );

      setBatchData(updatedObjList);
      setActionType("success");
      setIsApproving(false);
      setShowSuccess(true);
      // trigger reload
      setReloadKey(prev => prev + 1);
    } else {
      setActionType("error");
      setIsApproving(false);
      setShowSuccess(true);
    }


  };

  const handleQtyChange = (e) => {

    const value = e.target.value;

    // Allow empty
    if (value === "") {
      setEditQty("");
      return;
    }

    // Allow numbers and decimals only
    const regex = /^\d*\.?\d*$/;

    if (regex.test(value)) {
      setEditQty(value);
      // const currentRow = batchData.find(r => r.approvalId === editingId);
      // const totalQty = Number(currentRow?.dcItem?.prodQty || 0);
      // const receivedTotal = Number(currentRow?.dcItem?.returnDcReceivedQty || 0);
      // const maxAvailable = totalQty - receivedTotal;
      // if (Number(value) <= maxAvailable) {
      //   setEditQty(value);
      // } else {
      //   // alert("Approved quantity cannot exceed Requested quantity");
      // }
    }

  };


  const handleReqQtyChange = (e) => {

    const value = e.target.value;

    // Allow empty
    if (value === "") {
      setEditReqQty("");
      return;
    }

    // Allow numbers and decimals only
    const regex = /^\d*\.?\d*$/;

    if (regex.test(value)) {
      setEditReqQty(value);
    }

  };
  /* APPROVE ALL */

  const approveAll = async () => {
    const userId = localStorage.getItem("userId");
    const updateRow = { "approvedUserId": userId, "chellanId": selectedItemsWiz?.chellanId, "random": generateToken() }
    await saveAllBatchDetails(updateRow)



    // alert("All Batches Approved");
  };



  const saveAllBatchDetails = async (updated) => {
    //  procMaps
    setIsApproving(true)
    // const orderapi =  "/order/searchOrders";
    console.log("updated", updated)
    const orderapi = "/dcChellan/approveAllBatch";

    // const orderapi =  "/jorder/searchJo";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, updated);
    console.log("returnObject", returnObject);
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (response.ok) {
      const updated = batchData.map(row => ({
        ...row,
        status: "Approved"
      }));

      setBatchData(updated);
      setActionType("success");
      setIsApproving(false);
      setShowSuccess(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      // trigger reload
      setReloadKey(prev => prev + 1);
      history.push("/common/Dc")
    } else {
      setActionType("error");
      setIsApproving(false);
      setShowSuccess(true);
    }


  };
  /* GROUP BY BATCH */

  const groupByBatch = (data) => {

    const grouped = {};

    data.forEach(item => {
      if (!grouped[item.batchNumber]) {
        grouped[item.batchNumber] = [];
      }
      grouped[item.batchNumber].push(item);
    });

    return grouped;
  };



  const loadInitialData = useCallback(async () => {


    const orderApi = "/dcChellan/getItemsWithReqQty"
    const batchApi = "/dcChellan/getTransItemsWithStatus"
    const returnObject = await post(api + orderApi, { "chellanId": selectedItemsWiz?.chellanId, "dcStatus": "Requested", "random": generateToken() });

    const batchList = await post(api + batchApi, { "chellanId": selectedItemsWiz?.chellanId, "dcStatus": "Requested", "random": generateToken() });

    // console.log("batchList ==>", batchList)
    // if (returnObject) {
    //   setReqData(returnObject)
    //   console.log("return dc ==>===", returnObject, "chellan Id", selectedItemsWiz?.chellanId)

    // }
    // else 
    if (selectedItemsListWiz && selectedItemsListWiz.length > 0) {
      console.log(" selcted item lists==", selectedItemsListWiz)
      setReqData(selectedItemsListWiz);
    } else {
      setReqData([]);
      console.log(" empty return obj")
    }

    if (batchList) {
      setBatchData(batchList)
      console.log("batchlist", batchList)
    }
    else {
      setBatchData([])
      console.log(" empty batchlist")
    }


  }, [post, selectedItemsListWiz, selectedItemsWiz]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData, reloadKey]);// componentDidMount


  const handleComplete = () => {
    console.log("Saved")
  };

  return (

    <div className={classes.container}>
      <ApprovalLoader show={isApproving} text="Processing ..." />
      <ApprovalSuccessTick
        show={showSuccess}
        type={actionType} // "success" for approve, "error" for reject
        message={
          actionType === "error"
            ? "Failed To Save"
            : `Saved Successfully`
        }
        seconds={2}
        onComplete={() => setShowSuccess(false)}
      />


      {/* STEP 1 */}

      {formType === "approve" && step === 1 && (


        <div className={classes.card}>

          <div className={classes.header}>
            DC Return Items
          </div>

          <Table
            data={reqData}
            cols={DcReturnItemsTable()}
            rows={10}
          />

          <div className={classes.actions}>

            {/* <button
              className="btn btn-primary"
              onClick={approveAll}
            >
              Approve All Request
            </button> */}

            <button
              className="btn btn-success"
              onClick={() => setStep(2)}
              style={{ marginLeft: "10px" }}
            >
              NEXT
            </button>

          </div>

        </div>

      )}

      {/* STEP 2 */}

      {step === 2 && (

        <div className={classes.card}>

          <div className={classes.header}>
            {formType === "approve" ? "Batchwise Approval" : "Edit Batch"}
          </div>

          {Object.entries(groupByBatch(batchData)).map(([batchNo, rows]) => (

            <div key={batchNo} className={classes.batchCard}>

              <div className={classes.batchHeader}>

                <span>Batch : {batchNo}</span>

                {/* NEW EDIT PANEL */}

                {editingId && rows.some(r => r.approvalId === editingId) && ["approve"].includes(formType) && (

                  <div className={classes.editPanel}>

                    <span>Edit Approve Qty :</span>

                    <input
                      type="text"
                      value={editQty}
                      onChange={handleQtyChange}
                      className={classes.panelInput}
                    />

                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => saveEdit(editingId)}
                    >
                      Save
                    </button>

                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </button>

                  </div>

                )}
                {editingId && rows.some(r => r.approvalId === editingId) && !["approve"].includes(formType) && (

                  <div className={classes.editPanel}>

                    <span>Edit Request Qty :</span>

                    <input
                      type="text"
                      value={editReqQty}
                      onChange={handleReqQtyChange}
                      className={classes.panelInput}
                    />

                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => saveEdit(editingId)}
                    >
                      Save
                    </button>

                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </button>

                  </div>

                )}

                {formType === "approve" && (
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => approveBatch(batchNo)}
                  >
                    Approve Batch
                  </button>
                )}

              </div>

              <table className={classes.batchTable}>

                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Req Qty</th>
                    <th>Approved Qty</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {rows.map(row => (

                    <tr key={row.approvalId}
                      className={editingId === row.approvalId ? classes.editRow : ""}>

                      <td>{row?.dcItem?.prodDesc}</td>

                      {/*       <td>{row.requestQty}</td> */}
                      <span
                        className={formType !== "approve" ? classes.clickableQty : ""}
                        onClick={formType !== "approve" ? () => startReqEdit(row) : undefined}
                      >
                        {row.requestQty}
                      </span>

                      <td>

                        {/* {editingId === row.id ? (

                          <div className={classes.inlineEdit}>

<input
  type="text"
  value={editQty}
  onChange={handleQtyChange}
  className={classes.editInput}
/>

                            <button
                              className="btn btn-success btn-sm"
                              onClick={()=>saveEdit(row.id)}
                            >
                              Save
                            </button>

                            <button
                              className="btn btn-light btn-sm"
                              onClick={cancelEdit}
                            >
                              Cancel
                            </button>

                          </div>

                        ) : (

                          <span
                            className={classes.clickableQty}
                            onClick={()=>startEdit(row)}
                          >
                            {row.approveQty}
                          </span>

                        )} */}

                        <span
                          className={formType === "approve" ? classes.clickableQty : ""}
                          onClick={formType === "approve" ? () => startEdit(row) : undefined}
                        >
                          {row.approveQty}
                        </span>

                      </td>

                      <td>

                        <span className={
                          row.status === "Approved"
                            ? classes.approved
                            : classes.pending
                        }>
                          {row.status}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          ))}
          <div className={classes.actions}>

            {formType === "approve" && (
              <button
                className="btn btn-secondary"
                onClick={() => setStep(1)}
              >
                Back
              </button>
            )}

            <button
              className="btn btn-primary"
              onClick={() => history.push("/common/Dc")}
              style={{ marginLeft: "10px" }}
            >
              Home
            </button>

          </div>
        </div>

      )}

    </div>
  );
};

export default DcReturnApproval;