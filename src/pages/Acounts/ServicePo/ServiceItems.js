import React, { useEffect, useState } from "react";
import Table from "../../../Components/tables/Table";
import api from "../../../Api";
import useFetch, { Provider } from "use-http";
import ServiceItemsForm from "./ServiceItemsForm";
import ServiceItemsTable from "../ServicePo/Table/ServiceItemsTable";
import ServiceFooter from "./ServiceFooter";


function ServiceItems(props) {
  const[data, setData]=useState([])
  return (
    <div style={{padding: '.5rem 0rem'}}>
      <ServiceItemsForm
        
      ></ServiceItemsForm>
     {<Table
    data={data}
    cols={ServiceItemsTable()}
  ></Table>}
      <ServiceFooter
        
      ></ServiceFooter>
    </div>
  );
}

export default ServiceItems;
