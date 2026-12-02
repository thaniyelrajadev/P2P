import * as FaIcons from 'react-icons/fa'

export const ScheduleTable = (showFormHandler, edit = true) => {

    return [
        ...(edit ? [] : [
            {
                title: 'Product',
                align: 'left',
                render: rowData => {
                    return <span>{rowData?.coDetails?.productQuality}</span>;
                }
            },
            {
                title: 'GSM',
                align: 'right',
                render: rowData => {
                    return <span>{rowData?.coDetails?.gsm}</span>;
                }
            },
            {
                title: 'SIZE A',
                align: 'right',
                render: rowData => {
                    return <span>{rowData?.coDetails?.sizeA}</span>;
                }
            },
            {
                title: 'SIZE B',
                align: 'right',
                render: rowData => {
                    return <span>{rowData?.coDetails?.sizeB}</span>;
                }
            },
        ]),
        {
            title: 'Qty',
            align: 'right',
            render: rowData => {
                return <span>{rowData?.quantity}</span>;
            },
             renderTotal: (data) => {
                const grandTotal = data.reduce((total, item) => {
                  const totalAmt =  parseFloat(item?.quantity) || 0
                  return total + totalAmt;
                 },0);
                return <span style={{display:'flex',justifyContent:'flex-end'}}>{grandTotal?.toLocaleString("en-IN")}</span>;
              },
        },
        {
            title: 'Req. Date',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.requestDate}</span>;
            }
        },
         {
            title: 'Confirm Date',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.confirmationDate}</span>;
            }
        },
        ...(edit ? []:[{
            title: 'Indent No.',
            align: 'center',
            render: rowData => {
                return <span>{rowData?.indentNo}</span>;
            }
        }]),
         ...(edit ? [{
            title: 'Edit',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
            },
        },
        {
            title: 'Delete',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaTrash style={{ cursor: "pointer",color:"red" }} onClick={showFormHandler(rowData, "Delete")}></FaIcons.FaTrash>
            },
        }
    ]:[])
    ];
};


export default ScheduleTable

