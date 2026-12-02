import React, { useMemo, useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { format } from "date-fns";
import * as FaIcons from "react-icons/fa";
import classes from "./DcChellanPreview.module.css";

const DcChellanPreview = (props) => {
  const location = useLocation();
  const history = useHistory();

  const {
    selectedItemsListWiz = [],
    selectedItemsWiz = {},
  } = location.state || props || {};

  const [details] = useState(selectedItemsWiz);

  const [detailItem] = useState(
    selectedItemsListWiz.map((item, index) => ({
      ...item,
      uniqueId: index + 1,
    }))
  );

  const totalQty = useMemo(() => {
    return detailItem.reduce(
      (sum, item) => sum + Number(item.prodQty || 0),
      0
    );
  }, [detailItem]);

  const totalValue = useMemo(() => {
    return detailItem.reduce(
      (sum, item) => sum + Number(item.taxValue || 0),
      0
    );
  }, [detailItem]);

  const formatDate = (date) => {
    if (!date) return "-";

    try {
      return format(new Date(date), "dd/MM/yyyy");
    } catch {
      return date;
    }
  };

  return (
    <div className={classes.container}>
      {/* Header */}

      <div className={classes.header}>
        <h3>
          <FaIcons.FaEye /> View
        </h3>

        <button
          className={classes.backBtn}
          onClick={() => history.goBack()}
        >
          <FaIcons.FaArrowLeft /> Back
        </button>
      </div>

      {/* Transport Details */}

      <div className={classes.card}>
  <div className={classes.cardTitle}>
    <FaIcons.FaTruck /> Transport Details
  </div>

  <div className={classes.grid}>

    <div>
      <label>Type</label>
      <span>{details?.chellanType || "-"}</span>
    </div>

    <div>
      <label>Company</label>
      <span>{details?.company?.companyName || "-"}</span>
    </div>

    <div>
      <label>To</label>
      <span>
        {details?.toCompany?.companyName ||
          details?.supplier?.supplierName ||
          "-"}
      </span>
    </div>

    <div>
      <label>Delivery Date</label>
      <span>{formatDate(details?.chellanDate)}</span>
    </div>

    <div>
      <label>PO / JO No</label>
      <span>{details?.poJoNo || "-"}</span>
    </div>

    <div>
      <label>Delivery Address</label>
      <span>{details?.supplyPlace || "-"}</span>
    </div>

    <div>
      <label>Applicable Tax</label>
      <span>{details?.taxRate || "-"}</span>
    </div>

    <div>
      <label>E-Way Bill No</label>
      <span>{details?.ewayBillNo || "-"}</span>
    </div>

    <div>
      <label>Expected Return Date</label>
      <span>{formatDate(details?.excpDuration)}</span>
    </div>

    <div>
      <label>Transportation Mode</label>
      <span>{details?.transMode || "-"}</span>
    </div>

    <div>
      <label>Transporter Name</label>
      <span>{details?.transCompany || "-"}</span>
    </div>

    <div>
      <label>Vehicle No</label>
      <span>{details?.vechicleNo || "-"}</span>
    </div>

    <div>
      <label>Prepared By</label>
      <span>{details?.instructBy || "-"}</span>
    </div>

    <div>
      <label>Sending Through</label>
      <span>{details?.sendingThrough || "-"}</span>
    </div>

    <div className={classes.fullWidth}>
      <label>Nature Of Work / Remarks</label>
      <span>{details?.remarks || "-"}</span>
    </div>

  </div>
</div>

      {/* Item Details */}

      <div className={classes.card}>
        <div className={classes.cardTitle}>
          <FaIcons.FaBoxes /> Product Details
        </div>

        <table className={classes.table}>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Description</th>
              <th>HSE/SAC</th>
              <th>Qty</th>
              <th>Rate</th>
              <th>Tax Value</th>
            </tr>
          </thead>

          <tbody>

            {detailItem.length === 0 ? (
              <tr>
                <td colSpan="6" align="center">
                  No Items Found
                </td>
              </tr>
            ) : (
              detailItem.map((item, index) => (
                <tr key={item.uniqueId}>
                  <td>{index + 1}</td>
                  <td>{item.prodDesc}</td>
                  <td>{item.hseSacCode}</td>
                  <td align="right">{item.prodQty}</td>
                  <td align="right">{item.prodRate}</td>
                  <td align="right">
                    {Number(item.taxValue || 0).toFixed(2)}
                  </td>
                </tr>
              ))
            )}

          </tbody>

          <tfoot>
            <tr>
              <th colSpan="3">Total</th>
              <th align="right">{totalQty}</th>
              <th></th>
              <th align="right">{totalValue.toFixed(2)}</th>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default DcChellanPreview;