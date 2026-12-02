import React,{useEffect, useState} from 'react'
import AuthorityForm from './AuthorityForm'
import Table from '../../../../Components/tables/Table'
import {deliveryData} from './DeliveryData'
import DeliveryTable, { AuthorityTable } from './AuthorityTable'
import useFetch, { Provider } from "use-http";
import api from "../../../../Api";

function ApprovingAuthority(props) {
  const dataintial = props.data ? props.data : []
  const [deliveries,setDeliveries] =useState(dataintial)
  const [defValues,setDefValues] =useState({})
  const [maxQty,setMaxQty]=useState(deliveries.length>0 ? props.maxQty-deliveries.map(item => item.quantity).reduce((prev, next) => prev + next) : props.maxQty);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [users,setUsers]=useState([{ value: "", label: "Select" }]);
  //useEffect(()=>{saveDeliveries()},[])
  const saveDeliveries=(values)=>{
    // setDeliveries(oldDeli=>[...oldDeli,values])
    // setDeliveries((state) => {
    //   console.log({...state})
    //   return state
    // });
    values.user = disabledValues;
    props.onDeliveryUpdate(values,"add")
     
    
  //  {deliveries ? setDeliveries([...deliveries,values])};
  }
  const handleEdit=(values)=>()=>{
   // console.log({...item})
   // setDefValues(item)
  //   setDeliveries(deliveries.filter(function( obj ) {
  //     return obj.lineNo !== values.lineNo;
  // }))
 // setMaxQty(maxQty+values.quantity)
  props.onDeliveryUpdate(values,"deleted")

  }
  const [disabledValues, setDisabledValues] = useState({
    personName: "",
    role: "",
  });
  const loadUomDeatils = async (userId) => {
    console.log(userId);
    const material = await post(api + "/users/getById", {
     userId: userId,
    });
    if (response.ok) {
      setDisabledValues((disabledValues) => ({ ...material}));
    } else {
      setDisabledValues("Not Available");
    }
    //setProds([...prods,...loadedprods])
    console.log(disabledValues)
  };

  const loadCatMaterials = async (roleId) => {
    // console.log(materialId);
     const material = await post(api + "/users/loadOptionsByRoles", {
       roleId: roleId,
     });
     if (response.ok) {
       setUsers([{ value: "", label: "Select" },...material])
     } 
     };


  return (
   <div >
   <AuthorityForm 
   saveDeliveries={saveDeliveries} 
   loadCatMaterials={loadCatMaterials}
   loadUsers={loadUomDeatils} 
   roles={props.roles} 
   defaultValues={defValues} 
   maxQty = {maxQty}
   users={users}
   ></AuthorityForm>
 <br></br> 
    <div style={{padding: ".0rem", }}>
   <Table data={props.data} cols={AuthorityTable(handleEdit,"",[6,5])} ></Table>
   </div>
   </div>
  )
}

export default ApprovingAuthority
