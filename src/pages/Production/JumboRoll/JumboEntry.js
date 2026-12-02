import React, { useState } from "react";
import axios from "axios";
import classes from "../../PurchasePages/PurchaseRequest/MaterialWiz.module.css";
import * as FaIcons from "react-icons/fa";
import NewTable from "../../../Components/NewTable/NewTable";
import {
  CreateForm,
  Button,
  useFetch,
  useSelector,
  useDispatch,
  alertActions,
  api,
} from "../../../Components/CommonImports/CommonImports";
import JumboEntryTable from "./JumboEntryTable";

const rowWiseFields = 3;

const JumboEntry = () => {

    const { get, post, cache, response, loading, error } = useFetch({ data: [] });

  const [step, setStep] = useState(1);
  const [headerData, setHeaderData] = useState({});
  const [tableData, setTableData] = useState([]);


  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };

  const dispatch = useDispatch();



  const steps = [
    { title: "Jumbo Entry", icon: <FaIcons.FaCogs /> },
    { title: "Roll Details", icon: <FaIcons.FaList /> },
  ];

  /* ---------------- STEP 1 ---------------- */
  const step1Template = {
    fields: [
      {
        title: "Date",
        type: "date",
        name: "jumboDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
          defaultToday:true
        },
      

      },
    ],
  };

  /* ---------------- STEP 2 ---------------- */
  const step2Template = {
    fields: [
      {
        title: "GSM",
        type: "text",
        name: "gsm",
        contains: "text",
        inpprops: {},   // ? ADD
      },
      {
        title: "Size A",
        type: "text",
        name: "sizeA",
        contains: "text",
        inpprops: {min:1},   
      },
      {
        title: "Weight",
        type: "text",
        name: "sizeB",
        contains: "text",
        inpprops: {min:1},  
      },
      {
        title: "Weight",
        type: "text",
        name: "weightMt",
        contains: "text",
        inpprops: {min:1},  
      },
    ],
  };

  /* ---------------- HANDLERS ---------------- */
  const handleStep1Submit = (values) => {
    setHeaderData(values);
    setStep(2);
  };

  const handleStep2Submit = (values) => {
    setTableData((prev) => [...prev, values]);
  };

  /* ---------------- FINAL SAVE ---------------- */
  const handleSave = async () => {
    try {
      const totalWeight = tableData.reduce(
        (sum, item) => sum + Number(item.weightMt || 0),
        0
      );

      const payload = {
        jumboDate: headerData.jumboDate, // can be null ? backend handles
        totalWeightMt: totalWeight,
        items: tableData,
      };

      console.log("payload ===>", payload)

      const savedJumbo = await post(api + "/jumbo/create", payload);

      alert("Jumbo Created Successfully ?");

       console.log("data saved ==>",savedJumbo);

      // reset
      setStep(1);
      setHeaderData({});
      setTableData([]);
    } catch (error) {
      console.error(error);
      alert("Error creating jumbo ?");
    }
  };

  /* ---------------- UI ---------------- */
  const renderContent = () => {
    switch (step) {
      case 1:
        return (
          <CreateForm
            template={step1Template}
            rowwise={rowWiseFields}
            onSubmit={handleStep1Submit}
            buttonName="Next"
          />
        );

      case 2:
        return (
          <>
            <CreateForm
              template={step2Template}
              rowwise={rowWiseFields}
              onSubmit={handleStep2Submit}
              buttonName="Add"
            />

            <NewTable
              cols={JumboEntryTable()}
              data={tableData}
              rows={10}
              title="Jumbo Roll Details"
              showExcelIcon={false}
            />

            <div className="d-flex justify-content-between mt-2">
              <Button onClick={() => setStep(1)} variant="secondary">
                Back
              </Button>

              <Button onClick={handleSave} variant="primary">
                Save Jumbo
              </Button>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className={classes.wizardContainer}>
      <div className={classes.wizardCard}>
        <div className={classes.greenHeader}>
          <div className={classes.headerTitle}>
            {steps[step - 1].title}
          </div>
        </div>

        <div className={classes.stepContent}>{renderContent()}</div>
      </div>
    </div>
  );
};

export default JumboEntry;