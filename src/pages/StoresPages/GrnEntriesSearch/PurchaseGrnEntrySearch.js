import React, { useCallback, useEffect, useState } from "react";
import {
  alertActions,
  api,
  classes,
  modalActions,
  useDispatch, useFetch,
  useForm,
  useSelector
} from '../../../Components/CommonImports/CommonImports';
import { generateToken } from "../../../Components/GenerateToken";
import NewTable from "../../../Components/NewTable/NewTable";
import EditGrnItem from "./EditGrnItem";
import PurchaseGnTable from "./PurchaseGnTable";
import StoreInwardForm from "./StoreInwardForm";
import UpdateApproval from "./UpdateApproval";

const rowWiseFields = 4;

const actions = [
  "updateAppoval", "updateStore", "editItem"
];
function PurchaseGrnEntrySearch(props) {
  let { register, handleSubmit, formState:{errors}, watch, setError, clearErrors ,setValue,reset} = useForm();
  const { get, post, cache,response, loading, error } = useFetch({ data: [] });
  const [po, setPo] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [excelItems, setExcelItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
  const [isQc, setIsQc] = useState(false);
  
  const [pdfUrl, setPdfUrl] = useState(null); // State to hold the PDF URL
  const [showPdfModal, setShowPdfModal] = useState(false); 
  const activityId = useSelector((state) => state.sideBar.activityId);


  const [showModal, selectedForm, selectedData] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
  ]);
  const [showFormParamsState,setShowformparamsState]=useState({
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
  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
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
    const payloadMap = {
      260: { isStockable: 1, isQaRequired: 0, isServiceGrn: 0 },
      261: { isStockable: 1, isQaRequired: 1, isServiceGrn: 0 },
      262: { isStockable: 0, isQaRequired: 0, isServiceGrn: 0 },
      263: { isStockable: 0, isQaRequired: 1, isServiceGrn: 0 },
      264: { isStockable: 0, isQaRequired: 0, isServiceGrn: 1 },
    };
    
    const payload = payloadMap[activityId] || {};
    
    // const { ok } = response // BAD, DO NOT DO THIS
    const poStatus = "Received"
    const fromDate = new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
    const loadApi = activityId == 258 ? "/grnEntry/listAllItem" : "/grnEntry/listAllGrnItem";
    const initialOrders = await post(api +  loadApi,{...payload,random:generateToken(),
    poStatus:poStatus,fromDate:fromDate});
  
    
    if (response.ok){

      
    
      setPo(initialOrders);  
    }
        //  console.log(initialCusts)
  }, [activityId, get, post, response]);

  useEffect(() => {
       loadInitialData();
    
  }, [activityId, get, post, response]); // componentDidMount

  

  useEffect(() => {
    const departs = localStorage.getItem('departments');
    const departsArray = departs.split(","); 
    const isQcDepart = departsArray.includes("Quality Control");
    setIsQc(isQcDepart)
}, []); 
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
      },{
        title: "Status",
        type: "select",
        name: "grnStatus",
        contains: "Select",
        options: [
          { value: "Received", label: "Received" },
          { value: "Accepted", label: "Accepted" },
          { value: "Select", label: "All" },
         
        ],  
      }
      ],
  };

  

  const  requestsave = async (rowData)=>{
    const localApi = rowData.grnLineId ? '/grnEntry/updateLineItem':'/grnEntry/updateLineItem';
    const newPayment = await post(api+localApi, rowData)

    if (response.ok) {

      const updatedItem = po.map(item => item.grnLineId == rowData.grnLineId ? rowData : item)
      setPo(updatedItem)

      dispatch(modalActions.hideModalHandler())
      AlertHandler("Details Saved Successfully","success")
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Details Failed To Save","danger")
    }
  }

  const  requestsaveAccept = async (rowData)=>{
    const localApi = rowData.grnLineId ? '/grnEntry/updateAcceptedLineItem':'/grnEntry/updateAcceptedLineItem';
    const newPayment = await post(api+localApi, rowData)

    if (response.ok) {
      rowData.grnStatus = "Accepted"
      const updatedItem = po.map(item => item.grnLineId == rowData.grnLineId ? rowData : item)
      setPo(updatedItem)

      dispatch(modalActions.hideModalHandler())
      AlertHandler("Details Saved Successfully","success")
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Details Failed To Save","danger")
    }
  }


  const  requestInward = async (rowData)=>{
    const localApi = rowData.grnLineId ? '/grnEntry/updateStoreLineItem':'/grnEntry/updateStoreLineItem';
    const newPayment = await post(api+localApi, rowData)

    if (response.ok) {

      const updatedItem = po.map(item => item.grnLineId == rowData.grnLineId ? rowData : item)
      setPo(updatedItem)

      dispatch(modalActions.hideModalHandler())
      AlertHandler("Details Saved Successfully","success")
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Details Failed To Save","danger")
    }
  }

  

  const showFormHandler = (item, action) => () => {
     if (action === "updateAppoval") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '38%',
          modalLeft: '31%',
                   selectedForm: (
            <UpdateApproval
            onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              saveFunction={requestsaveAccept}
          
            />
          ),
          showModal: true,
        })
      );
    }else if (action === "updateStore") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '38%',
          modalLeft: '31%',
                   selectedForm: (
            <StoreInwardForm
            onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              saveFunction={requestInward}
          
            />
          ),
          showModal: true,
        })
      );
    }else if (action === "editItem") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '32%',
          modalLeft: '34%',
                   selectedForm: (
            <EditGrnItem
            onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              saveFunction={requestsave}
          
            />
          ),
          showModal: true,
        })
      );
    }  
  };


