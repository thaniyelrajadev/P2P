import React, { useState, useEffect, useCallback } from 'react';
import CreateForm from '../../../../../Components/Forms/CreateForm';
import classes from '../../../../Master/Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../../store/alert-slice';
import useFetch, { Provider } from "use-http";
import PopupSimpleCard from '../../../../../UI/cards/PopupSimpleCard';
import Table from '../../../../../Components/tables/Table';
import FileUploadTable from "../Table/FileUploadTable"
import api from '../../../../../Api';
import { saveAs } from 'file-saver';
import Popupcard from '../../../../../UI/cards/Popupcard';
import { Button } from 'react-bootstrap';


const rowWiseFields = 2;
const role = localStorage.getItem("roleId")
function FileUpload(props) {

    const { get, post, response, loading, error, del } = useFetch({ data: [] });
    const [data, setData] = useState([]);
    const [defaultValue, setDefaultValue] = useState(props?.selectedItem)
    useEffect(() => {
        loadInitialData()
    }, [])

    const loadInitialData = useCallback(async () => {
        const obj = await post(api + `/kycDocument/getKycDocs/${props?.entryType}/${props?.entryId}`, { "rand": Math.random() })
        if (response.ok) {
            setData(obj)
        }
        //       const obj = await post(api + `/customerMaster/getKycDocumentsByCustomerType/${props?.selectedItem?.customerType}`, { "rand": Math.random() });
        // if (obj.length > 0)
        //   setData(obj)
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
        const obj = await post(api + `/kycDocument/download/${values.uploadedDocumentId}`, { ...values, "random": Math.random() })
        if (response.ok) {
            const blob = await response.blob()
            const fileName = values.fileName
            saveAs(blob, fileName)
        } else
            AlertHandler("Failed to Download", "danger")
    }

    const handleDelete = async (values) => {
        const obj = await del(api + `/kycDocument/delete/${values.uploadedDocumentId}`, { "random": Math.random() })
        if (response.ok) {
            AlertHandler("File Deleted Successfully", "success")
            setData(prev => prev.map(p => p.kycDocId === values.kycDocId ? { ...values, generatedFileName: "", uploadedDocumentId: "", filePath: "" } : p))
        } else
            AlertHandler("Failed To Delete", "danger")
    }

    const showFormHandler = (item, action) => () => {
        if (action === "view") {
            handleDownload(item)
        } else if (action === "delete") {
            if (item.isMandatory === "Yes") {
                AlertHandler("You Cannot Delete a Mandatory File", "danger")
            } else {
                const filteredData = data.filter(p => p.filePath);
                if (filteredData.length > 1)
                    handleDelete(item)
                else
                    AlertHandler("At least one file should be there", "danger")
            }
        } else if (action === "upload") {

        }
    }

    // const template = {
    //     fields: [
    //         {
    //             title: "Upload Document",
    //             type: "Document",
    //             name: "file",
    //             contains: "Document",
    //             inpprops: {
    //                 md: 4,
    //             },
    //         },
    //         {
    //             title: "Remarks",
    //             type: "textarea",
    //             name: "remarks",
    //             contains: "textarea",
    //             validationProps: "Remarks is required",
    //             inpprops: {
    //             },
    //         },
    //     ],
    // };


    // function validate(watchValues, errorMethods) {
    //     let { errors, setError, clearErrors } = errorMethods;
    // }

    const handleApprove = async () => {
        const obj = await post(api + `/customerMaster/approveKyc`, props?.selectedItem);
        if (response.ok) {
            props?.setData(prev => prev.filter(p => p.id !== obj.id));
            setDefaultValue({ ...obj })
            AlertHandler("KYC Completed", "success")
        } else {
            AlertHandler("KYC Failed Verification", "danger")
        }
    }

    // async function onSubmit(values) {
    //     const formData = new FormData();
    //     formData.append("file", values.file[0])
    //     formData.append("remarks", values.remarks);
    //     formData.append("entryId", props?.entryId)
    //     formData.append("entryType", props?.entryType)
    //     const obj = await post(api + `/documents/uploadFileForBookOrder?random=${Math.random()}`, formData)
    //     if (response.ok && obj) {
    //         AlertHandler("File Uploaded Successfully", "success")
    //         setData([...data, obj?.retValues?.poQuotes])
    //     } else
    //         AlertHandler("Failed to Upload", "danger")
    // }

    const handleFileSelect = async (event, rowData) => {
        const file = event.target.files[0];
        if (file) {
            const formData = new FormData();
            formData.append("file", file)
            formData.append("kycDocId", rowData.kycDocId);
            formData.append("customerId", props?.entryId)
            formData.append("customerType", props?.entryType);
            const obj = await post(api + `/kycDocument/upload?random=${Math.random()}`, formData)
            if (response.ok && obj) {
                setData(p => p.map(prev => prev?.kycDocId === obj?.kycDocId ? { ...obj, fileName: rowData?.fileName } : prev))
                AlertHandler("File Uploaded Successfully", "success")
                // setData([...data, obj?.retValues?.poQuotes])
            } else
                AlertHandler("Failed to Upload", "danger")
        }
    };

    return (
        <div className={classes.container}>
            <Popupcard title={props?.title || "File Upload"}>
                <PopupSimpleCard>
                    <Table cols={FileUploadTable(showFormHandler, (props?.showApproval), handleFileSelect)}
                        data={data} striped
                        rows={10} />
                    {
                        (
                            // [1, 5, 7, 10, 22, 27].includes(Number(role)) &&
                            defaultValue?.kycStatus !== "Completed") &&
                            props?.showApproval ?
                            (<div style={{ display: "flex", justifyContent: "flex-end", marginTop: "10px" }}>
                                <Button onClick={() => handleApprove(props?.selectedItem)} disabled={data.length === 0}>KYC Complete</Button>
                            </div>) : (
                                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "10px" }}>
                                    {defaultValue?.kycStatus === "Completed" ?
                                        <div style={{ paddingTop: "7px", fontFamily: "sans-serif", lineHeight: "1.8", fontWeight: "bold" }}>
                                            Approved By&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {defaultValue?.kycApprovedBy || ""}
                                            <br />
                                            Approved Date&nbsp;&nbsp;:{" "}
                                            {defaultValue?.kycApprovedDate
                                                ? new Date(defaultValue.kycApprovedDate).toLocaleDateString("en-GB")
                                                : ""}
                                        </div> : (data.length > 0 && data.filter(p => p.isMandatory === "Yes").some(file => !file.generatedFileName)) ? <span style={{ backgroundColor: "lightcoral", padding: "7px", color: "white", fontWeight: "bold", borderRadius: "5px" }}>Pending</span> : <span style={{ backgroundColor: "Yellow", padding: "7px", color: "black", fontWeight: "bold", borderRadius: "5px" }}>InProgress</span>}
                                </div>
                            )
                    }
                </PopupSimpleCard>
            </Popupcard>
        </div>
    );
}

