import { useCallback, useEffect, useState } from "react";
import api from "../../Api";
import useFetch from "use-http";
import CoHdrSearch from "../../pages/Sales/CoHdr/CoHdrSearch";
import { useDispatch } from "react-redux";
import { useHistory } from "../CommonImports/CommonImports";
import { moduleActions } from "../../store/module-slice";
import PdfViewer from "../PdfViewer";

const HomePage = () => {
  const { get, post, response } = useFetch({ data: [] });
  const dispatch = useDispatch();
  const history = useHistory();
  const [showLegalAgreement, setShowLegalAgreement] = useState(false);

  const loadInitialData = useCallback(async () => {
    const initialCusts = await get(api + `/customerMaster/customerMaster?random=${Math.random()}`);
    if (initialCusts.length > 0) {
      const currentUser = initialCusts.find(p => p.id == localStorage.userId);

      // Check all statuses
      if (!currentUser?.disclaimer || currentUser?.disclaimer === "No") {
        setShowLegalAgreement(true);
        dispatch(moduleActions.selectModuleId({ showAllActivities: true }));
      }
      //  else if (!currentUser?.discountStructure || currentUser?.discountStructure === "No") {
      //   history.push("/master/publishDiscount");
      //    dispatch(moduleActions.selectModuleId({ showAllActivities: true }));
      // } 
      // else if (!currentUser?.priceList || currentUser?.priceList === "No") {
      //   history.push("/master/approvalPrice");
      //    dispatch(moduleActions.selectModuleId({ showAllActivities: true }));
      // }
    }
  }, [get, dispatch, history]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  // When user clicks "I Accept" for legal agreement
  const handleAccept = async () => {
    const user = await get(api + `/customerMaster/${localStorage.userId}?rand=${Math.random()}`);
    if (user) {
      const updatedUser = { ...user, disclaimer: "Yes", rand: Math.random() };
      await post(api + `/customerMaster/customerSaveEdit`, updatedUser);

      if (response.ok) {
        // After accepting legal agreement ? check discountStructure
         dispatch(moduleActions.selectModuleId({ showAllActivities: false }));
        if (!user.priceList || user.priceList === "No") {
          history.push("/master/priceMaster");
        }else if (!user.discountStructure || user.discountStructure === "No") {
          history.push("/master/publishDiscount");
        } else{
          history.push("/sales/customerOrder");
        }
      }
    }
  };

  return showLegalAgreement ? (
    <div style={{width : "90vw",height:"90vh"}}>
    <PdfViewer
      pdfUrl={process.env.PUBLIC_URL + "/Sripathi_Customer_Agreement.pdf"}
      showBottomLine={true}
      showAcceptButton={false}
      onAccept={handleAccept}
      showBtn={false}
    /></div>
  ) : (
    <CoHdrSearch />
  );
};

export default HomePage;


// import { useCallback, useEffect, useState } from "react"
// import api from "../../Api";
// import useFetch from "use-http";
// import CoHdrSearch from "../../pages/Sales/CoHdr/CoHdrSearch";
// import { useDispatch } from "react-redux";
// import { alertActions, modalActions, useHistory } from "../CommonImports/CommonImports";
// import { useSelector } from "react-redux";
// import { moduleActions } from "../../store/module-slice";
// import PdfViewer from "../PdfViewer";

// const HomePage = () => {

//   const { get, post, response } = useFetch({ data: [] });
//   const dispatch = useDispatch();
//   const history = useHistory();
//   const [showLegalAgreement, setShowLegalAgreement] = useState(false);
//   useEffect(() => {
//     loadInitialData()
//   }, [])

//   const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
//     state.alertProps.showAlert,
//     state.alertProps.alertMessage,
//     state.alertProps.alertVariant,
//   ]);

//   const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
//     state.modalProps.showModal,
//     state.modalProps.selectedForm,
//     state.modalProps.selectedData,
//     state.modalProps.modalWidth,
//     state.modalProps.modalLeft,
//   ]);

//   const AlertHandler = (alertContent, alertType) => {
//     dispatch(
//       alertActions.showAlertHandler({
//         showAlert: !showAlert,
//         alertMessage: alertContent,
//         alertVariant: alertType,
//       })
//     );
//   };

//   const loadInitialData = useCallback(async () => {
//     const initialCusts = await get(api + `/customerMaster/customerMaster?random=${Math.random()}`);
//     if (initialCusts.length > 0) {
//       const showDisclaimar = initialCusts.find(p => p.id == localStorage.userId);
//       if ((!showDisclaimar?.disclaimer || showDisclaimar?.disclaimer === "No") || 
//          (!showDisclaimar?.discountStructure || showDisclaimar?.discountStructure === "No") || 
//          (!showDisclaimar?.priceList || showDisclaimar?.priceList === "No")) {
//         setShowLegalAgreement(true);
//         dispatch(moduleActions.selectModuleId({
//           showAllActivities: true
//         }))
//       }
//     }
//   }, [])

//   const showFormHandler =async () => {
//         const getCustomer = await get(api + `/customerMaster/${localStorage.userId}?rand=${Math.random()}`)
//         if (getCustomer) {
//             const obj = await post(api + `/customerMaster/customerSaveEdit`, { ...getCustomer, disclaimer: "Yes", "rand": Math.random() })
//             if (response.ok) {
//                 // AlertHandler("Thank You", "success");
//                 dispatch(modalActions.hideModalHandler());
//                 // setShowLegalAgreement(false)
//                 history.push("/master/publishDiscount");
//                 // dispatch(moduleActions.selectModuleId({
//                 //     showAllActivities: false,
//                 //     activityId: 40
//                 // }))
//             }
//         }
//     };

//   return (
//     showLegalAgreement ?
//     <div style={{width : "90vw",height:"90vh"}}>
//      <PdfViewer pdfUrl={process.env.PUBLIC_URL + "/Sripathi_Customer_Agreement.pdf"} showLegalAgreement ={showLegalAgreement} onAccept={showFormHandler} showBtn={false}/>
//      </div>
//       :
//       (<CoHdrSearch />)
//   )
// }

// export default HomePage