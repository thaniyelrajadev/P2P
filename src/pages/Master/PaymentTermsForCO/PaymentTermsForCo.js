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
import AddPaymentTermsForCO from "./AddPaymentTermsForCO"
import PaymentTermsTableForCO from "./PaymentTermsTableForCO"

const rowWiseFields = 4;
function PaymentTermsForCo(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });

    const [data, setData] = useState([]);
    // const [productCategory,setProductCategory]=useState([{value:"",label:"Select"}])

    const loadInitialProduct = useCallback(async () => {
        const initialProduct = await post(api + "/paymentTermsForCO/loadInitialData", { "rand": Math.random() });
        if (initialProduct.length > 0) {
            setData(initialProduct);
        }
        // const initialProductGroup = await post(api + "/productGroup/getAllProductGroupsDTO", { "rand": Math.random() });
        // if (initialProductGroup.length > 0) {
        //     setProductCategory([{value:"",label:"Select"},...initialProductGroup]);
        // }
    }, [get, response]);

    useEffect(() => { loadInitialProduct() }, [loadInitialProduct]) // componentDidMount

    const ProductSave = async (Product) => {
        if (Product.id){
           const isDuplicate = data.some(prev=>prev?.paymentTerms?.trim()?.toLowerCase() === Product?.paymentTerms?.trim()?.toLowerCase() && prev?.orderType == Product?.orderType && prev?.id != Product.id)
           if(isDuplicate){
            AlertHandler("This Payment Term and Order Type already exist","danger")
             return;
           }
        }else{
           const isDuplicate = data.some(prev=>prev?.paymentTerms?.trim()?.toLowerCase() === Product?.paymentTerms?.trim()?.toLowerCase() && prev?.orderType == Product?.orderType);
           if(isDuplicate){
            AlertHandler("This Payment Term and Order Type already exist","danger")
             return;
           }
        }
        const newProduct = await post(api + '/paymentTermsForCO/create', Product)
        if (response.ok) {
            if (Product.id) {
                setData(data.map((prod) => prod.id == Product.id ? newProduct : prod))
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
                    modalWidth: '25%',
                    modalLeft: '37%',
                    selectedForm: (
                        <AddPaymentTermsForCO
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            ProductSave={ProductSave}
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
                    modalWidth: '25%',
                    modalLeft: '37%',
                    selectedForm: (
                        <AddPaymentTermsForCO
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            ProductSave={ProductSave}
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
                title: "Order Type",
                type: "select",
                name: "orderType",
                contains: "select",
                options:[{value:"",label:"Select"},{value:"Domestic",label:"Domestic"},{value:"Export",label:"Export"},],
            },
            {
                title: "Payment Terms",
                type: "text",
                name: "paymentTerms",
                contains: "text",
                inpprops: {},
            },
        ],
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
      const orderapi = "/paymentTermsForCO/search";
        const returnObject = await post(api + orderapi, { ...values, "random": Math.random() });
        if (returnObject.length > 0) {
            setData(returnObject)
        } else {
            setData([])
        }
    }

    return (
        <div className={classes.container} >
            <SearchCard
                title="Payment Terms For CO"
                buttonName="Add"
                onHeaderClick={showFormHandler({}, "Add")}
                bottonShow={showModal}
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Search" /> </SearchCard>
            <SimpleCard md={12}>
                <Table cols={PaymentTermsTableForCO(showFormHandler)}
                    data={data} striped
                    rows={10} />
            </SimpleCard>
        </div>
    );
}

export default PaymentTermsForCo;


