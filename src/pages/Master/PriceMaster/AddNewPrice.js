import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import Popupcard from '../../../UI/cards/Popupcard';
import { useState } from 'react';
import { NewTable } from '../../../Components/CommonImports/CommonImports';
import PriceListTable from './PriceListTable';
import PriceListTable1 from './Table/PriceListTable1';
import PriceListTable2 from './Table/PriceListTable2';
import PriceListTable3 from './Table/PriceListTable3';


const rowWiseFields = 4;
function AddNewPrice(props) {

    const [prevWatchValues, setPrevWatchValues] = useState([]);
   
    const [data, setData] = useState([
        {
            uniqueId:1,
            product:"Nano Deluxe",
            range1:0,
            range2:0,
            range3:0,
            range4:0,
        },
        {
            uniqueId:2,
            product:"Nano Gloss",
            range1:0,
            range2:0,
            range3:0,
            range4:0,
        },
        {
            uniqueId:3,
            product:"Nano Super",
            range1:0,
            range2:0,
            range3:0,
            range4:0,
        }
    ]);
     const [data1, setData1] = useState([
        {
            uniqueId:1,
            product:"Nano Regular",
            range1:0,
            range2:0,
            range3:0,
            range4:0,
        },
    ]);

    const [data2, setData2] = useState([
        {
            uniqueId:1,
            product:"Astral Ideal",
            range1:0,
            range2:0,
            range3:0,
            range4:0,
        },
        {
            uniqueId:2,
            product:"Astral Linear",
            range1:0,
            range2:0,
            range3:0,
            range4:0,
        },
    ]);
     const [data3, setData3] = useState([
        {
            uniqueId:1,
            product:"Astral Basic",
            range1:0,
            range2:0,
            range3:0,
            range4:0,
        },
    ]);
    const [showTable,setShowTable]=useState(false)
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
                title: "Product Category",
                type: "select",
                name: "productCategoryId",
                contains: "select",
                options:props?.productCategory,
                validationProps:"Product Category is Required",
            },
             {
                title: "Revised On",
                type: "date",
                name: "revisedOn",
                contains: "date",
                inpprops: {
                  format:"dd/mm/yy"
                },
                validationProps:"Revised On is Required",
            },
             {
                title: "Valid From",
                type: "date",
                name: "validFrom",
                contains: "date",
                inpprops: {
                  format:"dd/mm/yy"
                },
                validationProps:"Valid From is Required",
            },
            {
                title: "Valid To",
                type: "date",
                name: "validTo",
                contains: "date",
                inpprops: {
                  format:"dd/mm/yy"
                },
                validationProps:"Valid To is Required",
            },
            //  {
            //     title: "Price List Name",
            //     type: "text",
            //     name: "requestName",
            //     contains: "text",
            //     inpprops: {
            //     },
            //     validationProps:"Price List Name is Required",
            // },
            {
                title: "Remarks",
                type: "textarea",
                name: "remarks",
                contains: "textarea",
                inpprops: {
                    // md : 5
                },
                validationProps:"Remarks is Required",
            },
            //  {
            //     title: "Description",
            //     type: "textarea",
            //     name: "description",
            //     contains: "textarea",
            //     inpprops: {
            //         md : 4
            //     },
            // },
        ],
    };

    const validateValues = async (productCategory) => {
        setShowTable(productCategory ? true : false)
      };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
        if(
            watchValues.some(
                (value,index) => 
                    value !== prevWatchValues[index] &&
                    value !== "" &&
                    value !== undefined
            )){
                validateValues(watchValues[0]);
                setPrevWatchValues([...watchValues])
            }
    }

    async function onSubmit(values) {
    //    props?.ProductSave({...values,"rand":Math.random()})
    }

    const handleEditForReview = (action, newVal, rowdata) => {
        const calculateAmounts = (item) => {
            const stdPrice = parseFloat(item.range1) || 0;
            const freightRebate = parseFloat(item.range2) || 0;
            const reelRebate = parseFloat(item.range3) || 0;
            const dealerDiscount = parseFloat(item.range4) || 0;

            const grossAmount = (stdPrice + freightRebate + reelRebate + dealerDiscount);
            return {
                ...item,
                orderPrice: grossAmount.toFixed(2),
            };
        };

        setData(prev =>
            prev.map(p => {
                if (p.uniqueId === rowdata?.uniqueId) {
                    const updated = { ...p, [action]: newVal };
                    return calculateAmounts(updated);
                }
                return p;
            })
        );
    };

    return (
        <div className={classes.container}>
            <Popupcard
                 title={props?.selectedItem?.id ?  "Edit Price" : "Add New Price"}
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    watchFields={["productCategoryId"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props.selectedItem}
                    btButtons={
                        // showTable && (
                        <>
                          <div>
                           <NewTable cols={PriceListTable(handleEditForReview)} 
                           data={data}
                            rows={5}
                        //    title={"Price List"}
                           />
                          </div>
                          <div>
                           <NewTable cols={PriceListTable1(handleEditForReview)} 
                           data={data1}
                            rows={5}
                        //    title={"Price List For GROUP B"}
                           />
                          </div>
                          <div>
                           <NewTable cols={PriceListTable2(handleEditForReview)} 
                           data={data2}
                            rows={5}
                        //    title={"Price List For GROUP C"}
                           />
                          </div>
                          <div>
                           <NewTable cols={PriceListTable3(handleEditForReview)} 
                           data={data3}
                           rows={5}
                        //    title={"Price List For GROUP D"}
                           />
                          </div>
                        </>
                        // )
                     }
                    buttonName={"Save"}
                ></CreateForm>
            </Popupcard>
        </div>
    );
}

export default AddNewPrice;


