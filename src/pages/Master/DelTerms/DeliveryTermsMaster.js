import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import Table from '../../../Components/tables/Table';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api from '../../../Api';
import useFetch, { Provider } from "use-http";
import DeliveryMaster from '../PaymentTerms/DeliveryMaster';
import DelTermsTable from './DelTermsTable';
import { NewTable } from '../../../Components/CommonImports/CommonImports';


const rowWiseFields = 1;
function DeliveryTermsMaster(props) {

    const { get, post, response, del,  loading, error } = useFetch({ data: [] });

    const [data, setData] = useState([]);

    const loadInitialProduct = useCallback(async () => {
        const loadedDelivery =await post(api + "/deliveryTerms/initialTerms",{"random":Math.random()})
        if (loadedDelivery.length > 0) {
            setData(loadedDelivery);
        }else{
            setData([])
        }
    }, [get, response]);

    useEffect(() => { loadInitialProduct() }, [loadInitialProduct]) // componentDidMount

    const ProductSave = async (Product) => {
        const newProduct = await post(api + '/deliveryTerms/create', Product)
        if (response.ok) {
            if (Product.id) {
                setData(data.map((prod) => prod.deliveryTermsId === Product.deliveryTermsId ? newProduct : prod))
                dispatch(modalActions.hideModalHandler())
                AlertHandler("Delivery Terms Updated Successfully", "success")
            } else {
                setData([...data, newProduct])
                dispatch(modalActions.hideModalHandler())
                AlertHandler("Delivery Terms Created Succesfully", "success")
            }
        } else {
            dispatch(modalActions.hideModalHandler())
            AlertHandler("Delivery Terms Failed To Save", "danger")
        }
    }

    const deleteDeliveryTerms = async (Product) => {
        const newProduct = await post(api + '/deliveryTerms/delete', Product)
        console.log("new prod ==>", newProduct)
        if (response.ok) {
            AlertHandler("Delivery Terms Successfully Deleted", "success")
            dispatch(modalActions.hideModalHandler())
            loadInitialProduct();
        } else {
            dispatch(modalActions.hideModalHandler())
            AlertHandler("Delivery Terms Failed To Delete", "danger")
        }
    }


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

    const showFormHandler = (item, action) => () => {
        console.log(action);
        if (action === "Add") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                      modalWidth: '30%',
                    modalLeft: '33%',
                    selectedForm: (
                        <DeliveryMaster
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            savePayment={ProductSave}
                        />
                    ),
                    showModal: true,
                })
            );
        }
        else if (action === "Edit") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '30%',
                    modalLeft: '33%',
                    selectedForm: (
                        <DeliveryMaster
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            savePayment={ProductSave}
                        />
                    ),
                    showModal: true,
                })
            );
        }else if (action === "delete") {

            deleteDeliveryTerms(item)
        }
    };


    const template = {
        fields: [
            {
                title: "Delivery Terms",
                type: "text",
                name: "deliveryTermsName",
                contains: "text",
                inpprops: {},
            },
        ],
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {

    }

    return (
        <div className={classes.container} >
            

            <NewTable
            cols={DelTermsTable(
              showFormHandler)}
            data={data}
            striped
            
            rows={25}
            title="Delivery Terms Master"
            showPlusCircle={true}
            handleAddClick={showFormHandler({},"Add")}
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

export default DeliveryTermsMaster;


