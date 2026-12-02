import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Table2 from './Table/Table2';
import Table3 from './Table/Table3';
import Table4 from './Table/Table4';
import SheetDashboardTable from './Table/SheetDashboardTable';
import LocationWiseProduct from './LocationWiseProduct';
import {

  SearchCard, SimpleCard, Col, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm
} from '../../../Components/CommonImports/CommonImports'
const rowWiseFields = 4;

function SheetDashboard(props) {
  const { get, post, cache, response, loading, error } = useFetch({ data: [] });

  // ... (keep all your existing state and logic unchanged - initialData, data, data2, data3, data4, loadInitialData, etc.)

  const [activeView, setActiveView] = useState('level1'); // 'level1', 'level2', 'level3', 'level4', 'location'
  const [viewData, setViewData] = useState([]);
  const [initialData, setInitialData] = useState([]);
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);
  const [data3, setData3] = useState([]);
  const [data4, setData4] = useState([]);


  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedPalTransacton = await post(api + "/palletTransaction/palletTransaction", { random: Math.random(), "loadTime": Date().toLocaleString() });



    if (response.ok) {


      if (loadedPalTransacton.length > 0) {

        // const updatedPalet = loadedPalTransacton.filter(rack => !isNaN(parseFloat(rack.rackId)) || parseFloat(rack.rackId) > 0);
        const updatedPalet = loadedPalTransacton
        console.log(updatedPalet)
        setInitialData(updatedPalet)
      }


    }

    //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();

  }, []);

  useEffect(() => {
    if (Array.isArray(initialData) && initialData.length > 0) {
      const processedData = initialData.reduce((acc, item) => {
        const existingProductIndex = acc.findIndex(product => product.productMaster.quality === item.productMaster.quality);

        // Handle null or NaN values for balanceReams, balanceBundles, and totalWeight
        const balanceReams = isNaN(item.balanceReams) || item.balanceReams === null ? 0 : item.balanceReams;
        const balanceBundles = isNaN(item.balanceBundles) || item.balanceBundles === null ? 0 : item.balanceBundles;
        const totalWeight = isNaN(item.totalWeight) || item.totalWeight === null ? 0 : item.totalWeight;

        if (existingProductIndex !== -1) {
          acc[existingProductIndex].balanceBundles += balanceBundles;
          acc[existingProductIndex].balanceReams += balanceReams;
          acc[existingProductIndex].totalWeight = (
            (parseFloat(acc[existingProductIndex].totalWeight) || 0) + totalWeight
          ).toFixed(2); // Format to 2 decimal places
        } else {
          acc.push({
            productMaster: { quality: item.productMaster.quality },
            productId: item.productId,
            balanceReams: balanceReams,
            balanceBundles: balanceBundles,
            totalWeight: totalWeight.toFixed(2) // Format to 2 decimal places
          });
        }
        return acc;
      }, []);


      // Sort the processed data by productMaster.quality
      const orderedByQuality = processedData.sort((a, b) => {
        // String comparison for sorting
        if (a.productMaster.quality < b.productMaster.quality) return -1;
        if (a.productMaster.quality > b.productMaster.quality) return 1;
        return 0;
      });

      // Set the processed and sorted data to state
      setData(orderedByQuality);
      // Uncomment and define productIinit if needed
      if (processedData.length > 0) {
        productIinit(orderedByQuality[0]);
      }
    }
  }, [initialData]);

  const productIinit = (props) => {

    const filteredData = initialData.filter(item => item.productMaster.quality === props.productMaster.quality);

    // Use reduce to aggregate by gsm
    const aggregatedData = filteredData.reduce((acc, item) => {
      const existingEntry = acc.find(entry => entry.gsm === item.gsm);
      if (existingEntry) {
        existingEntry.balanceBundles += item.balanceBundles;
        existingEntry.balanceReams += item.balanceReams;
        existingEntry.totalWeight = (
          (parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)
        ).toFixed(2);

      } else {
        acc.push({ productMaster: { quality: item.productMaster.quality }, gsm: item.gsm, balanceBundles: item.balanceBundles, balanceReams: item.balanceReams, totalWeight: parseFloat(item.totalWeight).toFixed(2) });
      }
      return acc;
    }, []);

    // Sort the aggregated data by gsm in descending order
    const orderedByGsm = aggregatedData.sort((a, b) => a.gsm - b.gsm);
    // Set the processed data to state
    setData2(orderedByGsm);

    gsmInit(orderedByGsm[0])
  }

  const gsmInit = (rowData) => {

    // Filter initialData for the selected productName and gsm
    const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality && item.gsm === rowData.gsm);


    // Use reduce to aggregate by sizeA and sizeB
    const aggregatedData = filteredData.reduce((acc, item) => {
      const existingEntry = acc.find(entry => entry.sizeA === item.sizeA && entry.sizeB === item.sizeB);
      if (existingEntry) {
        existingEntry.balanceBundles += item.balanceBundles;
        existingEntry.balanceReams += item.balanceReams;
        existingEntry.totalWeight = (
          (parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)
        ).toFixed(2);
      } else {
        acc.push({ productMaster: { quality: item.productMaster.quality }, gsm: item.gsm, sizeA: item.sizeA, sizeB: item.sizeB, balanceBundles: item.balanceBundles, balanceReams: item.balanceReams, totalWeight: parseFloat(item.totalWeight).toFixed(2) });
      }
      return acc;
    }, []);

    // Sort the aggregated data by sizeA and sizeB in ascending order
    const orderedBySize = aggregatedData.sort((a, b) => {
      if (a.sizeA === b.sizeA) {
        return a.sizeB - b.sizeB;
      }
      return a.sizeA - b.sizeA;
    });

    // Set the processed data to state
    setData3(orderedBySize);
    sizeInit(orderedBySize[0])
  }

  const sizeInit = (rowData) => {
    // Filter initialData for the selected productName, gsm, sizeA, and sizeB
    const filteredData = initialData.filter(item =>
      item.productMaster.quality === rowData.productMaster.quality &&
      item.gsm === rowData.gsm &&
      item.sizeA === rowData.sizeA &&
      item.sizeB === rowData.sizeB
    );

    // Use reduce to aggregate by palletNumber, loadingDate, and rackno
    const aggregatedData = filteredData.reduce((acc, item) => {
      const existingEntry = acc.find(entry =>
        entry.palletMaster.palletNumber === item.palletMaster.palletNumber &&
        entry.mafDate === item.mafDate &&
        entry.rackMaster?.rackNumber === item.rackMaster?.rackNumber
      );
      if (existingEntry) {
        existingEntry.balanceBundles += item.balanceBundles;
        existingEntry.balanceReams += item.balanceReams;
        existingEntry.totalWeight = (
          (parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)
        ).toFixed(2);
      } else {
        acc.push({
          productMaster: { quality: item.productMaster.quality },
          gsm: item.gsm,
          sizeA: item.sizeA,
          sizeB: item.sizeB,
          mafDate: item.mafDate,
          palletMaster: { palletNumber: item.palletMaster.palletNumber },
          loadingDate: item.loadingDate,
          rackMaster: { rackNumber: item.rackMaster?.rackNumber },
          balanceBundles: item.balanceBundles, balanceReams: item.balanceReams, totalWeight: parseFloat(item.totalWeight).toFixed(2)
        });
      }
      return acc;
    }, []);

    // Sort the aggregated data by mafDate in ascending order
    const orderedByMafDate = aggregatedData.sort((a, b) => new Date(a.mafDate) - new Date(b.mafDate));
    // Set the processed data to state
    setData4(orderedByMafDate);
  }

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


  const actions = ["productName", "gsm", "size", "location"];
  // Modified showFormHandler with animation state management
  const showFormHandler = (rowData, action) => async () => {
    if (action === "productName") {
      const filteredData = initialData.filter(item => item.productMaster.quality === rowData.productMaster.quality);
      const aggregatedData = filteredData.reduce((acc, item) => {
        const existingEntry = acc.find(entry => entry.gsm === item.gsm);
        if (existingEntry) {
          existingEntry.balanceBundles += item.balanceBundles;
          existingEntry.balanceReams += item.balanceReams;
          existingEntry.totalWeight = ((parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)).toFixed(2);
        } else {
          acc.push({
            productMaster: { quality: item.productMaster.quality },
            gsm: item.gsm,
            balanceBundles: item.balanceBundles,
            balanceReams: item.balanceReams,
            totalWeight: parseFloat(item.totalWeight).toFixed(2)
          });
        }
        return acc;
      }, []);
      const orderedByGsm = aggregatedData.sort((a, b) => a.gsm - b.gsm);

      setActiveView('level2');
      setViewData(orderedByGsm);
      setData3([]);
      setData4([]);

    } else if (action === "gsm") {
      const filteredData = initialData.filter(item =>
        item.productMaster.quality === rowData.productMaster.quality &&
        item.gsm === rowData.gsm
      );
      const aggregatedData = filteredData.reduce((acc, item) => {
        const existingEntry = acc.find(entry => entry.sizeA === item.sizeA && entry.sizeB === item.sizeB);
        if (existingEntry) {
          existingEntry.balanceBundles += item.balanceBundles;
          existingEntry.balanceReams += item.balanceReams;
          existingEntry.totalWeight = ((parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)).toFixed(2);
        } else {
          acc.push({
            productMaster: { quality: item.productMaster.quality },
            gsm: item.gsm,
            sizeA: item.sizeA,
            sizeB: item.sizeB,
            balanceBundles: item.balanceBundles,
            balanceReams: item.balanceReams,
            totalWeight: parseFloat(item.totalWeight).toFixed(2)
          });
        }
        return acc;
      }, []);
      const orderedBySize = aggregatedData.sort((a, b) => {
        if (a.sizeA === b.sizeA) return a.sizeB - b.sizeB;
        return a.sizeA - b.sizeA;
      });

      setActiveView('level3');
      setViewData(orderedBySize);
      setData4([]);

    } else if (action === "size") {
      const filteredData = initialData.filter(item =>
        item.productMaster.quality === rowData.productMaster.quality &&
        item.gsm === rowData.gsm &&
        item.sizeA === rowData.sizeA &&
        item.sizeB === rowData.sizeB
      );
      const aggregatedData = filteredData.reduce((acc, item) => {
        const existingEntry = acc.find(entry =>
          entry.palletMaster.palletNumber === item.palletMaster.palletNumber &&
          entry.mafDate === item.mafDate &&
          entry.rackMaster?.rackNumber === item.rackMaster?.rackNumber
        );
        if (existingEntry) {
          existingEntry.balanceBundles += item.balanceBundles;
          existingEntry.balanceReams += item.balanceReams;
          existingEntry.totalWeight = ((parseFloat(existingEntry.totalWeight) || 0) + parseFloat(item.totalWeight)).toFixed(2);
        } else {
          acc.push({
            productMaster: { quality: item.productMaster.quality },
            gsm: item.gsm,
            sizeA: item.sizeA,
            sizeB: item.sizeB,
            mafDate: item.mafDate,
            palletMaster: { palletNumber: item.palletMaster.palletNumber },
            loadingDate: item.loadingDate,
            rackMaster: { rackNumber: item.rackMaster?.rackNumber },
            balanceBundles: item.balanceBundles,
            balanceReams: item.balanceReams,
            totalWeight: parseFloat(item.totalWeight).toFixed(2)
          });
        }
        return acc;
      }, []);
      const orderedByMafDate = aggregatedData.sort((a, b) => new Date(a.mafDate) - new Date(b.mafDate));

      setActiveView('level4');
      setViewData(orderedByMafDate);

    } else if (action === "location") {
      const loadedPalTransacton = await post(api + "/palletTransaction/groupByLocation", {
        random: Math.random(),
        "loadTime": Date().toLocaleString(),
        productId: rowData.productId
      });

      if (response.ok) {
        dispatch(modalActions.showModalHandler({
          selectedForm: (
            <LocationWiseProduct
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              aggregatedData={loadedPalTransacton}
            />
          ),
          showModal: true,
        }));
      }
    }
  };

  // Navigation back function
  const goBack = () => {
    if (activeView === 'level2') setActiveView('level1');
    else if (activeView === 'level3') setActiveView('level2');
    else if (activeView === 'level4') setActiveView('level3');
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.15, ease: "easeOut" }
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.1, ease: "easeIn" }
    }
  };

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
                  textAlign: 'center'
                }}>
                  Products Overview
                </h2>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.1)',
                  width: '100%'
                }}>
                  <Table
                    cols={SheetDashboardTable(showFormHandler,["location"])}
                    data={data}
                    rows={25}
                    striped
                    style={{ width: '100%' }}
                  />
                </div>
              </div>
            </motion.section>
          )}

          {activeView === 'level2' && (
            <motion.section
              key="level2"
              variants={slideVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ width: '100%' }}
            >
              <div style={{
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(25px)',
                borderRadius: '24px',
                padding: '2rem 2.5rem',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                width: '100%',
                maxWidth: '1200px',
                margin: '0 auto'
              }}>
                <div style={{
                  display: 'flex',
                  gap: '1.2rem',
                  alignItems: 'center',
                  marginBottom: '1.5rem',
                  flexWrap: 'wrap'
                }}>
                  
                  <h3 style={{
                    color: 'white',
                    margin: 0,
                    fontSize: '2rem',
                    flex: 1,
                    textAlign: 'center'
                  }}>
                    GSM Details - {viewData[0]?.productMaster?.quality || "N/A"}
                  </h3>
                </div>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  width: '100%'
                }}>
                  <Table
                    cols={Table2(showFormHandler)}
                    data={viewData}
                    rows={25}
                    striped
                    style={{ width: '100%' }}
                    showBack={true}
                    onBack={goBack}
                  />
                </div>
              </div>
            </motion.section>
          )}

          {activeView === 'level3' && (
            <motion.section
              key="level3"
              variants={slideVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ width: '100%' }}
            >
              <div style={{
                background: 'rgba(120, 119, 198, 0.25)',
                backdropFilter: 'blur(25px)',
                borderRadius: '24px',
                padding: '2rem 2.5rem',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                width: '100%',
                maxWidth: '1200px',
                margin: '0 auto'
              }}>
                <div style={{
                  display: 'flex',
                  gap: '1.2rem',
                  alignItems: 'center',
                  marginBottom: '1.5rem',
                  flexWrap: 'wrap'
                }}>
                 
                  <h3 style={{
                    color: 'white',
                    margin: 0,
                    fontSize: '2rem',
                    flex: 1,
                    textAlign: 'center'
                  }}>
                    Size Details - GSM {viewData[0]?.gsm || "N/A"}
                  </h3>
                </div>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  width: '100%'
                }}>
                  <Table
                    cols={Table3(showFormHandler)}
                    data={viewData}
                    rows={10}
                    striped
                    style={{ width: '100%' }}
                    showBack={true}
                    onBack={goBack}
                  />
                </div>
              </div>
            </motion.section>
          )}

          {activeView === 'level4' && (
            <motion.section
              key="level4"
              variants={slideVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ width: '100%' }}
            >
              <div style={{
                background: 'rgba(118, 75, 162, 0.25)',
                backdropFilter: 'blur(25px)',
                borderRadius: '24px',
                padding: '2rem 2.5rem',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                width: '100%',
                maxWidth: '1200px',
                margin: '0 auto'
              }}>
                <div style={{
                  display: 'flex',
                  gap: '1.2rem',
                  alignItems: 'center',
                  marginBottom: '1.5rem',
                  flexWrap: 'wrap'
                }}>
                 
                  <h2 style={{
                    color: 'white',
                    margin: 0,
                    fontSize: '2rem',
                    flex: 1,
                    textAlign: 'center'
                  }}>
                    Location - {viewData[0]?.sizeA || "N/A"} × {viewData[0]?.sizeB || "N/A"}
                  </h2>
                </div>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  width: '100%'
                }}>
                  <Table
                    cols={Table4(showFormHandler)}
                    data={viewData}
                    rows={10}
                    striped
                    style={{ width: '100%' }}
                    showBack={true}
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

export default SheetDashboard;
