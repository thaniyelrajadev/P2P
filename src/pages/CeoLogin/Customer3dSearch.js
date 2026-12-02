import React from 'react'
import CustomerTable3D from '../../Components/tables/CustomerTable3D'
import CustomerTable from '../Master/UserMaster/CustomerTable'

const Customer3dSearch = () => {

    const showFormHandler = (rowData, action) => () => {
        console.log('Show form for: ', rowData, action);
      };

      const data = [
        {
          userName: 'john_doe',
          personName: 'John Doe',
          phoneNo: '1234567890',
          email: 'john@example.com',
          department: { departmentName: 'HR' },
          role: { roleName: 'Admin' },
          machineName: 'Unit 1',
        },{
            userName: 'john_doe',
            personName: 'John Doe',
            phoneNo: '1234567890',
            email: 'john@example.com',
            department: { departmentName: 'HR' },
            role: { roleName: 'Admin' },
            machineName: 'Unit 1',
          },{
            userName: 'john_doe',
            personName: 'John Doe',
            phoneNo: '1234567890',
            email: 'john@example.com',
            department: { departmentName: 'HR' },
            role: { roleName: 'Admin' },
            machineName: 'Unit 1',
          },{
            userName: 'john_doe',
            personName: 'John Doe',
            phoneNo: '1234567890',
            email: 'john@example.com',
            department: { departmentName: 'HR' },
            role: { roleName: 'Admin' },
            machineName: 'Unit 1',
          },{
            userName: 'john_doe',
            personName: 'John Doe',
            phoneNo: '1234567890',
            email: 'john@example.com',
            department: { departmentName: 'HR' },
            role: { roleName: 'Admin' },
            machineName: 'Unit 1',
          },
        // Add more rows here...
      ];
    
      const actions = [
        'view',
        'edit',
        'delete',
      ];

  return (
    <div>
         <CustomerTable3D
        cols={CustomerTable(showFormHandler, actions)}
        data={data}
        striped={true}
        rows={10}
        showFormHandler={showFormHandler}
        actions={actions}
      />
    </div>
  )
}

export default Customer3dSearch