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
import SalesExecutiveTable from "../Table/SalesExecutiveTable"


const rowWiseFields = 2;
function AddSalesExecutive(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [defaultValues, setDefaultValues] = useState({});
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [selectedUser, setSelectedUser] = useState(false);
    const [data, setData] = useState([]);
    const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }])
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

    useEffect(() => {
        loadInitialData()
    }, [])

    const loadInitialData = useCallback(async () => {
        const obj = await post(api + `/customerMaster/getAllSalesExecutiveUserByCustomerId/${props?.selectedItem?.id}`, { "id": Math.random() });
        if (obj.length > 0) {
            setData(obj)
        }

        const productGroup = await post(api + `/productGroup/getAllProductGroupsDTO`, { "rand": Math.random() });
        if (productGroup.length > 0) {
            setProductCategory([{ value: "", label: "Select" }, ...productGroup])
        }
    }, [])

    const showFormHandler = (item, action) => () => {
        if (action === "Edit") {
            setDefaultValues({ ...item })
        } else if (action === "Delete") {
            handleDelete(item)
        }
    }

    const handleDelete = async (values) => {
        const obj = await post(api + `/customerMaster/deleteSalesExecutiveDetail`, values);
        if (response.ok) {
            setData(prev => prev.filter(p => p.id !== values.id));
            AlertHandler("Sales Executive Detail Deleted Successfully", "success")
        } else {
            AlertHandler("Sales Executive Detail Failed to Delete", "danger")
        }
    }

    const template = {
        fields: [
            {
                title: 'Product Category',
                type: 'select',
                name: 'productCategoryId',
                contains: 'Select',
                options: productCategory,
                validationProps: "Product Category is Required"
            },
            {
                title: "Sales Executive",
                type: "mulitioptions",
                name: "userIds",
                contains: "mulitioptions",
                options: props?.userNames,
                inpprops: {
                    isAvailable: selectedUser,
                    errorMsg: "This User Already Available For This Product Category"
                },
                validationProps: "Sales Executive is Required"
            },
        ],
    };


    // const validateValues = async (userIds,productCategory) => {
    //     const isInvalidSelection = data.some((item) =>
    //       userIds.includes(item.userId)
    //     );
    //     setSelectedUser(isInvalidSelection ? true : false);
    //   };

    const validateValues = async (userIds, productCategoryId) => {
        if (userIds?.length > 0) { 
        const isInvalidSelection = data.some(
            (item) =>
                userIds.includes(item.userId) &&
                item.productCategoryId == productCategoryId
        );
        setSelectedUser(isInvalidSelection);
    }
};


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
        validateValues(watchValues[0], watchValues[1]);
        setPrevWatchValues([...watchValues]);
    }
}

async function onSubmit(values) {
    const obj = await post(api + `/customerMaster/addNewSalesExecutiveDetails`, { ...values, customerId: props?.selectedItem?.id });
    if (response.ok) {
        setData([...data, ...obj])
        AlertHandler("Sales Executive Cust Updated Successfully", "success")
    }
    setDefaultValues({})
}

return (
    <div className={classes.container}>
        <Popupcard
            title={`${props?.selectedItem?.customerName} - Sales Executive `}

        >
            {props?.showForm && <CreateForm
                template={template}
                rowwise={rowWiseFields}
                watchFields={["userIds", "productCategoryId"]}
                validate={validate}
                onSubmit={onSubmit}
                onCancel={props.onCancel}
                defaultValues={defaultValues}
                buttonName="Save"

            ></CreateForm>}
            <PopupSimpleCard>

                <Table cols={SalesExecutiveTable(showFormHandler,props?.showForm)}
                    data={data} striped
                    rows={10} />
            </PopupSimpleCard>
        </Popupcard>

    </div>
);
}

export default AddSalesExecutive;


