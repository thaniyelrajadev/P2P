import * as FaIcons from 'react-icons/fa'

const KYCApprovalTable = (showFormHandler) => {
  return [
    {
      title: 'Type',
      align:'left',
      val:"customerType",
      render: rowData => {
        return <span>{rowData.customerType}</span>;
      
      },
    },
    {
      title: 'Customer Name',
      align:'left',
      render: rowData => {
        return <span>{rowData.customerName}</span>;
      
      },
    }, 
     {
      title: 'Customer Code',
      align: 'center',
      val: "customerCode",
      render: rowData => {
        return <span>{rowData?.customerCode}</span>;

      },
    },
    {
      title: 'Contact No',
      align:'left',
      render: rowData => {
        return <span>{rowData.mobileNo}</span>;
      },
    }, {
      title: 'Customer Email',
      align:'left',
      render: rowData => {
        return <span>{rowData.emailId}</span>;
      },
    },
    {
      title: 'Customer Category',
      align:'center',
      render: rowData => {
        return <span>{rowData.customerCategory}</span>;
      },
    },
    {
      title: 'Customer Status',
      align: 'center',
      render: rowData => {
        return <span>{rowData.custStatus}</span>;
      },
    },
    // {
    //   title: 'Customer Segment',
    //   align:'center',
    //   render: rowData => {
    //     return <span>{rowData.customerSegment}</span>;
    //   },
    // },
    // {
    //   title: 'Customer Status',
    //   align:'center',
    //   render: rowData => {
    //     return <span>{rowData.custStatus}</span>;
    //   },
    // }
      /* {
        title: 'Edit',
        align:'center',
        render: rowData => {
          return <FaIcons.FaEdit style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[1])}></FaIcons.FaEdit>
        },
      }, {
        title: 'Resent OTP',
        align:'center',
        render: rowData => {
          return <MdRefresh style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[2])}></MdRefresh>
        },
      },{
        title: 'OTP Verify',
        align:'center',
        render: rowData => {
          return <MdCheckCircle style={{cursor:"pointer"}} onClick={showFormHandler(rowData,actions[3])}></MdCheckCircle>
        },
      } */{
              title: 'Approval',
              align: 'center',
              render: rowData => <FaIcons.FaUser onClick={showFormHandler(rowData,"kyc")} style={{cursor:"pointer"}}/>,
            }
  ];
};

export default KYCApprovalTable;
