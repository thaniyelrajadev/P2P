import React, { useState, useEffect,useCallback } from 'react';
import {SearchCard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes, Row, Button, NavCreateForm} from '../../../../Components/CommonImports/CommonImports'
import ProdTable from './Table/ProdTable';
import FgForm from './FgForm';

const rowWiseFields = 4;

function FgSearch(props) {
 
  
   
    const [selectedChecks, setSelectedChecks] = useState(0);
  const[selectedItems,setSelectedItems]=useState([])
  const [roleName, setRoleName] = useState([]);
  const [data, setData] = useState([ {
    company: 'Sripathy Papers & Boards Pvt Ltd',
    unit: 'PM 1',
    date: '2024-02-13',
    ordNumber: 'ORD001',
    productName: 'Nano Deluxe',
    mcQty: 100,
    rewQty: 50,
    shQty: 75,
    disQTY: 25,
    fgQty: 200,
    wipQty: 150,
    fgQty:2500
  },
  {
    company: 'Sripathy Papers & Boards Pvt Ltd',
    unit: 'PM 2',
    date: '2024-02-14',
    ordNumber: 'ORD002',
    productName: 'Nano Deluxe',
    mcQty: 120,
    rewQty: 60,
    shQty: 90,
    disQTY: 30,
    fgQty: 220,
    wipQty: 170,
    fgQty:1500
  },]);

  const { get, post, response, loading, error } = useFetch({ data: [] });
    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
    state.alertProps.showAlert,
    state.alertProps.alertMessage,
    state.alertProps.alertVariant,
  ]);

  const [showModal, selectedForm, selectedData,modalWidth,modalLeft] = useSelector((state) => [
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
  
  const loadInitialCustomers = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const initialRols = await get(api+"/roles/roles");
   
    if (response.ok) setRoleName(initialRols);
    
    console.log(initialRols)
  }, [get, response]);

  useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount

  const  orderSave = async (Role)=>{
    const newRole = await post(api+'/roles/create', Role)
    if (response.ok) {
      if(Role.roleId){
        setRoleName(roleName.map((rol) => rol.roleId === Role.roleId ? Role : rol))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Role Updated Successfully","success")
      }else{
        setRoleName([...roleName, newRole])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Role Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Role Details Failed To Save","danger")
    }
  }
  const actions = ["fgqty","Dispatch"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action == "fgqty") {
      dispatch(
        modalActions.showModalHandler({
            modalWidth: '38%',
          modalLeft: '31%',
       //   selectedData: { ...item },
          selectedForm: (
            <FgForm
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItems={[...selectedItems]}
              handleEdit={handleEdit}
           //   saveFunction={requestsave}
            />
          ),
          showModal: true,
        })
      );
    } 
  };
  
  const template = {
  //  heading: "FG Search",
    fields: [
       
      {
        title: "CC Date From",
        type: "date",
        name: "fromDate",
        contains: "date",
        inpprops: {
            format: "dd/mm/yy",
        },},
        {
          title: "CC Date To",
          type: "date",
          name: "fromDate",
          contains: "date",
          inpprops: {
              format: "dd/mm/yy",
          },},
        {
          title: "Customer Name",
          type: "text",
          name: "paymentAmount",
          contains: "text",
          inpprops: {},
      },
      {
        title: "Product Name",
        type: "text",
        name: "paymentAmount",
        contains: "text",
        inpprops: {},
    },
    {
      title: "GSM",
      type: "text",
      name: "paymentAmount",
      contains: "text",
      inpprops: {},
  },

      {
        title: "Order Number",
        type: "text",
        name: "paymentAmount",
        contains: "text",
        inpprops: {},
    },


    ],
  };

 
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    

   

  }

  const handleEdit = (action,rowData) => {

    if (action === "Delete") {
        
        console.log("rowData ", rowData);
        setSelectedItems(selectedItems => (
            selectedItems.filter(obj => obj.rowID !== rowData.rowID)
        ));
    }
   
    if (action === "Edit") {
        setSelectedItems(selectedItems => (
            selectedItems.map(ord => (ord.uniqueID === rowData.uniqueId ? rowData : ord))
        ));
    }
};

  
  function onSubmit(values) {
    console.log(values);
   
    
  }
 
  return (
    <div className={classes.container}>
    {/*   <SimpleCard 
     
        
        >
        <NavCreateForm
        //onHeaderClick={showFormHandler({}, "Add")}
          AddbuttonName=""
          template={template}
          rowwise={rowWiseFields}
         validate={validate}
         onSubmit={onSubmit}
          onCancel={props.onCancel}
               buttonName=""
               bottonShow={true}
        ></NavCreateForm>
   
   </SimpleCard> */}
   <SearchCard
        title="FG Search"
        buttonName=""
        bottonShow={true}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search" /> </SearchCard>
   <SimpleCard md={12}>
  {/*  <Row style={{paddingLeft:"1rem"}}> <Button className={classes.btn}
              variant={selectedChecks > 0 ? "primary" :"secondary"}
              onClick={showFormHandler({}, "generate")} 
              disabled={selectedChecks === 0} 
            >
              Generate PO
            </Button>{/*  <Button className={classes.btn}
              variant="danger"
              onClick={requestClose}  
               disabled 
            >
              Close PR
            </Button>  </Row> */}
               <Table cols={ProdTable(showFormHandler, actions)} 
          data={data}   striped
                  rows={10} />
        
  </SimpleCard> 
    </div>
  );
}

export default FgSearch;
