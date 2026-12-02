import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import Popupcard from '../../../UI/cards/Popupcard';
import useFetch from 'use-http';

const rowWiseFields = 1;
function AddKycDocuments(props) {

    const template = {
        fields: [
               
                 {
                    title: "File Name",
                    type: 'text',
                    name: 'fileName',
                    contains: 'text',
                    inpprops: {},
                    validationProps: "File Name is Required"
                },
                 {
                    title: "Is Mandatory",
                    type: 'select',
                    name: 'isMandatory',
                    contains: 'select',
                    options: [{value:"Yes",label:"Yes"},{value:"No",label:"No"}],
                }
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
                title={props?.selectedItem?.id ? "Edit Kyc Docs" : "Add Kyc Docs"}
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

export default AddKycDocuments;


