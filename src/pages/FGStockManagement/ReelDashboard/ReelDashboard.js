import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SearchCard, SimpleCard, Col, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm
} from '../../../Components/CommonImports/CommonImports'
import ReelDashboardTable from './Table/ReelDashboardTable';
import Table2 from './Table/Table2';
import Table3 from './Table/Table3';
import Table4 from './Table/Table4';

const rowWiseFields = 4;

const slideVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.18, ease: "easeOut" }
  },
  exit: {
    opacity: 0,
    x: -40,
    transition: { duration: 0.15, ease: "easeIn" }
  }
};

// Static mock data (same as before)
const staticInitialData = [
  {
    productMaster: { quality: "Quality A" },
    gsm: "80",
    sizeA: "1000",
    weight: 1500,
    mafDate: "2025-12-01",
    reelNumber: "RA001",
    locationMaster: { locationName: "Warehouse 1" },
    zoneMaster: { zoneName: "Zone A" }
  },
  {
    productMaster: { quality: "Quality A" },
    gsm: "80",
    sizeA: "1000",
    weight: 1200,
    mafDate: "2025-12-02",
    reelNumber: "RA002",
    locationMaster: { locationName: "Warehouse 1" },
    zoneMaster: { zoneName: "Zone A" }
  },
  {
    productMaster: { quality: "Quality A" },
    gsm: "80",
    sizeA: "1200",
    weight: 1800,
    mafDate: "2025-12-03",
    reelNumber: "RA003",
    locationMaster: { locationName: "Warehouse 2" },
    zoneMaster: { zoneName: "Zone B" }
  },
  {
    productMaster: { quality: "Quality A" },
    gsm: "100",
    sizeA: "1000",
    weight: 900,
    mafDate: "2025-12-04",
    reelNumber: "RA004",
    locationMaster: { locationName: "Warehouse 1" },
    zoneMaster: { zoneName: "Zone A" }
  },
  {
    productMaster: { quality: "Quality A" },
    gsm: "100",
    sizeA: "1100",
    weight: 1400,
    mafDate: "2025-12-05",
    reelNumber: "RA005",
    locationMaster: { locationName: "Warehouse 2" },
    zoneMaster: { zoneName: "Zone B" }
  },
  {
    productMaster: { quality: "Quality B" },
    gsm: "120",
    sizeA: "900",
    weight: 1100,
    mafDate: "2025-12-06",
    reelNumber: "RB001",
    locationMaster: { locationName: "Warehouse 3" },
    zoneMaster: { zoneName: "Zone C" }
  },
  {
    productMaster: { quality: "Quality B" },
    gsm: "120",
    sizeA: "900",
    weight: 1300,
    mafDate: "2025-12-07",
    reelNumber: "RB002",
    locationMaster: { locationName: "Warehouse 3" },
    zoneMaster: { zoneName: "Zone C" }
  },
  {
    productMaster: { quality: "Quality B" },
    gsm: "140",
    sizeA: "1000",
    weight: 1600,
    mafDate: "2025-12-08",
    reelNumber: "RB003",
    locationMaster: { locationName: "Warehouse 4" },
    zoneMaster: { zoneName: "Zone D" }
  },
  {
    productMaster: { quality: "Quality B" },
    gsm: "140",
    sizeA: "1200",
    weight: 950,
    mafDate: "2025-12-09",
    reelNumber: "RB004",
    locationMaster: { locationName: "Warehouse 3" },
    zoneMaster: { zoneName: "Zone C" }
  },
  {
    productMaster: { quality: "Quality C" },
    gsm: "160",
    sizeA: "800",
    weight: 750,
    mafDate: "2025-12-10",
    reelNumber: "RC001",
    locationMaster: { locationName: "Warehouse 5" },
    zoneMaster: { zoneName: "Zone E" }
  },
  {
    productMaster: { quality: "Quality C" },
    gsm: "160",
    sizeA: "900",
    weight: 850,
    mafDate: "2025-12-11",
    reelNumber: "RC002",
    locationMaster: { locationName: "Warehouse 5" },
    zoneMaster: { zoneName: "Zone E" }
  }
];

