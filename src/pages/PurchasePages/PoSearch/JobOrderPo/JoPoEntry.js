import React, { useState, useEffect, useCallback , useContext} from "react";
import POItems from "./POItems/POItems";
import PurchaseRequests from "./POItems/PurchaseRequests";
import EditSpecs from './POItems/EditSpecs'
import {
    AuthContext,
    Button,
    CreateForm,
    Popupcard,
    Row,
    alertActions,
    api,
    classes,
    modalActions,
    useDispatch,
    useFetch,
    useSelector, Modal
} from '../../../../Components/CommonImports/CommonImports';

const rowWiseFields = 3;
const suppliers =[];
const custs = [];
const rowColors = ["#fff"];

function ServicePoEntry(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [requestNo,setRequestNo]= useState(props.reqNo);
  //const[rowData,setRowData]=useState({});
  const [companyId,setCompanyId]=useState(props.selectedItem ? props.selectedItem.companyId : 0)
  const [suppId,setSuppId]=useState(props.selectedItem ? props.selectedItem.supplierId : 0)
  const [matReqs, setMatReqs] = useState(props.selectedItems ? props.selectedItems.map(a => {return {...a,materialRequestId: (Math.random()*10000).toFixed(0)}}) : []);
  const [multipleReqs,setMultipleReqs] = useState([])
  const[defaultValues,setDefaultValues]=useState(props.selectedItem ? props.selectedItem : {poNo:requestNo})
  const [suppliers,setSuppliers]=useState(props?.suppliers ? [{ value: "", label: "Select" },...props?.suppliers ] : [{ value: "", label: "Select" }])
  const[terms,setTerms] = useState([{ value: "", label: "Select" }])
  const [iGst,setIGst]=useState(false)
  const[igstAmt,setIgstAmt]=useState(0)
  const[finalSubmit,setFinalSubmit]= useState(props.selectedItem ? {roundOff:props.selectedItem.roundOff,notes:props.selectedItem.notes} :{roundOff:0,notes:""});
  const [materials,setMaterials] = useState([{ value: "", label: "Select" }])
  const [company,setCompany] = useState(props?.company ? [{ value: "", label: "Select" },...props.company] :[{ value: "", label: "Select" }] ) 
  const [po, setPo] = useState([]);
  const [state,setState]=useState("")
  const[gstSupp,setGstSupp]=useState("")
  const[showButtons,setShowButtons]=useState(true);
  const [department,setDepartment] = useState(props?.company ? [...props.departments] :[{ value: "0", label: "Select" }])
  const [delivery,setDelivery] = useState(props?.delivery ? [{ value: "", label: "Select" },...props?.delivery] :[{ value: "", label: "Select" }] ) 
  const [payment,setPayment] = useState(props?.payment ? [{ value: "", label: "Select" },...props?.payment] :[{ value: "", label: "Select" }] ) 
 
  const dispatch = useDispatch();
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);
  const [showFormParams,setShowformparams]=useState({
    showForm:false,
    selectedForm:<></>,
    selectedItem:{ id:0,
        productName: "",
        cusName: "",  
        part: "",
        quantity: "",
        cost: ""
        }
})
  

