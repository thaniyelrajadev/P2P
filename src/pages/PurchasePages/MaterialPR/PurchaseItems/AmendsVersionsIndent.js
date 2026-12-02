import React,{useState,useCallback,useEffect} from 'react'
import { useSelector, useDispatch } from "react-redux";
import useFetch, { Provider } from "use-http";
import api from '../../../../Api';
import Popupcard from '../../../../UI/cards/Popupcard';
import Table from '../../../../Components/tables/Table';
import AmendIndentTable from './AmendIndentTable';
import { alertActions } from '../../../../store/alert-slice';
import { generateToken } from '../../../../Components/GenerateToken';

const rowWiseFields=3
const actions = ["acceptedEdit"];
function AmendsVersionsIndent(props) {
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const { get, post, response, loading, error } = useFetch();
  const dispatch = useDispatch();
  const[prItems,setPrItems]=useState([]);
  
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
  


    const intialLoadFuntion = useCallback(async()=>{
      
      let loadedData = await post(api + "/materialPr/amendedchain",{purchaseRequestId:props.selected.purchaseRequestId,"loadState":generateToken()})
     //console.log(loadedData)
      if (response.ok) {
        setPrItems(loadedData);
      }
    },[post,response,props.loadState])

    useEffect(()=>{
      
      // fetchData();
      
        intialLoadFuntion()
      
    }, [intialLoadFuntion]);  // componentDidMount

   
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


      const showFormHandler = (item, action) => () => {
        if(action=="viewPr"){
          props.handleViewPdf({...item})
        }
      }

  return (
    <>
    
    <Popupcard title="Amendments"
    >
   
    <Table cols={AmendIndentTable(showFormHandler, actions)} data={prItems} 
    >
    </Table>
    </Popupcard>
   
     </>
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
  

  export default AmendsVersionsIndent
  