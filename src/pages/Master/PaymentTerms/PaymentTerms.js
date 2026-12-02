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
import CreateForm from '../../../Components/Forms/CreateForm';
import PaymentTermsTable from './Table/PaymentTermsTable';
import PaymentTermsMaster from './PaymentTermsMaster';
import { NewTable } from '../../../Components/CommonImports/CommonImports';

const rowWiseFields = 4;
function PaymentTerms(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });

    const [data, setData] = useState([]);

    const loadInitialProduct = useCallback(async () => {
        const initialProduct = await post(api + "/patmentTerms/initialTerms", { "rand": Math.random() });
        if (initialProduct.length > 0) {
            setData(initialProduct);
        }
    }, [get, response]);

    useEffect(() => { loadInitialProduct() }, [loadInitialProduct]) // componentDidMount

    const ProductSave = async (Product) => {
        const newProduct = await post(api + '/patmentTerms/create', Product)
        if (response.ok) {
            if (Product.id) {
                setData(data.map((prod) => prod.paymentTermsId === Product.paymentTermsId ? newProduct : prod))
                dispatch(modalActions.hideModalHandler())
                AlertHandler("Payment Terms Updated Successfully", "success")
            } else {
                setData([...data, newProduct])
                dispatch(modalActions.hideModalHandler())
                AlertHandler("Payment Terms Created Succesfully", "success")
            }
        } else {
            dispatch(modalActions.hideModalHandler())
            AlertHandler("Payment Terms Failed To Save", "danger")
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
                        <PaymentTermsMaster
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
                        <PaymentTermsMaster
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            savePayment={ProductSave}
                        />
                    ),
                    showModal: true,
                })
            );
        }
    };


    const template = {
        fields: [
            {
                title: "Payment Terms",
                type: "text",
                name: "paymentTermsName",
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
            cols={PaymentTermsTable(
              showFormHandler)}
            data={data}
            striped
            
            rows={25}
            title="Payment Terms Master"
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

export default PaymentTerms;