const loadInitialData = useCallback(async () => {
  // const { ok } = response // BAD, DO NOT DO THIS
  ///const initialOrders = await post(api + "/poMaster/listAll" ,{"id":Math.random(),"loadTime":Date().toLocaleString()});
  const loadedsuppliers = await get(api + "/supplier/loadOptions");
  const loadedCompany =await get(api + "/company/loadOptions");
  const reqNo = await post(api + "/poMaster/loadReqNo",{"random":Math.random()});
  const currentYear = new Date().getFullYear()-2000;
  const currentMonth = new Date().getMonth()+1; 
  const loadeddepts = await get(api+"/department/loadOptions");
  const loadedDelivery =await get(api + "/deliveryTerms/deliveryTerms")
  const loadedPayment =await get(api + "/patmentTerms/patmentTerms")

  if (response.ok){
    //setPo(initialOrders);  
    !props?.suppliers && setSuppliers([...suppliers,...loadedsuppliers])
    !props?.company && setCompany([...company,...loadedCompany])
    !props?.departments && setDepartment([...department,...loadeddepts])
   
    currentMonth>=4 && setRequestNo(`${currentYear}/${currentYear+1}-0000${Number(reqNo)+1}`)
    currentMonth<4 && setRequestNo(`${currentYear-1}/${currentYear}-0000${Number(reqNo)+1}`)

    if (!props?.delivery && Array.isArray(loadedDelivery)) {
      const deliveryTerms = [
        { value: '', label: 'Select' },
        ...loadedDelivery.map(delivery => ({
          value: delivery.deliveryTermsId,
          label: delivery.deliveryTermsName,
        })),
      ];
      setDelivery(deliveryTerms);
    } 
    if (!props?.payment && Array.isArray(loadedPayment)) {
      const paymentTerms = [
        { value: '', label: 'Select' },
        ...loadedPayment.map(payment => ({
          value: payment.paymentTermsId,
          label: payment.paymentTermsName,
        })),
      ];
      setPayment(paymentTerms);
    } 
  
  }
  
      //  console.log(initialCusts)
}, [get, response]);

const AlertHandler = (alertContent, alertType) => {
  dispatch(
    alertActions.showAlertHandler({
      showAlert: !showAlert,
      alertMessage: alertContent,
      alertVariant: alertType,
    })
  );
};


useEffect(() => {
     loadInitialData();
  
}, []); // componentDidMount


const loadMultiReqs = async (multiReqIds,item) => {
  const multiReqs = await post(api + "/matrialPrItems/multipleRequests", {
    ids: multiReqIds,
  });
  if (response.ok) {
     for(var i = 0; i < multiReqs.length; i++){
      multiReqs[i].poQty = item.requestQty[i];
   }
  setMultipleReqs((prevState) => ([...multiReqs]));
  setMultipleReqs((state) => {
    console.log(state); // "React is awesome!"
    
    return state;
  });
  console.log(multipleReqs)
  }
};


  const savePo = (values,action) => {
    if(action==="add"){
      values.isRequest = 'No'
      setMatReqs(matReqs=>[...matReqs,values])
      setGross(gross+values.amount)
      if(iGst){
        setIgstAmt((Number(igstAmt)+Number(values.gstAmt)))
        setNet(igstAmt+gross)
      }else{
        setGstTotal((Number(gstTotal)+Number(values.gstAmt)))
        setNet(gstTotal+gross)
      }

    }else{
      console.log({...values})
      setMatReqs(matReqs.filter(function( obj ) {
             return obj.materialRequestId !== values.materialRequestId;
         }))
    }
  };

  
  
  const saveMatPRChanges =async(action,changedValue,mulReq,rowData)=>{
    if(action==="QuantityEdit"){
    mulReq.poQty = changedValue
  //  const loadedprods = await post(api + "/matrialPrItems/updatePoQty",mulReq);
  console.log(multipleReqs)
  setMultipleReqs((multipleReqs) =>
   multipleReqs.map((multiReq) =>
          multiReq.materialRequestId === mulReq.materialRequestId ? mulReq : multiReq
        )
      );
      console.log(multipleReqs)
      rowData.requestQty[rowData.requestItems.findIndex(materialRequestId=> materialRequestId===mulReq.materialRequestId)]=changedValue
      rowData.poQty=rowData.requestQty.map(qty=>qty).reduce((prev,next)=>Number(prev)+Number(next))
      rowData.amount = rowData.unitPrice * rowData.poQty;
      rowData.gstAmt = (
        rowData.unitPrice *
        rowData.poQty *
        0.01 *
        rowData.gst
      ).toFixed(2);
      updateItems("update",rowData)
    }
    else if(action ==="SpecsEdit") {
      rowData.specs = changedValue
      updateItems("SpecsEdit",rowData)
    }else{

    }
  }

 

  const showFormHandler = (item,action) => {
    if(action=="FurnanceForm"){
      loadMultiReqs(item.requestItems,item)
      const newState={
        showForm:true,
        selectedForm:<PurchaseRequests 
        handleEditRequests={saveMatPRChanges}
        matReqs={[...multipleReqs]}
        rowData = {item}
        onCancel={hideFormHandler}
        ></PurchaseRequests>,
        selectedItem:{...item}
    }
    setShowformparams({...showFormParams,...newState}) 
         }else if(action=="EditEntry"){
          const newState={
            showForm:true,
            selectedForm:<EditSpecs 
            handleEditRequests={saveMatPRChanges}
            rowData = {item}
            onCancel={hideFormHandler}
             ></EditSpecs>,
            selectedItem:{...item}
        }
        setShowformparams({...showFormParams,...newState})    
        }
}

