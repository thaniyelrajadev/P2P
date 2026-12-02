import React, { useState, useEffect, useCallback } from 'react';

import { saveAs } from 'file-saver';

import classes from "../../../Components/RytWaysComponents/Upload.module.css";
import AnextureTable from './AnextureTable';
import Popupcard from '../../../UI/cards/Popupcard';
import CreateForm from '../../../Components/Forms/CreateForm';
import Table from '../../../Components/tables/Table';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { alertActions } from '../../../store/alert-slice';
import { useFetch } from 'use-http';
import api from '../../../Api';
import { modalActions } from '../../../store/modal-Slice';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
    
const rowWiseFields = 2;


function AnextureForm(props) {


    const { get, post, cache,response, loading, error } = useFetch({ data: [] });
    const [docs,setDocs]=useState(props?.selectedItem?.anexturefileName ? [props?.selectedItem] : [])
    const [selectedItem,setSelectedItem]=useState(props?.selectedItem)
    const [showForm,setShowForm] = useState(props?.hideForm ? !props.hideForm : true)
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


      const handleDownload = async (rowData) => {
        try {
            const docReport = await post(api + '/poMaster/downloadFile', 
                { poId: rowData.poId});
    
            if (docReport) {
               
           
    
                 const blob = await response.blob();
                 const now = new Date();
                 const formattedDate = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;
         
                 // Generate the file name with the date
                 const fileName =rowData.fileName;
                  saveAs(blob, fileName)
    
           
            } else {
                console.error('Error downloading the document: Response data is undefined.');
            }
        } catch (error) {
            console.error('Error during download:', error);
        }
    };

      const deleteDetails = async (entry) => {
        //  procMaps
        const materialEntryapi = "/poMaster/deleteDocs" 
        const returnObject = await post(api + materialEntryapi, entry);
        if (returnObject) {
         // array.filter(obj => obj.id !== id);
          setDocs(
            docs.filter((doc) =>
             doc.poId !== entry.poId
              
            )
          );
          AlertHandler("Document Deleted Successfully", "danger");
        } else {
       //   dispatch(modalActions.hideModalHandler());
          AlertHandler("Failed to Save the Details", "danger");
        }
      };
  

    const actions = ["Add","AddBooking","status","payment","document"];
    const showFormHandler = (item, action) => () => {
      if(action==="view"){
          handleDownload(item)
      }else if(action==="delete"){
        deleteDetails(item)
       }
      
    };

    const template = {
        fields: [

           
            {
                title: "Upload Document",
                type: "Document",
                name: "file",
                contains: "Document",
                inpprops: {
                    md:8,
                  },
              },{
                type: "hidden",
               name: "poId",
              value:props?.selectedItem?.poId
             },
        ],
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
   }


    const saveDetails = async (order) => {
        //  procMaps
        const orderapi = "/poMaster/anextureuploadFile"  ;
        const formData = new FormData();
        formData.append("file", order.file[0]);
        formData.append("poId",order.poId)
        const returnObject = await post(api + orderapi, formData);
        cache.clear()
        console.log("returnObject" , returnObject);
        if (returnObject.retValues.status == 1) {
            // dispatch(modalActions.hideModalHandler());
            setDocs([returnObject?.retValues?.poQuotes])
            AlertHandler(returnObject.retValues.message, "success");
        } else {
          dispatch(modalActions.hideModalHandler());
          AlertHandler(returnObject.retValues.message, "danger");
        }
      };

    function onSubmit(values) {
        console.log("values", values);
        saveDetails(values);
      }

    return (
        <div className={classes.container}>
            <Popupcard
                title="File Upload"

            >
               {showForm && !docs.length > 0 && <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Save"

                ></CreateForm>}

<PopupSimpleCard>
    
    <Table cols={AnextureTable(showFormHandler, actions, showForm)} 
data={docs}   striped
       rows={10} /> </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default AnextureForm;


