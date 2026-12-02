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
import DeliveryAddressTable from '../Table/DeliveryAddressTable';


const rowWiseFields = 1;
function AddDeliveryAddress(props) {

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
      const obj = await post(api+`/customerMaster/getAllDeliveryAddressByCustomerId/${props?.selectedItem?.id}`,{"rand":Math.random()});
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
        const obj = await post(api+`/customerMaster/deleteDeliveryAddress`,values);
        if(response.ok){
            setData(prev=>prev.filter(p=> p.id !== values.id));
            AlertHandler("Delivery Address Deleted Successfully","success")
        }else{
            AlertHandler("Delivery Address Failed to Delete","danger")
        }
     }

    const template = {
        fields: [
            {
                title: "Delivery Address",
                type: "textarea",
                name: "deliveryAddress",
                contains: "textarea",
                inpprops: {},
                 validationProps: "Delivery Address is required",
            },
            {
                type:"hidden",
                name:"id",
                contains:"text",
                inpprops:{}
            }
        ],
    };


    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
       const obj = await post(api+`/customerMaster/addNewDeliveryAddress`,{...values,customerId:props?.selectedItem?.id,"rand":Math.random()});
       if(response.ok){
         if(values.id){
            setData(prev=>prev.map(p=>p.id === obj.id ? obj : p))
            AlertHandler("Delivery Address Updated Successfully","success")
         }else{
            setData([...data,obj])
            AlertHandler("Delivery Address Saved Successfully","success")
         }
       }else{
            AlertHandler("Delivery Address Failed Save","danger")
         }
        setDefaultValues({})
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title={`Delivery Address - ${props?.selectedItem?.customerName}`}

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

                    <Table cols={DeliveryAddressTable(showFormHandler)}
                        data={data} striped
                        rows={10} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default AddDeliveryAddress;


