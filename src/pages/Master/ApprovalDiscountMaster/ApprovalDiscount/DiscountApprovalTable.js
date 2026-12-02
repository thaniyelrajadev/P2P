
const DiscountApprovalTable = (showFormHandler, userId, roleId, department) => {
  return [
    // {
    //   title: 'Action',
    //   align: 'center',
    //   render: rowData => {

    //     return (
    //       <> {
    //         <span>{rowData.authoriy.approvalName} </span>}</>
    //     );
    //   },
    // },
    {
      title: 'Updated By',
      align: 'center',
      render: rowData => {
        return (

          <> {rowData.isApproved == 1 || rowData.isCancelled == 1 ?
            <span>{rowData.approvalPerson.personName} </span> : <> Yet To Perform Action</>}</>
        )
      },
    },
    {
      title: 'Updated On',
      align: 'center',
      render: rowData => {
        return (
          <> {rowData.isApproved == 1 || rowData.isCancelled == 1 ?
            <span>{rowData?.updatedOn ? new Date(rowData?.updatedOn)?.toLocaleString("en-GB", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: true // 24-hour format (set true for AM/PM)
            }) : ""} </span> : <> Yet To Perform Action</>}</>
        );
      },
    },

    // {
    //   title: 'Status',
    //   align: 'center',
    //   render: rowData => {
    //     return (
    //       <> {rowData.isApproved == 1 && rowData.isCancelled == 0 ?
    //         <span>{(rowData.authoriy.approvalStatusName === "Created" ? "Requested" : rowData.authoriy.approvalStatusName)} </span> :
    //         rowData.isCancelled == 1 ? <>Cancelled </> :
    //           rowData.showApproval == 1 ?
    //             <span style={{ cursor: "pointer", color: "blue" }} onClick={showFormHandler(rowData)}>Approve</span> : <>Yet to Take Action</>

    //       }</>
    //     );

    //   },
    // },

    {
      title: 'Status',
      align: 'center',
      render: rowData => {
        return (
          <> {rowData.isApproved == 1 && rowData.isCancelled == 0 ?
            <span>{(rowData.authoriy.approvalStatusName === "Created" ? "Requested" : rowData.authoriy.approvalStatusName)} </span> :
            rowData.isCancelled == 1 ? <>Cancelled </> :
              rowData.showApproval == 1 ?
                rowData.authoriy.approvalType == "Role Wise" ?
                  rowData.authoriy.isDepartmentSpecific == "Yes" ?
                    department?.includes(`${rowData.departmentId}`) ?
                      rowData.authoriy.roleId.includes(roleId) ?
                        <span style={{ cursor: "pointer", color: "blue" }} onClick={showFormHandler(rowData)}>Approve</span>
                        : (rowData.authoriy.secondaryStatus == "Yes" && userId == rowData.authoriy.secondaryUserId) ?
                          <span style={{ cursor: "pointer", color: "blue" }} onClick={showFormHandler(rowData)}>Approve</span>
                          : <>Yet to Take Action</>
                      : (rowData.authoriy.secondaryStatus == "Yes" && userId == rowData.authoriy.secondaryUserId) ?
                        <span style={{ cursor: "pointer", color: "blue" }} onClick={showFormHandler(rowData)}>Approve</span>
                        : <>Yet to Take Action</>
                    : rowData.authoriy.roleId.includes(roleId) ?
                      <span style={{ cursor: "pointer", color: "blue" }} onClick={showFormHandler(rowData)}>Approve</span>
                      : rowData.authoriy.secondaryStatus == "Yes" && userId == rowData.authoriy.secondaryUserId ?
                        <span style={{ cursor: "pointer", color: "blue" }} onClick={showFormHandler(rowData)}>Approve</span>
                        : <>Yet to Take Action</>
                  : userId == rowData.authoriy.userId ? <span style={{ cursor: "pointer", color: "blue" }} onClick={showFormHandler(rowData)}>Approve</span>
                    : (rowData.authoriy.secondaryStatus == "Yes" && userId == rowData.authoriy.secondaryUserId) ?
                      <span style={{ cursor: "pointer", color: "blue" }} onClick={showFormHandler(rowData)}>Approve</span>
                      : <>Yet to Take Action</>
                : <>Yet to Take Action</>
          }</>
        );

      },
    },
    {
      title: 'Remarks',
      align: 'center',
      render: rowData => {
        return <span>{rowData.approverRemarks}</span>;
      },
    }
  ];
};



export default DiscountApprovalTable;



// const DiscountApprovalTable = () => {
//   return [
//     {
//       title: 'Approved By',
//       align: 'left',
//       render: rowData => {
//         return (
//           <span>{rowData?.approvedBy} </span>
//         )
//       }
//     },
//     {
//       title: 'Approved on',
//       align: 'center',
//       render: rowData => {
//         return (
//           <span>{rowData?.approvedOn} </span>
//         )
//       }
//     },
//     {
//       title: 'Approval Remarks',
//       align: 'left',
//       render: rowData => {
//         return (
//           <span>{rowData?.approvalRemarks} </span>
//         )
//       }
//     }
//   ];
// };



// export default DiscountApprovalTable;
