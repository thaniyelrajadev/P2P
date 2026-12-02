import React, { useCallback, useEffect, useState } from "react";
import Approval from '../../../pages/ApprovalPageCommon/Approval';
import AmendsVersions from "./AmendsVersions/AmendsVersions";
import ApprovalForm from './Cancel Po/ApprovalForm';
import PoEntry from "./GeneratePo/PoEntry";
import GrnEntry from "./GrnEntry/GrnEntry";
import ServiceGrnEntry from "./GrnEntry/ServicePoEntry";
import JoPoEntry from "./JobOrderPo/JoPoEntry";
import PoAdvance from "./PoAdvance/PoAdvance";
import PoInvoice from './PoInvoice/PoInvoice';
import PurchaseRequests from './ViewPr/PurchaseRequests';
import OrderTable from "./PoTable";
import ServicePoEntry from "./ServicePo/ServicePoEntry";
import ViewQuotes from "./ViewQuotes/ViewQuotes";
import { Modal } from 'react-bootstrap';
import { saveAs } from 'file-saver';
import NewTable from "../../../Components/NewTable/NewTable";


import {
  Button,
  Col,
  CreateForm,
  Form,
  Row,
  SearchCard, SimpleCard,
  Table,
  alertActions,
  api,
  classes,
  downloadLink,
  modalActions,
  useDispatch, useFetch,
  useForm,
  useSelector,
  useHistory
} from '../../../Components/CommonImports/CommonImports';
import PdfViewer from "../../../Components/PdfViewer";
import AddGrn from "./GrnEntry/AddGrn";
import UploadForm from "../../../Components/RytWaysComponents/UploadForm";
import Spinner from "../../../Components/loader/Spinner";
import AmendPoEntry from "./GeneratePo/AmendPoEntry";
import AmendServicePoEntry from "./ServicePo/AmendServicePoEntry";
import AnextureForm from "./AnextureForm";

const rowWiseFields = 4;

