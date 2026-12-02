import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard, SimpleCard, Col, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm
} from '../../../Components/CommonImports/CommonImports'

import Table2 from './Table/Table2';
import Table3 from './Table/Table3';
import AgingDashboardTable from './Table/AgingDashboardTable';
import './AgingDashboard.css';
import { FileDownload, Today } from '@mui/icons-material';
import { motion, AnimatePresence } from "framer-motion";

const rowWiseFields = 2;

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

function AgingDashboard(props) {
  const { get, post, cache, response, loading, error } = useFetch({ data: [] });
  const [activeView, setActiveView] = useState("level1");
  // const [activeView, setActiveView] = useState('level1');
  const [initialData, setInitialData] = useState([]);
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);
  const [data3, setData3] = useState([]);
  const [titleDay, setTitleDay] = useState({ "startDay": 0, "endDay": 10 });

  const [viewData1, setViewData1] = useState([]); // product level
  const [viewData2, setViewData2] = useState([]); // gsm level
  const [viewData3, setViewData3] = useState([]); // size level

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

  const loadInitialData = useCallback(async () => {
    try {
      const loadedPalTransacton = await post(api + "/palletTransaction/palletTransaction", {
        random: Math.random(),
        "loadTime": Date().toLocaleString()
      });

      if (loadedPalTransacton && loadedPalTransacton.length > 0) {
        console.log(loadedPalTransacton);
        setInitialData(loadedPalTransacton);
      }
    } catch (err) {
      console.error("Error loading initial data:", err);
    }
  }, [post]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

 useEffect(() => {
  if (Array.isArray(initialData) && initialData.length > 0) {
    const processedData = initialData.reduce((acc, item) => {
      const existingProductIndex = acc.findIndex(
        product => product.productMaster?.quality === item.productMaster?.quality
      );

      const balanceReams = isNaN(item.balanceReams) || item.balanceReams === null ? 0 : item.balanceReams;
      const balanceBundles = isNaN(item.balanceBundles) || item.balanceBundles === null ? 0 : item.balanceBundles;
      const totalWeight = isNaN(item.totalWeight) || item.totalWeight === null ? 0 : item.totalWeight;

      if (existingProductIndex !== -1) {
        acc[existingProductIndex].balanceBundles += balanceBundles;
        acc[existingProductIndex].balanceReams += balanceReams;
        acc[existingProductIndex].totalWeight = (
          (parseFloat(acc[existingProductIndex].totalWeight) || 0) + totalWeight
        ).toFixed(2);
      } else {
        acc.push({
          productMaster: { quality: item.productMaster?.quality },
          balanceReams,
          balanceBundles,
          totalWeight: totalWeight.toFixed(2)
        });
      }
      return acc;
    }, []);

    const orderedByQuality = processedData.sort((a, b) =>
      a.productMaster.quality.localeCompare(b.productMaster.quality)
    );

    setData(orderedByQuality);
    setViewData1(orderedByQuality);

    // ? stay on level1
    setActiveView("level1");
  }
}, [initialData]);

  const productInit = (rowData) => {
    if (!initialData.length || !rowData?.productMaster?.quality) return;

    const filteredData = initialData.filter(item => item.productMaster?.quality === rowData.productMaster.quality);

    const aggregatedData = filteredData.reduce((acc, item) => {
      const existingEntry = acc.find(entry => entry.gsm === item.gsm);
      const bundlesWithinRange = getBundlesWithinRange(item, 0, 10);

      if (existingEntry) {
        existingEntry.FirstTenDaysBundles += bundlesWithinRange.balanceBundles;
        existingEntry.FirstTenDaysReams += bundlesWithinRange.balanceReams;
        existingEntry.FirstTenDaysWeight += bundlesWithinRange.totalWeight;

        existingEntry.ElevenToThirtyDaysBundles += getBundlesWithinRange(item, 11, 30).balanceBundles;
        existingEntry.ElevenToThirtyDaysReams += getBundlesWithinRange(item, 11, 30).balanceReams;
        existingEntry.ElevenToThirtyDaysWeight += getBundlesWithinRange(item, 11, 30).totalWeight;

        existingEntry.ThirtyToFourtyfiveDaysBundles += getBundlesWithinRange(item, 31, 45).balanceBundles;
        existingEntry.ThirtyToFourtyfiveDaysReams += getBundlesWithinRange(item, 31, 45).balanceReams;
        existingEntry.ThirtyToFourtyfiveDaysWeight += getBundlesWithinRange(item, 31, 45).totalWeight;

        existingEntry.FourtyFiveToSixtyDaysBundles += getBundlesWithinRange(item, 46, 60).balanceBundles;
        existingEntry.FourtyFiveToSixtyDaysReams += getBundlesWithinRange(item, 46, 60).balanceReams;
        existingEntry.FourtyFiveToSixtyDaysWeight += getBundlesWithinRange(item, 46, 60).totalWeight;

        existingEntry.SixtyToNinetyDaysBundles += getBundlesWithinRange(item, 61, 90).balanceBundles;
        existingEntry.SixtyToNinetyDaysReams += getBundlesWithinRange(item, 61, 90).balanceReams;
        existingEntry.SixtyToNinetyDaysWeight += getBundlesWithinRange(item, 61, 90).totalWeight;

        existingEntry.NinetyToOneTwentyDaysBundles += getBundlesWithinRange(item, 91, 120).balanceBundles;
        existingEntry.NinetyToOneTwentyDaysReams += getBundlesWithinRange(item, 91, 120).balanceReams;
        existingEntry.NinetyToOneTwentyDaysWeight += getBundlesWithinRange(item, 91, 120).totalWeight;

        existingEntry.GreaterThanOneTwentyDaysBundles += getBundlesWithinRange(item, 121, null).balanceBundles;
        existingEntry.GreaterThanOneTwentyDaysReams += getBundlesWithinRange(item, 121, null).balanceReams;
        existingEntry.GreaterThanOneTwentyDaysWeight += getBundlesWithinRange(item, 121, null).totalWeight;
      } else {
        acc.push({
          gsm: item.gsm,
          productMaster: { quality: item.productMaster?.quality },
          FirstTenDaysBundles: bundlesWithinRange.balanceBundles,
          FirstTenDaysReams: bundlesWithinRange.balanceReams,
          FirstTenDaysWeight: bundlesWithinRange.totalWeight,

          ElevenToThirtyDaysBundles: getBundlesWithinRange(item, 11, 30).balanceBundles,
          ElevenToThirtyDaysReams: getBundlesWithinRange(item, 11, 30).balanceReams,
          ElevenToThirtyDaysWeight: getBundlesWithinRange(item, 11, 30).totalWeight,

          ThirtyToFourtyfiveDaysBundles: getBundlesWithinRange(item, 31, 45).balanceBundles,
          ThirtyToFourtyfiveDaysReams: getBundlesWithinRange(item, 31, 45).balanceReams,
          ThirtyToFourtyfiveDaysWeight: getBundlesWithinRange(item, 31, 45).totalWeight,

          FourtyFiveToSixtyDaysBundles: getBundlesWithinRange(item, 46, 60).balanceBundles,
          FourtyFiveToSixtyDaysReams: getBundlesWithinRange(item, 46, 60).balanceReams,
          FourtyFiveToSixtyDaysWeight: getBundlesWithinRange(item, 46, 60).totalWeight,

          SixtyToNinetyDaysBundles: getBundlesWithinRange(item, 61, 90).balanceBundles,
          SixtyToNinetyDaysReams: getBundlesWithinRange(item, 61, 90).balanceReams,
          SixtyToNinetyDaysWeight: getBundlesWithinRange(item, 61, 90).totalWeight,

          NinetyToOneTwentyDaysBundles: getBundlesWithinRange(item, 91, 120).balanceBundles,
          NinetyToOneTwentyDaysReams: getBundlesWithinRange(item, 91, 120).balanceReams,
          NinetyToOneTwentyDaysWeight: getBundlesWithinRange(item, 91, 120).totalWeight,

          GreaterThanOneTwentyDaysBundles: getBundlesWithinRange(item, 121, null).balanceBundles,
          GreaterThanOneTwentyDaysReams: getBundlesWithinRange(item, 121, null).balanceReams,
          GreaterThanOneTwentyDaysWeight: getBundlesWithinRange(item, 121, null).totalWeight
        });
      }
      return acc;
    }, []);

    const formattedAggregatedData = aggregatedData.map(entry => ({
      ...entry,
      FirstTenDaysWeight: parseFloat(entry.FirstTenDaysWeight || 0).toFixed(2),
      ElevenToThirtyDaysWeight: parseFloat(entry.ElevenToThirtyDaysWeight || 0).toFixed(2),
      ThirtyToFourtyfiveDaysWeight: parseFloat(entry.ThirtyToFourtyfiveDaysWeight || 0).toFixed(2),
      FourtyFiveToSixtyDaysWeight: parseFloat(entry.FourtyFiveToSixtyDaysWeight || 0).toFixed(2),
      SixtyToNinetyDaysWeight: parseFloat(entry.SixtyToNinetyDaysWeight || 0).toFixed(2),
      NinetyToOneTwentyDaysWeight: parseFloat(entry.NinetyToOneTwentyDaysWeight || 0).toFixed(2),
      GreaterThanOneTwentyDaysWeight: parseFloat(entry.GreaterThanOneTwentyDaysWeight || 0).toFixed(2)
    }));

    const orderedByGsm = formattedAggregatedData.sort((a, b) => (a.gsm || 0) - (b.gsm || 0));

    setData2(orderedByGsm);
    setViewData2(orderedByGsm);
    setActiveView("level2");
  };

  const gsmInit = async (rowData, startDays, endDays) => {
    if (!initialData.length || !rowData?.productMaster?.quality || !rowData.gsm) return;

    const filteredData = initialData.filter(item =>
      item.productMaster?.quality === rowData.productMaster.quality &&
      item.gsm === rowData.gsm
    );

    const allArrayofData = getallDatas(filteredData, startDays, endDays);
    const orderedBySize = allArrayofData.sort((a, b) => {
      if ((a.sizeA || 0) === (b.sizeA || 0)) {
        return (a.sizeB || 0) - (b.sizeB || 0);
      }
      return (a.sizeA || 0) - (b.sizeA || 0);
    });

    setData3(orderedBySize);
    setViewData3(orderedBySize);
    setTitleDay({ startDay: startDays, endDay: endDays });
    setActiveView("level3");
  };

  const actions = ["productName", "gsmDaysBundles", 'size'];

  const showFormHandler = (rowData, action, startDays = 0, endDays = 10) => async () => {
    if (action === "productName") {
      productInit(rowData);
    } else if (action === "gsmDaysBundles") {
      gsmInit(rowData, startDays, endDays);
    }
  };

  const goBack = () => {
    if (activeView === "level3") setActiveView("level2");
    else if (activeView === "level2") setActiveView("level1");
  };

  const getBundlesWithinRange = (item, startDaysAgo, endDaysAgo) => {
    const today = new Date();
    const startDate = new Date(today);
    let endDate = new Date(today);

    if (endDaysAgo === null) {
      startDate.setDate(today.getDate() - startDaysAgo);
      endDate = null;
    } else {
      startDate.setDate(today.getDate() - endDaysAgo);
      endDate.setDate(today.getDate() - startDaysAgo);
    }

    const mafDate = new Date(item.mafDate);
    let balanceBundles = 0;
    let balanceReams = 0;
    let totalWeight = 0;

    if (endDate) {
      if (mafDate >= startDate && mafDate <= endDate) {
        balanceBundles = item.balanceBundles || 0;
        balanceReams = isNaN(item.balanceReams) || item.balanceReams === null ? 0 : item.balanceReams;
        totalWeight = isNaN(item.totalWeight) || item.totalWeight === null ? 0 : item.totalWeight;
      }
    } else {
      if (mafDate <= startDate) {
        balanceBundles = item.balanceBundles || 0;
        balanceReams = isNaN(item.balanceReams) || item.balanceReams === null ? 0 : item.balanceReams;
        totalWeight = isNaN(item.totalWeight) || item.totalWeight === null ? 0 : item.totalWeight;
      }
    }

    return { balanceBundles, balanceReams, totalWeight };
  };

  const getallDatas = (data, startDays, endDays) => {
    const currentDate = new Date();
    const startDate = new Date(currentDate);
    startDate.setDate(startDate.getDate() - endDays);
    const endDate = new Date(currentDate);
    endDate.setDate(endDate.getDate() - startDays);

    return data.filter(item => {
      const mafDate = new Date(item.mafDate);
      return mafDate >= startDate && mafDate <= endDate;
    });
  };

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }

  return (
    <div className="sheet-dashboard-fullwidth" style={{
      width: '98vw',
      marginRight: '1vw',
      height: '100vh',
      // background: 'linear-gradient(135deg, #667eea 0%, #4b5ba2ff 50%, #9395fbff 100%)',
      // background: 'linear-gradient(135deg, #1f2a3a 0%, #27344a 40%, #303f5a 100%)',
      background: 'linear-gradient(135deg, #263246 0%, #2e3c54 40%, #364563 100%)',

      padding: 0,
      margin: 0,
      overflow: 'hidden',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      position: 'relative'
    }}>
      <main
        style={{
          width: '100vw',
          height: '100vh',
          paddingTop: '20px',
          paddingBottom: '1.5rem',
          overflowY: 'auto',
          // paddingLeft: '0.5rem',
          paddingRight: '5.5rem',
          boxSizing: 'border-box',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start'
        }}
      >

        <AnimatePresence mode="wait">
          {activeView === 'level1' && (
            <motion.section
              key="level1"
              variants={slideVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ width: '100%' }}
            >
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
                  textAlign: 'center'  // ? Added this for perfect centering
                }}>
                  Products
                </h2>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.1)',
                  width: '100%'
                }}>
                  <Table
                    cols={AgingDashboardTable(showFormHandler, actions)}
                    data={viewData1}
                    rows={10}
                    striped
                  />
                </div>
              </div>
            </motion.section>
          )}

          {activeView === "level2" && (
            <motion.section
              key="level1"
              variants={slideVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ width: '100%' }}
            >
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
                  {`Product - ${viewData2[0]?.productMaster.quality ?? "N/A"}`}
                </h3>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.1)',
                  width: '100%'
                }}>
                  <Table
                    cols={Table2(showFormHandler, actions)}
                    data={viewData2}
                    rows={10}
                    striped
                    showBack
                    onBack={goBack}
                  />
                </div>
              </div>
            </motion.section>
          )}

          {activeView === "level3" && (
            <motion.section
              key="level1"
              variants={slideVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ width: '100%' }}
            >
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
                  textAlign: 'center'  // ? Added this for perfect centering
                }}>
                  {`Days - ${titleDay?.startDay ?? "N/A"} To ${titleDay?.endDay ?? "N/A"}`}
                </h3>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.1)',
                  width: '100%'
                }}>
                  <Table
                    cols={Table3(showFormHandler, actions)}
                    data={viewData3}
                    rows={10}
                    striped
                    showBack
                    onBack={goBack}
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

export default AgingDashboard;