export default FileUpload;


// import React, { useState, useEffect, useCallback } from 'react';
// import CreateForm from '../../../../../Components/Forms/CreateForm';
// import classes from '../../../../Master/Master.module.css';
// import { useSelector, useDispatch } from "react-redux";
// import { alertActions } from '../../../../../store/alert-slice';
// import useFetch, { Provider } from "use-http";
// import PopupSimpleCard from '../../../../../UI/cards/PopupSimpleCard';
// import Table from '../../../../../Components/tables/Table';
// import FileUploadTable from "../Table/FileUploadTable"
// import api from '../../../../../Api';
// import { saveAs } from 'file-saver';
// import Popupcard from '../../../../../UI/cards/Popupcard';
// import { Button } from 'react-bootstrap';


// const rowWiseFields = 2;
// const role = localStorage.getItem("roleId")
// function FileUpload(props) {

//     const { get, post, response, loading, error } = useFetch({ data: [] });
//     const [data, setData] = useState([]);
//     const [defaultValue, setDefaultValue] = useState(props?.selectedItem)
//     useEffect(() => {
//         loadInitialData()
//     }, [])

//     const loadInitialData = useCallback(async () => {
//         const obj = await post(api + `/documents/getDocs`, { longId: props?.entryId, catName: props?.entryType,"rand":Math.random() })
//         if (response.ok) {
//             setData(obj)
//         }
//     }, [])

//     const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
//         state.alertProps.showAlert,
//         state.alertProps.alertMessage,
//         state.alertProps.alertVariant,
//     ]);

//     const [showModal, selectedForm, selectedData, modalWidth, modalLeft] = useSelector((state) => [
//         state.modalProps.showModal,
//         state.modalProps.selectedForm,
//         state.modalProps.selectedData,
//         state.modalProps.modalWidth,
//         state.modalProps.modalLeft,
//     ]);

//     const dispatch = useDispatch();
//     const AlertHandler = (alertContent, alertType) => {
//         dispatch(
//             alertActions.showAlertHandler({
//                 showAlert: !showAlert,
//                 alertMessage: alertContent,
//                 alertVariant: alertType,
//             })
//         );
//     };

