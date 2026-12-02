import * as FaIcons from 'react-icons/fa'

export const DiscountMasterTable = (showFormHandler, step,disableEdit=true) => {

  return [
    ...(step == 3 ? [
      {
        title: 'Dealer Customer',
      align: 'left',
      render: rowData => {
        return <span>{rowData?.customers?.customerName}</span>;
      }
      }
    ] : []),
    ...(step == 2 ? [{
      title: 'Discount %',
      align: 'right',
      render: rowData => {
        return <span>{rowData.discountPercentage}</span>;
      }
    }] : (step == 3 || step == 4) ?  [
        {
          title: 'Rate Per MT',
          align: 'right',
          render: rowData => {
            return <span>{rowData.ratePerMt}</span>;
          }
        }
      ] : []
    ),
    // {
    //   title: 'App. From Date',
    //   align: 'center',
    //   render: rowData => {
    //     return <span>{`${rowData.applicableFromDate?.split("-")[2]}-${rowData.applicableFromDate?.split("-")[1]}-${rowData.applicableFromDate?.split("-")[0]}`}</span>;
    //   }
    // },
    // {
    //   title: 'App. To Date',
    //   align: 'center',
    //   render: rowData => {
    //     return <span>{`${rowData.applicableToDate?.split("-")[2]}-${rowData.applicableToDate?.split("-")[1]}-${rowData.applicableToDate?.split("-")[0]}`}</span>;
    //   }
    // },
    ...(step == 2 ? [{
      title: 'No Of Days',
      align: 'right',
      render: rowData => {
        return <span>{rowData.noOfDays}</span>;
      }
    }] : step == 3 ?[
        {
          title: 'Impact',
          align: 'left',
          render: rowData => {
            return <span>{rowData.impact}</span>;
          }
        }
      ] : [
        {
          title: 'Min. Montly Qty',
          align: 'right',
          render: rowData => {
            return <span>{rowData.minMonthlyQty}</span>;
          }
        }
      ]
    ),
    ...(step != 3 ? [{
      title: 'Impact',
      align: 'left',
      render: rowData => {
        return <span>{rowData.impact}</span>;
      }
    }]:[]),
    // {
    //   title: 'Unit',
    //   align: 'center',
    //   val: "unit",
    //   render: rowData => {
    //     return <span>{rowData?.unit}</span>
    //   },
    // },
    {
      title: 'Product',
      align: 'left',
      render: rowData => {
        return <span>{rowData?.productMaster?.quality}</span>
      },
    },
    {
      title: 'GSM Range',
      align: 'center',
      render: rowData => {
        return <span>{rowData?.gsmRange}</span>
      },
    },
    ...((step == 5) ? [
    //   {
    //   title: 'Product',
    //   align: 'center',
    //   render: rowData => {
    //     return <FaIcons.FaCartPlus style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler(rowData, "product")}/>;
    //   }
    // },
    // {
    //   title: 'GSM',
    //   align: 'center',
    //   render: rowData => {
    //     return <FaIcons.FaSlidersH style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler(rowData, "gsm")} />;
    //   }
    // },
    {
      title: 'Slab',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaSlideshare style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler(rowData, "slab")} />;
      }
    }]:[]),
    // {
    //   title: 'Next Review Date',
    //   align: 'center',
    //   render: rowData => {
    //     return <span>{`${rowData.nextReviewDate?.split("-")[2]}-${rowData.nextReviewDate?.split("-")[1]}-${rowData.nextReviewDate?.split("-")[0]}`}</span>;
    //   }
    // },
    // {
    //   title: 'Status',
    //   align: 'center',
    //   render: rowData => {
    //     return <span style={{
    //       color:
    //         rowData?.status === "Pending" ?
    //           "blue" :
    //           rowData?.status === "Approved" ?
    //             "green" :
    //             "red", cursor: "pointer"
    //     }} onClick={showFormHandler(rowData, "status")}>{rowData?.status || "Pending"}</span>;
    //   }
    // },
    ...(!disableEdit ? []:[{
      title: 'Edit',
      align: 'center',
      render: rowData => {
        return <FaIcons.FaEdit style={{ cursor: "pointer" }} onClick={showFormHandler(rowData, "Edit")}></FaIcons.FaEdit>
      },
    }]),
  ];
};


export default DiscountMasterTable

