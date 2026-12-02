import * as FaIcons from 'react-icons/fa'
export const CurrencySearchTable = (showFormHandler, actions) => {
  return [
    {
      title: 'Currency Name',
      align: 'center',
      render: rowData => {
        return <span>{rowData.currencyName}</span>;
      },
    }, {
      title: 'Currency Short Name',
      align: 'center',
      render: rowData => {
        return <span>{rowData.currencyShortName}</span>;
      },
    },
    {
      title: 'Conversion Rate',
      align: 'center',
      render: rowData => {
        return <span>{rowData.conversionRate}</span>;
      },
    }, {
      title: 'Edit',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, actions[1])}></FaIcons.FaEdit>
      },
    }
  ];
};

export default CurrencySearchTable;