const searchDetails = async (values) => {

  const payloadMap = {
    260: { isStockable: 1, isQaRequired: 0, isServiceGrn: 0 },
    261: { isStockable: 1, isQaRequired: 1, isServiceGrn: 0 },
    262: { isStockable: 0, isQaRequired: 0, isServiceGrn: 0 },
    263: { isStockable: 0, isQaRequired: 1, isServiceGrn: 0 },
    264: { isStockable: 0, isQaRequired: 0, isServiceGrn: 1 },
  };
  
  const payload = payloadMap[activityId] || {};
  
  //  procMaps
  if(values.clicked=="Search"){
  // const orderapi =  "/grnEntry/listAllGrnItem";
  const orderapi = activityId == 258 ? "/grnEntry/listAllItem" : "/grnEntry/listAllGrnItem";
  console.log(orderapi);
  const returnObject = await post(api + orderapi, {...values, ...payload, "random" : generateToken()});
  console.log(returnObject);
  if(returnObject.length>0){
    setPo(returnObject);
   
  }else{
    setPo([])
  }
}
}

const onCheckBoxEvent = (item, target) => {
  if (target) {
      setSelectedChecks(selectedChecks + 1);
      setExcelItems((prevState) => [...prevState, item]);
      console.log(excelItems);
  } else {
    setSelectedChecks(selectedChecks + 1);
    setExcelItems(
      excelItems.filter(function (obj) {
        return obj.poId !== item.poId;
      })
    );
    console.log(selectedItems);
  }
};


  function onSubmit(values) {
    console.log(values);
    values.random = Math.random()   
    const fromDate = values.fromDate ? values.fromDate : new Date(new Date().setDate(new Date().getDate() - 30)) .toISOString().split('T')[0];
  
    values.fromDate = fromDate     
    searchDetails(values)
  }

  const filterFields = ["poNo","supplier.supplierName","company.companyName","status","requestNo"]
  const  poSave = async (editedPo)=>{
    
    if (po) {
      if(po.poId){
        setPo(po.map((po) => po.poId === editedPo.poId ? editedPo : po))
      
      }
    }
  }

  return (
    <div className={classes.container}>
     
      {/* <SearchCard
        title="Add Grn"
        
        onHeaderClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search"
          btButtons={
            <Row className="">
              <Col md={3}></Col>
            <Col md={4}>
                <Form.Group key="lineNo" className={classes.formPo}>
                  <Row><Col md={4}>
                            <Form.Label htmlFor="lineNo" className={classes.formLabel}>Total Value : </Form.Label>
                            </Col><Col md={5}>
                            <Form.Control type="textarea" id="lineNo" name="lineNo" disabled defaultValue={totalValue} className={classes.formtext}
                            {...register("totalValue")}/>
                            {errors["lineNo"] && ((
                        <Form.Text className="text-danger">
                        {errors["lineNo"]['message']}
                        </Form.Text>
                        
                     ))}
                     </Col>
                        </Row>
                        </Form.Group>
                        </Col>
              < Col className="d-flex justify-content-end">
              <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                Search
              </Button>
              <Button  type="submit" name="excel" variant="secondary" className={classes.btn}>
                Export Excel
              </Button>
              <Button variant="danger" className={classes.btn}>
                Cancel
              </Button>
              </Col>
            </Row>
          } 
        ></CreateForm>
      </SearchCard>
      <SimpleCard md={12}>
        {<Table
          cols={PurchaseGnTable(showFormHandler, actions, isQc)}
          data={po}
          rows={10}
          // includeCheck = {1}
          // checkBoxEvent={onCheckBoxEvent}
       
         
        />}
      </SimpleCard> */}



      <NewTable
        cols={PurchaseGnTable(
          showFormHandler,
          actions, isQc

        )}
        data={po}

        striped

        rows={25}
        title="Add Grn"
        // showPlusCircle={true}
        // handleAddClick={showFormHandler({}, "add", [0, 1, 2, 3, 4])}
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

export default PurchaseGrnEntrySearch;



function validate(watchValues, errorMethods) {
  let { errors, setError, clearErrors } = errorMethods;

  // Firstname validation
  if (watchValues["firstname"] === "Admin") {
    if (!errors["firstname"]) {
      setError("firstname", {
        type: "manual",
        message: "You cannot use this first name",
      });
    }
  } else {
    if (errors["firstname"] && errors["firstname"]["type"] === "manual") {
      clearErrors("firstname");
    }
  }
}
