import React, { useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { api, classes, modalActions, useFetch, useHistory } from '../../Components/CommonImports/CommonImports';
import DcChellanJoTable from './DcChellanJoTable';
import { useLocation } from 'react-router-dom/cjs/react-router-dom';
import { generateToken } from '../../Components/GenerateToken';
import PdfViewer from '../../Components/PdfViewer';
import Spinner from '../../Components/loader/Spinner';
import NewTable from "../../Components/NewTable/NewTable";


const rowWiseFields = 4;

const DcChellanJoSearch = () => {

  const location = useLocation();
  const dispatch = useDispatch();
  const pathName = location.pathname;
  const history = useHistory()
  const { get, post, cache, response, loading, error } = useFetch({ data: [] });
  

  const [data, setData] = useState([]);
  const activityTittle = useSelector((state) => state.sideBar.activityTittle);
  const activityId = useSelector((state) => state.sideBar.activityId);
  const [company, setCompany] = useState([{ value: "", label: "Select" }])
  const [suppliers, setSuppliers] = useState([{ value: "", label: "Select" }])

  const [waiting, setWaiting] = useState(false);



  const loadInitialData = useCallback(async () => {
    setWaiting(true)

    const today = new Date();

    const toDate = today.toISOString().split("T")[0];

    const from = new Date();
    from.setDate(today.getDate() - 120);
    const fromDate = from.toISOString().split("T")[0];

    const loadedsuppliers = await get(api + "/supplier/loadOptions");
    const loadedCompany = await get(api + "/company/loadOptions")

    const isJoChellan = [210, 213, 214,215,217,219].includes(activityId) ? "YES" : "NO"
    const poType = [210,217].includes(activityId) ? 1 : [214,219].includes(activityId) ? 2 : 0
    const  dcStatuses =[210, 211, 214,217,218,219].includes(activityId) ? ["CREATED"] : [212, 213].includes(activityId) ?  ["CREATED","Verified","Approved"] : [215,216].includes(activityId) ?  [] : []
    const dcStatus = [215,216].includes(activityId) ? "APPROVAL_PENDING" : "";
    console.log("return object ====>", poType)
    const orderapi = "/dcChellan/search";



    const payload = {
     
      isJoChellan: isJoChellan,
      "dcType": "SENT",
      "poType": poType,
      dcStatuses : dcStatuses,
      "dcStatus" : dcStatus,
      "random": generateToken()
    }
    console.log(" values for filter", payload)
    const returnObject = await post(api + orderapi, payload);

    if(returnObject){
      setData(returnObject)
    }else{
      setData([])
    }
    if (response.ok) {


      // setJoList(returnObject)
      setSuppliers([{ value: "", label: "Select" }, ...loadedsuppliers])
      setCompany([{ value: "", label: "Select" }, ...loadedCompany])


    }

    setWaiting(false)
  }, [get, response, activityId]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);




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
      }, {
        title: "Company",
        type: "select",
        name: "fromCompany",
        // validationProps: "Please select",
        contains: "Select",
        options: company
      }, {
        title: "Supplier Name",
        type: "select",
        name: "supplierId",
        // validationProps: "Please select",
        contains: "Select",
        options: suppliers
      }, {
        title: "Type",
        type: "select",
        name: "chellanType",
        // validationProps: "Please select",
        contains: "Select",
        //   options: [{ value: "", label: "Select" },
        //   { value: "Internal_Non_Returnable Conversion", label: "Internal_Non_Returnable Converstion" },
        //   { value: "Internal_Returnable Converstion", label: "Internal_Returnable Converstion" },
        //  { value: "External_Non_Returnable Conversion", label: "External_Non_Returnable Conversion" }, 
        // { value: "External_Returnable Converstion", label: "External_Returnable Converstion" }]
        // }
        options: [
          { value: "", label: "Select" },
          { value: "Internal_Non_Returnable Conversion", label: "Internal_Non_Returnable Conversion" },
          { value: "Internal_Returnable Conversion", label: "Internal_Returnable Conversion" },
          { value: "External_Non_Returnable Conversion", label: "External_Non_Returnable Conversion" },
          { value: "External_Returnable Conversion", label: "External_Returnable Conversion" }
        ]
      },{
        title: "Status",
        type: "select",
        name: "dcStatus",
        contains: "Select",
       
        options: [
          { value: "", label: "Select" },
          { value: "CREATED", label: "CREATED" },
          { value: "Verified", label: "Verified" },
          { value: "Dispatched", label: "Dispatched" },
          { value: "Approved", label: "Approved" },
          { value: "APPROVAL_PENDING", label: "APPROVAL_PENDING" },
          { value: "PARTIALLY_RECEIVED", label: "PARTIALLY_RECEIVED" },
          { value: "FULLY_RECEIVED", label: "FULLY_RECEIVED" }
        ]
      }


    ],
  };

  const actions = ["edit"];
  const generateDcChellan = async (item) => {
    console.log("item ==>", item)
    try {
      const orderApi = "/material/chellanReport";
      const returnObject = await post(api + orderApi, { chellanId: item.chellanId, random: generateToken() });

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

  const showFormHandler = (item, action) => async () => {
    if (action == "edit") {
      console.log("edit called ==>")
      history.push('/common/DcJoEntry', {

        selectedItemsWiz: item,

        selectedItemsListWiz: [...item.items],
        dcTypeWiz: item?.dcType || "N/A",
        suppliersWiz: suppliers,
        companyWiz: company

      });


    } else if (action == "return") {

      history.push('/common/DcJoEntry', {


        selectedItemsWiz: { ...item, "chellanRefId": item?.chellanId, dcType: "RETURN", "chellanId": "" },
        selectedItemsListWiz: [...item.items],
        dcTypeWiz: "RETURN"

      });


    } else if (action == "returnItem") {
      history.push('/common/DcJoEntry', {

        selectedItemsWiz: item,
        selectedItemsListWiz: [...item.items],
        isReturn: true

      });
    } else if (action === "viewChellan") {


      // handleDownload(item)
      handleViewPdf({ ...item })
    } else if (action == "approveGatePass") {
      history.push('/gatePass', {

        selectedItemsWiz: item,
        selectedItemsListWiz: [...item.items],


      });
    } else if (action == "approveReturnPass") {

      history.push('/returnApprove', {

        selectedItemsWiz: item,
        selectedItemsListWiz: [...item.items],
        formType: "approve"

      });
    } else if (action == "edittransac") {
      history.push('/returnApprove', {

        selectedItemsWiz: item,
        selectedItemsListWiz: [...item.items],
        formType: "edit"

      });
    } else if (action == "viewBatch") {
      history.push('/ViewDcreturn', {

        selectedItemsWiz: item,
        selectedItemsListWiz: [...item.items],


      });
    } else if (action == "dipatchEntry") {
      history.push('/rgbDispatchEntry', {

        selectedItemsWiz: item,
        selectedItemsListWiz: [...item.items],


      });
    }else if (action == "preViewChellan") {
     
      history.push('/chellanPreView', {

        selectedItemsWiz: item,

        selectedItemsListWiz: [...item.items],
        dcTypeWiz: item?.dcType || "N/A",
        suppliersWiz: suppliers,
        companyWiz: company

      });


    }
  }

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


  const handleDownload = async (item) => {
    console.log("item ==>", item)
    try {
      const orderApi = "/dcChellan/chellanReportReturnable";
      const returnObject = await post(api + orderApi, { chellanId: item.chellanId, random: generateToken() });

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


  
  function onSubmit(values) {
    searchDetails(values)
  }



  const searchDetails = async (values) => {
    console.log("return object ====>", values)
    const isJoChellan = [210, 213, 214,215,217,219].includes(activityId) ? "YES" : "NO"
    const poType = [210,215,217].includes(activityId) ? 1 : [214,219].includes(activityId) ? 2 : 0

    console.log("return object ====>", poType)
    const orderapi = "/dcChellan/search";

    const payload = {
      ...values,
      isJoChellan: isJoChellan,
      "dcType": "SENT",
      "poType": poType,
      "random": generateToken()
    }
    console.log(" values for filter", payload)
    const returnObject = await post(api + orderapi, payload);
    console.log("return object ====>", returnObject)
    if (returnObject) {
      setData(returnObject)
    } else {
      setData([])
    }

  }
  function onCancel(values) {
  }



  const handleAddClick = async () => {


    history.push('/common/DcJoEntry', {

      dcTypeWiz: "SENT",
      isJoWiz: [210, 214].includes(activityId) ? "YES" : "NO"
    });



  }


  return (
    <div className={classes.container}>
      {waiting && <Spinner />}


      <NewTable
        cols={DcChellanJoTable(showFormHandler, activityId)}
        data={data}
        striped
        rows={25}
        // title="Material Purchase Request Search"
        title={activityTittle}
        showPlusCircle={[210, 214, 211].includes(activityId) ? true : false}
        handleAddClick={handleAddClick}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={onCancel}
        buttonName="Search"
      />
    </div>
  );
}

export default DcChellanJoSearch;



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

