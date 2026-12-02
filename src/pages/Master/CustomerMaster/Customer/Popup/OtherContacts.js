import { useState, useEffect, useCallback } from 'react';
import CreateForm from '../../../../../Components/Forms/CreateForm';
import classes from '../../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../../store/alert-slice';
import api from '../../../../../Api';
import useFetch from "use-http";
import Popupcard from '../../../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../../../UI/cards/PopupSimpleCard';
import Table from '../../../../../Components/tables/Table';
import OtherContactsTable from '../Table/OtherContactsTable';


const rowWiseFields = 4;
function OtherContacts(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [defaultValues, setDefaultValues] = useState({});
    const [data, setData] = useState([]);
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

    useEffect(()=>{
     loadInitialData()
    },[])

    const loadInitialData = useCallback(async()=>{
      const obj = await post(api+`/customerMaster/getAllOtherContactDetailsByCustomerId/${props?.selectedItem?.id}`,{"id":Math.random()});
      if(response.ok && obj.length>0){
        setData(obj)
      }
    },[])

    const showFormHandler = (item, action) => () => {
        if(action === "Edit"){
           setDefaultValues({...item})
        }else if(action === "Delete"){
           handleDelete(item)
        }
     }

     const handleDelete = async(values)=> {
        const obj = await post(api+`/customerMaster/deleteContactDetails`,values);
        if(response.ok){
            setData(prev=>prev.filter(p=> p.id !== values.id));
            AlertHandler("Contact Details Deleted Successfully","success")
        }else{
            AlertHandler("Contact Details Failed to Delete","danger")
        }
     }

    const template = {
        fields: [
            {
                title: "Contact Person",
                type: "text",
                name: "contactPerson",
                contains: "text",
                inpprops: {},
                 validationProps: "Contact Person is required",
            },
            {
                title: "Designation",
                type: "text",
                name: "designation",
                contains: "text",
                validationProps: "Designation is required",
                inpprops: {
                },
            },
            {
                title: "Email Id",
                type: "text",
                name: "email",
                contains: "email",
                inpprops: {},
                validationProps: "Email Id is required",
            },
            {
                title: "Mobile No",
                type: "text",
                name: "mobileNo",
                contains: "text",
                validationProps: "Mobile No is required",
                inpprops: {
                },
            },
 ...(defaultValues?.id ? [
               {
                title: "Status",
                type: "select",
                name: "status",
                contains: "select",
                options:[{value:"Active",label:"Active"},{value:"In-Active",label:"In-Active"}]
            },
           ]:[]),
        ],
    };


    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
        if(!values.id)
           values.status = "Active";
       const obj = await post(api+`/customerMaster/addNewOtherContactDetails`,{...values,customerId:props?.selectedItem?.id});
       if(response.ok){
         if(values.id){
            setData(prev=>prev.map(p=>p.id === obj.id ? obj : p))
            AlertHandler("Contact Details Updated Successfully","success")
         }else{
            setData([...data,obj])
            AlertHandler("Contact Details Saved Successfully","success")
         }
       }else{
            AlertHandler("Contact Details Failed Save","danger")
         }
        setDefaultValues({})
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title={"Other Contact Details"}

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName="Save"

                ></CreateForm>
                <PopupSimpleCard>

                    <Table cols={OtherContactsTable(showFormHandler)}
                        data={data} striped
                        rows={10} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default OtherContacts;


