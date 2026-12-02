import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import Popupcard from '../../../UI/cards/Popupcard';


const rowWiseFields = 1;
function AddPaymentTermsForCO(props) {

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
                type: "select",
                name: "orderType",
                contains: "select",
                options:[{value:"",label:"Select"},{value:"Domestic",label:"Domestic"},{value:"Export",label:"Export"}],
                validationProps:"Order Type is Required"
            },
            {
                title: "Payment Terms",
                type: "text",
                name: "paymentTerms",
                contains: "text",
                inpprops: {

                },
                validationProps:"Payment Terms is Required",
            },
            // {
            //     title: "Product Category",
            //     type: "select",
            //     name: "productCategoryId",
            //     contains: "select",
            //     options:props?.productCategory,
            //     validationProps:"Product Category is Required",
            // },
        ],
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;

    }

    async function onSubmit(values) {
       props?.ProductSave({...values,"rand":Math.random()})
    }

    return (
        <div className={classes.container}>
            <Popupcard
                 title={props?.selectedItem?.id ? "Edit Payment Terms" : "Add Payment Terms"}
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

export default AddPaymentTermsForCO;


