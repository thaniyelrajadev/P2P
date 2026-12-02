import React, { useCallback, useEffect, useState } from 'react';
import {
  CreateForm,
  Modal,
  PopupSimpleCard, Popupcard,
  Table,
  alertActions, api,
  useDispatch, useFetch,
  useSelector
} from '../../../../Components/CommonImports/CommonImports';
import GrnEntryTable from './GrnEntryTable';
import QtyForm from './QtyForm';

const rowWiseFields=3
const actions = ["acceptedEdit"]
function GrnEntry(props) {
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const { get, post, response, loading, error } = useFetch();
  const dispatch = useDispatch();
  const [poQty,setPoQty]=useState(0)
  const [yetTo,setYetTo]=useState(0)
  const[poItemsId,setPoItemsId]=useState(0);
 
  const [selectedItem,setSelectedItem]= useState({}) 
  const [materials,setMaterials] = useState([{"value":"","label":"Select"}])
  const [poItems,setPoItems] = useState([]);
  const [grnEntries,setGrnEntries] = useState([])
  const [serviceItems,setServiceItems]= useState([])


  const loadInitialOptions = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadedMaterials = await post(api+"/poItems/loadOptionsGrnEntries",{"id":props.selectedItem.poId,"orderNo":props.selectedItem.poNo,"random":Math.random()});
   // const loadedPoItems = await post(api+"/poItems/listAll",{"id":props.selectedItem.poId,"random":Math.random()});
    const loadedGrnEntries = await post(api+"/grnEntry/listAll",{"id":props.selectedItem.poId,"random":Math.random()});
    //const loadedItems = await post(api+"/poItems//listAllPoItems",{"id":props.selectedItem.poId,"random":Math.random()});
    

   // setServiceItems([...loadedItems])
    setMaterials([...materials,...loadedMaterials]);
   // setPoItems([...poItems,...loadedPoItems]);
    setGrnEntries([...loadedGrnEntries]);
  }, [get, response]);
  const [loadState,setLoadState] = useState(Math.random());

  useEffect(() => { loadInitialOptions() }, [loadState]) // componentDidMount
  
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
  const handleEdit=(item,action)=>()=>{
    //setSelectedItem({...selectedItem,...item})
    if(action=="acceptedEdit"){
        const newState={
            showForm:true,
            selectedForm:<QtyForm onCancel={hideFormHandler} 
            selected={item}
            saveFunction = {saveDetails}/>,
            selectedItem:{item},                     
            title:""
        }
        setShowformparams({...showFormParams,...newState})
    }else if(action=="approve"){
        alert(action)
        window.confirm(JSON.stringify(item))
    }
    }

    const handleEditService=(value,rowData)=>{
      //setSelectedItem({...selectedItem,...item})
      rowData.status = "Closed"
      rowData.receivedDate = value
      setServiceItems((serviceItems) =>
      serviceItems.map((serviceItem) =>
      serviceItem.poItemsId === rowData.poItemsId ? rowData : serviceItem
        )
      );
      saveServiceDetails(rowData)
    }

    const saveAccepted =(values)=>{
      values.grnStatus= 12;
    }

    const saveDetails =async (grnEntry) => {
      //  procMaps
      const grnEntryApi = grnEntry.grnId=="" ? "/grnEntry/create" :"/grnEntry/update";
      const returnObject = await post(api + grnEntryApi, grnEntry);
      console.log({returnObject})
      if (returnObject.retValues.status == 1) {
        if (grnEntry.grnId) {
          setGrnEntries(
            grnEntries.map((grnEntry) =>
              grnEntry.grnId === returnObject.retValues.grnEntry.grnId
                ? returnObject.retValues.grnEntry
                : grnEntry
            )
          );
          const loadedMaterials = await post(api+"/poItems/loadOptionsGrnEntries",{"id":props.selectedItem.poId,"orderNo":props.selectedItem.poNo,"random":Math.random()});
          setMaterials([...[{"value":"","label":"Select"}],...loadedMaterials]);
          setPoQty(0)
          setYetTo(0)
          
        }else{
          hideFormHandler();
          setGrnEntries([returnObject.retValues.grnEntry,...grnEntries])
          const loadedMaterials = await post(api+"/poItems/loadOptionsGrnEntries",{"id":props.selectedItem.poId,"orderNo":props.selectedItem.poNo,"random":Math.random()});
          setMaterials([...[{"value":"","label":"Select"}],...loadedMaterials]);

         //dispatch(loadStateActions.alterLoadStatelHandler())
          AlertHandler(returnObject.retValues.message, "success");
          setPoQty(0)
          setYetTo(0)
        } } else {
      //  dispatch(modalActions.hideModalHandler());
      setGrnEntries([returnObject.retValues.grnEntry,...grnEntries])
        AlertHandler(returnObject.retValues.message, "danger");
      }   
        }

        const saveServiceDetails =async (poItems) => {
          //  procMaps
          const grnEntryApi = "/poItems/editPoItemStatus";
          const returnObject = await post(api + grnEntryApi, poItems);
          console.log({returnObject})
          if (returnObject.retValues.status == 1) {
            if (returnObject.retValues.poItem.poItemsId>0) {
             
              hideFormHandler();
             //dispatch(loadStateActions.alterLoadStatelHandler())
              AlertHandler(returnObject.retValues.message, "success");
              
            } } else {
          //  dispatch(modalActions.hideModalHandler());
            AlertHandler(returnObject.retValues.message, "danger");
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
     const template = {
      
        fields: [
         {
        title: 'Received Date',
        type: 'date',
        name:'receivedDate',
        contains:"date",
        validation:"Received Date is Required",
        inpprops:{
           
        }, 
  }, {
    title: 'Supplier Invoice No',
    type: 'text',
    name: 'invoiceNo',
    contains:"text",
    inpprops:{

    }
},{
  title: 'Invoice Date',
  type: 'date',
  name: 'invoiceDate',
  contains:"date",
  inpprops:{

  }
},{
            title: 'Material Name',
            type: 'select',
            name: 'poItemsId',
            contains:"select",
            validation:"Material is Required",
            options: materials,
      }, {
        title: 'Po Qty',
        type: 'disabled',
        name: 'poQty',
        contains:"text",
        value:poQty
  }, {
    title: 'Yet To receive',
    type: 'disabled',
    name: 'totalQty',
    contains:"text",
    value:yetTo
},{

        title: 'Received Qty',
        type: 'number',
        name:'receivedQty',
        contains:"number",
        validation:"Quantity is Required",
        inpprops:{
          max:yetTo,
          min: 0
        }, 
  },{
      title: 'Remarks',
      type: 'textarea',
      name: 'remarks',
      contains: 'textarea',
      inpprops:{
        md:4,
        maxLength:512
      }
      },{
        type: 'hidden',
        name: 'grnId',
        contains: 'text',
         value : selectedItem.grnId ? selectedItem.grnId : 0
         },{
          type: 'hidden',
          name: 'poNo',
          contains: 'text',
           value : props.selectedItem.poNo
           },{
            type: 'hidden',
            name: 'department',
            contains: 'text',
             value : props.selectedItem.concernDepartment
             }, {
              type: 'hidden',
              name: 'supplierId',
              contains: 'text',
               value : props.selectedItem.supplierId
               }, {
            type: 'hidden',
            name:'grnNumber',
            contains:"hidden",
            value:"",
            inpprops:{
                min:1,
                step:1
            }, 
      },   
        ]     
       }

      function onSubmit(values) {
        console.log(values);
        saveDetails(values)
      }


      const getProdQty = async (poItemId) => {
        // const { ok } = response // BAD, DO NOT DO THIS
        console.log("loading Products")
        const requestApi = "/poItems/getById"
        let loadedprods = await post(api + requestApi,{"poItemsId":poItemId,"random":Math.random()} );
        console.log(loadedprods)
        if(loadedprods.status==500 || loadedprods.length<1){
          setPoQty(0)
          setYetTo(0)
         
        }else{
          setPoQty(loadedprods.poQty)
          setYetTo(Number(loadedprods.poQty)-Number(loadedprods.acceptedQty))
            }
         
        // console.log({...props.selectedItem})
      };

      const validate=(watchValues, errorMethods)=> {
        let { errors, setError, clearErrors } = errorMethods;
        console.log(watchValues)
        // Firstname validation
        if ((watchValues[0] != poItemsId) && (watchValues[0]!="") ) {
          setPoItemsId(watchValues[0])
          getProdQty(watchValues[0]);
        } 
      }

  return (
    <>
   <><Modal {...props} showFormHandler={handleEdit}
    size="md"
    aria-labelledby="contained-modal-title-vcenter"
    centered  show={showFormParams.showForm} onHide={hideFormHandler}>
      <Modal.Header closeButton>
        {showFormParams.title}
      </Modal.Header>
      <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
    </Modal>
  
    <Popupcard title="Grn Entry">
    <CreateForm  
    template={template} 
    rowwise={rowWiseFields}
    watchFields={["poItemsId"]}
     validate={validate}
     onSubmit={onSubmit} 
     onCancel={props.onCancel}
     buttonName="Save"
    ></CreateForm>
    <PopupSimpleCard>
    <Table cols={GrnEntryTable(handleEdit,actions)} rows={10} data={grnEntries}>
    </Table>
    </PopupSimpleCard>
    </Popupcard>
    </>
   </>
  )
}

  
  

  export default GrnEntry