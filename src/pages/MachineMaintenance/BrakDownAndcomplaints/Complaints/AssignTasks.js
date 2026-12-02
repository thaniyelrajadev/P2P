import React, { useEffect, useState } from "react";
import Table from "../../../../Components/tables/Table";
import api from "../../../../Api";
import useFetch, { Provider } from "use-http";
import AssignForm from "./AssignForm";
import AssignFormTable from "./Table/AssignFormTable";

function AssignTasks(props) {
 
    const [data, setData] = useState([]);
  
  return (
    <div style={{padding: '0 .5rem'}}>
      <AssignForm
        
      ></AssignForm>
     {<Table
    data={data}
    cols={AssignFormTable()}
  ></Table>}
        </div>
  );
}

export default AssignTasks;
