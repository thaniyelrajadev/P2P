import React from 'react';

export const Table3 = (showFormHandler) => {
  return [
    {
      title: 'Size A',
      align: 'center',
      render: rowData => <span>{rowData.sizeA}</span>,
    },
    {
      title: 'Size B',
      align: 'center',
      render: rowData => <span>{rowData.sizeB}</span>,
    },
    {
      title: 'Bal.Bundles / Reams (KG)',
      align: 'center',
      render: rowData => (
        <span
          onClick={(e) => {
            e.stopPropagation();                  // ?? prevents row click
            showFormHandler(rowData, "size")();   // ?? go to next table
          }}
          style={{
            color: 'blue',
            cursor: 'pointer',
            fontWeight: 600
          }}
        >
          {rowData.balanceBundles} / {rowData.balanceReams} ({rowData.totalWeight})
        </span>
      ),
    },
  ];
};

export default Table3;
