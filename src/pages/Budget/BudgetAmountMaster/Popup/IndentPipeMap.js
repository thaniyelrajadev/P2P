import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm
} from '../../../../Components/CommonImports/CommonImports'
import PdfViewer from '../../../../Components/PdfViewer';
import IndentPipeMapTable from '../Table/IndentPipeMapTable';


function IndentPipeMap(props) {

    const { get, post, cache, response, loading, error } = useFetch({});
    const [data, setData] = useState([])

    const loadInitial = useCallback(async () => {

        const budgetId = props?.selectedItem?.budgetId
        const initialData = await post(api + `/materialPr/getByVerifiedBudgetMonthAndBudgetIdPipeLine`, { "verifiedBudgetMonth": props?.selectedItem?.budgetMonth, "budgetId":budgetId,"verifiedFinancialYear":props?.selectedItem?.financialYear })

        console.log("verifiedBudgetMonth", props?.selectedItem?.budgetMonth, "budgetId",budgetId,"verifiedFinancialYear",props?.selectedItem?.financialYear)

        
        console.log(" data ====>", initialData)

        if(response.ok && initialData.length > 0){
           setData(initialData)
        }else{
            setData([])
        }
      }, [post, response,]);
      useEffect(() => {
        loadInitial();
      }, []); 

      
  
  
      const handleDownload = async (item) => {
        try {
          const orderapi = "/materialPr/prPrint";
          const returnObject = await post(api + orderapi, {...item,random: Math.random()});  
           
      
          if (returnObject) {
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            return url; // Return the URL to be used in the modal
          }
        } catch (error) {
          console.error("Error downloading PDF:", error);
          throw error; // Rethrow the error for further handling
        }
      };
      
      const handleViewPdf = async (item) => {
        try {
          // Fetch the PDF URL
          const pdfUrl = await handleDownload({ ...item });
      
          // Dispatch the modal with the fetched PDF URL
          dispatch(
            modalActions.showModalHandler({
              selectedData: { ...item },
              modalWidth: "92%",
              modalLeft: "6.5%",
              selectedForm: <PdfViewer pdfUrl={pdfUrl} />,
              showModal: true,
            })
          );
        } catch (error) {
          alert("Failed to load the PDF. Please try again."); // Notify the user about the failure
        }
      };
    const showFormHandler = (item, action) => () => {
        if(action=="viewPr"){
            handleViewPdf({...item})
        }
    }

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


    
    return (
        <div className={classes.container}>
            <Popupcard
                title={`Pipe Line -${props?.selectedItem?.totalPrice?props?.selectedItem?.totalPrice?.toLocaleString("en-IN"):0}`}
            >
                <Table cols={IndentPipeMapTable(showFormHandler)}
                    data={data} striped
                    rows={10} />
            </Popupcard>
        </div>
    );
}

export default IndentPipeMap;


