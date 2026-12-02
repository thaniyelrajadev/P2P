import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Table, useSelector, useDispatch, alertActions
} from '../../../Components/CommonImports/CommonImports'
import Table2 from './Table/Table2';
import Table3 from './Table/Table3';
import './AgingDashboard.css';
import AgingreelDashboardTable from './Table/AgingreelDashboardTable';

const slideVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.18, ease: "easeOut" } },
  exit: { opacity: 0, x: -40, transition: { duration: 0.15, ease: "easeIn" } }
};

// ? STATIC DATA - FIXED with proper aging dates
const staticInitialData = [
  {
    productMaster: { quality: "Quality A" },
    gsm: "80",
    sizeA: "1000",
    weight: 1500,
    mafDate: "2025-12-10", // 6 days ago
    reelNumber: "RA001",
    locationMaster: { locationName: "Warehouse 1" },
    zoneMaster: { zoneName: "Zone A" }
  },
  {
    productMaster: { quality: "Quality A" },
    gsm: "80",
    sizeA: "1000",
    weight: 1200,
    mafDate: "2025-12-08", // 8 days ago
    reelNumber: "RA002",
    locationMaster: { locationName: "Warehouse 1" },
    zoneMaster: { zoneName: "Zone A" }
  },
  {
    productMaster: { quality: "Quality A" },
    gsm: "100",
    sizeA: "1200",
    weight: 1800,
    mafDate: "2025-12-06", // 10 days ago
    reelNumber: "RA003",
    locationMaster: { locationName: "Warehouse 2" },
    zoneMaster: { zoneName: "Zone B" }
  },
  {
    productMaster: { quality: "Quality B" },
    gsm: "120",
    sizeA: "900",
    weight: 1100,
    mafDate: "2025-12-01", // 15 days ago
    reelNumber: "RB001",
    locationMaster: { locationName: "Warehouse 3" },
    zoneMaster: { zoneName: "Zone C" }
  },
  {
    productMaster: { quality: "Quality B" },
    gsm: "140",
    sizeA: "1000",
    weight: 1600,
    mafDate: "2025-11-25", // 21 days ago
    reelNumber: "RB002",
    locationMaster: { locationName: "Warehouse 4" },
    zoneMaster: { zoneName: "Zone D" }
  }
];

function AgingreelDashboard(props) {
  const [initialData, setInitialData] = useState([]);
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);
  const [data3, setData3] = useState([]);
  const [titleDay, setTitleDay] = useState({ startDay: 0, endDay: 10 });
  const [activeView, setActiveView] = useState("level1");

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const dispatch = useDispatch();

  // ? FIXED #1: Load static data immediately
  useEffect(() => {
    console.log("Loading static data...");
    setInitialData(staticInitialData);
  }, []);

  // ? FIXED #2: Process Level 1 data correctly
  useEffect(() => {
    if (initialData.length > 0) {
      console.log("Processing Level 1 data:", initialData);
      const processedData = initialData.reduce((acc, item) => {
        const existingProductIndex = acc.findIndex(product =>
          product.productMaster?.quality === item.productMaster?.quality
        );
        if (existingProductIndex !== -1) {
          acc[existingProductIndex].weight += item.weight;
        } else {
          acc.push({
            productMaster: { quality: item.productMaster.quality },
            weight: item.weight
          });
        }
        return acc;
      }, []);

      console.log("Level 1 processed:", processedData);
      setData(processedData);
    }
  }, [initialData]);
