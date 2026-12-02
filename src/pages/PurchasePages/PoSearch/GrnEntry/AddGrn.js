import React, { useCallback, useEffect, useState } from "react";
import {
  Button,
  CreateForm,
  Popupcard,
  Row,
  alertActions,
  classes,
  useDispatch,
  useFetch,
  useSelector,Modal
} from '../../../../Components/CommonImports/CommonImports';
import GrnItem from "./GrnItem";
import ViewGrn from "../../../StoresPages/PoGateEntry/ViewGrn";


const rowWiseFields = 3;
const rowColors = ["#f0f0f0"];

function AddGrn(props) {
  const { get, post, response, loading, error } = useFetch({ data: [] });
  
  //const[rowData,setRowData]=useState({});
  const[poMaster,setPoMaster]=useState({...props.selectedItem})

  const[poItems,setPoItems]=useState([...props.selectedItem.poItems])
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
const [prevWatchValues, setPrevWatchValues] = useState([]);

const AlertHandler = (alertContent, alertType) => {
  dispatch(
    alertActions.showAlertHandler({
      showAlert: !showAlert,
      alertMessage: alertContent,
      alertVariant: alertType,
    })
  );
};


const showFormHandler = (item, action) => () =>{
  // Prepare the initial state for showing the modal
  console.log("action =====>",action)
  const newState = {
    showForm: true, // Show the modal
    selectedFormType: action, // Store the action type to determine modal size
    selectedItem: { ...item }, // Save the selected item details
  };

  // Conditionally set the form content based on the action
  if (action === "ViewGrn") {
    newState.selectedForm = (
      <ViewGrn
        selectedItem={item}
        onCancel={hideFormHandler} // Callback to close the modal
      ></ViewGrn>
    );
  }  else {
    console.warn("Unhandled action type:", action); // Handle unexpected actions
  }

  // Update the state with the new modal configuration
  setShowformparams((prevState) => ({
    ...prevState, // Retain the existing state
    ...newState, // Merge with the new state values
  }));
};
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

const loadInitialData = useCallback(async () => {
  
        console.log("initialCusts",props.selectedItem.poItems)
}, [get, response]);

useEffect(() => {
  console.log(props.selectedItem)
     loadInitialData();
  
}, []); // componentDidMount



  const template = {
    fields: [
      {
        title: "Grn Date",
        type: "date",
        name: "receivedDate",
        contains: "date",
       // validationProps: "Po Date is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },
        {
            title: "Invoice No",
            type: "text",
            name: "invoiceNo",
            contains: "text",
            inpprops: {
             
            },
           
          },
    {
        title: "Invoice Date",
        type: "date",
        name: "invoiceDate",
        contains: "date",
       // validationProps: "Po Date is required",
        inpprops: {
          format: "dd/mm/yyyy",
        },
      },
     
     {
        title: "Invoice Amt",
        type: "text",
        name: "invoiceAmt",
        contains: "text",
        inpprops: {
         },
      },{
        title: 'Unit',
        type: 'select',
        name: 'unit',
        contains: 'Select',
        options: [
          { value: props.selectedItem.unit, label: props.selectedItem.unit},          
        ]
      },{
        title: "Remarks",
        type: "textarea",
        name: "remarks",
        contains: "textarea",
    
        inpprops: {
            md: 4
        },
    },    
    {
                type: "hidden",
                 name: 'poId',
                 contains:"hidden",
                value:props.selectedItem.poId
                  },    
    
    ],
  };

 


  const updateItems = (action, item) => {
  
    
  };

  //useEffect(()=>{saveDeliveries()},[])

  const handleChange = (action, values, rowData) => {
    // Ensure values are converted to floating-point numbers
    const grnQty = parseFloat(values);
    const receivedQty = parseFloat(rowData.receivedQty);
    const poQty = parseFloat(rowData.poQty);

  const selectedItem = poItems.find(item =>item.poItemsId == rowData.poItemsId)

  const tolerancePerc = selectedItem.material.tolerancePerc
  
    
    // Check if the sum of receivedQty + new grnQty is within the tolerance limit
    const ispass = grnQty + receivedQty <= poQty + poQty * (Number(tolerancePerc) || 0);
   

    if (ispass) {
     
        setPoItems(poItems.map(poItem => 
            poItem.poItemsId === rowData.poItemsId ? { ...rowData, grnQty: values } : poItem
        ));
    }
};


 
  // const handleEdit = (action, values, rowData)=> {
  //   if(values+rowData.receivedQty <= rowData.poQty+rowData.poQty*.05){
  //   setPoItems(poItems.map(poItem=>(
  //     poItem.poItemsId == rowData.poItemsId ? {...rowData,grnQty:values} : poItem
  //   )))

  //   }
  // }
  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    console.log('logged')
  
  }
  function onSubmit(values) {
    values.poItems=poItems;
    values.poMaster=props.selectedItem
    console.log("values",poItems)
      props.saveFunction(values);
  }
  return (
<> { <Modal size={showFormParams.selectedFormType === "FurnanceForm" ? "xl" : "xl"}
 show={showFormParams.showForm} style={{position:"fixed",zIndex:1200} }onHide={hideFormHandler} >
       {/*  <Modal.Header >
        <Modal.Title style={{textAlign:"center"}}>{showFormParams.selectedFormType === "FurnanceForm" ? "Po Split Up" : "Close PR Item"}</Modal.Title>
        </Modal.Header> */}
        <Modal.Body>{showFormParams.selectedForm}</Modal.Body>
      </Modal>}

        < Popupcard title= "Add GRN">
  <CreateForm
      template={template}
      rowwise={rowWiseFields}
      rowColors={rowColors}
     //   watchFields={["supplierId","companyId","currencyId","conversionRate"]}
      validate={validate}
      onSubmit={onSubmit}
      onCancel={props.onCancel}
    //  defaultValues={}      
      btButtons={<><GrnItem poItems={poItems}
      handleChange={handleChange}
      showFormHandler={showFormHandler}
      // handleEdit={handleEdit}
        
        />
        <Row className="col-12 d-flex justify-content-end">
              <Button type="submit" name="save" variant="primary" className={classes.btnEx}>
                Submit
              </Button>
              <Button variant="danger" name="clear"  type="button" className={classes.btnEx} 
             onClick={props.onCancel}>
                Cancel
              </Button>
            </Row>
       </>}
    ></CreateForm>   
    </Popupcard>
    </>
  );
}




export default AddGrn;


