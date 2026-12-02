import React from 'react';

export const Table2 = (showFormHandler) => {
  return [
    {
      title: 'GSM',
      align: 'center',
      render: rowData => {
        return <span>{rowData.gsm}</span>;
      },
    },
    {
      title: 'Bal.Bundles / Reams (KG)',
      align: 'center',
      render: rowData => {
        return (
          <span
            onClick={(e) => {
              e.stopPropagation();               // ?? prevents row click
              showFormHandler(rowData, "gsm")(); // ?? explicit navigation
            }}
            style={{ color: 'blue', cursor: 'pointer', fontWeight: 600 }}
          >
            {rowData.balanceBundles} / {rowData.balanceReams} ({rowData.totalWeight})
          </span>
        );
      },
    },
  ];
};

export default Table2;
