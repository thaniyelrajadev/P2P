import React, { useState, useEffect, useCallback } from 'react';
import {SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes, Row, Button} from '../../../Components/CommonImports/CommonImports'
import MaterialMasterForm from "./Popup/MaterialMasterForm";
import MaterialMasterTable from "./Table/MasterialMasterTable";
import NewTable from "../../../Components/NewTable/NewTable";


const rowWiseFields = 3.5;

const actions = ["edit","customerForm", "dispatch", "approval"];

function MaterialMaster(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [loadState,setLoadState] =useState(Math.random())
       const [defaultValues, setdefaultValues] = useState(null);
  const [data,setData] =useState ([
    {
      "unit": "PM 1",
      "materialName": "Steel",
      "materialCode": "ADH7283",
      "materialDescription": "value",
      "internalPartNo":"4368",
      "uom":"42848",
      "unitPrice":"10388",
    },
    {
      "unit": "PM 2",
      "materialName": "Screw",
      "materialCode": "ADI7270",
      "materialDescription": "value",
      "internalPartNo":"4978",
      "uom":"47898",
      "unitPrice":"80388",
    },
    {
      "unit": "PM 3",
      "materialName": "Bold",
      "materialCode": "WED2883",
      "materialDescription": "value",
      "internalPartNo":"83968",
      "uom":"42478",
      "unitPrice":"10388",
    },
  ])
  const [materials, setMaterials] = useState([]);
  const [category,setCategory]=useState([{ value: "", label: "Select" }]);
  const [uom,setUom]=useState([{ value: "", label: "Select" }]);
  const [gstPercentage,setGstPercentage]=useState([{ value: "", label: "Select" }]);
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

 

  const  saveFuntion = async (material)=>{
    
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
            />
          ),
          showModal: true,
        })
      );
    }
  };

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
   
  }

 

  const template = {
    fields: [
      {
        title: "Unit",
          type: "select",
          name: "unit",
          contains: "select",
        options:[
          {value: "",label:"select"},
              {value:"PM 1",label:"PM 1"},
              {value:"PM 2",label:"PM 2"},
              {value:"PM 3",label:"PM 3"},
              {value:"PM 4",label:"PM 4"},
              {value:"PM 5",label:"PM 5"},
        ], },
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
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  
    // Firstname validation
    
  }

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
          cols={MaterialMasterTable(showFormHandler, actions)}
          data={data}
        />
      </SimpleCard> */}


      <NewTable
        cols={MaterialMasterTable(
          showFormHandler,
          actions
        )}
        data={data}
        // includeCheck = {1}
          // checkBoxEvent={onCheckBoxEvent}
        striped
        rows={25}
        title="Materials Search"
        showPlusCircle={true}
        // defaultValues={defaultValues}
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

export default MaterialMaster;




