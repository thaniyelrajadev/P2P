import React, { useState, useEffect, useCallback } from 'react';
import {
    Alert, CommonApprovalForm, AuthContext, Button, Col, CreateForm, Form, MaterialItemForm, Modal, NavCreateForm, PopupSimpleCard, Popupcard, Provider, Row, SearchCard, SimpleCard, Table, CommonUploadForm, alertActions, api, classes, downloadLink, modalActions, useDispatch, useFetch, useForm, useSelector, saveAs, axios, useHistory, ApprovalForm, UploadForm,
    NewTable
} from '../../../../../Components/CommonImports/CommonImports'
import SlabRangeTable from '../Table/SlabRangeTable';

const rowWiseFields = 3;
function SlabRange(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [data, setData] = useState(
        props?.action === "Edit" ?
            ((props?.data &&
                props.data.length > 0 &&
                props.data[0]?.slabEntries &&
                props.data[0].slabEntries.length > 0)
                ? props.data[0].slabEntries
                    .map((element, index) => {
                        const getData = element.replaceAll("MT", "").split("-");
                        if (getData.length < 3) return null; // skip invalid entries
                        return {
                            id: index + 1,
                            slabFrom: parseFloat(getData[0]),
                            slabTo: getData[1] === "& Above" ? 10000 : parseFloat(getData[1]),
                            ratePerMt: parseFloat(getData[2])
                        };
                    })
                    .filter(item => item !== null) // remove skipped entries
                : []) : (props?.slabEntries && props?.slabEntries?.length > 0 ? props.slabEntries
                    .map((element, index) => {
                        const getData = element.replaceAll("MT", "").split("-");
                        if (getData.length < 3) return null; // skip invalid entries
                        return {
                            id: index + 1,
                            slabFrom: parseFloat(getData[0]),
                            slabTo: getData[1] === "& Above" ? 10000 : parseFloat(getData[1]),
                            ratePerMt: parseFloat(getData[2])
                        };
                    })
                    .filter(item => item !== null) // remove skipped entries
                    : [])
    );

    console.log("Transformed data:", props?.data, props?.slabEntries, data);

    const [disabled, setDisabled] = useState(false);
    const [prevWatchValues, setPrevWatchValues] = useState([])
    const [maxRange, setMaxRange] = useState(0);
    const [slabFrom, setSlabFrom] = useState(0);
    const [defaultValues, setDefaultValues] = useState({ slabFrom: 0 })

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

    const loadInitialData = useCallback(async () => {
        // const obj = await post(api + `/requestDiscountSlab/findByRequestDiscountDetailId/${props?.selectedItem?.requestDiscountDetailId}`, { "rand": Math.random() })
        // if (obj.length > 0) {
        //     setData(obj);
        //     const max = Math.max(...obj.map(o => o.slabTo || 0));
        //     setMaxRange(max);
        //     setDisabled(max == 10000);
        //     setDefaultValues({ slabFrom: max + 1 })
        // }
        if (data.length > 0) {
            const max = Math.max(...data.map(o => o.slabTo || 0));
            setMaxRange(max);
            setDisabled(max == 10000);
            setDefaultValues({ slabFrom: max + 1 })
        }
    }, [post])

    useEffect(() => {
        loadInitialData()
    }, [loadInitialData])

    const showFormHandler = (item, action) => () => {
        if (action === "Edit") {
            setDefaultValues(item);
            setDisabled(false);
        }
        if (action === "Delete") {
            handleDelete(item)
        }
    };

    const handleDelete = async (item) => {

        const updatedData = data.filter(p => p.id != item.id);
        setData(updatedData);
        const max = updatedData.length > 0
            ? Math.max(...updatedData.map(o => o.slabTo || 0))
            : 0
        setMaxRange(max)
        setDisabled(max >= 10000)
        setDefaultValues({
            slabFrom:
                updatedData.length > 0 ? Math.max(...updatedData.map(o => o.slabTo || 0)) + 1 : 0
        })

        const formatedData = updatedData?.map(item => {
            const slabFrom = Number(item?.slabFrom ?? 0).toFixed(1);
            const slabTo = Number(item?.slabTo ?? 0);
            const ratePerMt = Number(item?.ratePerMt ?? 0).toFixed(1);

            return `${slabFrom}MT-${slabTo >= 10000 ? "& Above" : slabTo.toFixed(1) + "MT"}-${ratePerMt}`;
        });
        if (props?.action === "Edit") {
            props?.setData(prev => prev.map(p =>
            ({
                ...p,
                slabEntries: formatedData
            })))
        } else {
            props?.setSlabEntries(formatedData)
        }
        AlertHandler("Slab was Deleted Successfully", "success")

        // const obj = await post(api + "/requestDiscountSlab/delete", { ...item, rand: Math.random() });
        // if (response.ok) {
        //     const updatedData = data.filter(p => p.id != item.id);
        //     setData(updatedData);
        //     const max = updatedData.length > 0
        //         ? Math.max(...updatedData.map(o => o.slabTo || 0))
        //         : 0
        //     setMaxRange(max)
        //     setDisabled(max == 10000)
        //     setDefaultValues({
        //         slabFrom:
        //             updatedData.length > 0 ? Math.max(...updatedData.map(o => o.slabTo || 0)) + 1 : 0
        //     })

        //     props?.setData(prev => prev.map(p => p.requestDiscountDetailId == item.requestDiscountDetailId ?
        //         {
        //             ...p,
        //             slabEntries: p.slabEntries.filter(entry => {
        //                 return (
        //                     entry != `${item.slabFrom?.toFixed(1)}MT-${item.slabTo === 10000 ? "& Above" : item.slabTo?.toFixed(1) + "MT"}-${item.ratePerMt?.toFixed(1)}`
        //                 )
        //             })
        //         }
        //         : p))
        //     AlertHandler("Slab was Deleted Successfully", "success")
        // } else {
        //     AlertHandler("Failed to Delete", "danger")
        // }
    }

    function getNeighbors(id) {
        const index = data.findIndex(d => d.id == id);
        const prev = index > 0 ? data[index - 1] : null;
        const next = index < data.length - 1 ? data[index + 1] : null;
        return { prev, next };
    }

    const { prev, next } = defaultValues?.id ? getNeighbors(defaultValues.id) : {};

    const template = {
        fields: [
            {
                title: "Slab From",
                type: "text",
                name: "slabFrom",
                contains: "text",
                inpprops: {
                    min: defaultValues?.id
                        ? (prev ? parseFloat(prev.slabTo) + 1 : 0)   // editing ? >= prev slabTo+1
                        : maxRange == 0 ? 0 : parseFloat(maxRange) + 1,                 // creating ? after last slab
                    max: defaultValues?.id && next ? parseFloat(next.slabFrom) - 1 : undefined
                },
                validationProps: "Slab From is Required"
            },
            {
                title: "Slab To",
                type: "text",
                name: "slabTo",
                contains: "text",
                inpprops: {
                    min: parseFloat(slabFrom) + 1,
                    max: defaultValues?.id && next ? parseFloat(next.slabFrom) - 1 : 10000 // editing ? can't cross into next row
                },
                validationProps: "Slab To is Required"
            },
            {
                title: "Rate Per MT",
                type: "number",
                name: "ratePerMt",
                contains: "number",
                inpprops: { min: 0 },
                // validationProps: "Rate Per MT is Required"
            },
        ],
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
        if (watchValues.some((values, index) => (
            values !== prevWatchValues[index] &&
            values !== undefined &&
            values !== ""
        ))) {
            setSlabFrom(parseFloat(watchValues[0]));
            setPrevWatchValues([...watchValues]);
        }
    }

    async function onSubmit(values) {

        if (values.id) {
            const updatedData = data?.map(p => p.id == values.id ? values : p);
            setData(updatedData);
            const max = updatedData.length > 0
                ? Math.max(...updatedData.map(o => o.slabTo || 0))
                : 0
            setMaxRange(max);
            setDisabled(max >= 10000);
            setDefaultValues({
                slabFrom:
                    updatedData.length > 0 ? Math.max(...updatedData.map(o => o.slabTo || 0)) + 1 : 0, id: "", slabTo: "", ratePerMt: ""
            })

            AlertHandler("Slab Entry Updated Successfully", "success");

            const formatedData = updatedData?.map(item => {
                const slabFrom = Number(item?.slabFrom ?? 0).toFixed(1);
                const slabTo = Number(item?.slabTo ?? 0);
                const ratePerMt = Number(item?.ratePerMt ?? 0).toFixed(1);

                return `${slabFrom}MT-${slabTo >= 10000 ? "& Above" : slabTo.toFixed(1) + "MT"}-${ratePerMt}`;
            });
            if (props?.action === "Edit") {
                props?.setData(prev => prev.map(p => ({ ...p, slabEntries: formatedData })))
            } else {
                props?.setSlabEntries(formatedData)
            }
        } else {
            const newData = [...data, { ...values, id: data.length + 1 }];
            setData(newData);
            const max = newData.length > 0
                ? Math.max(...newData.map(o => o.slabTo || 0))
                : 0
            setMaxRange(max);
            setDisabled(max >= 10000)
            setDefaultValues({
                slabFrom:
                    newData.length > 0 ? Math.max(...newData.map(o => o.slabTo || 0)) + 1 : 0, id: "", slabTo: "", ratePerMt: ""
            })

            const formatedData = newData?.map(item => {
                const slabFrom = Number(item?.slabFrom ?? 0).toFixed(1);
                const slabTo = Number(item?.slabTo ?? 0);
                const ratePerMt = Number(item?.ratePerMt ?? 0).toFixed(1);

                return `${slabFrom}MT-${slabTo >= 10000 ? "& Above" : slabTo.toFixed(1) + "MT"}-${ratePerMt}`;
            });
            if (props?.action === "Edit") {
                props?.setData(prev => prev.map(p => ({ ...p, slabEntries: formatedData })))
            } else {
                props?.setSlabEntries(formatedData)
            }
            AlertHandler("Slab Entry Saved Successfully", "success")
        }


        // const obj = await post(api + "/requestDiscountSlab/create", { ...values, "rand": Math.random(), requestDiscountDetailId: props?.selectedItem?.requestDiscountDetailId })
        // if (response.ok) {
        //     if (values.id) {
        //         const updatedData = data?.map(p => p.id == values.id ? obj : p);
        //         setData(updatedData);
        //         const max =  updatedData.length > 0
        //                 ? Math.max(...updatedData.map(o => o.slabTo || 0))
        //                 : 0
        //         setMaxRange(max);
        //         setDisabled(max == 10000);
        //         setDefaultValues({
        //             slabFrom:
        //                 updatedData.length > 0 ? Math.max(...updatedData.map(o => o.slabTo || 0)) + 1 : 0, id: "", slabTo: "", ratePerMt: ""
        //         })

        //         AlertHandler("Slab Entry Updated Successfully", "success");
        //         const formatedData = updatedData?.map(item =>
        //             `${item?.slabFrom?.toFixed(1)}MT-${item?.slabTo == 10000 ? "& Above" : item?.slabTo?.toFixed(1)+"MT"}-${item.ratePerMt?.toFixed(1)}`
        //         )
        //         props?.setData(prev => prev.map(p => p.requestDiscountDetailId == obj.requestDiscountDetailId ? { ...p, slabEntries: formatedData } : p))
        //     } else {
        //         const newData = [...data, obj];
        //         setData(newData);
        //         const max = newData.length > 0
        //                 ? Math.max(...newData.map(o => o.slabTo || 0))
        //                 : 0
        //         setMaxRange(max);
        //         setDisabled(max == 10000)
        //         setDefaultValues({
        //             slabFrom:
        //                 newData.length > 0 ? Math.max(...newData.map(o => o.slabTo || 0)) + 1 : 0, id: "", slabTo: "", ratePerMt: ""
        //         })

        //        const formatedData = newData?.map(item =>
        //             `${item?.slabFrom?.toFixed(1)}MT-${item?.slabTo == 10000 ? "& Above" : item?.slabTo?.toFixed(1)+'MT'}-${item.ratePerMt?.toFixed(1)}`
        //         )
        //         props?.setData(prev => prev.map(p => p.requestDiscountDetailId == obj.requestDiscountDetailId ? { ...p, slabEntries: formatedData } : p))
        //         AlertHandler("Slab Entry Saved Successfully", "success")
        //     }
        // } else {
        //     AlertHandler("Slab Entry Failed to Save", "danger")
        // }
    }

    return (
        <div className={classes.container}>
            <Popupcard
                title={"Slab Range"}
            >
                {(props?.step != 1 && !disabled) ? <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    watchFields={["slabFrom"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    btButtons={
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <div >
                                <p style={{ paddingTop: "15px", paddingLeft: "15px" }}><strong>Notes : </strong>if Slab To is 10000 that means <strong>'&Above'</strong></p>
                            </div>
                            <div>
                                <Button variant='primary' type='submit' style={{marginRight:"10px"}}>Save</Button>
                                <Button variant='danger' onClick={props?.onCancel}>Cancel</Button>
                            </div>
                        </div>
                    }
                // buttonName={"Save"}
                ></CreateForm> : <></>}
                <NewTable cols={SlabRangeTable(showFormHandler, props?.step)}
                    data={data} striped
                    rows={10} />

            </Popupcard>

        </div>
    );
}

export default SlabRange;


