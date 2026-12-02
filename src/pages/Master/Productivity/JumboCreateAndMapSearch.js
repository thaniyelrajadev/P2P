import React, { useCallback, useEffect, useState } from "react";
import NewTable from "../../../Components/NewTable/NewTable";
import Spinner from "../../../Components/loader/Spinner";
import {classes, useHistory } from "../../../Components/CommonImports/CommonImports";
import JumboCreateAndMapSearchTable from "./JumboCreateAndMapSearchTable";
 

const rowWiseFields = 4;

const actions = ["action"]


const JumboCreateAndMapSearch = () => {

    const history = useHistory()

    const [waiting, setWaiting] = useState(false);
    const [data, setData] = useState([
        {
          "rollNo": "R001",
          "date": "04-07-2026",
          "time": "08:00",
          "shift": "A",
          "startTime": "08:00",
          "endTime": "16:00",
          "theoreticalProduction": 1200,
          "shiftProduction": 1185
        },
        {
          "rollNo": "R002",
          "date": "04-07-2026",
          "time": "08:15",
          "shift": "A",
          "startTime": "08:00",
          "endTime": "16:00",
          "theoreticalProduction": 1250,
          "shiftProduction": 1220
        },
        {
          "rollNo": "R003",
          "date": "04-07-2026",
          "time": "09:00",
          "shift": "A",
          "startTime": "08:00",
          "endTime": "16:00",
          "theoreticalProduction": 1180,
          "shiftProduction": 1160
        },
        {
          "rollNo": "R004",
          "date": "04-07-2026",
          "time": "16:00",
          "shift": "B",
          "startTime": "16:00",
          "endTime": "00:00",
          "theoreticalProduction": 1300,
          "shiftProduction": 1280
        },
        {
          "rollNo": "R005",
          "date": "04-07-2026",
          "time": "16:30",
          "shift": "B",
          "startTime": "16:00",
          "endTime": "00:00",
          "theoreticalProduction": 1275,
          "shiftProduction": 1245
        },
        {
          "rollNo": "R006",
          "date": "05-07-2026",
          "time": "00:00",
          "shift": "C",
          "startTime": "00:00",
          "endTime": "08:00",
          "theoreticalProduction": 1150,
          "shiftProduction": 1125
        },
        {
          "rollNo": "R007",
          "date": "05-07-2026",
          "time": "00:30",
          "shift": "C",
          "startTime": "00:00",
          "endTime": "08:00",
          "theoreticalProduction": 1175,
          "shiftProduction": 1155
        },
        {
          "rollNo": "R008",
          "date": "05-07-2026",
          "time": "08:00",
          "shift": "A",
          "startTime": "08:00",
          "endTime": "16:00",
          "theoreticalProduction": 1230,
          "shiftProduction": 1200
        },
        {
          "rollNo": "R009",
          "date": "05-07-2026",
          "time": "16:00",
          "shift": "B",
          "startTime": "16:00",
          "endTime": "00:00",
          "theoreticalProduction": 1290,
          "shiftProduction": 1265
        },
        {
          "rollNo": "R010",
          "date": "05-07-2026",
          "time": "00:00",
          "shift": "C",
          "startTime": "00:00",
          "endTime": "08:00",
          "theoreticalProduction": 1195,
          "shiftProduction": 1178
        }
      ]);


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
          }
        ],
      };


      // Add New Jumbo
  const handleAddClick = () => {
    history.push("/jumboCreateAndMap");
  };

  // Edit Jumbo
  const handleEdit = (rowData) => {
    console.log("Edit :", rowData);

    history.push("/jumboCreateAndMap");
  };

  // View Jumbo
  const handleView = (rowData) => {
    console.log("View :", rowData);

    history.push("/jumboCreateAndMapView");
  };

  const onSubmit = (values) => {
    console.log(values);
  };

  return (
    <div className={classes.container}>
      {waiting && <Spinner />}

      <NewTable
        cols={JumboCreateAndMapSearchTable({
          onView: handleView,
          onEdit: handleEdit,
        })}
        data={data}
        striped
        rows={25}
        title="JUMBO Search"
        showPlusCircle={true}
        handleAddClick={handleAddClick}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        buttonName="Search"
        showExcelIcon={false}
      />
    </div>
  );
};

export default JumboCreateAndMapSearch;

function validate(watchValues, errorMethods) {
  let { errors, setError, clearErrors } = errorMethods;

  if (watchValues["firstname"] === "Admin") {
    if (!errors["firstname"]) {
      setError("firstname", {
        type: "manual",
        message: "You cannot use this first name",
      });
    }
  } else {
    if (
      errors["firstname"] &&
      errors["firstname"]["type"] === "manual"
    ) {
      clearErrors("firstname");
    }
  }
}