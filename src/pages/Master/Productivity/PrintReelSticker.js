
import React, { useState, useEffect, useMemo, useRef } from "react";
import { useDispatch } from "react-redux";
import useFetch from "use-http";
import { useReactToPrint } from "react-to-print";

import {
  FaPrint,
  FaSearch,
  FaEye,
  FaArrowLeft,
  FaTimes,
} from "react-icons/fa";

import classes from "./BookChildReel.module.css";
import DataTable from "./DataTable";
import ReelSticker from "./ReelSticker";
import RollSticker from "./RollSticker";

import { alertActions } from "../../../store/alert-slice";
import api from "../../../Api";
import { generateToken } from "../../../Components/GenerateToken";

// --------------------------------------------------
// CONFIGURATION
// --------------------------------------------------

const LOGO_SRC = "/logo.png";

// --------------------------------------------------
// HELPER FUNCTIONS
// --------------------------------------------------

const getResponseData = (res) => {
  if (Array.isArray(res)) {
    return res;
  }

  if (Array.isArray(res?.data)) {
    return res.data;
  }

  return [];
};

// Map actual RollChildReel API response to ReelSticker
const toReelStickerData = (row) => {

  const qcType =
    row.jumboMixItemId != null
      ? "Mix"
      : "Prime";

  const location =
    row.locationMaster?.locationName ||
    row.locationMaster?.name ||
    row.locationMaster?.location ||
    row.locationId ||
    "";

  const zone =
    row.zoneMaster?.zoneName ||
    row.zoneMaster?.name ||
    row.zoneMaster?.zone ||
    row.zoneId ||
    "";

  return {
    reelNo: row.childRefNo,
    product: row.product,
    gsm: row.gsm,
    order: row.orderNumber,
    customer: row.consigneeName,

    sizeA: row.sizeA,
    sizeB: row.sizeB,

    orderType: row.orderType || "",

    weight: row.actWeight,
    outerDiameter: row.outerDia,

    location,
    zone,
    qcType,
  };
};

// Map JumboSchedItemMap response to RollSticker
const toRollStickerData = (item) => ({
  company: "SRIPATHI PAPER BOARD",

  parentRollNo: item.jumboNumber,

  // These fields are not present in the supplied
  // JumboSchedItemMap entity.
  lotNo: "",
  date: "",

  quality: item.product,
  product: item.product,

  gsm: item.gsm,

  rate: item.deckle,
  deckleWidth: item.deckle,

  actWeightMt: item.weightMt,
  calWeight: "",
});

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

