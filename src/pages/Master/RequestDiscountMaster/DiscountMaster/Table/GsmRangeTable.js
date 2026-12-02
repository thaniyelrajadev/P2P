import * as FaIcons from 'react-icons/fa'

export const GsmRangeTable = (showFormHandler) => {
  return [
    {
      title: 'Gsm From',
      align:'right',
      render: rowData => {
        return <span>{rowData.gsmFrom}</span>;
      },
    },
     {
      title: 'Gsm To',
      align:'right',
      render: rowData => {
        return <span>{rowData.gsmTo}</span>;
      },
    },
      {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,"Edit")}></FaIcons.FaEdit>
        },
      }
  ];
};


export default GsmRangeTable
