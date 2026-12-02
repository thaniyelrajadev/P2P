import React, { useCallback, useEffect, useState } from "react";
import {
  Button,
  CreateForm,
  Row, SearchCard, SimpleCard, Table,
  alertActions, api, classes, downloadLink, modalActions, useDispatch, useFetch,
  useSelector
} from '../../../Components/CommonImports/CommonImports';
import MaterialMasterForm from "./MaterialMasterForm";
import MaterialsMasterTable from "./MaterialsMasterTable";
import { saveAs } from 'file-saver';
import NewTable from "../../../Components/NewTable/NewTable";

const rowWiseFields = 4;

const actions = ["edit","customerForm", "dispatch", "approval"];

function MaterialMasterSearch(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState,setLoadState] =useState(Math.random())
  const [materials, setMaterials] = useState([]);
  const [category,setCategory]=useState([{ value:"0", label: "All" }]);
  const [uom,setUom]=useState([{ value: "", label: "Select" }]);
  const [gstPercentage,setGstPercentage]=useState([{ value: "", label: "Select" }]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedChecks, setSelectedChecks] = useState(0);
  const [excelItems, setExcelItems] = useState([]);
    const [defaultValues, setdefaultValues] = useState(null);
    
  const [showModal, selectedForm, selectedData] = useSelector((state) => [
    state.modalProps.showModal,
    state.modalProps.selectedForm,
    state.modalProps.selectedData,
  ]);

  const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const dispatch = useDispatch();

  const loadInitialMaterials = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialMats = await get(api+"/material/materials");
    const initialCategory = await get(api+"/materialCategory/loadOptions");
    const initialUom = await get(api+"/uomMaster/loadOptions");
    const initialGst = await get(api+"/gstMaster/loadOptions");
    if (response.ok){
      
      setMaterials(initialMats);
      setCategory([{ value:"0", label: 'Select All' },...initialCategory])
      setUom([...uom,...initialUom])
       if (Array.isArray(initialGst)) {
        const gstpercent = [
          { value: '', label: 'Select' },
          ...initialGst.map(val => ({
            value: val.label,
            label: val.label,
          })),
        ];
        setGstPercentage(gstpercent);
      } else {
        // Handle the case where initialGst is not an array
        setGstPercentage([...gstPercentage])
      }
     

    }
  }, [get, response,loadState]);

  useEffect(() => { loadInitialMaterials() }, [loadInitialMaterials]) // componentDidMount

  const  saveFuntion = async (material)=>{
    const newMaterial = await post(api+'/material/create', material)
    if (response.ok) {
      if(material.materialId){
        setMaterials(materials.map((mat) => mat.materialId === material.materialId ? material : mat))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Material Updated Successfully","success")
      }else{
        setMaterials([...materials, newMaterial])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Material Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Material Details Failed To Save","danger")
    }
  }

  const AlertHandler=(alertContent,alertType)=>{
    dispatch(
     alertActions.showAlertHandler({
      showAlert : !showAlert, 
      alertMessage : alertContent,
      alertVariant : alertType
    }
     )
    );
  }
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <MaterialMasterForm
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={selectedData}
              customerSave = {saveFuntion}
              category={category}
              uom={uom}
              materials={materials}
              gstPercentage={gstPercentage}
            />
          ),
          showModal: true,
        })
      );
    } else if (action === "customerForm") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          selectedForm: (
            <MaterialMasterForm
              onCancel={()=>dispatch(modalActions.hideModalHandler())}
              selectedItem={{...item}}
              customerSave = {saveFuntion}
              category={category}
              uom={uom}
              gstPercentage={gstPercentage}
              materials={materials}
            />
          ),
          showModal: true,
        })
      );
    }
  };

  // const filterFields = ["fromDate", "toDate", "department", "unit", "costCenter", "priority", "matCat"];

