import React from 'react';


// This is the table constant/settings which needed to render table elements

export const JumboEntryTable = () => {
  return [
    {
        title: 'GSM',
        align:'center',
        val:"gsm",
        render: rowData => {
          return <span>{rowData?.gsm}</span>;
        },
      },
    {
      title: 'Length',
      align:'center',
      val:"length",
      render: rowData => {
        return <span>{rowData?.length}</span>;
      },
    },{
        title: 'Weight',
        align:'center',
        val:"weight",
        render: rowData => {
          return <span>{rowData?.weight}</span>;
        },
      }
    
  ];
};


export default JumboEntryTable