//     const handleDownload = async (values) => {
//         const obj = await post(api + `/documents/downloadFileForBookOrder/${values.generatedFileName}/${values.entryType}`, { "random": Math.random })
//         if (response.ok) {
//             const blob = await response.blob()
//             const fileName = values.fileName
//             saveAs(blob, fileName)
//         } else
//             AlertHandler("Failed to Download", "danger")
//     }

//     const handleDelete = async (values) => {
//         const obj = await post(api + `/documents/deleteDocs`, values)
//         if (response.ok) {
//             AlertHandler("File Deleted Successfully", "success")
//             setData(prev => prev.filter(p => p.docId !== values.docId))
//         } else
//             AlertHandler("Failed To Delete", "danger")
//     }

//     const showFormHandler = (item, action) => () => {
//         if (action === "view") {
//             handleDownload(item)
//         } else if (action === "delete") {
//             if (data.length > 1)
//                 handleDelete(item)
//             else
//                 AlertHandler("At least one file should be there", "danger")
//         }
//     }

//     const template = {
//         fields: [
//             {
//                 title: "Upload Document",
//                 type: "Document",
//                 name: "file",
//                 contains: "Document",
//                 inpprops: {
//                     md: 4,
//                 },
//             },
//             {
//                 title: "Remarks",
//                 type: "textarea",
//                 name: "remarks",
//                 contains: "textarea",
//                 validationProps: "Remarks is required",
//                 inpprops: {
//                 },
//             },
//         ],
//     };


//     function validate(watchValues, errorMethods) {
//         let { errors, setError, clearErrors } = errorMethods;
//     }

//     const handleApprove = async () => {
//         const obj = await post(api + `/customerMaster/approveKyc`, props?.selectedItem);
//         if (response.ok) {
//             props?.setData(prev => prev.filter(p => p.id !== obj.id));
//             setDefaultValue({ ...obj })
//             AlertHandler("KYC Completed", "success")
//         } else {
//             AlertHandler("KYC Failed Verification", "danger")
//         }
//     }

//     async function onSubmit(values) {
//         const formData = new FormData();
//         formData.append("file", values.file[0])
//         formData.append("remarks", values.remarks);
//         formData.append("entryId", props?.entryId)
//         formData.append("entryType", props?.entryType)
//         const obj = await post(api + `/documents/uploadFileForBookOrder?random=${Math.random()}`, formData)
//         if (response.ok && obj) {
//             AlertHandler("File Uploaded Successfully", "success")
//             setData([...data, obj?.retValues?.poQuotes])
//         } else
//             AlertHandler("Failed to Upload", "danger")
//     }

//     return (
//         <div className={classes.container}>
//             <Popupcard title={props?.title || "File Upload"}>
//                 {([5, 7, 10, 22].includes(Number(role)) || props?.showApproval) ? (<></>):(<CreateForm
//                     template={template}
//                     rowwise={rowWiseFields}
//                     validate={validate}
//                     onSubmit={onSubmit}
//                     onCancel={props.onCancel}
//                     buttonName={"Save"}
//                 ></CreateForm>)}
//                 <PopupSimpleCard>
//                     <Table cols={FileUploadTable(showFormHandler, ([5, 7, 10, 22].includes(Number(role)) || props?.showApproval))}
//                         data={data} striped
//                         rows={10} />
//                     {
//                         ([1, 5, 7, 10, 22, 27].includes(Number(role)) && defaultValue?.kycStatus !== "Completed") && 
//                         props?.showApproval ?
//                             (<div style={{ display: "flex", justifyContent: "flex-end", marginTop: "10px" }}>
//                                 <Button onClick={() => handleApprove(props?.selectedItem)} disabled={data.length === 0}>KYC Complete</Button>
//                             </div>) : (
//                                 <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "10px" }}>
//                                     {defaultValue?.kycStatus === "Completed" ?
//                                      <div style={{ paddingTop: "7px", fontFamily: "sans-serif", lineHeight: "1.8",fontWeight:"bold" }}>
//                                         Approved By&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {defaultValue?.kycApprovedBy || ""}
//                                         <br />
//                                         Approved Date&nbsp;&nbsp;:{" "}
//                                         {defaultValue?.kycApprovedDate
//                                             ? new Date(defaultValue.kycApprovedDate).toLocaleDateString("en-GB")
//                                             : ""}
//                                     </div> : data.length > 0 ? <span style={{ backgroundColor: "Yellow", padding: "7px", color: "black", fontWeight: "bold", borderRadius: "5px" }}>InProgress</span> : <span style={{ backgroundColor: "lightcoral", padding: "7px", color: "white", fontWeight: "bold", borderRadius: "5px" }}>Pending</span>}
//                                 </div>
//                             )
//                     }
//                 </PopupSimpleCard>
//             </Popupcard>
//         </div>
//     );
// }

// export default FileUpload;


