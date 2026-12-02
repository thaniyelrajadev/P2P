import React, { useCallback, useEffect, useState } from "react";
import classes from "./JumboMapping.module.css";
import { FaArrowLeft, FaSearch } from "react-icons/fa";
import {
  useFetch,
  api,
} from "../../../Components/CommonImports/CommonImports";
import { generateToken } from "../../../Components/GenerateToken";
import { useFormatDate } from "../../../Components/hooks/useFormatDate";

export default function JumboMapping() {
  const { post } = useFetch({ data: [] });
  const { formatDate } = useFormatDate();

  // ================= NEW STATE =================
  const [step, setStep] = useState(1); // 1 = selection, 2 = review
  const [stagedMappings, setStagedMappings] = useState([]);

  // ================= OLD STATE =================
  const [search, setSearch] = useState("");
  const [selectedJumbo, setSelectedJumbo] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  // const [selectedSets, setSelectedSets] = useState(new Set());
  // const [groupSelections, setGroupSelections] = useState({});
  const [groupSelections, setGroupSelections] = useState({});
  const [jumboList, setJumboList] = useState([]);
  const [childReels, setChildReels] = useState([]);
  const [loading, setLoading] = useState(false);

  /* ================= LOAD ================= */
  const loadInitialData = useCallback(async () => {
    const res = await post(api + "/jumbo/search", {
      random: generateToken(),
    });
    setJumboList(res || []);
  }, [post]);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadChildReels = async (item) => {
    const res = await post(api + "/machineOrder/bygsmproduct", {
      gsm: item.gsm,
      product: item.product,
      random: generateToken(),
    });
    setChildReels(res || []);
  };



  /* ================= GROUP ================= */
  /* const groupedData = childReels.reduce((acc, reel) => {
    const group = reel.groupNumber || "DEFAULT";
    const set = reel.setNumber || "SET-1";
    const uniqueSetId = `${group}__${set}`;

    if (!acc[group]) acc[group] = {};
    if (!acc[group][uniqueSetId]) acc[group][uniqueSetId] = [];

    acc[group][uniqueSetId].push({
        id: reel.childId,
        sizeA: reel.sizeA,
        sizeB: reel.sizeB,
        weightMt: Number(reel.weightMt || 0),
      
        //  ADD THESE
        orderNumber: reel.orderNumber,
        length: reel.length,
        maNumber: reel.manufacturingAdviceNo,
      });

    return acc;
  }, {}); */

  /* ================= GROUP ================= */
const groupedData = childReels.reduce((acc, reel) => {
  const group = reel.groupNumber || "DEFAULT";
  const set = reel.setNumber || "SET-1";
  const uniqueSetId = `${group}__${set}`;

  if (!acc[group]) {
    acc[group] = {
      sets: {},
      sampleRows: [],
    };
  }

  if (!acc[group].sets[uniqueSetId]) {
    acc[group].sets[uniqueSetId] = [];
  }

  const rowObj = {
    id: reel.childId,
    sizeA: reel.sizeA,
    sizeB: reel.sizeB,
    weightMt: Number(reel.weightMt || 0),
    orderNumber: reel.orderNumber,
    length: reel.length,
    maNumber: reel.manufacturingAdviceNo,
  };

  acc[group].sets[uniqueSetId].push(rowObj);

  return acc;
}, {});

const handleGroupQtyChange = (
  jumboItemId,
  groupKey,
  value,
  max
) => {
  const qty = Number(value || 0);

  if (qty > max) return;

  setGroupSelections((prev) => ({
    ...prev,

    [jumboItemId]: {
      ...(prev[jumboItemId] || {}),
      [groupKey]: qty,
    },
  }));
};


  /* ================= SEARCH ================= */
  const filteredJumbos = jumboList.filter((j) =>
    j.jumboNumber?.toLowerCase().includes(search.toLowerCase())
  );


  
  /* ================= SELECT ================= */
 


  /* ================= WEIGHT ================= */
 /*  const getSelectedWeight = () => {
    let total = 0;

    Object.values(groupedData).forEach((sets) => {
      Object.keys(sets).forEach((setKey) => {
        if (selectedSets.has(setKey)) {
          sets[setKey].forEach((r) => (total += r.weightMt));
        }
      });
    });

    return total;
  };
 */

  const getSelectedWeight = () => {
    let total = 0;
  
    Object.keys(groupedData).forEach((groupKey) => {
      const group = groupedData[groupKey];
  
      const qty = Number(
        groupSelections[selectedItem?.jumboItemId]?.[groupKey] || 0
      );
  
      const allSets = Object.keys(group.sets);
  
      const selectedSetIds = allSets.slice(0, qty);
  
      selectedSetIds.forEach((setId) => {
        group.sets[setId].forEach((r) => {
          total += r.weightMt;
        });
      });
    });
  
    return total;
  };
  const totalWeight = Number(getSelectedWeight().toFixed(2));

  const isOverWeight =
    selectedItem &&
    totalWeight > Number(selectedItem.availableWeightMt || 0);

  /* ================= ADD TO STAGING ================= */
  const handleAddToSelection = () => {
    if (!selectedItem) return;
  
    const reels = [];
  
    const selectedGroups = [];
  
    Object.keys(groupedData).forEach((groupKey) => {
      const qty = Number(
        groupSelections[selectedItem?.jumboItemId]?.[groupKey] || 0
      );
  
      if (qty <= 0) return;
  
      const allSetIds = Object.keys(groupedData[groupKey].sets);
  
      const selectedSetIds = allSetIds.slice(0, qty);
  
      selectedGroups.push({
        groupKey,
        qty,
        selectedSetIds,
      });
  
      selectedSetIds.forEach((setId) => {
        groupedData[groupKey].sets[setId].forEach((r) => {
          reels.push({
            childReelId: r.id,
            weightMt: Number(r.weightMt.toFixed(3)),
          });
        });
      });
    });
  
    if (reels.length === 0) return;
  
    const entry = {
      jumboNumber: selectedJumbo.jumboNumber,
      jumboItemId: selectedItem.jumboItemId,
      product: selectedItem.product,
      gsm: selectedItem.gsm,
      groupedData,
      selectedGroups,
      reels,
    };
  
    setStagedMappings((prev) => [...prev, entry]);
  
    
    setSelectedItem(null);
    setChildReels([]);
  };

  /* ================= FINAL SAVE ================= */
  const handleFinalSave = async () => {
    const payload = stagedMappings.flatMap((entry) =>
      entry.reels.map((r) => ({
        jumboItemId: entry.jumboItemId,
        childReelId: r.childReelId,
        weightMt: r.weightMt,
      }))
    );

    try {
      setLoading(true);
      await post(api + "/mapping/bulkcreate", payload);

      alert("Saved successfully");

      // reset all
      setStagedMappings([]);
      setSelectedJumbo(null);
      setSelectedItem(null);
      setGroupSelections({});
      setChildReels([]);
      setStep(1);

      loadInitialData();
    } catch {
      alert("Save failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= BACK ================= */
  const handleBack = () => {
    setSelectedJumbo(null);
    setSelectedItem(null);
    setChildReels([]);
  };

  return (
    <div className={classes.container}>
      {/* HEADER */}
      <div className={classes.headerBar}>
        <div className={classes.title}>Jumbo Roll Mapping</div>

        <div className={classes.searchBox}>
          <div className={classes.searchInputWrapper}>
            <FaSearch className={classes.searchIcon} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Jumbo Roll..."
            />
          </div>
        </div>
      </div>

      {/* ================= STEP 1 ================= */}
      {step === 1 && (
        <>
          {!selectedJumbo && (
            <div className={classes.section}>
              <table className={classes.table}>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Number</th>
                    <th>Deckle</th>
                    <th>Speed</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredJumbos.map((j) => (
                    <tr key={j.jumboNumber} onClick={() => setSelectedJumbo(j)}>
                      <td>{formatDate(j.jumboDate, "d MMM yyyy")}</td>
                      <td>{j.jumboNumber}</td>
                      <td>{j.deckleTotal}</td>
                      <td>{j.reelSpeed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {selectedJumbo && (
            <div className={classes.section}>
              <div className={classes.backBar} onClick={handleBack}>
                <FaArrowLeft size={22} color="#1976d2" />
                <span>({selectedJumbo.jumboNumber})</span>
              </div>

              <table className={classes.table}>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>GSM</th>
                    <th>Size A</th>
                    <th>Size B</th>
                    <th>Total Weight</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedJumbo.items?.map((item) => (
                    <tr
                      key={item.jumboItemId}
                      onClick={() => {
                        setSelectedItem(item);
                        loadChildReels(item);
                      }}
                      className={
                        selectedItem?.jumboItemId === item.jumboItemId
                          ? classes.activeRow
                          : ""
                      }
                    >
                      <td>{item.product}</td>
                      <td>{item.gsm}</td>
                      <td>{item.sizeA}</td>
                      <td>{item.sizeB}</td>
                      <td>{item.totalWeightMt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* GROUP UI SAME */}
          {selectedItem && (
           <div className={classes.setGrid}>
           {Object.keys(groupedData).map((groupKey) => {
             const group = groupedData[groupKey];
         
             const allSetIds = Object.keys(group.sets);
         
             const totalSets = allSetIds.length;
         
             const sampleSet = group.sets[allSetIds[0]] || [];
         
             return (
               <div key={groupKey} className={classes.groupCard}>
                 <div className={classes.groupHeader}>
                   <div>{groupKey}</div>
         
                   <div className={classes.groupInfo}>
                     Total Sets : {totalSets}
                   </div>
                 </div>
         
                 <div className={classes.selectionBar}>
                   <label>Select Sets</label>
         
                   <input
                     type="number"
                     min={0}
                     max={totalSets}
                     value={
                      groupSelections[selectedItem?.jumboItemId]?.[groupKey] || ""
                    }
                     onChange={(e) =>
                      handleGroupQtyChange(
                        selectedItem.jumboItemId,
                        groupKey,
                        e.target.value,
                        totalSets
                     )
                     }
                     className={classes.qtyInput}
                   />
                 </div>
         
                 <div className={classes.setCard}>
                  {/*  <div className={classes.setHeader}>
                     Sample Structure
                   </div> */}
         
                   <div className={classes.tableWrapper}>
                     <table className={classes.table}>
                       <thead>
                         <tr>
                           <th>Size A</th>
                           <th>Size B</th>
                           <th>Order No</th>
                           <th>MA No</th>
                           <th>Length</th>
                           <th>Weight</th>
                         </tr>
                       </thead>
         
                       <tbody>
                         {sampleSet.map((r, idx) => (
                           <tr key={idx}>
                             <td>{r.sizeA}</td>
                             <td>{r.sizeB}</td>
                             <td>{r.orderNumber}</td>
                             <td>{r.maNumber}</td>
                             <td>{r.length}</td>
                             <td>{r.weightMt}</td>
                           </tr>
                         ))}
                       </tbody>
                     </table>
                   </div>
                 </div>
               </div>
             );
           })}
         </div>
          )}

          {/* ACTION */}
          {(
  Object.keys(
    groupSelections[selectedItem?.jumboItemId] || {}
  ).length > 0 ||
  stagedMappings.length > 0
) && (
  <div className={classes.actionBar}>
    <div>
      <div className={classes.weightInfo}>
        Total: {totalWeight} / {selectedItem?.availableWeightMt}
      </div>

      {isOverWeight && (
        <div className={classes.errorText}>
          Weight exceeded!
        </div>
      )}
    </div>

    <div style={{ display: "flex", gap: "10px" }}>
      <button
        onClick={handleAddToSelection}
        disabled={
          isOverWeight ||
          loading ||
          !Object.values(
            groupSelections[selectedItem?.jumboItemId] || {}
          ).some((v) => Number(v) > 0)
        }
        className={classes.mapBtn}
      >
        Add Selection
      </button>

      {/* ? REVIEW BUTTON */}
      <button
        onClick={() => setStep(2)}
        className={classes.reviewBtn}
        disabled={stagedMappings.length === 0}
      >
        Review ({stagedMappings.length})
      </button>
    </div>
  </div>
)}
        </>
      )}

      {/* ================= STEP 2 REVIEW ================= */}
      {step === 2 && (
  <div className={classes.section}>
    <div
      className={classes.backBar}
      onClick={() => setStep(1)}
    >
      <FaArrowLeft />
      Review Selection
    </div>

    {stagedMappings.map((entry, i) => (
      <div key={i} className={classes.section}>

        {/* HEADER */}
        <div className={classes.reviewHeader}>
          <h4>
            {entry.jumboNumber} | {entry.product} ({entry.gsm})
          </h4>
        </div>

        <div className={classes.setGrid}>
          {entry.selectedGroups.map((g, idx) => {

            const sampleSet =
              entry.groupedData[g.groupKey]
                ?.sets[g.selectedSetIds[0]] || [];

            return (
              <div key={idx} className={classes.groupCard}>

                <div className={classes.groupHeader}>
                  {g.groupKey}
                </div>

                <div className={classes.selectionBar}>
                  <div>
                    Selected Sets : <b>{g.qty}</b>
                  </div>

                  <div>
                    Total Rows :
                    <b>
                      {" "}
                      {g.qty * sampleSet.length}
                    </b>
                  </div>
                </div>

                <div className={classes.setCard}>
                  {/* <div className={classes.setHeader}>
                    Sample Structure
                  </div> */}

                  <div className={classes.tableWrapper}>
                    <table className={classes.table}>
                      <thead>
                        <tr>
                          <th>Size A</th>
                          <th>Size B</th>
                          <th>Order No</th>
                          <th>MA No</th>
                          <th>Length</th>
                          <th>Weight</th>
                        </tr>
                      </thead>

                      <tbody>
                        {sampleSet.map((r, index) => (
                          <tr key={index}>
                            <td>{r.sizeA}</td>
                            <td>{r.sizeB}</td>
                            <td>{r.orderNumber}</td>
                            <td>{r.maNumber}</td>
                            <td>{r.length}</td>
                            <td>{r.weightMt}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    ))}

    <div className={classes.actionBar}>
      <button
        onClick={() => setStep(1)}
        className={classes.mapBtn}
      >
        Add More
      </button>

      <button
        onClick={handleFinalSave}
        className={classes.mapBtn}
        disabled={loading}
      >
        {loading ? "Saving..." : "Save All"}
      </button>
    </div>
  </div>
)}
    </div>
  );
}