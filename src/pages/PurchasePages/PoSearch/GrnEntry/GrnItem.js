import React, { useState } from "react";
import Table from "../../../../Components/tables/Table";
import GrnItemTable from "./GrnItemTable";

function GrnItem(props) {

  const [data, setData] = useState([]);

 


  const showFormHandler=(rowData,action)=>()=>{
 
  }


 
 
  return (
    <div style={{padding:"0 1.5rem",margin:"0"}}>
     
       <div style={{padding:"1rem .5rem"}}>
             {<Table
      data={props.poItems}
      cols={GrnItemTable(props.showFormHandler,props.handleEdit, "",props.handleChange)}
      rows={10}
    ></Table>}
    </div>

     
    </div>
  );
}

export default GrnItem;