const actions = [
  "poForm",
  "grnEntry",
  "poApproval", "viewQuotes"
];
function POSearch(props) {

  const history = useHistory()

  let { register, handleSubmit, formState: { errors }, watch, setError, clearErrors, setValue, reset } = useForm();
  const { get, post, cache, response, loading, error } = useFetch({ data: [] });
  const [po, setPo] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [excelItems, setExcelItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
  const [loadState, setLoadState] = useState(Math.random());
  const [suppliers, setSuppliers] = useState([{ value: "", label: "Select" }])
  const [tdsSlabOption, setTdsSlabOption] = useState([])
  const [costs, setCosts] = useState([{ value: "", label: "Select" }])
  const [requestNo, setRequestNo] = useState(0);
  const [company, setCompany] = useState([{ value: "", label: "Select" }])
  const [uom, setUom] = useState([{ value: "", label: "Select" }])
  const [delivery, setDelivery] = useState([{ value: "", label: "Select" }])
  const [payment, setPayment] = useState([{ value: "", label: "Select" }])
  const [department, setDepartment] = useState([{ value: "0", label: "Select" }])
  const [bankAccs, setBankAccs] = useState([{ value: "", label: "Select" }])
  const [matcategory, setMatcategory] = useState([{ value: "", label: "Select" }])
  const [costCenter, setCostCenter] = useState([{ value: "0", label: "Select" }])
  const [agents, setAgents] = useState([{ value: "", label: "Select" }])
  const [countryOrgins, setCountryOrgins] = useState([{ value: "", label: "Select" }])
  const [deliPorts, setDeliPorts] = useState([{ value: "", label: "Select" }])
  const [loadPorts, setLoadPorts] = useState([{ value: "", label: "Select" }])
  const [poType, setPoType] = useState()
       const [defaultValues, setdefaultValues] = useState(null);
  const [totalValue, setTotalValue] = useState(0)
  const [currency, setCurrency] = useState([])
  const [units, setUnits] = useState([])
  const [termsAndConds, setTermsAndConds] = useState([{ value: "", label: "Select" }])
  const [userOptions, setUserOptions] = useState([{ value: "", label: "Select" }])
  // const [pdfUrl, setPdfUrl] = useState(null); // State to hold the PDF URL
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const activityId = useSelector((state) => state.sideBar.activityId);

  const [showModal, selectedForm, selectedData] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
  ]);
  const [showFormParamsState, setShowformparamsState] = useState({
    showForm: false,
    selectedForm: <></>,
    selectedItem: {
      id: 0,
      productName: "",
      cusName: "",
      part: "",
      quantity: "",
      cost: ""
    }
  })
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const dispatch = useDispatch();



  const requestsave = async (values) => {
    const newPo = await post(api + "/poMaster/create", values);
    if (response.ok) {
      if (values.poId) {
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Product Updated Successfully", "success");
      } else {
        // setRequests([...requests, newProduct]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Purchase Order Created Succesfully", "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Product Details Failed To Save", "danger");
    }
  };

  const requestServicesave = async (values) => {
    const newPo = await post(api + "/poMaster/createServicePo", values);
    if (response.ok) {
      if (values.poId) {
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Service Purchase Order Updated Successfully", "success");
      } else {
        // setRequests([...requests, newProduct]);
        dispatch(modalActions.hideModalHandler());
        AlertHandler("Purchase Order Created Succesfully", "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Product Details Failed To Save", "danger");
    }
  };

  const updateItems = (item, action) => {
    if (action == "update") {
      console.log("updated from selected");
      setSelectedItems(
        selectedItems.map((matReq) =>
          matReq.purchaseRequestId === item.purchaseRequestId ? item : matReq
        )
      );
    } else {
    }
  };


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
    // const { ok } = response // BAD, DO NOT DO THIS
    // const poStatus = localStorage.userId == 206 ? ["Created"] 
    // : localStorage.userId == 157 ? ["Created"] :
    // localStorage.userId == 199 ? ["Commercial_And_Purchase_Approved"] : ["Created","Commercial_And_Purchase_Approved"]
    const loginedUser = localStorage.getItem("userId");
    const poStatus = ["Created"]
    const initialOrders = await post(api + "/poMaster/listAll", {
      "id": loginedUser, random: Math.random(), "loadTime": Date().toLocaleString(),
      poStatus: poStatus
    });
    const loadedsuppliers = await get(api + "/supplier/loadOptions");
    const loadedCompany = await get(api + "/company/loadOptions")
    const loadedDelivery = await get(api + "/deliveryTerms/deliveryTerms")
    const loadedPayment = await get(api + "/patmentTerms/patmentTerms")
    const loadeddepts = await get(api + "/department/loadOptions");
    const loadCat = await get(api + "/materialCategory/loadOptions")
    const loadCostCenter = await get(api + "/costCenter/loadOptions")
    const loadedbanks = await get(api + "/bankAccs/loadOptions");
    const loadedTds = await get(api + "/tdsSlab/loadOptions");
    const loadCurrency = await get(api + "/currencyMaster/loadOptions")
    const loadedunits = await get(api + "/unitmaster/loadOptions");
    const loadedcosts = await get(api + "/costCenter/loadOptions");
    const currentYear = new Date().getFullYear() - 2000;
    const currentMonth = new Date().getMonth() + 1;
    const loaduom = await get(api + "/uomMaster/loadOptions")
    const loadedAgents = await post(api + "/loadCategories/loadOptions", { catName: "Agent Name" });
    const loadedCOI = await post(api + "/loadCategories/loadOptions", { catName: "Country Of Orgin" });
    const loadedLoadPorts = await post(api + "/loadCategories/loadOptions", { catName: "Loading Ports" });
    const loadedDelPorts = await post(api + "/loadCategories/loadOptions", { catName: "Port Of Delivery" });
    const loadTerms = await get(api + "/terms/loadOptions")
    const loadedCreatedBy = await post(api + "/users/userLoadOptions", { roleId: "17" });

    if (response.ok) {
      
      setPo(initialOrders);
      setSuppliers([...suppliers, ...loadedsuppliers])
      setTdsSlabOption([...loadedTds])
      setCosts([...loadedcosts])
      setCompany([...company, ...loadedCompany])
      setUom([...uom, ...loaduom])
      setDepartment([...department, ...loadeddepts])
      setMatcategory([...matcategory, ...loadCat]);
      setBankAccs([...loadedbanks])
      setUnits([...loadedunits])
      setCurrency([...loadCurrency])
      setCostCenter([...costCenter, ...loadCostCenter]);
      setLoadPorts([...loadPorts, ...loadedLoadPorts])
      setCountryOrgins([...countryOrgins, ...loadedCOI])
      setAgents([...agents, ...loadedAgents])
      setDeliPorts([...deliPorts, ...loadedDelPorts])
      setTermsAndConds([...loadTerms])
      if (Array.isArray(loadedDelivery)) {
        const deliveryTerms = [
          { value: '', label: 'Select' },
          ...loadedDelivery.map(delivery => ({
            value: delivery.deliveryTermsId,
            label: delivery.deliveryTermsName,
          })),
        ];
        setDelivery(deliveryTerms);
      }
      if (Array.isArray(loadedPayment)) {
        const paymentTerms = [
          { value: '', label: 'Select' },
          ...loadedPayment.map(payment => ({
            value: payment.paymentTermsId,
            label: payment.paymentTermsName,
          })),
        ];
        setPayment(paymentTerms);
      }
      setUserOptions(loadedCreatedBy)
    }

    //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();

  }, [get, post, response]); // componentDidMount
  // const saveApprovalStatus = async (pr) => {
  //   //  procMaps
  //   const orderapi = "/approvalHist/update";
  //   const returnObject = await post(api + orderapi, pr);
  //   console.log(returnObject);
  //   if (returnObject.retValues.status == 1) {
  //     setPo(po.map((purchase)=>(purchase.poId==pr.id ? 
  //       {...returnObject.retValues.updatedItem} : purchase)))
  //       dispatch(modalActions.hideModalHandler());
  //     //  AlertHandler(returnObject.retValues.message, "success");
  //     AlertHandler("Updated Successfully", "success");
  //     } else {
  //     dispatch(modalActions.hideModalHandler());
  //     AlertHandler(returnObject.retValues.message, "danger");
  //   }
  // };

  const saveApprovalStatus = async (pr) => {
    //  procMaps
    const orderapi = "/approvalHist/updatePoApproval";
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject) {
      setPo(po.map((purchase) => (purchase.poId == pr.id ?
        { ...returnObject } : purchase)))
      dispatch(modalActions.hideModalHandler());

      AlertHandler("Updated Successfully", "success");
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject?.error || "Failed to Save", "danger");
    }
  };
  const saveDetails = async (order) => {
    //  procMaps
    const orderapi = "/poQuotes/uploadFile";
    const formData = new FormData();
    formData.append("file", order.file[0]);
    formData.append("poId", order.poId)
    formData.append("supplierId", order.supplierId)
    formData.append("remarks", order.remarks)
    console.log(orderapi);
    const returnObject = await post(api + orderapi, formData);
    cache.clear()
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "success");
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler(returnObject.retValues.message, "danger");
    }
  };

  /*   const handleDownload = async (item) => {
      console.log("item poId",item.poId)
      const orderapi = "/jasperReports/report";
  
      const returnObject = await post(api + orderapi, {poId:item.poId,random:Math.random()});   
      console.log("returnObject",returnObject)
  
      if(response.ok){
        window.open(`${downloadLink}/REPORTS${returnObject}`,'_blank', 'noreferrer')
      }
    }; */

  const hideFormHandlerState = () => {
    setShowformparamsState({
      ...showFormParamsState,
      showForm: false,
      selectedForm: "",
      selectedItem: {
        ...showFormParamsState.selectedItem, ...{
          id: 0,
          productName: "",
          cusName: "",
          part: "",
          quantity: "",
          cost: "",
        }
      }
    })

  }

  /*const handleDownload = async (rowData) => {
    try {
       const orderapi = "/jasperReports/report";

    const returnObject = await post(api + orderapi, {poId:rowData.poId,random:Math.random()});   

        // Log the entire response object for debugging
        

        if (returnObject) {
           // console.log("docReport",docReport)
         
            const blob = await response.blob();
            const now = new Date();
            const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

            // Generate the file name with the date
            const fileName = `Report_${formattedDate}.pdf`;
            console.log("genereatedfile",fileName)
             saveAs(blob, fileName)

        } else {
            console.error('Error downloading the document: Response data is undefined.');
        }
    } catch (error) {
        console.error('Error during download:', error);
    }
};
*//* 
  const handleDownload = async (item) => {
    try {
      const orderapi = "/jasperReports/report";
      const returnObject = await post(api + orderapi, { poId: item.poId, random: Math.random()});
  
      if (returnObject) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
  
        // Save the URL in state and open the modal
        setPdfUrl(url);
        setShowPdfModal(true);
      } else {
        console.error("Failed to fetch the PDF. Status:", response.status);
      }
    } catch (error) {
      console.error("Error viewing PDF:", error);
    }
  }; */
  const handleDownload = async (item) => {
    try {
      const orderApi = "/jasperReports/report";
      const returnObject = await post(api + orderApi, { poId: item.poId, random: Math.random() });

      if (returnObject) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        return url; // Return the URL to be used in the modal
      }
    } catch (error) {
      console.error("Error downloading PDF:", error);
      throw error; // Rethrow the error for further handling
    }
  };

  const handleViewPdf = async (item) => {
    try {
      // Fetch the PDF URL
      const pdfUrl = await handleDownload({ ...item });

      // Dispatch the modal with the fetched PDF URL
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: "92%",
          modalLeft: "6.5%",
          selectedForm: <PdfViewer pdfUrl={pdfUrl} />,
          showModal: true,
        })
      );
    } catch (error) {
      alert("Failed to load the PDF. Please try again."); // Notify the user about the failure
    }
  };


  const saveFunction = async (invoice) => {
    const saveUrl = invoice.invoiceId > 0 ? '/invoice/edit' : '/invoice/create'
    const newInvoice = await post(api + saveUrl, invoice)
    console.log("Failed newInvoice", newInvoice)
    console.log("Failed invoice newInvoice", newInvoice.status)
    if (response.ok) {
      console.log("newInvoice", newInvoice)
      if (invoice.invoiceId > 0) {
        /*  const updatedInvoices = invoices
         .map((inv) => 
         inv.invoiceId === invoice.invoiceId 
             ? invoice 
             : inv
     )
     .filter((inv) => inv.status !== 'Cancel')
 
 setInvoices(updatedInvoices); */

        /*  setInvoices((prevInvoices) => 
         prevInvoices
             .map((inv) => 
                 inv.invoiceId === newInvoice.invoiceId 
                     ? newInvoice 
                     : inv
             )
             .filter((inv) => inv.status !== 'Cancel')
     ); */
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Invoice Updated Successfully", "success")
      } else {
        //   setInvoices([...invoices, newInvoice])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Invoice Created Succesfully", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Invoice Details Failed To Save", "danger")
    }
  }


  const template = {
    fields: [
      {
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      }, {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      },      {
        title: "lts Approved From",
        type: "date",
        name: "approvedFromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      }, {
        title: "lts Approved Tp",
        type: "date",
        name: "approvedToDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      },
      {
        title: "Supplier",
        type: "searchSingleSelect",
        name: "supplierId",
        contains: "searchSingleSelect",
        options: suppliers,
      },
      {
        title: "Company",
        type: "select",
        name: "companyId",
        contains: "Select",
        options: company,
      },
      {
        title: "PO Status",
        type: "select",
        name: "status",
        contains: "Select",
        options: [
          { value: "Created", label: "Created" },
          { value: "Purchase_Approved", label: "Purchase_Approved" },
          { value: "Commercial_Approved", label: "Commercial_Approved" },
          { value: "HO_Approved", label: "Ho Approved" },
          { value: "Finance_Approved", label: "Finance_Approved" },
          { value: "CEO_Approved", label: "CEO_Approved" },
          { value: "Approved", label: "Approved" },
          { value: "Closed", label: "Closed" },
          { value: "Rejected", label: "Rejected" },
          { value: "Cancelled", label: "Cancelled" },
          { value: "Commercial_And_Purchase_Approved", label: "Commercial And Purchase Approved" },
          { value: "Draft_Po", label: "Draft Po" },
          { value: "Select", label: "All" },

        ],
      }, {
        title: "Cost Center",
        type: "select",
        name: "costCenter",
        contains: "Select",
        options: costCenter,
      }, ...([168].includes(activityId) ? [{
        title: "Created By",
        type: "searchSingleSelect",
        name: "createdBy",
        contains: "searchSingleSelect",
        options: userOptions,
      }, {
        title: "PO Type",
        type: "select",
        name: "appType",
        contains: "Select",
        options: [
          { value: "", label: "Select" },
          { value: "Purchase Order", label: "Purchase Order" },
          { value: "CEO Purchase Order", label: "CEO Purchase Order" },
          { value: "NEW Purchase Order", label: "NEW Purchase Order" },
          { value: "NEW CEO Purchase Order", label: "NEW CEO Purchase Order" },
          { value: "PO RM CHM PAK", label: "PO RM CHM PAK" }

        ],
      },] : [])
    ],
  };

  const amendChanges = (oldPo, newPo) => {
    setPo(
      po.map((spo) =>
        spo.poId === oldPo.poId
          ? newPo
          : spo
      )
    );
  }

  const savePayements = async (poAdvance) => {
    const localApi = poAdvance.poAdvanceId ? '/poAdvance/edit' : '/poAdvance/create';
    const newPayment = await post(api + localApi, poAdvance)
    console.log(newPayment)

    if (response.ok) {
      //const loadedinvoices = await get(api + "/payments/create");
      // setInvoices(loadedinvoices)
      if (poAdvance.poAdvanceId) {

        dispatch(modalActions.hideModalHandler())
        AlertHandler("Po Advance Payment Updated Successfully", "success")
        //    setPo(po.map(((poMaster) => poMaster.poId === poAdvance.poId ? newPayment.po : poMaster)))
      } else {
        //   setPo(po.map(((poMaster) => poMaster.poId === poAdvance.poId ? newPayment.po : poMaster)))

        dispatch(modalActions.hideModalHandler())
        AlertHandler("Po Advance Saved Succesfully", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Payment Details Failed To Save", "danger")
    }
  }

  const saveApproval = async (pr) => {
    //  procMaps
    const orderapi = "/poMaster/cancel";
    pr.status = "Cancelled"
    const returnObject = await post(api + orderapi, pr);
    console.log(returnObject);
    if (returnObject.retValues.status == 1) {
      if (pr.poId) {
        setPo(
          po.map((po) =>
            po.poId === pr.poId ? pr : po
          )
        );
        dispatch(modalActions.hideModalHandler());
        AlertHandler(returnObject.retValues.message, "success");
      }
    } else {
      dispatch(modalActions.hideModalHandler());
      AlertHandler("Unable to Cancel Po", "danger");
    }
  };

  const loadMultiReqs = async (multiReqIds, item) => {
    let newState = {
      showForm: true,
      selectedForm: <PurchaseRequests
        item={item}
        selectedItems={item.poItems}
        rowData={item}
        onCancel={hideFormHandlerState}
      ></PurchaseRequests>,
      selectedItem: { ...item }
    }

    setShowformparamsState({ ...showFormParamsState, ...newState })
  };

  const showFormHandler = (item, action, poType) => () => {
    if (action === "amendmentsView") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <>
              {
                <AmendsVersions
                  selected={item}
                  showFormHandler={showFormHandler}
                  onCancel={() => dispatch(modalActions.hideModalHandler())}
                ></AmendsVersions>
              }
            </>
          ),
          showModal: true,
        })
      );
    } else if (action === "viewPr") {
      loadMultiReqs(item.requestItems, item)
    } else if (action === "poForm") {
       if (item.poType == "PO") {
      //   console.log("item.poId", item.poId)
      //   dispatch(
      //     modalActions.showModalHandler({
      //       selectedData: { ...item },
      //       modalWidth: '92%',
      //       modalLeft: '6.5%',
      //       selectedForm: (
      //         <>
      //           {
      //             <PoEntry
      //               poType={poType}
      //               departments={department}
      //               suppliers={suppliers}
      //               company={company}
      //               delivery={delivery}
      //               payment={payment}
      //               uom={uom}
      //               selectedItems={[...item.poItems]}
      //               selectedItem={item}
      //               saveFunction={requestsave}
      //               updateItems={updateItems}
      //               onCancel={() => dispatch(modalActions.hideModalHandler())}
      //               invoiceAmount={item.invoiceAmt}
      //               loadState={loadState}
      //               reqNo={requestNo}
      //               matcategory={matcategory}
      //               costCenter={costCenter}
      //               units={units}
      //               currencies={currency}
      //               amendChanges={amendChanges}
      //               isAmendment={action === "amendment" ? "Yes" : "No"}
      //               isEdit={action == "poForm" ? "Yes" : "No"}
      //               popClass={true}
      //               poSave={poSave}
      //               loadingPorts={loadPorts}
      //               deliveryPorts={deliPorts}
      //               agents={agents}
      //               countryOrgins={countryOrgins}
      //               termsAndConds={termsAndConds}
      //             ></PoEntry>
      //           }
      //         </>
      //       ),
      //       showModal: true,
      //     })
      //   );



if(item.approvalType == "PO RM CHM PAK"){

  history.push('/purchase/ceoMatprEntry', {
    selectedItemsListWiz: [...item.poItems],

    selectedItemsWiz :item,
    poTypeWiz : poType,
    departmentsWiz : department,
    suppliersWiz : suppliers,
    companyWiz : company,
    deliveryWiz : delivery,
    paymentWiz : payment,
    uomWiz : uom,
   
   
    invoiceAmountWiz : item.invoiceAmt,
    loadStateWiz : loadState,
    
    matcategoryWiz : matcategory,
    costCenterWiz : costCenter,
    unitsWiz : units,
    currenciesWiz : currency,
    
    isAmendmentWiz : action === "amendment" ? "Yes" : "No",
    isEditWiz : action == "poForm" ? "Yes" : "No",
    
    loadingPortsWiz : loadPorts,
    deliveryPortsWiz : deliPorts,
    agentsWiz : agents,
    countryOrginsWiz : countryOrgins,
    termsAndCondsWiz : termsAndConds,
   
    });



}else{

  history.push('/purchase/prEntry', {
    selectedItemsListWiz: [...item.poItems],

    selectedItemsWiz :item,
    poTypeWiz : poType,
    departmentsWiz : department,
    suppliersWiz : suppliers,
    companyWiz : company,
    deliveryWiz : delivery,
    paymentWiz : payment,
    uomWiz : uom,
   
   
    invoiceAmountWiz : item.invoiceAmt,
    loadStateWiz : loadState,
    
    matcategoryWiz : matcategory,
    costCenterWiz : costCenter,
    unitsWiz : units,
    currenciesWiz : currency,
    
    isAmendmentWiz : action === "amendment" ? "Yes" : "No",
    isEditWiz : action == "poForm" ? "Yes" : "No",
    
    loadingPortsWiz : loadPorts,
    deliveryPortsWiz : deliPorts,
    agentsWiz : agents,
    countryOrginsWiz : countryOrgins,
    termsAndCondsWiz : termsAndConds,
   
    });



}

      } else if (item.poType == "Service_Purchase_Order") {
        // dispatch(
        //   modalActions.showModalHandler({
        //     selectedData: { ...item },
        //     modalWidth: '92%',
        //     modalLeft: '6.5%',
        //     selectedForm: (
        //       <>
        //         {
        //           <ServicePoEntry
        //             uom={uom}
        //             poType={poType}
        //             departments={department}
        //             suppliers={suppliers}
        //             company={company}
        //             delivery={delivery}
        //             payment={payment}
        //             selectedItems={[...item.poItems]}
        //             selectedItem={item}
        //             currencies={currency}
        //             saveFunction={requestsave}
        //             updateItems={updateItems}
        //             onCancel={() => dispatch(modalActions.hideModalHandler())}
        //             loadState={loadState}
        //             reqNo={requestNo}
        //             units={units}
        //             matcategory={matcategory}
        //             costCenter={costCenter}
        //             amendChanges={amendChanges}
        //             isAmendment={action === "amendment" ? "Yes" : "No"}
        //             isEdit={action == "poForm" ? "Yes" : "No"}
        //             popClass={true}
        //             poSave={poSave}
        //             loadingPorts={loadPorts}
        //             deliveryPorts={deliPorts}
        //             agents={agents}
        //             countryOrgins={countryOrgins}
        //             termsAndConds={termsAndConds}
        //           ></ServicePoEntry>
        //         }
        //       </>
        //     ),
        //     showModal: true,
        //   })
        // );




        // history.push('/purchase/serviceprsearch', {
          history.push('/purchase/serviceprEntry', {
          selectedItemsListWiz: [...item.poItems],
          selectedItemsWiz : item,

          uomWiz : uom,
          poTypeWiz : poType,
          departmentsWiz : department,
          suppliersWiz : suppliers,
          companyWiz : company,
          deliveryWiz : delivery,
          paymentWiz : payment,
         
          
          currenciesWiz : currency,
          
          loadStateWiz : loadState,
          reqNoWiz : requestNo,
          unitsWiz : units,
          matcategoryWiz : matcategory,
          costCenterWiz : costCenter,
         
          isAmendmentWiz : action === "amendment" ? "Yes" : "No",
          isEditWiz : action == "poForm" ? "Yes" : "No",
          
          loadingPortsWiz : loadPorts,
          deliveryPortsWiz : deliPorts,
          agentsWiz : agents,
          countryOrginsWiz : countryOrgins,
          termsAndCondsWiz : termsAndConds,
               
              });

      } else if (item.poType == "Jo_Purchase_Order") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
              <>
                {
                  <JoPoEntry
                    poType={poType}
                    departments={department}
                    suppliers={suppliers}
                    company={company}
                    delivery={delivery}
                    payment={payment}
                    uom={uom}
                    currencies={currency}
                    selectedItems={[...item.poItems]}
                    selectedItem={item}
                    saveFunction={requestsave}
                    updateItems={updateItems}
                    onCancel={() => dispatch(modalActions.hideModalHandler())}
                    loadState={loadState}
                    reqNo={requestNo}
                    matcategory={matcategory}
                    costCenter={costCenter}
                    amendChanges={amendChanges}
                    isAmendment={action === "amendment" ? "Yes" : item.isAmendment}
                    isEdit={action === "poForm" ? "Yes" : "No"}
                    popClass={true}
                  ></JoPoEntry>
                }
              </>
            ),
            showModal: true,
          })
        );
      }

    } else if (action === "amendment") {
      if (item.poType == "PO") {
        // console.log("item.poId", item.poId)
        // dispatch(
        //   modalActions.showModalHandler({
        //     selectedData: { ...item },
        //     modalWidth: '92%',
        //     modalLeft: '6.5%',
        //     selectedForm: (
        //       <>
        //         {
        //           <AmendPoEntry
        //             poType={poType}
        //             departments={department}
        //             suppliers={suppliers}
        //             company={company}
        //             delivery={delivery}
        //             payment={payment}
        //             uom={uom}
        //             selectedItems={[...item.poItems]}
        //             selectedItem={item}
        //             saveFunction={requestsave}
        //             updateItems={updateItems}
        //             onCancel={() => dispatch(modalActions.hideModalHandler())}
        //             invoiceAmount={item.invoiceAmt}
        //             loadState={loadState}
        //             reqNo={requestNo}
        //             matcategory={matcategory}
        //             costCenter={costCenter}
        //             units={units}
        //             currencies={currency}
        //             amendChanges={amendChanges}
        //             isAmendment={action === "amendment" ? "Yes" : "No"}
        //             isEdit={action == "poForm" ? "Yes" : "No"}
        //             popClass={true}
        //             poSave={poSave}
        //             loadingPorts={loadPorts}
        //             deliveryPorts={deliPorts}
        //             agents={agents}
        //             countryOrgins={countryOrgins}
        //             termsAndConds={termsAndConds}
        //           ></AmendPoEntry>
        //         }
        //       </>
        //     ),
        //     showModal: true,
        //   })
        // );



        history.push('/purchase/amendPoEntryWiz', {
          selectedItemsListWiz: [...item.poItems],

          selectedItemsWiz :item,
          poTypeWiz : poType,
          departmentsWiz : department,
          suppliersWiz : suppliers,
          companyWiz : company,
          deliveryWiz : delivery,
          paymentWiz : payment,
          uomWiz : uom,
         
         
          invoiceAmountWiz : item.invoiceAmt,
          loadStateWiz : loadState,
          
          matcategoryWiz : matcategory,
          costCenterWiz : costCenter,
          unitsWiz : units,
          currenciesWiz : currency,
          
          isAmendmentWiz : action === "amendment" ? "Yes" : "No",
          isEditWiz : action == "poForm" ? "Yes" : "No",
          
          loadingPortsWiz : loadPorts,
          deliveryPortsWiz : deliPorts,
          agentsWiz : agents,
          countryOrginsWiz : countryOrgins,
          termsAndCondsWiz : termsAndConds,
         
          });
          
      } else if (item.poType == "Service_Purchase_Order") {
        // dispatch(
        //   modalActions.showModalHandler({
        //     selectedData: { ...item },
        //     modalWidth: '92%',
        //     modalLeft: '6.5%',
        //     selectedForm: (
        //       <>
        //         {
        //           <AmendServicePoEntry
        //             uom={uom}
        //             poType={poType}
        //             departments={department}
        //             suppliers={suppliers}
        //             company={company}
        //             delivery={delivery}
        //             payment={payment}
        //             selectedItems={[...item.poItems]}
        //             selectedItem={item}
        //             currencies={currency}
        //             saveFunction={requestsave}
        //             updateItems={updateItems}
        //             onCancel={() => dispatch(modalActions.hideModalHandler())}
        //             loadState={loadState}
        //             reqNo={requestNo}
        //             units={units}
        //             matcategory={matcategory}
        //             costCenter={costCenter}
        //             amendChanges={amendChanges}
        //             isAmendment={action === "amendment" ? "Yes" : "No"}
        //             isEdit={action == "poForm" ? "Yes" : "No"}
        //             popClass={true}
        //             poSave={poSave}
        //             loadingPorts={loadPorts}
        //             deliveryPorts={deliPorts}
        //             agents={agents}
        //             countryOrgins={countryOrgins}
        //             termsAndConds={termsAndConds}
        //           ></AmendServicePoEntry>
        //         }
        //       </>
        //     ),
        //     showModal: true,
        //   })
        // );


        history.push('/purchase/servicePoEntryWiz', {
          selectedItemsListWiz: [...item.poItems],
          selectedItemsWiz : item,

          uomWiz : uom,
          poTypeWiz : poType,
          departmentsWiz : department,
          suppliersWiz : suppliers,
          companyWiz : company,
          deliveryWiz : delivery,
          paymentWiz : payment,
         
          
          currenciesWiz : currency,
          
          loadStateWiz : loadState,
          reqNoWiz : requestNo,
          unitsWiz : units,
          matcategoryWiz : matcategory,
          costCenterWiz : costCenter,
         
          isAmendmentWiz : action === "amendment" ? "Yes" : "No",
          isEditWiz : action == "poForm" ? "Yes" : "No",
          
          loadingPortsWiz : loadPorts,
          deliveryPortsWiz : deliPorts,
          agentsWiz : agents,
          countryOrginsWiz : countryOrgins,
          termsAndCondsWiz : termsAndConds,
               
              });
      } else if (item.poType == "Jo_Purchase_Order") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            selectedForm: (
              <>
                {
                  <JoPoEntry
                    poType={poType}
                    departments={department}
                    suppliers={suppliers}
                    company={company}
                    delivery={delivery}
                    payment={payment}
                    uom={uom}
                    currencies={currency}
                    selectedItems={[...item.poItems]}
                    selectedItem={item}
                    saveFunction={requestsave}
                    updateItems={updateItems}
                    onCancel={() => dispatch(modalActions.hideModalHandler())}
                    loadState={loadState}
                    reqNo={requestNo}
                    matcategory={matcategory}
                    costCenter={costCenter}
                    amendChanges={amendChanges}
                    isAmendment={action === "amendment" ? "Yes" : item.isAmendment}
                    isEdit={action === "poForm" ? "Yes" : "No"}
                    popClass={true}
                  ></JoPoEntry>
                }
              </>
            ),
            showModal: true,
          })
        );
      }

    } if (action === "servicePo") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <>
              {
                <ServicePoEntry
                  uom={uom}
                  suppliers={suppliers}
                  departments={department}
                  company={company}
                  delivery={delivery}
                  payment={payment}
                  selectedItems={item.poItems}
                  selectedItem={item}
                  currencies={currency}
                  saveFunction={requestServicesave}
                  updateItems={updateItems}
                  onCancel={() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                  reqNo={requestNo}
                  matcategory={matcategory}
                  costCenter={costCenter}
                  isAmendment="No"
                  isEdit={action === "poForm" ? "Yes" : "No"}
                  poSave={poSave}
                ></ServicePoEntry>
              }
            </>
          ),
          showModal: true,
        })
      );
    } else if (action === "poAdvance") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <>
              {
                <PoAdvance
                  selectedItem={item}
                  showFormHandler={showFormHandler}
                  onCancel={() => dispatch(modalActions.hideModalHandler())}
                  banks={bankAccs}
                  saveDetails={savePayements}
                ></PoAdvance>
              }
            </>
          ),
          showModal: true,
        })
      );
    }
    else if (action === "grnEntry") {
      if (item.poType == "PO" || item.poType == "Jo_Purchase_Order") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '72%',
            modalLeft: '16%',
            selectedForm: (
              <GrnEntry
                poType={poType}
                onCancel={() => dispatch(modalActions.hideModalHandler())}
                selectedItem={{ ...item }}
              />
            ),
            showModal: true,
          })
        );
      } else {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '72%',
            modalLeft: '16%',
            selectedForm: (
              <ServiceGrnEntry
                poType={poType}
                onCancel={() => dispatch(modalActions.hideModalHandler())}
                selectedItem={{ ...item }}

              />
            ),
            showModal: true,
          })
        );
      }
    } else if (action === "viewPo") {

      handleViewPdf({ ...item })
      /*  // Await the PDF download handler
       // handleDownload(item);
       
       // Show the PDF modal if conditions are met
       if (showPdfModal) {
         dispatch(
           modalActions.showModalHandler({
             selectedData: { ...item },
              modalWidth: "92%",
             modalLeft: "6.5%", 
             selectedForm: (
               <PdfViewer pdfUrl={pdfUrl} />
             ),
             showModal: true,
           })
         );
       } */
    } else if (action == "cancelForm") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '24%',
          modalLeft: '38%',
          selectedForm: (
            <>
              {(
                <ApprovalForm
                  selected={item}
                  saveFunction={saveApproval}
                  onCancel={() => dispatch(modalActions.hideModalHandler())}
                  loadState={loadState}
                ></ApprovalForm>
              )}
            </>
          ),
          showModal: true,
        })
      );
    } else if (action === "poApproval") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },

          selectedForm: (
            <Approval
              processName={item.approvalType}
              processId={item.poId}
              approvalForm={<></>}
              selected={item}
              saveApprovalStatus={saveApprovalStatus}
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              loadState={loadState}
            ></Approval>
          ),
          showModal: true,
        })
      );
    } else if (action === "viewQuotes") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <UploadForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              // itemStatus = {item.status}
              entryType={"PurchaseOrder"}
               hideForm={!["Created"].includes(item.status)}
              // hideForm={
              //   item.status === "Created"
              //     ? false
              //     : ["Cancelled"].includes(item.status) || item.isDraft === "Yes"
              // }
              
              entryId={item.poId}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "invoice") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '72%',
          modalLeft: '16%',
          selectedForm: (
            <PoInvoice
              /* suppliers = {suppliers}
            
               */
              costCenter={costs}
              tdsSlabOption={tdsSlabOption}
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={item}
            /*  saveDetails = {saveFunction}
             company={company} */
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "AddGrn") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '92%',
          modalLeft: '6.5%',
          selectedForm: (
            <AddGrn

            />
          ),
          showModal: true,
        })
      );
    }else if (action === "anexture") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <AnextureForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
            
               hideForm={false}
             
            />
          ),
          showModal: true,
        })
      );
    }
  };
  /* 
    const searchDetails = async (values) => {
      //  procMaps
      if(values.clicked=="Search"){
      const orderapi =  "/poMaster/search";
      console.log(orderapi);
      const returnObject = await post(api + orderapi, values);
      console.log(returnObject);
      if(returnObject.length>0){
        setPo(returnObject);
        const sumGross = returnObject.reduce((accumulator, currentObject) => {
          return accumulator + currentObject.grossAmt;
        }, 0);
       setTotalValue((sumGross.toLocaleString('en-IN', { style: 'decimal' ,maximumFractionDigits: 2,})))
       }else{
        setPo([])
      }
    }else if(values.clicked=="Search"){
      const orderapi = selectedChecks>=1 ? `/poMaster/selectedEexcelReport`:`/poMaster/excelReport`;
        console.log(orderapi)
        const returnObject = await post(api + orderapi,selectedChecks>=1 ? excelItems :values);
        if(Number(returnObject.status)!=0){
          console.log(returnObject)
          window.open(`${downloadLink}/excelDownloads/PurchaseDownloads/${returnObject.fileLocation}`,'_blank', 'noreferrer')
        }
    }else{
      const orderapi = selectedChecks>=1 ? `/poMaster/selectedTallyEexcelReport`:`/poMaster/excelTallyReport`;
      console.log(orderapi)
      const returnObject = await post(api + orderapi,selectedChecks>=1 ? excelItems :values);
      if(Number(returnObject.status)!=0){
        console.log(returnObject)//excelDownloads/PurchaseDownloads/
        window.open(`${downloadLink}/excelDownloads/PurchaseDownloads/${returnObject.fileLocation}`,'_blank', 'noreferrer')
      }
    }
  }
   */



  const searchDetails = async (values) => {

    console.log(" values ==>", values)
    //  procMaps
    setWaiting(true);
    if (values.clicked == "excel") {
       const orderapi = selectedChecks >= 1 ? `/poMaster/selectedEexcelReport` : `/poMaster/createexcel`;
      console.log(orderapi)
      const returnObject = await post(api + orderapi, selectedChecks >= 1 ? excelItems : values);

      if (returnObject) {

        setWaiting(false);
        const blob = await response.blob();
        const now = new Date();
        const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

        // Generate the file name with the date
        const fileName = `Purchase_Order_${formattedDate}.xlsx`;
        console.log("genereatedfile", fileName)
        saveAs(blob, fileName)

      }
      
    } else  {

      const orderapi = "/poMaster/search";
      console.log(orderapi);
      const returnObject = await post(api + orderapi, values);
      console.log(returnObject);

      if (returnObject.length > 0) {
        setWaiting(false);
        setPo(returnObject);
        const sumGross = returnObject.reduce((accumulator, currentObject) => {
          return accumulator + currentObject.grossAmt;
        }, 0);
        setTotalValue((sumGross.toLocaleString('en-IN', { style: 'decimal', maximumFractionDigits: 2, })))
      } else {
        setTotalValue(0)
        setPo([])
        setWaiting(false);
      }

     
      }
      // else{
      //   const orderapi = selectedChecks>=1 ? `/poMaster/selectedTallyEexcelReport`:`/poMaster/excelTallyReport`;
      //   console.log(orderapi)
      //   const returnObject = await post(api + orderapi,selectedChecks>=1 ? excelItems :values);
      //   if (returnObject) {

      //     setWaiting(false);
      //     const blob = await response.blob();
      //     const now = new Date();
      //     const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

      //     // Generate the file name with the date
      //     const fileName = `Purchase_Order_${formattedDate}.xlsx`;
      //     console.log("genereatedfile",fileName)
      //      saveAs(blob, fileName)

      // }
      // }
    }

    const onCheckBoxEvent = (item, target) => {
      if (target) {
        setSelectedChecks(selectedChecks + 1);
        setExcelItems((prevState) => [...prevState, item]);
        console.log(excelItems);
      } else {
        setSelectedChecks(selectedChecks + 1);
        setExcelItems(
          excelItems.filter(function (obj) {
            return obj.poId !== item.poId;
          })
        );
        console.log(selectedItems);
      }
    };


    const exportExcel = () => {
    // const isAnyFieldFilled = filterFields?.some(field => {
    //   console.log("file====>",field,defaultValues)
    //   const val = defaultValues?.[field];
    //   return val !== undefined || val !== null || val !== "" || val !== "0" || val !== "Select";
    // });
    const isAnyFieldFilled = defaultValues ?  Object.values(defaultValues).some(val => {
      return (
        val !== undefined ||
        val !== null ||
        val !== "" ||
        val !== "0" ||
        val !== "Select"
      );
    }) : false;


    if (!isAnyFieldFilled) {
      AlertHandler("Please fill all filter fields before exporting Excel.", "danger");
      return;
    }

    // Call your existing searchDetails for excel export
    searchDetails({ ...defaultValues, clicked: "excel" });
  };

    function onSubmit(values) {

      const createdBy = Number(values.createdBy) > 0 ? values.createdBy : 0
      //  const fromDate = values.fromDate ? values.fromDate : last30Days
      values.created = createdBy
      const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0];

      values.fromDate = values.fromDate ? values.fromDate : ["Created", "Commercial_And_Purchase_Approved"].includes(values.status) ? "" : values?.approvedFromDate ? "" : fromDate


      values.random = Math.random()
      setdefaultValues(values)
      searchDetails({ ...values })
    }

    const filterFields = ["poNo", "supplier.supplierName", "company.companyName", "status", "requestNo"]
    const poSave = async (editedPo) => {

      if (po) {
        if (po.poId) {
          setPo(po.map((po) => po.poId === editedPo.poId ? editedPo : po))

        }
      }
    }

    return (
      <div className={classes.container}>
        {waiting && <Spinner />}
        {<Modal size="xl" show={showFormParamsState.showForm} style={{ position: "fixed", zIndex: 1200 }} onHide={hideFormHandlerState} >
          <Modal.Header closeButton >
            <Modal.Title style={{ textAlign: "center" }}>View Po Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>{showFormParamsState.selectedForm}</Modal.Body>
        </Modal>}
        {/* <SearchCard
          title="Purchase Order Search"

          onHeaderClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
          bottonShow={true}
        >
          <CreateForm
            template={template}
            rowwise={rowWiseFields}
            validate={validate}
            onSubmit={onSubmit}
            onCancel={props.onCancel}
            buttonName=""
            btButtons={
              <Row className="">
                <Col md={3}></Col>
                <Col md={4}>
                  <Form.Group key="lineNo" className={classes.formPo}>
                    <Row><Col md={4}>
                      <Form.Label htmlFor="lineNo" className={classes.formLabel}>Total Value : </Form.Label>
                    </Col><Col md={5}>
                        <Form.Control type="textarea" id="lineNo" name="lineNo" disabled defaultValue={totalValue} className={classes.formtext}
                          {...register("totalValue")} />
                        {errors["lineNo"] && ((
                          <Form.Text className="text-danger">
                            {errors["lineNo"]['message']}
                          </Form.Text>

                        ))}
                      </Col>
                    </Row>
                  </Form.Group>
                </Col>
                < Col className="d-flex justify-content-end">
                  <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                    Search
                  </Button>
                  <Button type="submit" name="excel" variant="secondary" className={classes.btn}>
                    Export Excel
                  </Button>
                  <Button variant="danger" className={classes.btn}>
                    Cancel
                  </Button>
                </Col>
              </Row>
            }
          ></CreateForm>
        </SearchCard>
        <SimpleCard md={12}>
          {<Table
            cols={OrderTable(showFormHandler, actions)}
            data={po}
            rows={10}
            includeCheck={1}
            checkBoxEvent={onCheckBoxEvent}
            filterFields={filterFields}

          />}
        </SimpleCard> */}


        <NewTable
        cols={OrderTable(
          showFormHandler,
          actions, activityId
        )}
        data={po}
        // includeCheck = {1}
        //   checkBoxEvent={onCheckBoxEvent}
          filterFields={filterFields}
        striped
        rows={25}
        title="Purchase Order Search"
        // showPlusCircle={[167].includes(activityId) ? true : false}
        // defaultValues={defaultValues}
        handleAddClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
        showExcelIcon={true}
        handleExcelIcon={exportExcel}


      />
      </div>
    );
  }

  export default POSearch;



  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

    // Firstname validation
    if (watchValues["firstname"] === "Admin") {
      if (!errors["firstname"]) {
        setError("firstname", {
          type: "manual",
          message: "You cannot use this first name",
        });
      }
    } else {
      if (errors["firstname"] && errors["firstname"]["type"] === "manual") {
        clearErrors("firstname");
      }
    }
  }
