import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'
import GrnSearchTable from './Table/GrnSearchTable';
import AddGrn from '../GrnEntry/AddGrn';
import GrnApproval from './GrnApproval';
import Csapproval from '../../../ApprovalPageCommon/Approval';
import StockInwardForm from './StockInwardForm';

import NewTable from "../../../../Components/NewTable/NewTable";
import ViewGrnItem from './ViewGrnItem';
import Spinner from '../../../../Components/loader/Spinner';








const rowWiseFields = 4;

function GrnSearch(props) {

  
 
  const [prevWatchValues, setPrevWatchValues] = useState([]);
  const [suppliers,setSuppliers]=useState([{ value: "0", label: "Select" }])
 const [company,setCompany] = useState([])
 const [po,setPo] = useState([]);
 const [waiting, setWaiting]=useState(false);

const { get, post, cache,response, loading, error } = useFetch({ data: [] });

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
    state.modalProps.modalWidth,
    state.modalProps.modalLeft,
  ]);

  const dispatch = useDispatch();
  const AlertHandler = (alertContent, alertType) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: !showAlert,
        alertMessage: alertContent,
        alertVariant: alertType,
      })
    );
  };
  const loadInitialData = useCallback(async () => {
    setWaiting(true)
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialOrders = await post(api + "/grnEntry/listAll" ,{
      "id":Math.random(),"loadTime":Date().toLocaleString()});
    const loadedsuppliers = await get(api + "/supplier/loadOptions");
    const loadedCompany =await get(api + "/company/loadOptions")
    console.log(initialOrders)
   
    if (response.ok){
      setPo(initialOrders);  
      setSuppliers([...suppliers,...loadedsuppliers])
      setCompany([...company,...loadedCompany])
    }

    setWaiting(false)
    
        //  console.log(initialCusts)
  }, [get, response]);

  useEffect(() => {
       loadInitialData();
    
  }, []); // componentDidMount


const  saveFunction = async (pallet)=>{

  const newTransac = await post(api+"/palletTransaction/edit"  , pallet)
 
 if (response.ok) {



   
   
   if(pallet.transactionId > 0){
     
// setData(updatedPallet);

    //
 
     dispatch(modalActions.hideModalHandler())
     AlertHandler("Pallet Transaction Updated Successfully","success")
   }else{
   //  setData([...data, newTransaction])
     dispatch(modalActions.hideModalHandler())
     AlertHandler("Pallet Transaction Created Succesfully","success")
   }
 }else{
   dispatch(modalActions.hideModalHandler())
   AlertHandler("Pallet Transaction Details Failed To Save","danger")
 } 
//  setProduct([{ value: "", label: "Select" }])
}

  const actions = ["AddGrn","approvalForm","inward"];
  const showFormHandler = (item, action) => () => {
    if (action === "AddGrn") {
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '84%',
            modalLeft: '11%',
                     selectedForm: (
              <AddGrn
            
              />
            ),
            showModal: true,
          })
        );
      } else  if (action == "approvalForm") {
        console.log("item",item)
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '84%',
            modalLeft: '11%',
            selectedForm: (
                <>
                  {(
                    <Csapproval
                    processName = {"Grn Entry"}
                    processId = {item.grnId}
                    approvalForm = { <GrnApproval
                      selected={item}
                    //  saveApprovalStatus={saveApproval}
                      onCancel = {() => dispatch(modalActions.hideModalHandler())}
                     // loadState={loadState}
                    ></GrnApproval>}
                      selected={item}
                    
                      onCancel = {() => dispatch(modalActions.hideModalHandler())}
                   
                    ></Csapproval>
                  ) }
                </>
            ),
            showModal: true,
          })
        );
      }else  if (action == "inward") {
        console.log("item",item)
        dispatch(
          modalActions.showModalHandler({
            selectedData: { ...item },
            modalWidth: '92%',
            modalLeft: '6.5%',
            selectedForm: (
                <>
                  {(
                    <StockInwardForm
                    processName = {"Grn Request"}
                    processId = {1}
                   
                      selected={item}
                    
                      onCancel = {() => dispatch(modalActions.hideModalHandler())}
                   
                    ></StockInwardForm>
                  ) }
                </>
            ),
            showModal: true,
          })
        );
      }else if (action == "viewGrn") {
        dispatch(
           modalActions.showModalHandler({
             selectedData: { ...item },
             modalWidth: '72%',
             modalLeft: '16%',
            //  backdropOnClose:false,
             selectedForm: (
               <ViewGrnItem
               onCancel={() => dispatch(modalActions.hideModalHandler())}
                    selectedItem={{ ...item }}
               />
             ),
             showModal: true,
           })
         )
      }
    };
    

  const template = {
    
    fields: [
      {
        title: "From Date",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },  {
        title: "To Date",
        type: "date",
        name: "toDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
                },
      },
      {
        title: "GRN No",
        type: "text",
        name: "grnNumber",
        contains: "text",
        inpprops: {
        
        },
      },{
        title: "Invoice No",
        type: "text",
        name: "invoiceNo",
        contains: "text",
        inpprops: {
        
        },
      },{
        title: "PO No",
        type: "text",
        name: "poNo",
        contains: "text",
        inpprops: {
        
        },
      },{
        title: 'Supplier Name',
        type: 'select',
        name: 'supplierId',
        contains: 'Select',
        options: suppliers
      },
    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [
     
    ],
  };


    
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
      )
    ) {
    //  validateValues(watchValues[0],watchValues[1]);
      setPrevWatchValues([...watchValues]);
    }
  }

  function onSubmit(values) {
console.log(values)
const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
values.fromDate = fromDate
    searchDetails(values);
  }
  const searchDetails = async (values) => {
    setWaiting(true)
    
      const orderapi ="/grnEntry/searchGrnEntries";

    const returnObject = await post(api + orderapi, values);
    
        if(returnObject.length>0){
      setPo(returnObject);
    }else{
      setPo([])
    }
  


  setWaiting(false)

  };
  
  
  return (
    <div className={classes.container} >

{waiting && <Spinner />}

        {/* <SearchCard
        title="Search GRN Entry"
     
        buttonName=""
       
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
         // watchFields={["palTrStatusId","unitName"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search"
         
          /> </SearchCard>
            
            <SimpleCard md={12}>
<Table cols={GrnSearchTable(showFormHandler, actions)}t5
          data={po} 
          striped
          rows={10} /> 
      </SimpleCard> */}

      <NewTable
        cols={GrnSearchTable(
          showFormHandler,
          actions

        )}
        data={po}

        striped

        rows={25}
        title="Search GRN Entry"
        // showPlusCircle={true}
        // handleAddClick={showFormHandler({}, "productForm", [0, 1, 2, 3, 4])}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
      />
    </div>
  );
}

export default GrnSearch;


