import React, { useEffect, useState ,useCallback} from "react";
import DeliveryForm from "./POItemsForm";
import Table from "../../../../../Components/tables/Table";
import { deliveryData } from "./DeliveryData";
import { POItemsTable } from "./POItemsTable";
import POItemsForm from "./POItemsForm";
import { data } from "./data";
import PoFooter from "./PoFooter";
import api from "../../../../../Api";
import useFetch, { Provider } from "use-http";

function POItems(props) {
  const dataintial = props.data ? props.data : [];
  const [defValues, setDefValues] = useState({});
  const [matReqs, setMatReqs] = useState(props.data ? [...props.data] : []);
  const [tableData,setTableData] = useState()
  const [materials,setMaterials] = useState(props.materials)
  const [costs,setCosts]=useState([{ value: "", label: "Select" }])
 
  const [disabledValues, setDisabledValues] = useState({
    materialName: "",
    uom: "",
    uomDetails:{"uomName":""}
    });
   const [unitPrice,setUnitPrice] = useState(0);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  
  const loadUomDeatils = async (materialId) => {
    console.log("materialId",materialId);
    const material = await post(api + "/material/getById", {
      materialId: materialId,
    });
    if (response.ok) {
      setDisabledValues(material);
      setUnitPrice(material.lastPurchasedValue)
    } else {
      setDisabledValues("Not Available");
    }
    //setProds([...prods,...loadedprods])
    console.log(disabledValues)
  };

  const loadCatMaterials = async (category) => {
    // console.log(materialId);
     const material = await post(api + "/material/loadOptionsByCategory", {
       category: category,
     });
     if (response.ok) {
       setMaterials([{ value: "", label: "Select" },...material])
     } 
     };

 
  const updateTable=(action,value,rowData)=>{
    props.handleEdit(action,value,rowData)
  }

  const showFormHandler=(rowData,action)=>()=>{
    if(action==="delete"){
      props.handleEdit(action,"",rowData)
    }else if(action=="FurnanceForm"){
      props.loadMultiReqs(rowData.requestItems,rowData)
    }else{
      props.showFormHandler(rowData, action)
    }
  }


  const onSubmit=(values,action)=>{
    const finalSubmit ={}
    if(action==="termsAndConId"){
      finalSubmit.termsAndConId=values.termsAndConId
   
    }else if(action==="roundOff"){

    }else if(action = "notes"){

    }
    finalSubmit.roundOff =values.roundOff
    finalSubmit.notes= values.notes
    finalSubmit.termsAndConId = values.termsAndConId
    props.finalSubmit(finalSubmit)
    props.submitValues()
  }  
  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
   const loadedcosts = await get(api + "/costCenter/loadOptions");
   
    if (response.ok){
      setCosts([...loadedcosts])
     }
    
        //  console.log(initialCusts)
  }, [get, response]);

  useEffect(() => {
       loadInitialData();
    
  }, []); // componentDidMount

  useEffect(() => {
    setTableData()
 
}, [props.data]); 

const toShow = false
  return (
    <div style={{padding:"0 1.5rem",margin:"0"}}>
      {toShow && <POItemsForm
        unitPrice={unitPrice}
        loadMaterials={loadUomDeatils}
        loadCatMaterials={loadCatMaterials}
        loadedMaterial={disabledValues}
        materials={materials}
        defaultValues={defValues}
        savePo = {props.savePo}
        data = {props.data}
        costs = {props.costCenter}
        matcategory={props.matcategory}
        uom={props.uom}
       
      ></POItemsForm>}
      
       <div style={{padding:"1rem .5rem"}}>
       { props.dueError && ( <div> 
        <p style={{color:"red"}}> All Due Dates Should be Greater than PO Date</p>
      </div>) }
             {<Table
      data={props.data}
      cols={POItemsTable(showFormHandler,props.handleEdit, "",props.handleChange)}
      rows={50}
    ></Table>}
    </div>

      <PoFooter
        defValues = {props.finalSubmitValues}
        gstAmt={props.gstAmt}
        gross={props.gross}
        net={props.net}
        igstAmt ={props.igstAmt}
        iGst={props.isIgst}
        terms = {props.terms}
        saveValues = {props.finalSubmit}
        selectedItem={props.selectedItem}
        footerreset={props.footerreset}
        discTotal={props.discTotal}
      ></PoFooter>
    </div>
  );
}

export default POItems;