const goBack = () => {
    if (activeView === 'level2') setActiveView('level1');
    else if (activeView === 'level3') setActiveView('level2');
    else if (activeView === 'level4') setActiveView('level3');
  };
  const getRealsWithinRange = (item, startDaysAgo, endDaysAgo) => {
    const today = new Date("2025-12-16"); // Fixed date for consistency
    const startDate = new Date(today);
    let endDate = new Date(today);

    startDate.setDate(today.getDate() - endDaysAgo);
    if (endDaysAgo !== null) {
      endDate.setDate(today.getDate() - startDaysAgo);
    }

    const mafDate = new Date(item.mafDate);
    let weight = 0;

    if (endDaysAgo === null || mafDate >= startDate && mafDate <= endDate) {
      weight = item.weight || 0;
    }
    return { weight };
  };

  const getallDatas = (data, startDays, endDays) => {
    const currentDate = new Date("2025-12-16");
    const startDate = new Date(currentDate);
    startDate.setDate(startDate.getDate() - endDays);
    const endDate = new Date(currentDate);
    endDate.setDate(endDate.getDate() - startDays);

    return data.filter(item => {
      const mafDate = new Date(item.mafDate);
      return mafDate >= startDate && mafDate <= endDate;
    });
  };

  // ? FIXED #3: Simplified navigation handler
  const actions = ["productName", "gsmDaysBundles"];
  const showFormHandler = (rowData, action, startDays = 0, endDays = 10) => () => {
    console.log("Clicked:", action, rowData);

    if (action === "productName") {
      // Level 1 ? Level 2
      const filteredData = initialData.filter(item =>
        item.productMaster?.quality === rowData.productMaster?.quality
      );
      const aggregatedData = filteredData.reduce((acc, item) => {
        const existingEntry = acc.find(entry => entry.gsm === item.gsm);
        if (existingEntry) {
          existingEntry.FirstTenDaysWeight += getRealsWithinRange(item, 0, 10).weight;
        } else {
          acc.push({
            gsm: item.gsm,
            productMaster: { quality: item.productMaster.quality },
            FirstTenDaysWeight: getRealsWithinRange(item, 0, 10).weight,
            ElevenToThirtyDaysWeight: getRealsWithinRange(item, 11, 30).weight
          });
        }
        return acc;
      }, []);

      console.log("Level 2 data:", aggregatedData);
      setData2(aggregatedData);
      setData3([]);
      setActiveView("level2");

    } else if (action === "gsmDaysBundles") {
      // Level 2 ? Level 3
      const filteredData = initialData.filter(item =>
        item.productMaster?.quality === rowData.productMaster?.quality &&
        item.gsm === rowData.gsm
      );
      const allArrayofData = getallDatas(filteredData, startDays, endDays);

      console.log("Level 3 data:", allArrayofData);
      setTitleDay({ startDay: startDays, endDay: endDays });
      setData3(allArrayofData);
      setActiveView("level3");
    }
  };

  // Debug info
  console.log("Render - activeView:", activeView, "data:", data.length, "data2:", data2.length, "data3:", data3.length);

  return (
    <div className="sheet-dashboard-fullwidth" style={{
      width: '98vw', height: '100vh',
      background: 'linear-gradient(135deg, #263246 0%, #2e3c54 40%, #364563 100%)',
      padding: 0, margin: 0, overflow: 'hidden',
      fontFamily: '"Inter", sans-serif', position: 'relative'
    }}>
      <main style={{
        width: '100vw', height: '100vh', paddingTop: '20px', paddingRight: '5.5rem',
        overflowY: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'flex-start'
      }}>
        <AnimatePresence mode="wait">
          {/* LEVEL 1 */}
          {activeView === 'level1' && data.length > 0 && (
            <motion.section key="level1" variants={slideVariants} initial="hidden" animate="visible" exit="exit">
              <div style={{
                background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(25px)',
                borderRadius: '24px', padding: '2rem 2.5rem', border: '1px solid rgba(255,255,255,0.25)',
                boxShadow: '0 24px 48px rgba(0,0,0,0.15)', maxWidth: '1200px', margin: '0 auto'
              }}>
                <h3 style={{ color: 'white', fontSize: '2rem', marginBottom: '1.2rem', fontWeight: 700, textAlign: 'center' }}>
                  Aging- Reel Dashboard (Level 1: {data.length} products)
                </h3>
                <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '18px', overflow: 'hidden' }}>
                  <Table cols={AgingreelDashboardTable(showFormHandler, actions)} data={data} hideSNo={true} hideSearchIcon={true}  />
                </div>
              </div>
            </motion.section>
          )}

          {/* LEVEL 2 */}
          {activeView === "level2" && data2.length > 0 && (
            <motion.section key="level2" variants={slideVariants} initial="hidden" animate="visible" exit="exit">
              <div style={{
                background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(25px)',
                borderRadius: '24px', padding: '2rem 2.5rem', border: '1px solid rgba(255,255,255,0.25)',
                boxShadow: '0 24px 48px rgba(0,0,0,0.15)', maxWidth: '1200px', margin: '0 auto'
              }}>
                <h3 style={{ color: 'white', fontSize: '2rem', marginBottom: '1.2rem', fontWeight: 700, textAlign: 'center' }}>
                  Product-{data2[0]?.productMaster?.quality} (Level 2: {data2.length} GSMs)
                </h3>
                <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '18px', overflow: 'hidden' }}>
                  <Table cols={Table2(showFormHandler, actions)} data={data2} striped hideSNo={true} hideSearchIcon={true} showBack={true}
                    onBack={goBack} />
                </div>
              </div>
            </motion.section>
          )}

          {/* LEVEL 3 */}
          {activeView === "level3" && data3.length > 0 && (
            <motion.section key="level3" variants={slideVariants} initial="hidden" animate="visible" exit="exit">
              <div style={{
                background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(25px)',
                borderRadius: '24px', padding: '2rem 2.5rem', border: '1px solid rgba(255,255,255,0.25)',
                boxShadow: '0 24px 48px rgba(0,0,0,0.15)', maxWidth: '1200px', margin: '0 auto'
              }}>
                <h3 style={{ color: 'white', fontSize: '2rem', marginBottom: '1.2rem', fontWeight: 700, textAlign: 'center' }}>
                  Days {titleDay.startDay} to {titleDay.endDay} (Level 3: {data3.length} items)
                </h3>
                <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '18px', overflow: 'hidden' }}>
                  <Table cols={Table3(showFormHandler, actions)} data={data3} striped hideSNo={true} hideSearchIcon={true} showBack={true}
                    onBack={goBack} />
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default AgingreelDashboard;
