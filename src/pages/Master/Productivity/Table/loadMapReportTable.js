
import React from "react";
import { Checkbox } from "@mui/material";

const loadMapReportTable = (selectedRows, onToggleSelect) => {
    const getRowKey = (row) =>
        JSON.stringify([
            row.plantId,
            row.productionDate,
            row.product,
            row.gsm
        ]);

    return [
        {
            title: "Select",
            align: "center",
            render: (rowData) => (
                
                <Checkbox
                    checked={selectedRows.some(
                        row => getRowKey(row) === getRowKey(rowData)
                    )}
                    disabled={String(rowData.maStatusId) !== '51'}
                    onChange={() => onToggleSelect(rowData)}
                    size="small"
                />
            )
        },
        {
            title: "Plan Date",
            align: "left",
            render: rowData => <span>{rowData.productionDate}</span>
        },
        {
            title: "Product",
            align: "left",
            render: rowData => <span>{rowData.product}</span>
        },
        {
            title: "GSM",
            align: "left",
            render: rowData => <span>{rowData.gsm}</span>
        },
        {
            title: "Total Sets",
            align: "left",
            render: rowData => <span>{rowData.noOfSets}</span>
        },
        {
            title: "Total Weight (MT)",
            align: "right",
            render: rowData => (
                <span>{rowData.weightMt?.toFixed(2)}</span>
            )
        }
    ];
};

export default loadMapReportTable;
