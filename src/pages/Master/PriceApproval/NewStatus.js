import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import Table from '../../../Components/tables/Table';
import StatusTable from './Table/StatusTable';


const rowWiseFields = 3;


function NewStatus(props) {


    const { selectedItem } = props;
    const [data, setData] = useState([]);
    const [selectedDate, setSelectedDate] = useState("");
    const [defaultValues, setDefaultValues] = useState({});
    const [prevWatchValues, setPrevWatchValues] = useState([]);
    const { get, post, response, loading, error } = useFetch({ data: [] });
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


    const actions = ["Status"];
    const showFormHandler = (item, action) => () => {
        console.log(action);


    };

    const loadInitialDiscount = useCallback(async () => {
        // const { ok } = response // BAD, DO NOT DO THIS
     //   const initialDiscounts = await post(api + `/approval/getLastUpdateDate`, { "regionName": region, "unitName": unit });
     const initialDiscounts = await post(api + `/approval/getLastUpdateDatebyUnit`, { "machine": selectedItem.unitname});
   /*   const initialData = await post(api + `/approval/approvalsListByUnit`, { "unitName": selectedItem.unitname,"random": Math.random() }); */

        if (response.ok) {
            setDefaultValues({ "priceRevisedDate": initialDiscounts })
           /*  setData(initialData) */
            }
            

    }, [get, response]);

    useEffect(() => { loadInitialDiscount() }, [loadInitialDiscount]) // componentDidMount



    const template = {
        fields: [
            {
                title: "Prices Revised As On",
                type: "disabled",
                name: "priceRevisedDate",
                contains: "date",
                inpprops: {
                    format: "dd/mm/yy",
                },
            },
            {
                title: "Remarks",
                type: "textarea",
                name: "remarks",
                contains: "textarea",
                validationProps: "Remarks is required",
                inpprops: {
                    md: 8
                },
            },

        ],
    };




    const loadDate = async (revisedDate) => {
        console.log("priceDate",revisedDate)
        if (revisedDate) {

            const initialData = await post(api + `/approval/approvalsListByUnit`, {  "unitName": selectedItem.unitname, "priceRevisedDate":  "2024-04-15","random": Math.random() });
            console.log("initialData",initialData)
            if (response.ok) {
                setData(initialData)
            }
        }
    }


    
    const statusSave = async (Approval) => {
        console.log(Approval, "RegionNamereceived");
        const newApproval = await post(api + '/approval/create', Approval)
        if (response.ok) {
            if (Approval.approvalId) {
                setData(data.map((app) => app.approvalId === Approval.approvalId ? Approval : app))
                dispatch(modalActions.hideModalHandler())
                AlertHandler("Approval Updated Successfully", "success")
            } else {
                console.log("newApproval",newApproval)
                setData([...data, newApproval])
                dispatch(modalActions.hideModalHandler())
                AlertHandler("Approval Created Succesfully", "success")
            }
        } else {
            dispatch(modalActions.hideModalHandler())
            AlertHandler("Discount Details Failed To Save", "danger")
        }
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
            loadDate(watchValues[0]);
            setPrevWatchValues([...watchValues]);
        }
    }

    function onSubmit(values) {
        // Include RegionName and unitName in the status data
        const statusData = {
            ...values,
            unitName: selectedItem.unitname,
         // RegionWise approval Not Required, One Approval For Each Unit	which are both price and terms	
         regionName:"0"
        };
        console.log("statusdata",statusData)

        statusSave(statusData);


    }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Status"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    defaultValues={defaultValues}
                    watchFields={["priceRevisedDate"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Verified"

                ></CreateForm>
                <PopupSimpleCard md={12}>

                    <Table cols={StatusTable(showFormHandler, actions)}
                        data={data} striped
                    />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default NewStatus;


