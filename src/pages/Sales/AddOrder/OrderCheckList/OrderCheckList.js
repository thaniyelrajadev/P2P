
export const OrderCheckList = () => {

    return [
        
            {
                title: `Check List`,
                align: 'left',
                render: rowData => {
                    return <span>{rowData?.checkList}</span>;
                }
            },
             {
                title: `Instructions`,
                align: 'left',
                render: rowData => {
                    return <span>{rowData?.instructionsForReview}</span>;
                }
            },
    ];
};


export default OrderCheckList

