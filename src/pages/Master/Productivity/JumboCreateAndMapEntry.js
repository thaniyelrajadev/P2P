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
import JumboCreateAndMapEntryTable from "./JumboCreateAndMapEntryTable";

const rowWiseFields = 3;

const JumboCreateAndMapEntry = () => {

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
        title: "Roll No",
        type: "text",
        name: "rollNo",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Date",
        type: "date",
        name: "date",
        contains: "date",
        inpprops: {
          defaultToday: true,
        },
      },
      {
        title: "Time",
        type: "time",
        name: "time",
        contains: "time",
        inpprops: {},
      },
      {
        title: "Shift",
        type: "select",
        name: "shift",
        contains: "shift",
        options: [
          { value: "A", label: "Shift A" },
          { value: "B", label: "Shift B" },
          { value: "C", label: "Shift C" },
        ],
      },
      {
        title: "Start Time",
        type: "time",
        name: "startTime",
        contains: "time",
        inpprops: {},
      },
      {
        title: "End Time",
        type: "time",
        name: "endTime",
        contains: "time",
        inpprops: {},
      },
      {
        title: "Theoretical Production",
        type: "text",
        name: "theoreticalProduction",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Shift Production",
        type: "text",
        name: "shiftProduction",
        contains: "text",
        inpprops: {},
      },
    ],
  };

  /* ---------------- STEP 2 ---------------- */
  const step2Template = {
    fields: [
      {
        title: "MA Number",
        type: "select",
        name: "maNumber",
        contains: "maNumber",
        options: [
          {
            value: "MA001",
            label: "MA001",
          },
          {
            value: "MA002",
            label: "MA002",
          },
          {
            value: "MA003",
            label: "MA003",
          },
        ],
      },
  
      {
        title: "Balance Sets",
        type: "text",
        name: "balanceSets",
        contains: "text",
        disabled: true,
        inpprops: {},
      },
  
      {
        title: "GSM",
        type: "text",
        name: "gsm",
        contains: "text",
        disabled: true,
        inpprops: {},
      },
  
      {
        title: "Current Set",
        type: "text",
        name: "currentSet",
        contains: "text",
        inpprops: {},
      },
  
      {
        title: "Speed",
        type: "text",
        name: "speed",
        contains: "text",
        inpprops: {},
      },
  
      {
        title: "Theoretical Draw",
        type: "text",
        name: "theoreticalDraw",
        contains: "text",
        inpprops: {},
      },
  
      {
        title: "Shift",
        type: "select",
        name: "shift",
        contains: "shift",
        options: [
          {
            value: "A",
            label: "Shift A",
          },
          {
            value: "B",
            label: "Shift B",
          },
          {
            value: "C",
            label: "Shift C",
          },
        ],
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
              cols={JumboCreateAndMapEntryTable()}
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

export default JumboCreateAndMapEntry;
