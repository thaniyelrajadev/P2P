const userType = localStorage.userType;
export const ApprovalHistoryTable = (data = []) => {
  return [
    {
      title: 'Field',
      align: 'left',
      render: rowData => <span>{rowData.field}</span>,
    },
    {
      title: 'Old Value',
      align: 'left',
      render: rowData => {
        const field = rowData?.field;

        if (field === "GSM Ranges" || field === "Quality") {
          // If backend sends "All GSM" or "All Products", show directly
          if (typeof rowData?.oldValue === "string") {
            return <span style={{ whiteSpace: "nowrap" }}>{rowData.oldValue}</span>;
          }

          const items = rowData?.oldValue || [];
          return (
            <span>
              {items.map((item, index) => (
                <span key={index} style={{ whiteSpace: "nowrap" }}>
                  {item.label || item}
                  {index < items.length - 1 && ","}
                  <br />
                </span>
              ))}
            </span>
          );
        }

        if (field === "Slab Entries") {
          const items = rowData?.oldValue || [];
          return (
            items.length > 0 ? (
              <span>
                {items.map((item, index) => (
                  <span key={index} style={{ whiteSpace: "nowrap" }}>
                    {item}
                    {index < items.length - 1 && ","}
                    <br />
                  </span>
                ))}
              </span>
            ) : <span></span>
          );
        }

        return <span>{rowData.oldValue}</span>;
      },
    },
    {
      title: 'New Value',
      align: 'left',
      render: rowData => {
        const field = rowData?.field;

        if (field === "GSM Ranges" || field === "Quality") {
          if (typeof rowData?.newValue === "string") {
            return <span style={{ whiteSpace: "nowrap" }}>{rowData.newValue}</span>;
          }

          const items = rowData?.newValue || [];
          return (
            <span>
              {items.map((item, index) => (
                <span key={index} style={{ whiteSpace: "nowrap" }}>
                  {item.label || item}
                  {index < items.length - 1 && ","}
                  <br />
                </span>
              ))}
            </span>
          );
        }

        if (field === "Slab Entries") {
          const items = rowData?.newValue || [];
          return (
            items.length > 0 ? (
              <span>
                {items.map((item, index) => (
                  <span key={index} style={{ whiteSpace: "nowrap" }}>
                    {item}
                    {index < items.length - 1 && ","}
                    <br />
                  </span>
                ))}
              </span>
            ) : <span></span>
          );
        }

        return <span>{rowData.newValue}</span>;
      },
    },
    {
      title: 'Changed On',
      align: 'center',
      render: rowData => <span>{rowData.changedOn}</span>,
    },
    {
      title: 'Changed Time',
      align: 'center',
      render: rowData => <span>{rowData.changedTime}</span>,
    },
    ...(userType !== "ClientUser" ?[{
      title: 'Modified By',
      align: 'left',
      render: rowData => <span>{rowData.modifiedBy}</span>,
    }]:[]),
  ];
};

export default ApprovalHistoryTable;

// import * as FaIcons from 'react-icons/fa'

// export const ApprovalHistoryTable = (data =[]) => {

//   return [
//     {
//       title: 'Field',
//       align: 'left',
//       render: rowData => {
//         return <span>{rowData.field}</span>;
//       },
//     },
//     {
//       title: 'Old Value',
//       align: 'left',
//       render: rowData => {
//         const field = rowData?.field;
//         if (field === "GSM Ranges") {
//           const items = rowData?.oldValue || [];
//           return (
//             data?.find(p=>p.field === "Includes All GSM")?.oldValue === "All GSM" ? <span style={{ textWrap: "nowrap" }}>All GSM</span> : 
//             <span>
//               {items.map((item, index) => (
//                 <span key={index} style={{ whiteSpace: "nowrap" }}>
//                   {item}
//                   {index < items.length - 1 && ","} {/* Add comma except last */}
//                   <br />
//                 </span>
//               ))}
//             </span>
//           );
//         } else if (field === "Quality") {
//           const items = rowData?.oldValue || [];
//           return (
//             data?.find(p=>p.field === "Includes All Products")?.oldValue === "All Products" ? <span style={{ textWrap: "nowrap" }}>All Products</span> : 
//             <span>
//               {items.map((item, index) => (
//                 <span key={index} style={{ whiteSpace: "nowrap" }}>
//                   {item.label}
//                   {index < items.length - 1 && ","} {/* Add comma except last */}
//                   <br />
//                 </span>
//               ))}
//             </span>
//           );
//         } else if (field === "Slab Entries") {
//           const items = rowData?.oldValue || [];
//           return (
//             items.length > 0 ? <span  >
//               {items.map((item, index) => (
//                 <span key={index} style={{ whiteSpace: "nowrap"}}>
//                   {item}
//                   {index < items.length - 1 && ","} 
//                   <br />
//                 </span>
//               ))}
//             </span> : <span></span>
//           );
//         }
//         return <span>{rowData.oldValue}</span>;
//       },
//     },
//     {
//       title: 'New Value',
//       align: 'left',
//       render: rowData => {
//         const field = rowData?.field;
//         if (field === "GSM Ranges") {
//           const items = rowData?.newValue || [];
//           return (
//            data?.find(p=>p.field === "Includes All GSM")?.newValue === "All GSM" ? <span style={{ textWrap: "nowrap" }}>All GSM</span> : 
//             <span>
//               {items.map((item, index) => (
//                 <span key={index} style={{ whiteSpace: "nowrap" }}>
//                   {item}
//                   {index < items.length - 1 && ","} {/* Add comma except last */}
//                   <br />
//                 </span>
//               ))}
//             </span>
//           );
//         } else if (field === "Quality") {
//           const items = rowData?.newValue || [];
//           return (
//            data?.find(p=>p.field === "Includes All Products")?.newValue === "All Products" ? <span style={{ textWrap: "nowrap" }}>All Products</span> : 
//             <span>
//               {items.map((item, index) => (
//                 <span key={index} style={{ whiteSpace: "nowrap" }}>
//                   {item.label}
//                   {index < items.length - 1 && ","} {/* Add comma except last */}
//                   <br />
//                 </span>
//               ))}
//             </span>
//           );
//         } else if (field === "Slab Entries") {
//           const items = rowData?.newValue || [];
//           return (
//             items.length > 0 ? <span  >
//               {items.map((item, index) => (
//                 <span key={index} style={{ whiteSpace: "nowrap"}}>
//                   {item}
//                   {index < items.length - 1 && ","} {/* Add comma except last */}
//                   <br />
//                 </span>
//               ))}
//             </span> : <span></span>
//           );
//         }
//         return <span>{rowData.newValue}</span>;
//       },
//     },
//     {
//       title: 'Changed On',
//       align: 'center',
//       render: rowData => {
//         return <span>{rowData.changedOn}</span>;
//       },
//     },
//     {
//       title: 'Changed Time',
//       align: 'center',
//       render: rowData => {
//         return <span>{rowData.changedTime}</span>;
//       },
//     },
//     {
//       title: 'Modified By',
//       align: 'left',
//       render: rowData => {
//         return <span>{rowData.modifiedBy}</span>;
//       },
//     },
//   ];
// };


// export default ApprovalHistoryTable
