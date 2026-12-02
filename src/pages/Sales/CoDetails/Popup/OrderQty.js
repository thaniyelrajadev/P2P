import { useDispatch } from 'react-redux';
import CreateForm from '../../../../Components/Forms/CreateForm';
import Popupcard from '../../../../UI/cards/Popupcard';
import classes from '../../Main.module.css';
import { useSelector } from 'react-redux';
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';

const rowWiseFields = 1;
function OrderQty(props) {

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
                title: "Buffer Qty",
                type: "text",
                name: "bufferQty",
                contains: "text",
                inpprops: {
                },
                validationProps: "Buffer Qty is Required"
            },
        ],
    };
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    function onSubmit(values) {
        AlertHandler("This Process is Currently Under Maintainance","success");
        dispatch(modalActions.hideModalHandler())
    } 

    return (
        <div className={classes.container}>
            <Popupcard
                title={`${props?.selectedItem?.productQuality} || ${props?.selectedItem?.quantity}`}

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Save"

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default OrderQty;


