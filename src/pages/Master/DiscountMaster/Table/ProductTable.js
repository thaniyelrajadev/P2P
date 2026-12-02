import * as FaIcons from 'react-icons/fa'

export const ProductTable = (showFormHandler) => {
  return [
    {
      title: 'Product',
      align:'right',
      render: rowData => {
        return <span>{rowData?.productMaster?.productQuality}</span>;
      },
    },
      {
        title: 'Delete',
        align:'center',
        render: rowData => {
          return <FaIcons.FaTrash style={{cursor:"pointer",color:"red"}} onClick={showFormHandler(rowData,"Delete")}></FaIcons.FaTrash>
        },
      }
  ];
};


export default ProductTable
