import React, { useState, useEffect, useCallback } from 'react';
import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../../Master/Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import useFetch, { Provider } from "use-http";
import PopupSimpleCard from '../../../../UI/cards/PopupSimpleCard';
import Table from '../../../../Components/tables/Table';
import FileUploadTable from "./FileUploadTable"
import api from '../../../../Api';
import { saveAs } from 'file-saver';
import UploadFiles from '../DragAndDropFiles/ImageUploader';
import Spinner from "../../../../Components/loader/Spinner";

const rowWiseFields = 2;
function FileUpload(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState([]);
    const [waiting,setWaiting]=useState(false);

    useEffect(() => {
        loadInitialData()
    }, [])

    const loadInitialData = useCallback(async () => {
        const obj = await post(api + `/documents/getDocs`, { longId: props?.entryId, catName: props?.entryType, random: Math.random() })
        if (response.ok) {
            setData(obj)
        }
    }, [])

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

    const handleDownload = async (values) => {
        const obj = await post(api + `/documents/downloadFileForBookOrder/${values.generatedFileName}/${values.entryType}`, { "random": Math.random })
        if (response.ok) {
            const blob = await response.blob()
            const fileName = values.fileName
            saveAs(blob, fileName)
        } else
            AlertHandler("Failed to Download", "danger")
    }

    const handleDelete = async (values) => {
        const obj = await post(api + `/documents/deleteDocs`, values)
        if (response.ok) {
            AlertHandler("File Deleted Successfully", "success")
            setData(prev => prev.filter(p => p.docId !== values.docId))
        } else
            AlertHandler("Failed To Delete", "danger")
    }

    const showFormHandler = (item, action) => () => {
        if (action === "view") {
            handleDownload(item)
        } else if (action === "delete") {
            handleDelete(item)
        }
    }

    const template = {
        fields: [
            {
                title: "Upload Document",
                type: "Document",
                name: "file",
                contains: "Document",
                inpprops: {
                    md: 4,
                },
                validationProps: "Document is Required"
            },
            {
                title: "Remarks",
                type: "textarea",
                name: "remarks",
                contains: "textarea",
                validationProps: "Remarks is required",
                inpprops: {
                },
            },
        ],
    };


    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    //    <CreateForm
    //         template={template}
    //         rowwise={rowWiseFields}
    //         validate={validate}
    //         onSubmit={onSubmit}
    //         onCancel={props.onCancel}
    //         buttonName="Save"
    //     ></CreateForm>

    async function onSubmit(values) {
        setWaiting(true)
        const formData = new FormData();
        formData.append("file", values.file[0])
        formData.append("remarks", values.remarks);
        formData.append("entryId", props?.entryId)
        formData.append("entryType", props?.entryType)
        const obj = await post(api + `/documents/uploadFileForBookOrder`, formData)
        if (response.ok) {
             setWaiting(false)
            AlertHandler("File Uploaded Successfully", "success")
            setData([...data, obj?.retValues?.poQuotes]);
        } else{
            setWaiting(false);
            AlertHandler("Failed to Upload", "danger")
        }
            
    }

    return (
        <div className={classes.container}>
            {waiting && <Spinner/>}
            {!props?.disabled &&
                <UploadFiles onSubmit={onSubmit} />
            }
            <PopupSimpleCard>
                <Table cols={FileUploadTable(showFormHandler, props?.disabled)}
                    data={data} striped
                    rows={10} />
            </PopupSimpleCard>
        </div>
    );
}

export default FileUpload;


