export const ProductDashBoardTable = (showFormHandler, type) => {
  return [
    ...(type === "Unit" ?
      [
        {
          title: 'Unit',
          align: 'center',
          render: rowData => {
            return <span style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler("unit", rowData)}>{rowData.unit}</span>;
          },
        }
      ]
      : type === "" ? [
        {
          title: 'Product',
          align: 'left',
          render: rowData => {
            return <span style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler("prod", rowData)}>{rowData.product}</span>;
          },
        }
      ] :
        type === "Product" ?
          [
            {
              title: 'GSM',
              align: 'center',
              render: rowData => {
                return <span style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler("gsm", rowData)}>{rowData.gsm}</span>;
              },
            }
          ] :
          type === "Gsm" ?
            [
              {
                title: 'Size A',
                align: 'center',
                render: rowData => {
                  return <span
                  // style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler("size", rowData)}
                  >{rowData.sizeA}</span>;
                },
              },
              {
                title: 'Size B',
                align: 'center',
                render: rowData => {
                  return <span
                  // style={{ color: "blue", cursor: "pointer" }} onClick={showFormHandler("size", rowData)}
                  >{rowData.sizeB}</span>;
                },
              }
            ] :
            // type === "Size" ?
            //   [
            //     {
            //       title: 'Mfg Date',
            //       align: 'center',
            //       render: rowData => {
            //         return <span >{rowData.mfgDate}</span>;
            //       },
            //     },
            //     {
            //       title: 'Rack No',
            //       align: 'center',
            //       render: rowData => {
            //         return <span >{rowData.rackNo}</span>;
            //       },
            //     }
            //   ] :
            []),

    {
      title: 'Booked',
      align: 'right',
      render: rowData => (
        <span>{Math.floor(rowData.bookedQty)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
      ),
      renderTotal: data => {
        const TotalBookedQty = data.reduce((total, item) => total + item.bookedQty, 0);
        return <span>{Math.floor(TotalBookedQty)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>;
      },
    },
    {
      title: 'Planned',
      align: 'right',
      render: rowData => (
        <span>{Math.floor(rowData.planned / 1000)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
      ),
      renderTotal: data => {
        const TotalPlannedQty = data.reduce((total, item) => total + (item.planned / 1000 || 0), 0);
        return <span>{Math.floor(TotalPlannedQty)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>;
      },
    },
    {
      title: 'Produced',
      align: 'right',
      render: rowData => (
        <span>{Math.floor(rowData.produced / 1000)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
      ),
      renderTotal: data => {
        const TotalProducedQty = data.reduce((total, item) => total + (item.produced / 1000 || 0), 0);
        return <span>{Math.floor(TotalProducedQty)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>;
      },
    },
    {
      title: 'Converted',
      align: 'right',
      render: rowData => (
        <span>{Math.floor(rowData.converted / 1000)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
      ),
      renderTotal: data => {
        const TotalConvertedQty = data.reduce((total, item) => total + (item.converted / 1000 || 0), 0);
        return <span>{Math.floor(TotalConvertedQty)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>;
      },
    },
    {
      title: 'Finished',
      align: 'right',
      render: rowData => (
        <span>{Math.floor(rowData.finished / 1000)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
      ),
      renderTotal: data => {
        const TotalFinishedQty = data.reduce((total, item) => total + (item.finished / 1000 || 0), 0);
        return <span>{Math.floor(TotalFinishedQty)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>;
      },
    },
    {
      title: 'Dispatched',
      align: 'right',
      render: rowData => (
        <span>{Math.floor(rowData.dispatched / 1000)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
      ),
      renderTotal: data => {
        const TotalDispatchedQty = data.reduce((total, item) => total + (item.dispatched / 1000 || 0), 0);
        return <span>{Math.floor(TotalDispatchedQty)?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>;
      },
    },

    // {
    //   title: 'Booked',
    //   align: 'right',
    //   render: rowData => {
    //     return <span >{(rowData.bookedQty)?.toLocaleString("en-IN")}</span>;
    //   },
    //   renderTotal: (data) => {
    //     const TotalBookedQty = data.reduce((total, item) => total + item.bookedQty, 0);
    //     return <span>{(TotalBookedQty)?.toLocaleString("en-IN")}</span>;
    //   },
    // },
    // {
    //   title: 'Planned',
    //   align: 'right',
    //   render: rowData => {
    //     return <span >{(rowData.planned/1000)?.toLocaleString("en-IN")}</span>;
    //   },
    //   renderTotal: (data) => {
    //     const TotalPlannedQty = data.reduce((total, item) => total + item.planned, 0);
    //     return <span>{(TotalPlannedQty/1000)?.toLocaleString("en-IN")}</span>;
    //   },
    // },
    // {
    //   title: 'Produced',
    //   align: 'right',
    //   render: rowData => {
    //     return <span >{(rowData.produced/1000)?.toLocaleString("en-IN")}</span>;
    //   },
    //   renderTotal: (data) => {
    //     const TotalProducedQty = data.reduce((total, item) => total + item.produced, 0);
    //     return <span>{(TotalProducedQty/1000)?.toLocaleString("en-IN")}</span>;
    //   },
    // },
    // {
    //   title: 'Converted',
    //   align: 'right',
    //   render: rowData => {
    //     return <span >{(rowData.converted/1000)?.toLocaleString("en-IN")}</span>;
    //   },
    //   renderTotal: (data) => {
    //     const TotalConvertedQty = data.reduce((total, item) => total + item.converted, 0);
    //     return <span>{(TotalConvertedQty/1000)?.toLocaleString("en-IN")}</span>;
    //   },
    // },
    // {
    //   title: 'Finished',
    //   align: 'right',
    //   render: rowData => {
    //     return <span >{(rowData.finished/1000)?.toLocaleString("en-IN")}</span>;
    //   },
    //   renderTotal: (data) => {
    //     const TotalConvertedQty = data.reduce((total, item) => total + item.finished, 0);
    //     return <span>{(TotalConvertedQty/1000)?.toLocaleString("en-IN")}</span>;
    //   },
    // },
    // {
    //   title: 'Dispatched',
    //   align: 'right',
    //   render: rowData => {
    //     return <span >{(rowData.dispatched/1000)?.toLocaleString("en-IN")}</span>;
    //   },
    //   renderTotal: (data) => {
    //     const TotalDispatchedQty = data.reduce((total, item) => total + item.dispatched, 0);
    //     return <span>{(TotalDispatchedQty/1000)?.toLocaleString("en-IN")}</span>;
    //   },
    // },
  ];
};

export default ProductDashBoardTable;
