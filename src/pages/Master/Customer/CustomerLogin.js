import React, { useState, useEffect, useCallback } from 'react';
import{CreateForm,
    PopupSimpleCard,
    Popupcard,
    SearchCard, SimpleCard,
    Table, alertActions,
    api,
    classes,
    downloadLink,
    modalActions,
    useDispatch,
    useFetch,
    useSelector} from '../../../Components/CommonImports/CommonImports';
import CustomerLoginTable from './Table/CustomerLoginTable';
import { generateToken } from '../../../Components/GenerateToken';



const rowWiseFields = 3;

function CustomerLogin(props) {
const {roles} = props

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [newroles,setNewRoles]=useState(roles);
    const [customers,setCustomers]=useState([])
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [customerId, setCustomerId] = useState(props?.selectedItem?.id || "");
    const [emailId, setEmailId] = useState(props?.selectedItem?.emailId || "");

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


    const loadInitialCustomers = useCallback(async () => {
        // const { ok } = response // BAD, DO NOT DO THIS
        const initialCusts = await post(api+"/clientUsers/findByCustomer",{"customerId":customerId, random:generateToken()});
        
       console.log("load customer ==>", initialCusts)
     
        if (response.ok) {
            setCustomers(initialCusts);

        }
        
      }, [get, post, response]);
    
      useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) 

    const actions = ["Add","AddBooking","status","payment","document"];
    const showFormHandler = (item, action) => () => {
      console.log(action);
      
    };

   
  const template = {
    fields: [
      {
        title: "User Name",
        type: "text",
        name: "userName",
        contains: "text",
        inpprops: {
          minlength: 4,
          maxlength: 80,
        },
      },
      /* {
        title: "Full Name",
        type: "text",
        name: "personName",
        contains: "text",
        inpprops: {
          minlength: 4,
          maxlength: 80,
        },
      }, */
      {
        title: "Password",
        type: "text",
        name: "password",
        contains: "password",
        inpprops: {
          minlength: 8,
          maxlength: 80,
        },
      },
     /* {
        title: "Department",
        type: "select",
        name: "departmentId",
        contains: "Select",
        options: props.depart,
      }, */
       /* {
        title: 'Machine',
        type: 'select',
        name: 'machineName',
        contains: 'Select',
        options: [
          { value: '', label: 'Select' },
          { value: 'PM 1', label: 'PM 1' },
          { value: 'PM 2', label: 'PM 2' },
          { value: '3', label: 'PM 3' },
          { value: '4', label: 'PM 4' },
          { value: '5', label: 'PM 5' },
        ]
      }, */
      /* {
        title: "Email",
        type: "text",
        name: "email",
        contains: "text",
        inpprops: {
          maxlength: 80,
        },
      },
      {
        title: "Mobile No",
        type: "text",
        name: "phoneNo",
        contains: "text",
        inpprops: {
          minlength: 10,
          maxlength: 80,
        },
      }, */
    /* 
      {
        title: 'Type',
        type: 'select',
        name: 'userType',
        contains: 'Select',
        validationProps: "Please Select Type",
        options: [
          { value: '', label: 'Select' },
          { value: 'Internal', label: 'Internal' },
          { value: 'ClientUser', label: 'Dealer' },
        
        ]
      }, */

     /*  {
        title: "Role",
        type: "select",
        name: "roleId",
        contains: "Select",
        options: newroles,
      }, */
    /* ...(userType === "Dealer" ? [
      {
        title: "Dealer Name",
        type: "select",
        name: "dealerId",
        contains: "Select",
        options: props.direct
      },] :[]),  */
  /*     {
        title: "Unit",
        type: "text",
        name: "machineName",
        contains: "text",
        inpprops: {
         
        },
      }, */
      {
        type: "hidden",
        name: "userId",
        contains: "text",
        inpprops: {
         
        },
      },

      
    ],
  };



  const validateValues = async (userType, param2) => {

 



}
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
      validateValues(watchValues[0]);
   //   setUserType(watchValues[0])
      setPrevWatchValues([...watchValues]);
    }
  }
    async function onSubmit(values) {
     values.userType="ClientUser";
     values.customerId=customerId;
     values.email=emailId;
        customerSave({...values});
    
      }
    

   
      const  customerSave = async (Customer)=>{
        const newCustomer = await post(api+'/clientUsers/create', Customer)
        console.log("customers",newCustomer)
         if (response.ok) {
          if(Customer.userId){
            setCustomers(customers.map((cust) => cust.userId === Customer.userId ? Customer : cust))
        dispatch(modalActions.hideModalHandler())
            AlertHandler("User Updated Successfully","success")
          }else{
            setCustomers([...customers, newCustomer])
            console.log("newCustomer",newCustomer)
            dispatch(modalActions.hideModalHandler())
            AlertHandler("User Created Succesfully","success")
          }
        }else{
          dispatch(modalActions.hideModalHandler())
          AlertHandler("USer Details Failed To Save","danger")
        }
      }
    return (
        <div className={classes.container}>
            <Popupcard
                title="Add Login" 

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   /*  watchFields={["userType"]} */
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props.selectedItem}
                    buttonName="Save"

                ></CreateForm>


<PopupSimpleCard md={12}>
   
   <Table cols={CustomerLoginTable(showFormHandler, actions)}
             data={customers} striped
             rows={10} /> 
         </PopupSimpleCard>


            </Popupcard>

        </div>
    );
}

export default CustomerLogin;


