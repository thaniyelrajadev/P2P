import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm,
    PopupSimpleCard
} from '../../../../Components/CommonImports/CommonImports'
import UtilizedIndentTable from '../Table/UtilizedIndentTable';
import PdfViewer from '../../../../Components/PdfViewer';

function UtilizedIndent(props) {

    const { get, post, cache, response, loading, error } = useFetch({});
    const [data, setData] = useState([])
    const dispatch = useDispatch();
    
    useEffect(() => {
        loadInitialData()
    }, []);

    const loadInitialData = useCallback(async () => {
        const budgetId = props?.selectedItem?.budgetId
        const initialData = await post(api + `/materialPr/getByVerifiedBudgetMonthAndBudgetId`, { "verifiedBudgetMonth": props?.selectedItem?.budgetMonth, "budgetId":budgetId, "verifiedFinancialYear":props?.selectedItem?.financialYear })
        if (response.ok){
            setData(initialData)
        }
    }, [])

    const loadIndentReqDetatils =async()=>{
        const initialData = await post(api + `/materialPr/getByVerifiedBudgetMonthAndBudgetId`, { "verifiedBudgetMonth": "JULY", "budgetId":"95" })

        console.log("indent ====>", initialData)
        if (response.ok){
            // setData(initialData)
        }
    }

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

    return (
        <div className={classes.container}>
            <Popupcard
                title={`Utilized - ${props?.selectedItem?.utilized?props?.selectedItem?.utilized?.toLocaleString("en-IN"):0}`}

            >
                <PopupSimpleCard>
                    <Table cols={UtilizedIndentTable(showFormHandler)}
                        data={data} striped
                        rows={12} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default UtilizedIndent;


