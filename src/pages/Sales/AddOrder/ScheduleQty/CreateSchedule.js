import React, { useState, useEffect, useCallback } from 'react';
import {
    SearchCard, Popupcard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm,
    PopupSimpleCard,
    NewTable
} from '../../../../Components/CommonImports/CommonImports'
import ScheduleTable from './ScheduleTable'

const rowWiseFields = 3;
function CreateSchedule(props) {


    const { get, post, cache, response, loading, error } = useFetch({});
    const [data, setData] = useState([])
    const [maxAmt, setMaxAmt] = useState(0)
    const [defaultValues, setDefaultValues] = useState({})

    useEffect(() => {
        loadInitialData()
    }, []);

    const loadInitialData = useCallback(async () => {
        const obj = await post(api + `/schedule/getScheduleByCoDetailId/${props?.selectedItem?.rowId}`, { "id": Math.random() })
        if (response.ok) {
            setData([...obj])
            const MaxAm = Number(props?.selectedItem?.quantity) - obj.reduce((total, item) => {
                return total + (Number(item.quantity) || 0);
            }, 0);
            setMaxAmt(MaxAm);
            // props?.setScheduleItems(obj)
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

    const handleDelete = async (values) => {
        const obj = await post(api + `/schedule/delete`, values);
        if (response.ok) {
            const updatedData = data.filter(p => p.scheduleId != values.scheduleId)
            setData(updatedData);
            const updateddata1 = props?.scheduleItems?.filter(p => p.scheduleId != values.scheduleId)
            props?.setScheduleItems(updateddata1)
            setMaxAmt(Number(props?.selectedItem?.quantity) - updatedData.reduce((total, item) => {
                return total + (Number(item.quantity) || 0);
            }, 0));
            AlertHandler("Successfully Deleted", "success")
        } else {
            AlertHandler("Failed to Delete", "danger")
        }
    }

    const showFormHandler = (item, action) => () => {
        if (action == "Edit")
            setDefaultValues(item)
        else if (action == "Delete")
            handleDelete(item);
    }

    const template = {
        fields: (defaultValues?.scheduleId ? [
            {
                title: "Qty",
                type: "text",
                name: "quantity",
                contains: "text",
                inpprops: {
                    min: 1,
                    max: (maxAmt + Number(defaultValues.quantity || 0))
                },
                validationProps: "Qty is Required"
            },
            {
                title: "Confirmation Date",
                type: "date",
                name: "confirmationDate",
                contains: "date",
                inpprops: {
                },
                validationProps: "Confirmation Date is Required"
            },
        ] : [
            {
                title: "Qty",
                type: "text",
                name: "quantity",
                contains: "text",
                inpprops: {
                    min: 1,
                    max: maxAmt
                },
                validationProps: "Qty is Required"
            },
            {
                title: "Request Date",
                type: "date",
                name: "requestDate",
                contains: "date",
                inpprops: {
                },
                validationProps: "Request Date is Required"
            },
            {
                title: "Confirmation Date",
                type: "date",
                name: "confirmationDate",
                contains: "date",
                inpprops: {
                },
                validationProps: "Confirmation Date is Required"
            },
        ]),
    };


    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    async function onSubmit(values) {
        values.coDetailId = props?.selectedItem?.rowId
        const obj = await post(api + `/schedule/create`, { ...values, "id": Math.random() })
        if (response.ok) {
            if (values?.scheduleId) {
                setDefaultValues({ ...defaultValues, quantity: "", confirmationDate: "", scheduleId: "", requestDate: "" })
                const updatedData = data.map(p => p.scheduleId == obj.scheduleId ? obj : p)
                setMaxAmt(Number(props?.selectedItem?.quantity) - updatedData.reduce((total, item) => {
                    return total + (Number(item.quantity) || 0);
                }, 0))
                const updateddata1 = props?.scheduleItems?.map(p => p.scheduleId == values.scheduleId ? obj : p)
                props?.setScheduleItems(updateddata1)
                setData(updatedData)
                AlertHandler("Edited Successfully", "success")
            } else {
                const Newdata = [...data, obj];
                props?.setScheduleItems([...props?.scheduleItems, obj])
                setMaxAmt(Number(props?.selectedItem?.quantity) - Newdata.reduce((total, item) => {
                    return total + (Number(item.quantity) || 0);
                }, 0));
                setData(Newdata)
                AlertHandler("Saved Successfully", "success")
            }
        } else
            AlertHandler("Failed To Save", "danger")
    }


    return (
        <div className={classes.container}>
            <Popupcard
                title={`Product - ${props?.selectedItem?.productQuality} || Qty - ${props?.selectedItem?.quantity}`}

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues ? defaultValues : {}}
                    buttonName={(maxAmt <= 0 && 
                        (defaultValues?.scheduleId ? (props?.selectedItem?.quantity < (Number(defaultValues.quantity || 0)+maxAmt)):true)
                    )? "" : "Save"}

                ></CreateForm>

                <PopupSimpleCard>
                    <NewTable cols={ScheduleTable(showFormHandler)}
                        data={data} striped
                        rows={10} />
                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default CreateSchedule;


