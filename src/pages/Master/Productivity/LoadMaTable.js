// LoadMaTable.jsx
import React from 'react';
import { Checkbox } from '@mui/material';

export const LoadMaTable = (selectedMAs, onToggleSelect) => {
  return [
    {
      title: 'MA No',
      align: 'left',
      render: rowData => <span>{rowData.manufacturingAdviceNo}</span>,
    },
    {
      title: 'Plan Date',
      align: 'left',
      render: rowData => <span>{rowData.productionDate}</span>,
    },{
      title: 'CC Min Date',
      align: 'left',
      render: rowData => <span>{rowData.ccMinDate}</span>,
    },
    {
      title: 'Product',
      align: 'left',
      render: rowData => <span>{rowData.product}</span>,
    },
    {
      title: 'GSM',
      align: 'left',
      render: rowData => <span>{rowData.gsm}</span>, // Displaying the first row's GSM
    },
    {
      title: 'Total Sets',
      align: 'left',
      render: rowData => <span>{rowData.noOfSets}</span>,
    },
    {
      title: 'Total Weight (MT)',
      align: 'right',
      render: rowData => <span>{rowData.weightMt?.toFixed(2)}</span>,
    },
    {
      title: 'Status',
      align: 'left',
      render: rowData => <span>{rowData.statusName}</span>,
    },
    {
      title: 'Select',
      align: 'center',
      render: rowData => {
        const isSelected = selectedMAs.includes(rowData.manufacturingAdviceNo);
        // Disable the checkbox if the MA status is not exactly 51
        const isDisabled = String(rowData.maStatusId) !== '51';

        return (
          <Checkbox
            checked={isSelected}
            onChange={() => onToggleSelect(rowData.manufacturingAdviceNo)}
            disabled={isDisabled}
          />
        );
      },
    },
  ];
};

export default LoadMaTable;