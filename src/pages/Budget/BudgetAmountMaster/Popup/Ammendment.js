import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm,
    PopupSimpleCard
} from '../../../../Components/CommonImports/CommonImports'
import AmmendmentTable from '../Table/AmmendmentTable';


const rowWiseFields = 2;
const roleId =localStorage.getItem("roleId")
function BudgetAmmendment(props) {
    const { get, post, cache, response, loading, error } = useFetch({});
    const [data, setData] = useState([])
    const [defaultValues, setDefaultValues] = useState({})

    useEffect(() => {
      loadInitialData()
    }, []);

    const loadInitialData = useCallback(async()=>{
      const obj = await post(api+`/budgetAmmendment/getAllAmmendmentsByBudgetAmountId/${props?.selectedItem?.budgetAmountId}`,{"id":Math.random()})
      if(response.ok)
        setData([...obj])
    },[])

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

    const showFormHandler = (item, action) => () => {
        if (action == "Edit")
            setDefaultValues(item)
    }

    // const template = {
    //     fields: [
    //         ...(defaultValues?.budgetHistoryTransactionId ? []:[{
    //             title: "Ammendment Date",
    //             type: "disabledDate",
    //             name: "dateOfAmmendment",
    //             contains: "disabledDate",
    //             inpprops: {
    //             },
    //         }]),
    //         {
    //             title: "Amount",
    //             type: "text",
    //             name: "newAmount",
    //             contains: "text",
    //             inpprops: {
    //             },
    //         },
    //         {
    //             title: "Reason",
    //             type: "textarea",
    //             name: "reason",
    //             contains: "textarea",
    //             inpprops: {
    //             },
    //         },
    //         {
    //             type: "hidden",
    //             name: "amount",
    //             contains: "hidden",
    //             inpprops: {
    //             },
    //             value:props?.selectedItem?.budgetAmount
    //         },
    //         {
    //             type: "hidden",
    //             name: "budgetId",
    //             contains: "hidden",
    //             inpprops: {
    //             },
    //             value:props?.selectedItem?.budgetId
    //         },
    //         {
    //             type: "hidden",
    //             name: "budgetAmountId",
    //             contains: "hidden",
    //             inpprops: {
    //             },
    //             value:props?.selectedItem?.budgetAmountId
    //         },
    //         {
    //             type: "hidden",
    //             name: "unitId",
    //             contains: "hidden",
    //             inpprops: {
    //             },
    //             value:props?.selectedItem?.unitId
    //         },
    //         {
    //             type: "hidden",
    //             name: "carryForward",
    //             contains: "hidden",
    //             inpprops: {
    //             },
    //             value:props?.selectedItem?.carryForward
    //         },
    //         {
    //             type: "hidden",
    //             name: "userId",
    //             contains: "hidden",
    //             inpprops: {
    //             },
    //             value:localStorage.getItem("userId")
    //         },
    //     ],
    // };
    const template = {
        fields: [
            ...(defaultValues?.budgetHistoryTransactionId ? []:[{
                title: "Amendment Date",
                type: "disabledDate",
                name: "dateOfAmmendment",
                contains: "disabledDate",
                inpprops: {
                },
            }]),
            {
                title: "Revised Budget Amount",
                type: "text",
                name: "newAmount",
                contains: "text",
                inpprops: {
                    min:(props?.selectedItem?.budgetAmount + props?.selectedItem?.carryForward ) >= props?.selectedItem?.utilized  ? 1 : props?.selectedItem?.utilized
                },
                validationProps:"Revised Budget Amount is Required"
            },
            ...(defaultValues.budgetHistoryTransactionId ? [
                {
                    title: "Existing Amount",
                    type: "disabled",
                    name: "amount",
                    contains: "disabled",
                    inpprops: {
                    },
                    value:props?.selectedItem?.budgetAmount?.toLocaleString("en-IN")
                }
            ]:[{
                title: "Existing Amount",
                type: "disabled",
                name: "budgetAmount",
                contains: "disabled",
                inpprops: {
                },
                value:props?.selectedItem?.budgetAmount?.toLocaleString("en-IN")
            }]),
            {
                title: "Utilized Amount",
                type: "disabled",
                name: "utilized",
                contains: "disabled",
                inpprops: {
                },
                value:props?.selectedItem?.utilized?.toLocaleString("en-IN")
            },
            {
                title: "Balance Amount",
                type: "disabled",
                name: "balanceAmount",
                contains: "disabled",
                inpprops: {
                },
                value:props?.selectedItem?.balanceAmount?.toLocaleString("en-IN")
            },
            {
                title: "Reason",
                type: "textarea",
                name: "reason",
                contains: "textarea",
                inpprops: {
                },
            },
            {
                type: "hidden",
                name: "amount",
                contains: "hidden",
                inpprops: {
                },
                value:props?.selectedItem?.budgetAmount
            },
            {
                type: "hidden",
                name: "budgetId",
                contains: "hidden",
                inpprops: {
                },
                value:props?.selectedItem?.budgetId
            },
            {
                type: "hidden",
                name: "budgetAmountId",
                contains: "hidden",
                inpprops: {
                },
                value:props?.selectedItem?.budgetAmountId
            },
            {
                type: "hidden",
                name: "unit",
                contains: "hidden",
                inpprops: {
                },
                value:props?.selectedItem?.unit
            },
            {
                type: "hidden",
                name: "carryForward",
                contains: "hidden",
                inpprops: {
                },
                value:props?.selectedItem?.carryForward
            },
            {
                type: "hidden",
                name: "userId",
                contains: "hidden",
                inpprops: {
                },
                value:localStorage.getItem("userId")
            },
        ],
    };


    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
        const obj = await post(api+`/budgetAmmendment/create`,values)
        if(response.ok){
            props?.saveDetails(obj?.budgetAmount);
            if(values.budgetHistoryTransactionId){
                setDefaultValues({...defaultValues,budgetHistoryTransactionId:"",reason:"",newAmount:""})
              const updatedData = data.map(p=>p.budgetHistoryTransactionId==obj.budgetHistoryTransactionId ? obj :p)
              setData(updatedData)
              AlertHandler("Edited Successfully","success")
            }else{
                setData([...data, obj])
                AlertHandler("Saved Successfully","success")
            }
        }else
          AlertHandler("Failed To Save","danger")
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title={`Amendment - ${props?.selectedItem?.financialYear} - ${props?.selectedItem?.budgetMaster?.budgetName} - ${props?.selectedItem?.unit}`}

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues? defaultValues:{}}
                    buttonName={(["1","5","10"].includes(roleId) && props?.edit && props?.selectedItem?.status!="Closed")?"Save":""}

                ></CreateForm>

                <PopupSimpleCard>
                    <Table cols={AmmendmentTable(showFormHandler,props?.edit,props?.selectedItem?.status)}
                        data={data} striped
                        rows={10} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default BudgetAmmendment;