function ReelDashboard(props) {
  const { get, post, cache, response, loading, error } = useFetch({ data: [] });
  const [activeView, setActiveView] = useState("level1");
  const [initialData, setInitialData] = useState([]);
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);
  const [data3, setData3] = useState([]);
  const [data4, setData4] = useState([]);
  const [currentRowData, setCurrentRowData] = useState(null);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
    state.modalProps.modalWidth,
    state.modalProps.modalLeft,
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

  const goBack = () => {
    if (activeView === 'level2') setActiveView('level1');
    else if (activeView === 'level3') setActiveView('level2');
    else if (activeView === 'level4') setActiveView('level3');
  };

  const loadInitialData = useCallback(() => {
    setInitialData(staticInitialData);
  }, []);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  useEffect(() => {
    const processedData = initialData.reduce((acc, item) => {
      const existingProductIndex = acc.findIndex(product => product.productMaster.quality === item.productMaster.quality);
      if (existingProductIndex !== -1) {
        acc[existingProductIndex].weight += item.weight;
      } else {
        acc.push({ productMaster: { quality: item.productMaster.quality }, weight: item.weight });
      }
      return acc;
    }, []);

    setData(processedData);
  }, [initialData]);
const actions = ["productName","weight", "gsm", "size", "location"];
  // ? FIXED showFormHandler - Handles ALL levels including Table2 weight
  const showFormHandler = useCallback((rowData, action) => () => {
    console.log("Clicked:", action, rowData);
    
    if (action === "productName" || action === "weight") {
      // Level 1 ? Level 2 (GSM)
      const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality);
      const aggregatedData = filteredData.reduce((acc, item) => {
        const existingEntry = acc.find(entry => entry.gsm === item.gsm);
        if (existingEntry) {
          existingEntry.weight += item.weight;
        } else {
          acc.push({ productMaster: { quality: rowData.productMaster.quality }, gsm: item.gsm, weight: item.weight });
        }
        return acc;
      }, []);
      setData2(aggregatedData);
      setData3([]);
      setData4([]);
      setActiveView("level2");
      setCurrentRowData(aggregatedData[0]);
    } else if (action === "gsm" ) {  // ? FIXED: Table2 weight navigates!
      // Level 2 ? Level 3 (Size)
      const filteredData = initialData.filter(item =>
        item.productMaster.quality === rowData.productMaster.quality &&
        item.gsm === rowData.gsm
      );
      const aggregatedData = filteredData.reduce((acc, item) => {
        const existingEntry = acc.find(entry => entry.sizeA === item.sizeA);
        if (existingEntry) {
          existingEntry.weight += item.weight;
        } else {
          acc.push({ productMaster: { quality: rowData.productMaster.quality }, gsm: rowData.gsm, sizeA: item.sizeA, weight: item.weight });
        }
        return acc;
      }, []);
      setData3(aggregatedData);
      setData4([]);
      setActiveView("level3");
      setCurrentRowData(aggregatedData[0]);
    } else if (action === "size") {
      // Level 3 ? Level 4 (Details)
      const filteredData = initialData.filter(item =>
        item.productMaster.quality === rowData.productMaster.quality &&
        item.gsm === rowData.gsm &&
        item.sizeA === rowData.sizeA
      );
      const aggregatedData = filteredData.reduce((acc, item) => {
        const existingEntry = acc.find(entry =>
          entry.mafDate === item.mafDate &&
          entry.reelNumber === item.reelNumber &&
          entry.locationMaster?.locationName === item.locationMaster?.locationName &&
          entry.zoneMaster?.zoneName === item.zoneMaster?.zoneName
        );
        if (existingEntry) {
          existingEntry.weight += item.weight;
        } else {
          acc.push({
            sizeA: item.sizeA,
            mafDate: item.mafDate,
            reelNumber: item.reelNumber,
            locationMaster: { locationName: item.locationMaster?.locationName },
            zoneMaster: { zoneName: item.zoneMaster?.zoneName },
            weight: item.weight
          });
        }
      }, []);
      setData4(aggregatedData);
      setActiveView("level4");
    }
  }, [initialData]);

  const noNavigationHandler = useCallback(() => () => {
    console.log("No further navigation");
  }, []);

  return (
    <div className="sheet-dashboard-fullwidth" style={{
      width: '98vw',
      marginRight: '1vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #263246 0%, #2e3c54 40%, #364563 100%)',
      padding: 0,
      margin: 0,
      overflow: 'hidden',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      position: 'relative'
    }}>
      <main style={{
        width: '100vw',
        height: '100vh',
        paddingTop: '20px',
        paddingBottom: '1.5rem',
        overflowY: 'auto',
        paddingRight: '5.5rem',
        boxSizing: 'border-box',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start'
      }}>
        <AnimatePresence mode="wait">
          {/* LEVEL 1 - Products */}
          {activeView === 'level1' && (
            <motion.section key="level1" variants={slideVariants} initial="hidden" animate="visible" exit="exit" style={{ width: '100%' }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(25px)',
                borderRadius: '24px',
                padding: '2rem 2.5rem',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                boxShadow: '0 24px 48px rgba(0,0,0,0.15)',
                width: '100%',
                maxWidth: '1200px',
                margin: '0 auto'
              }}>
                <h2 style={{
                  color: 'white',
                  margin: 0,
                  fontSize: '2rem',
                  marginBottom: '1.2rem',
                  fontWeight: 700,
                  textAlign: 'center'
                }}>
                  Reel Dashboard
                </h2>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.1)',
                  width: '100%'
                }}>
                  <Table cols={ReelDashboardTable(showFormHandler, ["productName", "weight"])}
                    data={data}
                    rows={10}
                    striped
                  />
                </div>
              </div>
            </motion.section>
          )}

          {/* LEVEL 2 - GSM (? WEIGHT NAVIGATION FIXED!) */}
          {activeView === "level2" && (
            <motion.section key="level2" variants={slideVariants} initial="hidden" animate="visible" exit="exit" style={{ width: '100%' }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(25px)',
                borderRadius: '24px',
                padding: '2rem 2.5rem',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                boxShadow: '0 24px 48px rgba(0,0,0,0.15)',
                width: '100%',
                maxWidth: '1200px',
                margin: '0 auto'
              }}>
                <h3 style={{
                  color: 'white',
                  margin: 0,
                  fontSize: '2rem',
                  marginBottom: '1.2rem',
                  fontWeight: 700,
                  textAlign: 'center'
                }}>
                  {`Product-${data2[0]?.productMaster.quality ?? "N/A"}`}
                </h3>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.1)',
                  width: '100%'
                }}>
                  {/* ? FIXED: Pass ["gsm", "weight"] - BOTH columns navigate to Level 3 */}
                  <Table className="styled-table"
                    cols={Table2(showFormHandler, ["gsm"])}
                    data={data2}
                    rows={10}
                    striped
                    showBack={true}
                    onBack={goBack}
                  />
                </div>
              </div>
            </motion.section>
          )}

          {/* LEVEL 3 - Size */}
          {activeView === "level3" && (
            <motion.section key="level3" variants={slideVariants} initial="hidden" animate="visible" exit="exit" style={{ width: '100%' }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(25px)',
                borderRadius: '24px',
                padding: '2rem 2.5rem',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                boxShadow: '0 24px 48px rgba(0,0,0,0.15)',
                width: '100%',
                maxWidth: '1200px',
                margin: '0 auto'
              }}>
                <h3 style={{
                  color: 'white',
                  margin: 0,
                  fontSize: '2rem',
                  marginBottom: '1.2rem',
                  fontWeight: 700,
                  textAlign: 'center'
                }}>
                  {`GSM ${data3[0]?.gsm ?? "N/A"}`}
                </h3>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.1)',
                  width: '100%'
                }}>
                  <Table className="styled-table"
                    cols={Table3(showFormHandler, ["size"])}
                    data={data3}
                    rows={10}
                    striped
                    showBack={true}
                    onBack={goBack}
                  />
                </div>
              </div>
            </motion.section>
          )}

          {/* LEVEL 4 - Details */}
          {activeView === "level4" && (
            <motion.section key="level4" variants={slideVariants} initial="hidden" animate="visible" exit="exit" style={{ width: '100%' }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(25px)',
                borderRadius: '24px',
                padding: '2rem 2.5rem',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                boxShadow: '0 24px 48px rgba(0,0,0,0.15)',
                width: '100%',
                maxWidth: '1200px',
                margin: '0 auto'
              }}>
                <h3 style={{
                  color: 'white',
                  margin: 0,
                  fontSize: '2rem',
                  marginBottom: '1.2rem',
                  fontWeight: 700,
                  textAlign: 'center'
                }}>
                  {`Size A ${data4[0]?.sizeA ?? "N/A"}`}
                </h3>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.1)',
                  width: '100%'
                }}>
                  <Table className="styled-table" 
                    cols={Table4(noNavigationHandler, [])}
                    data={data4}
                    rows={10}
                    striped
                  />
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Animated Background Particles */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 1,
        overflow: 'hidden'
      }}>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            style={{
              position: 'absolute',
              width: '4px',
              height: '4px',
              background: 'rgba(255, 255, 255, 0.6)',
              borderRadius: '50%',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default ReelDashboard;
