import * as FaIcons from 'react-icons/fa'
const RevisionTable = () => {
    return [
      {
        title: 'Product Name',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData.productNameLabel} </span>}</>
          );
        },
      },{
        title: 'Region',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData.regionName} </span>}</>
          );
        },
      },{
        title: 'Type',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData.revisionType} </span>}</>
          );
        },
      },{
        title: 'old Valid From',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData.oldValidFrom} </span>}</>
          );
        },
      },{
        title: 'old Valid To',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData.oldValidTo} </span>}</>
          );
        },
      },{
        title: 'Valid From',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData.validFrom} </span>}</>
          );
        },
      },{
        title: 'Valid To',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData.validTo} </span>}</>
          );
        },
      },{
        title: 'New Price',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData.price} </span>}</>
          );
        },
      },{
        title: 'Remarks',
        align: 'center',
        render: rowData => {
  
          return (
            <> {
              <span>{rowData?.priceListRemarks} </span>}</>
          );
        },
      }
      
    ];
  };
  
  
  
  export default RevisionTable;
  
  
  