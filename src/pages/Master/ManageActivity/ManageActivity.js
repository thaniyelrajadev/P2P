import React, { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import ManageActivityTable from "./ManageActivityTable"
import { NewTable } from '../../../Components/CommonImports/CommonImports';
import RoleForm from '../../QueryAndSolution/RoleForm';

function ManageActivity(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState([]);

    const loadInitialCustomers = useCallback(async () => {
        
        const userId = localStorage.getItem("userId")
        const roleId = localStorage.getItem("roleId")
        const obj = await post(api + "/activityMaster/getAllProductionActivities", {userId:userId, roleId:roleId, "rand": Math.random() })
        if (obj.length > 0){
            setData(obj.sort((a, b) => a.function?.process?.processName.localeCompare(b.function?.process?.processName)))
        }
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


    const showFormHandler = (item, action) => async () => {
        console.log(action);
        if (action === "add") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...item },
                    selectedForm: (
                        <RoleForm
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...item }}
                        />
                    ),
                    showModal: true,
                })
            );
        }
    };

    return (
        <div className={classes.container} >
            {/* <SearchCard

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
                <NewTable cols={ManageActivityTable(showFormHandler)}
                    data={data} striped
                    title="Manage Activity"
                    rows={25} />
            </SimpleCard>
        </div>
    );
}

export default ManageActivity;
