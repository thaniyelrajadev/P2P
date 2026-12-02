import React, { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import AddKycDocuments from './AddKycDocuments';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import Table from '../../../Components/tables/Table';
import KycDocumentTable from "./Table/KycDocumentTable"

const rowWiseFields = 4;
function KycDocument(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState([])

    const loadInitialCustomers = useCallback(async () => {
        const obj = await post(api + "/kycDocument/listAll", { "rand": Math.random() })
        if (obj.length > 0)
            setData(obj)
    }, [get, response]);

    useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount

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

    const ProductSave = async (values) => {
        const obj = await post(api + "/kycDocument/create", values);
        if (response.ok) {
            if (values.id) {
                setData(prev => prev.map(p => p.id == values.id ? obj : p))
                AlertHandler("Kyc Doc is Updated Successfully", "success")
            } else {
                setData([...data, obj])
                AlertHandler("Kyc Doc is Created Successfully", "success")
            }
        } else {
            AlertHandler("Kyc Doc Failed to Save", "danger")
        }
        dispatch(modalActions.hideModalHandler())
    }

    const showFormHandler = (item, action) => async () => {
        console.log(action);
        if (action === "Add") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    modalWidth: '25%',
                    modalLeft: '35%',
                    selectedForm: (
                        <AddKycDocuments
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
                    modalLeft: '35%',
                    selectedForm: (
                        <AddKycDocuments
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
            // {
            //     title: "Customer Type",
            //     type: 'select',
            //     name: 'customerType',
            //     contains: 'select',
            //     options: [{ value: "Dealer", label: "Dealer" }, { value: "Direct Customer", label: "Direct Customer" }, { value: "Customer", label: "Customer" }],
            //     // validationProps: "Customer Type is Required"
            // },
            {
                title: "File Name",
                type: 'text',
                name: 'fileName',
                contains: 'text',
                inpprops: {},
                // validationProps: "File Name is Required"
            }
        ]
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
        const obj = await post(api + "/kycDocument/search", { ...values, "rand": Math.random() });
        if (obj.length > 0) {
            setData(obj)
        }else{
            setData([])
        }
    }

    return (
        <div className={classes.container} >
            <SearchCard
                title="Kyc Doc Search"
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
                <Table cols={KycDocumentTable(showFormHandler)}
                    data={data} striped
                    rows={10} />
            </SimpleCard>
        </div>
    );
}

export default KycDocument;
