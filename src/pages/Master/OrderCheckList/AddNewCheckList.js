import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import Popupcard from '../../../UI/cards/Popupcard';
import useFetch from 'use-http';

const rowWiseFields = 2;
function AddNewCheckList(props) {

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

    const template = {
        fields: [
            {
                    title: "Order Type",
                    type: 'select',
                    name: 'orderType',
                    contains: 'select',
                    options: [{value:"Domestic",label:"Domestic"},{value:"Export",label:"Export"}],
                    validationProps: "Order Type is Required"
                },
                {
                    title: "Check List Name",
                    type: 'text',
                    name: 'checkList',
                    contains: 'text',
                    inpprops: {},
                    validationProps: "Check List Name is Required"
                },
                {

                title: "Instructions",
                type: "textarea",
                name: "instructionsForReview",
                contains: "textarea",
                inpprops: {
                },
            },
        ],
    };


    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
        props?.ProductSave({ ...values, "rand": Math.random() })
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title={props?.selectedItem?.id ? "Edit Check List" : "Add Check List"}
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props.selectedItem}
                    buttonName={"Save"}
                ></CreateForm>
            </Popupcard>
        </div>
    );
}

export default AddNewCheckList;


