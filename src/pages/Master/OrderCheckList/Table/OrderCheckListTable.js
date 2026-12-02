import * as FaIcons from 'react-icons/fa'

export const OrderCheckListTable = (showFormHandler, actions) => {
    return [
         {
            title: 'Order Type',
            align: 'left',
            render: rowData => {
                return <span>{rowData.orderType}</span>;
            },
        },
        {
            title: 'Check List',
            align: 'left',
            render: rowData => {
                return <span>{rowData.checkList}</span>;
            },
        },
         {
            title: 'Instructions',
            align: 'left',
            render: rowData => {
                return <span>{rowData?.instructionsForReview || ''}</span>;
            },
        },
        {
            title: 'Edit',
            align: 'center',
            render: rowData => {
                return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, actions[1])}></FaIcons.FaEdit>
            },
        },

    ];
};

export default OrderCheckListTable;
