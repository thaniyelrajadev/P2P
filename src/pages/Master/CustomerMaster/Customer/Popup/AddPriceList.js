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
import PriceListTable from "../Table/PriceListTable"


const rowWiseFields = 2;
function AddPriceList(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [defaultValues, setDefaultValues] = useState(props?.selectedItem || {});
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const [selectedUser, setSelectedUser] = useState(false);
    const [data, setData] = useState([]);
    const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }])
    const [region, setRegion] = useState([{ value: "", label: "Select" }]);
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
        const obj = await post(api + `/customerMaster/getAllPriceListByCustomerId/${props?.selectedItem?.id}`, { "id": Math.random() });
        if (obj.length > 0) {
            setData(obj)
        }

        const productGroup = await post(api + `/productGroup/getAllProductGroupsDTO`, { "rand": Math.random() });
        if (productGroup.length > 0) {
            setProductCategory([{ value: "", label: "Select" }, ...productGroup])
        }

        const initialRegion = await get(api + `/regionMaster/loadOptions?random=${Math.random()}`);

        if (initialRegion.length > 0) {
            setRegion([...region, ...initialRegion])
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
        const obj = await post(api + `/customerMaster/deletePriceListDetail`, values);
        if (response.ok) {
            setData(prev => prev.filter(p => p.id !== values.id));
            AlertHandler("Price List Detail Deleted Successfully", "success")
        } else {
            AlertHandler("Price List Detail Failed to Delete", "danger")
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
            ...(defaultValues?.priceType === "UserWise" ? [{
                title: "Region Price List Name",
                type: "searchSingleSelect",
                name: "regionName",
                contains: "searchSingleSelect",
                options: region,
                validationProps: "Price List is Required"
            }] : []),
        ],
    };


    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
        if (data.length > 0 && data.some(p => p.productCategoryId == values.productCategoryId && p.regionName == values.regionName)) {
            AlertHandler("This Product Category And Region Price List Already Exist", "danger");
            setDefaultValues({ ...defaultValues, ...values });
            return;
        }
        const body = {
            ...values,
            regionName: defaultValues?.userType === "UserWise" ? values.regionName : defaultValues?.region,
            customerId: props?.selectedItem?.id,
            rand:Math.random()
        }
        const obj = await post(api + `/customerMaster/MapPriceListWithCustomer`,body);
        if (response.ok) {
            setData([...data,obj])
            AlertHandler("Price List Added Successfully", "success")
        }
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title={`${props?.selectedItem?.customerName} - Price List `}

            >
                {props?.showForm && <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName="Save"

                ></CreateForm>}
                <PopupSimpleCard>

                    <Table cols={PriceListTable(showFormHandler,props?.showForm)}
                        data={data} striped
                        rows={10} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default AddPriceList;


