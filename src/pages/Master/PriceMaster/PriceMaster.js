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
import PriceMasterTable from './PriceMasterTable';
import AddNewPrice from './AddNewPrice';
import { NewTable } from '../../../Components/CommonImports/CommonImports';

function PriceMaster(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [productCategory, setProductCategory] = useState([{ value: "", label: "Select" }])
    const [data, setData] = useState([
        {
            requestName: "Testing 1",
            productGroupMaster: { groupName: "Duplex" },
            revisedOn: "2025-08-29",
            validFrom: "2025-09-27",
            validTo: "2025-10-27",
        },
        {
            requestName: "Testing 12",
            productGroupMaster: { groupName: "Kraft" },
            revisedOn: "2025-08-29",
            validFrom: "2025-09-27",
            validTo: "2025-10-27",
        },
        {
            requestName: "Testing 41",
            productGroupMaster: { groupName: "News Print" },
            revisedOn: "2025-08-29",
            validFrom: "2025-09-27",
            validTo: "2025-10-27",
        },
    ]);
    const activityId = useSelector((state) => state.sideBar.activityId);
    const filtersData = useSelector((state) => state.filter.filters)?.find(p => p.activityId === activityId);
    const [anchorEl, setAnchorEl] = useState(null);

    const searchFields = [
        { label: "Product Category", name: "productCategoryId", type: "select", options: productCategory, required: true },
        {
            name: "activityId",
            type: "hidden",
        }
    ];
    const [filters, setFilters] = useState(filtersData ? {
        productCategoryId: filtersData?.productCategoryId || '',
        activityId: filtersData?.activityId || ''
    } : {
        productCategoryId: '',
        activityId: ''
    });

    const handleFilterClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleApplyFilter = async () => {

        handleClose();
    };

    const loadInitialProduct = useCallback(async () => {
        const initialProductGroup = await post(api + "/productGroup/getAllProductGroupsDTO", { "rand": Math.random() });
        if (initialProductGroup.length > 0) {
            setProductCategory([{ value: "", label: "Select" }, ...initialProductGroup]);
        }
    }, [get, response]);

    useEffect(() => { loadInitialProduct() }, [loadInitialProduct]) // componentDidMount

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
                    modalWidth: '60%',
                    modalLeft: '20%',
                    selectedForm: (
                        <AddNewPrice
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            productCategory={productCategory}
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
                    modalWidth: '60%',
                    modalLeft: '20%',
                    selectedForm: (
                        <AddNewPrice
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                            productCategory={productCategory}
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
                title: "Product Category",
                type: "select",
                name: "productCategoryId",
                contains: "select",
                options: productCategory,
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
            {/* <SearchCard
                title="Price Master"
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
                    buttonName="Search" /> </SearchCard> */}
            <SimpleCard md={12}>
                <NewTable cols={PriceMasterTable(showFormHandler)}
                    title="Price Master"
                    data={data} striped
                    showPlusCircle={true}
                    handleAddClick={showFormHandler({}, "Add")}
                    searchFields={searchFields}
                    handleFilterClick={handleFilterClick}
                    anchorEl={anchorEl}
                    handleClose={handleClose}
                    filters={filters}
                    handleFilterChange={handleFilterChange}
                    setFilters={setFilters}
                    handleApplyFilter={handleApplyFilter}
                    filterColor={filters?.productCategoryId ? "red" : "green"}
                    rows={10} />
            </SimpleCard>
        </div>
    );
}

export default PriceMaster;


