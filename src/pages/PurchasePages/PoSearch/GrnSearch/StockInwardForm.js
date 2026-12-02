import React,{useState,useCallback,useEffect} from 'react'
import CreateForm from '../../../../Components/Forms/CreateForm'
import Table from '../../../../Components/tables/Table';
import { useSelector, useDispatch } from "react-redux";
import { modalActions } from "../../../../store/modal-Slice";
import { alertActions } from "../../../../store/alert-slice";
import useFetch, { Provider } from "use-http";
import Ctheme from '../../../../Components/Ctheme/Ctheme';
import Popupcard from '../../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../../UI/cards/PopupSimpleCard';
import InwardTable from './Table/InwardTable';
import api from "../../../../Api";

const stylesUpper = {
  margin: "0",
  padding: "0",

};
const styles = { 
  table: {
  padding: "1rem",
  
  },
  upper: {
    padding:'1rem',
  },
  simplettl: {
    height: '3rem',
    display: 'flex',
    justifyContent: 'center',
    backgroundColor:Ctheme.colors.ttle,
    borderBottomLeftRadius: '0px', 
    borderBottomRightRadius: '0px', 
  }
};

const rowWiseFields=3
const actions = ["acceptedEdit"];
function StockInwardForm(props) {
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const { get, post, response, loading, error } = useFetch();
  const dispatch = useDispatch();
  const[prItems,setPrItems]=useState([]
  );
  const [storeOptions, setStoreOptions] = useState([ { value: "", label: "Select" }]);
  const [totalValue,setTotalValue]=useState(0)
  const [showFormParams,setShowformparams]=useState({
    showForm:false,
    selectedForm:"",
    title:"",
    selectedItem:{ id:0,
        productName: "",
        cusName: "",
        part: "",
        quantity: "",
        cost: ""
        }
})

const AlertHandler = (alertContent, alertType) => {
  dispatch(
    alertActions.showAlertHandler({
      showAlert: !showAlert,
      alertMessage: alertContent,
      alertVariant: alertType,
    })
  );
}
  
const savePrItem = async (prItems) => {
 
};


const intialLoadFuntion = useCallback(async()=>{
  const machineNames = localStorage.getItem('machineName');

  const machineNamesArray = machineNames.split(',')
  const loadOptions = await post(api + "/storesMaster/loadOptions", machineNamesArray);

  

  // const machineNamesArray = machineNames ? machineNames.split(',').map(machine => ({
  //     value: machine,
  //     label: machine,
  // })) : [];

  console.log("name ==>",machineNamesArray)

  console.log("store option", storeOptions)
  
  let loadedData = await post(api + "/grnEntry/lineLineItems",{"grnId":props.selected.grnId,"loadState":Math.random()})
 console.log(loadedData)
  if (loadedData) {
    setPrItems(loadedData);
   
   
  }
  if (loadOptions) {
    
    setStoreOptions(loadOptions)
   
  }
},[post,response])

useEffect(()=>{
  
  // fetchData();
  
    intialLoadFuntion()
  
}, [intialLoadFuntion]);  // componentDidMount


const handleEdit=(saveValue,value,rowData)=>{
  
if(saveValue==="materialQty"){
 
 }
 }

 

    const hideFormHandler=()=>{
      setShowformparams({...showFormParams,
          showForm:false,
          selectedForm:"",
          title:"",
          selectedItem:{...showFormParams.selectedItem,...{ id:0,
              productName: "",
              cusName: "",
              part: "",
              quantity: "",
              cost: "",
              }}
      })
     
      }

    
  return (
    <Popupcard title="Stock Inward">
    
      <PopupSimpleCard  >
    

    <Table  rows = {10} cols={InwardTable(handleEdit,actions,props.selected.status,props.selected.department,storeOptions)} data={prItems}>
    </Table>
    </PopupSimpleCard>
    </Popupcard>
   
   
  )
}

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  
    // Firstname validation
    if(watchValues['firstname'] === 'Admin'){
        if(!errors['firstname']){
            setError('firstname', {
                type: 'manual',
                message: 'You cannot use this first name'
            })
        }
    }else{
        if(errors['firstname'] && errors['firstname']['type'] === 'manual'){
            clearErrors('firstname');
        }
    }
  }
  

  export default StockInwardForm