const hideFormHandler=()=>{
  setShowformparams({...showFormParams,
      showForm:false,
      selectedForm:"",
      selectedItem:{...showFormParams.selectedItem,...{ id:0,
          productName: "",
          cusName: "",
          part: "",
          quantity: "",
          cost: "",
          }}
  })
 
  }

  

  const finalSubmitHandler =(values)=>{
    setFinalSubmit({...finalSubmit,roundOff:values[0],notes:values[1]})
    console.log(finalSubmit)
  }

  const [gstTotal, setGstTotal] = useState(
    matReqs.length>0
      ? matReqs
          .map((item) => item.gstAmt)
          .reduce((prev, next) => Number(prev) + Number(next))
      : 0
  );
  const [gross, setGross] = useState(
    matReqs.length>0
      ? matReqs
          .map((item) => item.amount)
          .reduce((prev, next) => Number(prev) + Number(next))
      : 0
  );
  const [net, setNet] = useState(gstTotal + gross); 
  const authCtx = useContext(AuthContext);
  let userId =authCtx.userId;
  
  const loadInitialOptions1 = useCallback(async () => {
     const loadedmaterials = await get(api + "/material/loadOptions");
    const loadedterms = await get(api + "/terms/loadOptions");
   // setSupplier([...suppliers, ...loadedsuppliers]);
    setMaterials([...materials,...loadedmaterials])
    setTerms([...terms,...loadedterms])
    // console.log({...props.selectedItem})
  }, [get, response]);

  useEffect(() => {
    loadInitialOptions1();
  }, []); // componentDidMount


  const requestServicesave = async (values) => {
    const poApi = values.poId ? "/poMaster/editServicePo" :  "/poMaster/createServicePo";
    const newPo = await post(api + poApi, values);  
    const company = values?.company
    const supplier = values?.supplier
    const generateDoc = "/jasperReports/report"
    
    if (response.ok) {
      if(values.poId>0){
         const returnPo= newPo.retValues.poOrder
         returnPo.company = company
         returnPo.supplier = supplier 
         props.amendChanges(values,newPo.retValues.poOrder)
      }
         AlertHandler("Purchase Order Saved Successfully", "success");
         setShowButtons(true)
    } else {
     // dispatch(modalActions.hideModalHandler());
      AlertHandler("Purchase Order Failed To Save", "danger");
    }
    setFinalSubmit({})
    setMatReqs([])
    setGstTotal(0)
    setGross(0)
    setNet(0)
    setIgstAmt(0)
  
  };
  function onSubmit(values) {
    setShowButtons(false)
    values.poItems = matReqs
    values.termsAndConId =finalSubmit.termsAndConId
    values.roundOff = finalSubmit.roundOff
    values.notes = finalSubmit.notes
    values.grossAmt = gross 
    values.netAmt = Number(gross) + Number(gstTotal)
    values.gstAmt = gstTotal
    if(!iGst){
      values.iGst = 0
      values.cGst = gstTotal/2
      values.sGst = gstTotal/2
    }else{
      values.iGst = gstTotal
      values.cGst = 0
      values.sGst = 0
    }  
    values.totalGst = gstTotal
    values.isAmendment= props?.isAmendment ==="Yes" ? "Yes" : "No"
    values.isEdit = props?.isEdit === "Yes" ? "Yes" : "No"
    if(values.clicked=="save"){
      values.isDraft="No"
    }else if(values.clicked=="draft"){
      values.isDraft="Yes"
    }
    if(values.companyId === 1 || values.companyId ===2){
      values.termsAndConId =1
    }else{
      values.termsAndConId =2
    }
   // props.saveFunction(finalSubmit);
    console.log(values);
    requestServicesave(values);
    //history.push('/purchase/')
    setMatReqs([]);
  }

  const template = {
   // heading:(props?.isAmendment ==="Yes" ? "Job Order Po Entry (Amendment)" : "Job Order Po Entry"),
    fields: [
      props?.isAmendment === "Yes" ? {
        title: "Amendment Date",
        type: "date",
        name: "amendDate",
        contains: "date",
        validationProps: "Amendment Date is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      } : {
        title: "Po Date",
        type: "date",
        name: "poDate",
        contains: "date",
        validationProps: "Po Date is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },{
        title: "Company",
        type: "select",
        name: "companyId",
        contains: "Select",
        options: company,
      },
      {
        title: "Supplier",
        type: "select",
        name: "supplierId",
        contains: "Select",
        options: suppliers,
      },{
        title: "Supplier State",
        type: "disabled",
        name: "supplierState",
        contains: "text",
        value: state,
      },{
        title: "Supplier Gst",
        type: "disabled",
        name: "supplierGst",
        contains: "disabled",
        value: gstSupp,
      },{
        title: "Supplier Quote Ref No",
        type: "text",
        name: "supplierQuoteNo",
        contains: "text",
        inpprops: {
         },
      },{
        title: "Delivery Address",
        type: "textarea",
        name: "deliveryAddress",
        contains: "textarea",
        validationProps: "Delivery Address is required",
        inpprops: {
          md:4
        },
      },{
        title: "Payment Terms",
        type: "select",
        name: "paymentTerms",
        validationProps: "Please select Payment Terms",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Advance_Payment", label: "Advance Payment" },
          { value: "LC", label: "LC" },
          { value: "CAD", label: "CAD" },
          { value: "Immediate_After_Delivery", label: "Immediate After Delivery" },
          { value: "Seven_Days_Credit_From_Dod", label: "7 Days Credit From DOD" },
          { value: "Fifteen_Days_Credit_From_Dod", label: "15 Days Credit From DOD" },
          { value: "Thirty_Days_Credit_From_Dod", label: "30 Days Credit From DOD" },
          { value: "FourtyFive_Days_Credit_From_Dod", label: "45 Days Credit From DOD" },
          { value: "Ninety_Days_Credit_From_Dod", label: "90 Days Credit From DOD" },
        ],
      },{
        title: "Remarks",
        type: "textarea",
        name: "paymentRemarks",
        contains: "textarea",
        validationProps: "Delivery Address is required",
        inpprops: {
          md:4
        },
      },{
        title: "Delivery Terms",
        type: "select",
        name: "deliveryTerms",
        validationProps: "Please select Delivery Terms",
        contains: "Select",
        options: [
          { value: "Select", label: "Select" },
          { value: "DAP", label: "DAP" },
          { value: "Ex_works", label: "Ex Works" },
          { value: "CIF", label: "CIF" },
          { value: "C_And_F", label: "C&F" },
          { value: "FOB", label: "FOB" },
          { value: "DDP", label: "DDP" },
          { value: "DDU", label: "DDU" }
        ],
      },{
        title: "Rate Basis",
        type: "text",
        name: "rateBasis",
        contains: "text",
        inpprops: {
         },
      },{
        title: "Department To Be Notified",
        type: "select",
        name: "concernDepartment",
        validationProps: "Please select Department",
        contains: "Select",
        options: department,
      },{
        title: "Approval Remarks",
        type: "textarea",
        name: "approvalRemarks",
        contains: "textarea",
       inpprops: {
        md:4
         },
      },{
        type: "hidden",
         name: 'userId',
         contains:"hidden",
         value:userId,
          },
          {
            type: "hidden",
             name: 'poType',
             contains:"hidden",
             value:"Jo_Purchase_Order",
              },{
                type: "hidden",
                 name: 'termsAndConId',
                 contains:"hidden",
                 value:"1",
                  },{
                    type: "hidden",
                     name: 'isProductionJo',
                     contains:"hidden",
                     value:"No",
                      }
    
    ],
  };
  
  const getGstDetails = (supplier)=>async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    console.log("loading Products")
    let loadedprods = await post(api + "/supplier/getById",{"supplierId":supplier,"random":Math.random()} );
    console.log(loadedprods)
    console.log(iGst)
    if(response.ok){
      setState(loadedprods?.state?.stateName)
      setGstSupp(loadedprods?.gst)
      if(loadedprods.stateId===33){ 
        if(iGst){
          setIGst(!iGst)
        }
       // setIGst(false)
      }else{
        if(iGst){
          setIGst(true)
        }else{
          setIGst(!iGst)
        }
         
      }
    }    
    console.log(iGst)
   };

 


   const updateItems = (action, item) => {
    if (action === "update") {
      setMatReqs((matReqs) =>
        matReqs.map((matReq) =>
          matReq.materialRequestId === item.materialRequestId ? item : matReq
        )
      );
        setGstTotal(
          matReqs
            .map((item) => item.gstAmt)
            .reduce((prev, next) => Number(prev) + Number(next))
        );
      
      setGross(
        matReqs
          .map((item) => item.amount)
          .reduce((prev, next) => Number(prev) + Number(next))
      );
      setNet((Number(gstTotal) + Number(gross)+ Number(igstAmt)).toFixed(2));
      
    } else if(action==="SpecsEdit"){
      setMatReqs((matReqs) =>
      matReqs.map((matReq) =>
        matReq.materialRequestId === item.materialRequestId ? item : matReq
      )
    );
    }
    else if(action==="delete"){
      console.log("delete")
      console.log(item)
      item.gstAmt=0;
      item.amount =0;
      setMatReqs((matReqs) =>
        matReqs.map((matReq) =>
          matReq.materialRequestId === item.materialRequestId ? item : matReq
        )
      );
      setMatReqs(matReqs=>(matReqs.filter(function (obj){
        return obj.materialRequestId !== item.materialRequestId
      })) 
    );
    console.log(matReqs)
      setGstTotal(
        matReqs
          .map((item) => item.gstAmt)
          .reduce((prev, next) => Number(prev) + Number(next))
      );
    setGross(
      matReqs
        .map((item) => item.amount)
        .reduce((prev, next) => Number(prev) + Number(next))
    );
    setNet((Number(gstTotal) + Number(gross)+ Number(igstAmt)).toFixed(2));
    }else{

    }
  };


  //useEffect(()=>{saveDeliveries()},[])
 
  const handleEdit = (action, values, rowData)=> {
    if (action === "unitPrice") {
      console.log(rowData);
    //   setRowData(rowData=>({...rowData,unitPrice:values}))
    //   setRowData(rowData=>({...rowData,amount:values*rowData.poQty}))
    //   setRowData(rowData=>({...rowData,gstAmt:(values*rowData.poQty*.01*rowData.gst).toFixed(2)}))
      rowData.unitPrice=values;
      rowData.amount = values * rowData.poQty;
      rowData.gstAmt = (
        values *
        rowData.poQty *
        0.01 *
        rowData.gst
      ).toFixed(2);
      updateItems("update", rowData);
    } else if (action === "qty") {
      // setRowData(rowData=>({...rowData,poQty:values}))
      // setRowData(rowData=>({...rowData,amount:values*rowData.unitPrice}))
      // setRowData(rowData=>({...rowData,gstAmt:(rowData.unitPrice*values*.01*rowData.gst).toFixed(2)}))
    
      rowData.poQty = values;
      rowData.amount = rowData.unitPrice * rowData.poQty;
      rowData.gstAmt = (
        rowData.unitPrice *
        rowData.poQty *
        0.01 *
        rowData.gst
      ).toFixed(2);
      updateItems("update", rowData);
    }else if (action === "dueDate") {
      // setRowData(rowData=>({...rowData,poQty:values}))
      // setRowData(rowData=>({...rowData,amount:values*rowData.unitPrice}))
      // setRowData(rowData=>({...rowData,gstAmt:(rowData.unitPrice*values*.01*rowData.gst).toFixed(2)}))
    
      rowData.dueDate = values;
     
      updateItems("update", rowData);
    }else if (action === "gst") {
      // setRowData(rowData=>({...rowData,poQty:values}))
      // setRowData(rowData=>({...rowData,amount:values*rowData.unitPrice}))
      // setRowData(rowData=>({...rowData,gstAmt:(rowData.unitPrice*values*.01*rowData.gst).toFixed(2)}))
      
      rowData.gst = Number(values);
     // rowData.amount = rowData.unitPrice * rowData.poQty;
      rowData.gstAmt = (
        rowData.unitPrice *
        rowData.poQty *
        0.01 *
        rowData.gst
      ).toFixed(2);
      updateItems("update", rowData);
    } else {
      updateItems(action, rowData);
    }
  };

  const getDeliveryDetails = (supplier)=>async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    console.log("loading Products")
    let loadedprods = await post(api + "/company/getById",{"companyId":supplier,"random":Math.random()} );
    console.log(loadedprods)
    //setDefaultValues({})     
    //setRequestNo()
    setDefaultValues(defaultvalues=>({...defaultValues,deliveryAddress:loadedprods.companyAddress}))
    // console.log({...props.selectedItem})
   // setCompanyId(Number(supplier))
    
  };


  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log('logged')
   if(watchValues[0]!="" && watchValues[0]!==suppId){
   // console.log(watchValues[0])
    setSuppId(watchValues[0])
    getGstDetails(watchValues[0])()
   }else if(watchValues[1]!=undefined && (Number(watchValues[1])!=companyId)){
    console.log(watchValues[1])
    setCompanyId(Number(watchValues[1]))
    //setDefaultValues(defaultValues=>({...defaultValues,poNo:requestNo}))
    getDeliveryDetails(watchValues[1])()
    
    //
   // 
   }
  }
   
  return (
    <>
   { <Modal size="xl" show={showFormParams.showForm} onHide={hideFormHandler} >
        <Modal.Header closeButton >
          <Modal.Title style={{textAlign:"center"}}>Enter PO Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>}
      <div className={!props.popClass &&  classes.entryMaincontainer} >
        <div className={!props.popClass && classes.bookingContainer}>
        
      <Popupcard title={props?.isAmendment ==="Yes" ? "Job Order Po Entry (Amendment)" : "Job Order Po Entry"}>
    <CreateForm
      template={template}
      rowwise={rowWiseFields}
      watchFields={["supplierId","companyId"]}
      validate={validate}
      onSubmit={onSubmit}
      onCancel={props.onCancel}
      defaultValues={defaultValues}
      btButtons={<><POItems
        finalSubmitValues = {finalSubmit}
        finalSubmit = {finalSubmitHandler}
           gstAmt={gstTotal}
          gross={gross} 
          net={net}
          igstAmt ={igstAmt}
          isIgst={iGst}
        showFormHandler = {showFormHandler}
        hideFormHandler = {hideFormHandler}
        handleEdit={handleEdit}
          materials ={materials}
          terms={terms}
          data={matReqs}
          savePo={savePo}
          updateItems = {updateItems}
        />
      {showButtons &&   <Row className="col-12 d-flex justify-content-end">
              <Button type="submit" name="save" variant="primary" className={classes.btnEx}>
                Submit
              </Button>
              {  !props?.isAmendment && <Button  type="submit" name="draft" variant="secondary" className={classes.btnEx}>
                Save Draft
              </Button>
             }
              <Button variant="danger" name="clear"  type="button" className={classes.btnEx}>
                Cancel
              </Button>
            </Row>
      }
        </>}
    ></CreateForm>
     </Popupcard>
    </div>
    </div>
    </>
  );
}




export default ServicePoEntry;


