import React from "react";

// This is the table constant/settings which needed to render table elements

import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";

export const JumboCreateAndMapSearchTable = (props={}) => {
  return [
    {
      title: "Roll No",
      align: "center",
      val: "rollNo",
      render: (rowData) => (
        <span>{rowData?.rollNo || "-"}</span>
      ),
    },
    {
      title: "Date",
      align: "center",
      val: "date",
      render: (rowData) => (
        <span>{rowData?.date || "-"}</span>
      ),
    },
    {
      title: "Time",
      align: "center",
      val: "time",
      render: (rowData) => (
        <span>{rowData?.time || "-"}</span>
      ),
    },
    {
      title: "Shift",
      align: "center",
      val: "shift",
      render: (rowData) => (
        <span>{rowData?.shift || "-"}</span>
      ),
    },
    {
      title: "Start Time",
      align: "center",
      val: "startTime",
      render: (rowData) => (
        <span>{rowData?.startTime || "-"}</span>
      ),
    },
    {
      title: "End Time",
      align: "center",
      val: "endTime",
      render: (rowData) => (
        <span>{rowData?.endTime || "-"}</span>
      ),
    },
    {
      title: "Theoretical Production",
      align: "center",
      val: "theoreticalProduction",
      render: (rowData) => (
        <span>{rowData?.theoreticalProduction || "-"}</span>
      ),
    },
    {
      title: "Shift Production",
      align: "center",
      val: "shiftProduction",
      render: (rowData) => (
        <span>{rowData?.shiftProduction || "-"}</span>
      ),
    },{
      title: "View",
      align: "center",
      render: (rowData) => (
          <IconButton
              color="primary"
              onClick={() => props.onView(rowData)}
          >
              <VisibilityIcon />
          </IconButton>
      ),
  },
  {
      title: "Edit",
      align: "center",
      render: (rowData) => (
          <IconButton
              color="secondary"
              onClick={() => props.onEdit(rowData)}
          >
              <EditIcon />
          </IconButton>
      ),
  },
  ];
};

export default JumboCreateAndMapSearchTable;