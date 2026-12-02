import { useState } from 'react';
import CreateForm from '../../../../Components/Forms/CreateForm';
import Popupcard from '../../../../UI/cards/Popupcard';
import classes from '../../Main.module.css';

const rowWiseFields = 1;
function Status(props) {

    const { orderItems, defvalues } = props;
    const [orderStatusId,setOrderStatusId ]=useState(false)
    const [prevWatchValues,setPrevWatchValues]=useState([])

    const template = {
        fields: [

            // {
            //     title: "Status",
            //     type: "select",
            //     name: "orderStatusId",
            //     contains: "select",
            //     options: [
            //         { value: 4, label: "Select" },
            //         { value: 6, label: "Ready For Production" },
            //         ...(props?.selectedItem?.orderStatusId ===4 ? []:[{ value: 7, label: "Send To Production" }]),
            //         { value: 5, label: "Cancelled" },
            //     ]
            // },
            {
                title: "Status",
                type: "select",
                name: "orderStatusId",
                contains: "select",
                options: [
                    // { value: 4, label: "Select" },
                     ...(props?.selectedItem?.orderStatusId >5 ? []:[{ value: 1, label: "Created" }]),
                    //  ...((props?.selectedItem?.orderStatusId > 6 || props?.selectedItem?.orderStatusId == 6)? []:[{ value: 6, label: "Ready For Production" }]),
                    ...(props?.selectedItem?.orderStatusId === 4 ? [{ value: 7, label: "Sent To Production" }]:[]),
                    ...(props?.selectedItem?.orderStatusId >5 ? []:[{ value: 5, label: "Cancelled" }]),

                ]
            },
            ...(orderStatusId ? [{
                title: "Remarks",
                type: "textarea",
                name: "cancelRemarks",
                contains: "textarea",
                inpprops: {
                    md: 12
                },
                validationProps: "Remarks is Required"
            }] : []),
        ],
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
        if(watchValues.some(
            (value,index) => 
                value !== prevWatchValues[index] &&
                value !== "" &&
                value !== undefined
        )){
            setOrderStatusId(watchValues[0] == 5)
            setPrevWatchValues([...watchValues])
        }
    }

    function onSubmit(values) {
        if (values.orderStatusId == 5) {
            props.orderSave({
                rowId: props?.selectedItem?.rowId,
                orderStatusId: values.orderStatusId,
                cancelRemarks: values.cancelRemarks || "",
            }, "cancel");
        } else if (values.orderStatusId == 1) {
            props.orderSave({
                rowId: props?.selectedItem?.rowId,
                orderStatusId: values.orderStatusId,
            }, "status");
        }else if (values.orderStatusId == 7) {
            props.orderSave({
                rowId: props?.selectedItem?.rowId,
                orderStatusId: values.orderStatusId,
            }, "prod");
        }
    }

    return (
        <div className={classes.container}>
            <Popupcard
                 title={`Update Status - PO No : ${defvalues?.poNumber}`}
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    watchFields={["orderStatusId"]}
                    defaultValues={defvalues}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Save"
                ></CreateForm>
                <p style={{padding:"5px"}}><strong>Notes : </strong> If you need to make any modification in the order, Before Confirmation, Change the Status To Created By Clicking on the Status Name in the Order List.</p>
            </Popupcard>
        </div>
    );
}

export default Status;