const BookChildReel = () => {

  const dispatch = useDispatch();

  const { get, post, loading } = useFetch(api, {
    cachePolicy: "no-cache",
  });

  // MA mapping records
  const [maList, setMaList] = useState([]);

  // Selected MA mapping
  const [selectedMap, setSelectedMap] = useState(null);

  // Child reel records
  const [childReels, setChildReels] = useState([]);

  // Search
  const [searchInput, setSearchInput] = useState("");

  // Loading states
  const [childLoading, setChildLoading] = useState(false);

  // Print
  const printAreaRef = useRef(null);
  const [printJob, setPrintJob] = useState(null);

  // --------------------------------------------------
  // ALERT
  // --------------------------------------------------

  const showAlert = (message, type = "success") => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  // --------------------------------------------------
  // 1. INITIAL LOAD - FETCH MA MAPPING
  // --------------------------------------------------

  useEffect(() => {
    fetchMaList();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchMaList = async () => {
    try {

      const res = await post("/jumbo/map-items", {
        mapStatusId: 101,
      });

      const list = getResponseData(res);

      setMaList(list);

    } catch (error) {

      console.error("Failed to fetch MA mapping records", error);

      showAlert("Failed to load MA mapping records.", "danger");
    }
  };

  // --------------------------------------------------
  // 2. VIEW - FETCH CHILD REELS
  // --------------------------------------------------

  const handleViewChildReels = async (item) => {

    if (!item?.jumboItemId) {
      showAlert("Jumbo Item ID is missing.", "danger");
      return;
    }

    setSelectedMap(item);

    setChildReels([]);

    setChildLoading(true);

    try {

        const res = await post("/jumbo/child-reels", {jumboItemId: item.jumboItemId, itemMapId: item?.itemMapId, "random" : generateToken()});

      const data = getResponseData(res);

      setChildReels(data);

    } catch (error) {

      console.error("Failed to fetch child reels", error);

      showAlert("Failed to load child reels.", "danger");

    } finally {

      setChildLoading(false);
    }
  };

  // --------------------------------------------------
  // 3. BACK TO MA LIST
  // --------------------------------------------------

  const handleBackToList = () => {

    setSelectedMap(null);

    setChildReels([]);

    setSearchInput("");

  };

  // --------------------------------------------------
  // 4. SEARCH MA MAPPING
  // --------------------------------------------------

  const filteredMaList = useMemo(() => {

    const term = searchInput.trim().toLowerCase();

    if (!term) {
      return maList;
    }

    return maList.filter((item) => {

      return (
        String(item.jumboNumber || "")
          .toLowerCase()
          .includes(term) ||

        String(item.manufacturingAdviceNo || "")
          .toLowerCase()
          .includes(term) ||

        String(item.product || "")
          .toLowerCase()
          .includes(term) ||

        String(item.setNumber || "")
          .toLowerCase()
          .includes(term)
      );

    });

  }, [maList, searchInput]);

  // --------------------------------------------------
  // 5. PRINT PARENT ROLL STICKER
  // --------------------------------------------------

  const handlePrintRollSticker = (item) => {

    if (!item) {
      return;
    }

    setPrintJob({
      type: "roll",
      items: [item],
    });

  };

  // --------------------------------------------------
  // 6. PRINT SINGLE CHILD REEL
  // --------------------------------------------------

  const handlePrintChildSticker = (row) => {

    if (!row) {
      return;
    }

    setPrintJob({
      type: "reel",
      items: [row],
    });

  };

  // --------------------------------------------------
  // 7. PRINT ALL CHILD REELS
  // --------------------------------------------------

  const handlePrintAllChildStickers = () => {

    if (!childReels.length) {

      showAlert("No child reels available to print.", "danger");

      return;
    }

    setPrintJob({
      type: "reel",
      items: childReels,
    });

  };

  // --------------------------------------------------
  // 8. REACT TO PRINT
  // --------------------------------------------------

  const handlePrint = useReactToPrint({
    contentRef: printAreaRef,

    documentTitle:
      printJob?.type === "roll"
        ? "Roll Sticker"
        : "Reel Stickers",

    pageStyle:
      printJob?.type === "roll"
        ? `
          @page {
            size: 105mm 148mm;
            margin: 0;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            box-sizing: border-box;
          }

          html, body {
            margin: 0;
            padding: 0;
          }

          .print-page {
            width: 105mm;
            height: 147mm;
            overflow: hidden;
            page-break-after: always;
            break-after: page;
          }

          .print-page:last-child {
            page-break-after: auto;
            break-after: auto;
          }
        `
        : `
          @page {
            size: 100mm 120mm;
            margin: 0;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            box-sizing: border-box;
          }

          html, body {
            margin: 0;
            padding: 0;
          }

          .print-page {
            width: 100mm;
            height: 120mm;
            overflow: hidden;
            page-break-after: always;
            break-after: page;
          }

          .print-page:last-child {
            page-break-after: auto;
            break-after: auto;
          }
        `,

    onAfterPrint: () => {
      setPrintJob(null);
    },
  });

  // Print only after sticker DOM has rendered
  useEffect(() => {

    if (printJob) {

      handlePrint();

    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [printJob]);

  // --------------------------------------------------
  // 9. MA TABLE COLUMNS
  // --------------------------------------------------

  const maColumns = [

    {
      key: "jumboNumber",
      label: "Roll No",

      render: (item) => (
        <span className={classes["roll-badge"]}>
          {item.jumboNumber || "-"}
        </span>
      ),
    },

    {
      key: "manufacturingAdviceNo",
      label: "MA No",

      render: (item) => (
        <span className={classes["ma-tag"]}>
          {item.manufacturingAdviceNo || "-"}
        </span>
      ),
    },

    {
      key: "setNumber",
      label: "Set No",
    },

    {
      key: "product",
      label: "Product",
    },

    {
      key: "gsm",
      label: "GSM",
    },

    {
      key: "deckle",
      label: "Deckle Size",

      render: (item) => item.deckle || "-",
    },

    {
      key: "sizeA",
      label: "Size A",

      render: (item) => item.sizeA ?? "-",
    },

    {
      key: "sizeB",
      label: "Size B",

      render: (item) => item.sizeB ?? "-",
    },

    {
      key: "action",
      label: "Action",

      render: (item) => (

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >

          {/* <button
            type="button"
            className={classes["download-btn"]}
            title="Print Roll Sticker"
            onClick={() => handlePrintRollSticker(item)}
          >
            <FaPrint />
          </button>
 */}
          <button
            type="button"
            className={classes["icon-btn-view"]}
            title="View Child Reels"
            onClick={() => handleViewChildReels(item)}
          >
            <FaEye />
          </button>

        </div>
      ),
    },

  ];

  // --------------------------------------------------
  // 10. CHILD REEL TABLE COLUMNS
  // --------------------------------------------------

  const childReelColumns = [

    {
      key: "jumboNumber",
      label: "Child Reel No",

      render: (row) => (
        <span className={classes["ma-tag"]}>
          {row.childRefNo || "-"}
        </span>
      ),
    },

    {
      key: "product",
      label: "Product",

      render: (row) => row.product || "-",
    },

    {
      key: "gsm",
      label: "GSM",

      render: (row) => row.gsm || "-",
    },

    {
      key: "manufacturingAdviceNo",
      label: "MA No",

      render: (row) => row.manufacturingAdviceNo || "-",
    },

    {
      key: "setNumber",
      label: "Set No",

      render: (row) => row.setNumber || "-",
    },

    {
      key: "sizeA",
      label: "Size A",

      render: (row) => row.sizeA ?? "-",
    },

    {
      key: "sizeB",
      label: "Size B",

      render: (row) => row.sizeB ?? "-",
    },

    {
      key: "calWeightMt",
      label: "Net Wgt",

      render: (row) => (
        <strong>
          {row.calWeightMt ?? 0} MT
        </strong>
      ),
    },

    {
      key: "actWeight",
      label: "Actual Wgt",

      render: (row) => (
        <strong>
          {row.actWeight ?? 0} MT
        </strong>
      ),
    },

    {
      key: "action",
      label: "Print",

      render: (row) => (

        <button
          type="button"
          className={classes["download-btn-sm"]}
          title="Print Child Reel Sticker"
          onClick={() => handlePrintChildSticker(row)}
        >
          <FaPrint />
        </button>

      ),
    },

  ];

  // --------------------------------------------------
  // 11. RENDER
  // --------------------------------------------------

  return (

    <div
      className={classes["jumbo-dashboard"]}
      style={{
        flexDirection: "column",
        overflowY: "auto",
        height: "auto",
      }}
    >

      <div
        className={classes["master-panel"]}
        style={{
          width: "100%",
        }}
      >

        {/* ------------------------------------------ */}
        {/* HEADER */}
        {/* ------------------------------------------ */}

        <div className={classes["panel-header"]}>

          <div>

            <h2>
              {selectedMap
                ? `MA NO - ${selectedMap.manufacturingAdviceNo}`
                : "Print Reel Sticker"}
            </h2>

          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >

            {selectedMap ? (

              <>

                <button
                  type="button"
                  className={classes["download-btn-secondary"]}
                  onClick={handlePrintAllChildStickers}
                  disabled={childReels.length === 0 || childLoading}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <FaPrint />
                  Print All ({childReels.length})
                </button>

                <button
                  type="button"
                  className={classes["download-btn-secondary"]}
                  onClick={handleBackToList}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <FaArrowLeft />
                  Back to List
                </button>

              </>

            ) : (

              <form
                onSubmit={(e) => e.preventDefault()}
                className={classes["search-container-box"]}
              >

                <input
                  type="text"
                  placeholder="Search Roll No / MA No / Product..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className={classes["search-input-field"]}
                />

                <button
                  type="button"
                  className={classes["search-btn-trigger"]}
                >
                  <FaSearch />
                  Search
                </button>

              </form>

            )}

          </div>

        </div>

        {/* ------------------------------------------ */}
        {/* INITIAL LOADING */}
        {/* ------------------------------------------ */}

        {loading && !selectedMap && (

          <p
            style={{
              padding: "15px",
              color: "#2563eb",
              fontWeight: "bold",
            }}
          >
            Loading MA mapping records...
          </p>

        )}

        {/* ------------------------------------------ */}
        {/* MA MAPPING TABLE */}
        {/* ------------------------------------------ */}

        {!selectedMap && !loading && (

          <div
            className={classes.previewContainer}
            style={{
              marginTop: "10px",
            }}
          >

            <div className={classes["table-responsive"]}>

              <DataTable
                columns={maColumns}
                data={filteredMaList}
                rowKey={(item) => item.itemMapId}
              />

              {filteredMaList.length === 0 && (

                <p
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#64748b",
                  }}
                >
                  No MA mapping records found.
                </p>

              )}

            </div>

          </div>

        )}

        {/* ------------------------------------------ */}
        {/* CHILD REEL DETAILS */}
        {/* ------------------------------------------ */}

        {selectedMap && (

          <div
            className={classes.previewContainer}
            style={{
              marginTop: "15px",
            }}
          >

            {childLoading ? (

              <p
                style={{
                  padding: "20px",
                  textAlign: "center",
                  color: "#2563eb",
                  fontWeight: "bold",
                }}
              >
                Loading child reels...
              </p>

            ) : childReels.length > 0 ? (

              <div className={classes["table-responsive"]}>

                <DataTable
                  columns={childReelColumns}
                  data={childReels}
                  rowKey={(row) => row.rollChildId}
                />

              </div>

            ) : (

              <p
                style={{
                  padding: "20px",
                  textAlign: "center",
                  color: "#64748b",
                }}
              >
                No child reels found for this MA mapping.
              </p>

            )}

          </div>

        )}

      </div>

      {/* -------------------------------------------- */}
      {/* HIDDEN DYNAMIC STICKER PRINT AREA */}
      {/* -------------------------------------------- */}

      <div
        style={{
          position: "fixed",
          left: "-10000px",
          top: 0,
          width: "max-content",
        }}
      >

        <div ref={printAreaRef}>

          {/* PARENT ROLL STICKER */}

          {printJob?.type === "roll" &&

            printJob.items.map((item) => (

              <div
                className="print-page"
                key={`roll-${item.itemMapId}`}
              >

                <RollSticker
                  data={toRollStickerData(item)}
                  logoSrc={LOGO_SRC}
                />

              </div>

            ))}

          {/* CHILD REEL STICKERS */}

          {printJob?.type === "reel" &&

            printJob.items.map((row) => (

              <div
                className="print-page"
                key={`reel-${row.rollChildId}`}
              >

                <ReelSticker
                  data={toReelStickerData(row)}
                  logoSrc={LOGO_SRC}
                />

              </div>

            ))}

        </div>

      </div>

    </div>

  );
};

export default BookChildReel;