const exportExcel = () => {
    // const isAnyFieldFilled = filterFields?.some(field => {
    //   console.log("file====>",field,defaultValues)
    //   const val = defaultValues?.[field];
    //   return val !== undefined || val !== null || val !== "" || val !== "0" || val !== "Select";
    // });
    const isAnyFieldFilled = defaultValues ?  Object.values(defaultValues).some(val => {
      return (
        val !== undefined ||
        val !== null ||
        val !== "" ||
        val !== "0" ||
        val !== "Select"
      );
    }) : false;


    if (!isAnyFieldFilled) {
      AlertHandler("Please fill all filter fields before exporting Excel.", "danger");
      return;
    }

    // Call your existing searchDetails for excel export
    searchDetails({ ...defaultValues, clicked: "excel" });
  };

  
  function onSubmit(values) {
    values.random = Math.random();
    console.log(values);
        setdefaultValues(values)

    searchDetails(values);
  }

  const searchDetails = async (values) => {
    //  procMaps
    if(values.clicked=="excel"){
       const orderapi = selectedChecks>=1 ? `/material/selectedEexcelReport`:`/material/excelReportMaterial`;
 //   console.log(orderapi)
    const returnObject = await post(api + orderapi,selectedChecks>=1 ? excelItems :values);
    if (returnObject) {
    
   
      const blob = await response.blob();
      const now = new Date();
      const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

      // Generate the file name with the date
      const fileName = `Material${formattedDate}.xlsx`;
      console.log("genereatedfile",fileName)
       saveAs(blob, fileName)
    }
   
  }else {
     const orderapi =  "/material/searchMaterials";
    console.log(orderapi);
    const returnObject = await post(api + orderapi, values);
    console.log(returnObject);
    if(returnObject.length>0){
      setMaterials(returnObject);
    }else{
      setMaterials([])
    }
   
  }/* else{
    const orderapi = `/material/excelReport`;
      console.log(orderapi)
      const returnObject = await post(api + orderapi,values);
      if(Number(returnObject.status)!=0){
        console.log(returnObject)
        window.open(`${downloadLink}excelDownloads/FY2023/StoresDownloads/${returnObject.fileLocation}`,'_blank', 'noreferrer')
      }
  } */
  }

  // const searchDetails = async (values) => {
  //   //  procMaps
  //   const orderapi =  "/material/searchMaterials";
  //   console.log(orderapi);
  //   const returnObject = await post(api + orderapi, values);
  //   console.log(returnObject);
  //   if(returnObject.length>0){
  //     setMaterials(returnObject);
  //   }else{
  //     setMaterials([])
  //   }
    
   
  // };

  const template = {
    fields: [
      {
        title: "Material Name",
        type: "text",
        name: "materialName",
        contains: "text",
       inpprops:{}
      },{
        title: "Material Code",
        type: "text",
        name: "materialCode",
        contains: "text",
       inpprops:{}
      },{
        title: "Supplier Part NO",
        type: "text",
        name: "supplierPartNo",
        contains: "text",
       inpprops:{}
      },{
        title: "Material Category",
        type: "select",
        name: "category",
        contains: "select",
        options:category,
        /* options : [
          { value: "Select", label: "Select" },
        { value: "Consumables", label: "Consumables" },
        { value: "Raw_Materials", label: "Raw Materials" },
        { value: "Quality", label: "Quality" },
        { value: "Child_Part", label: "Child Part" },
        { value: "Hr", label: "Hr" },
        { value: "Packing", label: "Packing" },
        { value: "NPD", label: "NPD" },
        { value: "ToolRoom", label: "ToolRoom" },
        { value: "Maintainence", label: "Maintainence" },
        { value: "Print_And_Stationery", label: "Print And Stationery" },
        { value: "Sand_Casting", label: "SandCasting" },
        { value: "Stores", label: "Stores" },
        { value: "Mr", label: "Mr" },
        { value: "IT", label: "IT" },
        { value: "Machine_Shop", label: "Machine Shop" },
        { value: "Tool_Crib", label: "Tool Crib" },
        { value: "NDT", label: "NDT" },
        ], */
       inpprops:{}
      }
    ],
  };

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
  

  return (
    <div className={classes.container}>
      {/* <SearchCard
        title="Materials Search"
        buttonName="New Materials"
        onHeaderClick={showFormHandler({}, "customerForm",[0,10,2])}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          defaultValues={defaultValues}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName=""
          btButtons={
            <Row className="col-12 d-flex justify-content-end">
              <Button type="submit" name="Search" variant="primary" className={classes.btn}>
                Search
              </Button>
              <Button  type="submit" name="excel" variant="secondary" className={classes.btn}>
                Export Excel
              </Button>
              <Button variant="danger" className={classes.btn}>
                Cancel
              </Button>
            </Row>
          }
        ></CreateForm>
      </SearchCard>
      <SimpleCard md={12}>
        <Table
          cols={MaterialsMasterTable(showFormHandler, actions)}
          data={materials}
          rows={10}
         // includeCheck = {1}
        
          checkBoxEvent={onCheckBoxEvent}
        />
      </SimpleCard> */}


      <NewTable
        cols={MaterialsMasterTable(
          showFormHandler,
          actions
        )}
        data={materials}
        // includeCheck = {1}
          checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="Materials Search"
        showPlusCircle={true}
        defaultValues={defaultValues}
        handleAddClick={showFormHandler({}, "customerForm",[0,10,2])}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
        showExcelIcon={true}
        handleExcelIcon={exportExcel}


      />
    </div>
  );
}

export default MaterialMasterSearch;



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
