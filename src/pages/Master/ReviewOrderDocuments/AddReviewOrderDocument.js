import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import Popupcard from '../../../UI/cards/Popupcard';

const rowWiseFields = 1;
function AddReviewOrderDocument(props) {

    const template = {
        fields: [
            {
                title: "Order Type",
                type: 'select',
                name: 'orderType',
                contains: 'select',
                options: [{ value: "", label: "Select" }, { value: "Domestic", label: "Domestic" }, { value: "Export", label: "Export" }],
                validationProps: "Order Type is Required"
            },
            {
                title: "Document Name",
                type: 'text',
                name: 'documentName',
                contains: 'text',
                inpprops: {},
                validationProps: "File Name is Required"
            },
            {
                title: "Sub Type",
                type: 'text',
                name: 'subType',
                contains: 'text',
                inpprops: {},
            },
            {
                title: "Is Mandatory",
                type: 'select',
                name: 'isMandatory',
                contains: 'select',
                options: [{ value: "Yes", label: "Yes" }, { value: "No", label: "No" }],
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
                title={props?.selectedItem?.id ? "Edit Review Order Docs" : "Add Review Order Docs"}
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

export default AddReviewOrderDocument;


