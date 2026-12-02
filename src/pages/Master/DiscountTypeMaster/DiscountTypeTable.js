import * as FaIcons from 'react-icons/fa'

export const DiscountTypeTable = (showFormHandler) => {

  return [
    {
      title: 'Discount Type',
      align: 'left',
      render: rowData => {
        return <span>{rowData.discountType}</span>;
      }
    },
    // {
    //   title: 'Form Config',
    //   align:'center',
    //   render: rowData => {
    //     return  <FaIcons.FaFileAlt  onClick={showFormHandler(rowData,"Form")} style={{ marginLeft: '5px',cursor:"pointer" }}>
    //     </FaIcons.FaFileAlt>
    // },
    // },
    // {
    //   title: 'Discount Price',
    //   align: 'center',
    //   render: rowData => {
    //     return <FaIcons.FaRupeeSign style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Price")}></FaIcons.FaRupeeSign>
    //   },
    // },
    {
      title: 'Edit',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
      },
    },
  ];
};


export default DiscountTypeTable

