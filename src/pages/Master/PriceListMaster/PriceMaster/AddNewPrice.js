import React, { useState, useEffect, useCallback } from 'react';
import classes from "../../../Sales/AddOrder/Wizard.module.css";
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import api, { downloadLink } from '../../../../Api';
import useFetch, { Provider } from "use-http";
import CreateForm from '../../../../Components/Forms/CreateForm';
import { useLocation } from 'react-router-dom/cjs/react-router-dom.min';
import * as FaIcons from "react-icons/fa";
import { Button, NewTable, modalActions, useHistory } from '../../../../Components/CommonImports/CommonImports';
import DiscountApprovalTable from '../../ApprovalDiscountMaster/ApprovalDiscount/DiscountApprovalTable';
import DynamicPriceTables from './Table/DynamicPriceTables';
import ShowPriceHistory from './ShowPriceHistory';
import ShowAllHistory from './ShowAllHistory';
import PriceApproval from './PriceApproval';
import RevisionTable from './Table/RevisionTable';
import PriceApprovalTable from './Table/PriceApprovalTable';

const rowColors = ["#fff"];
const rowWiseFields = 4;
const rowWiseFields1 = 4;
function AddNewPrice(props) {

    const userType = localStorage.userType;
    const { get, post, response, loading, error } = useFetch({ data: [] });
    const location = useLocation();
    const { item, disable, showApproval, productCategory1, isRevision, isView, isNew, isEdit } = location.state || {};
    const [enableOrderItems, setEnableOrderItems] = useState(item?.rowId ? true : false);
    const [showTable, setShowTable] = useState(item ? item?.region : "")
    const [showUnit, setShowUnit] = useState(item ? item?.unit : "")
    const [productCategory, setProductCategory] = useState(productCategory1 ? productCategory1 : [{ value: "", label: "Select" }]);
    const [regions, setRegions] = useState([{ value: "", label: "Select" }])
    const [productOptions, setProductOptions] = useState([{ value: "0", label: "Select" }])
    const [prevWatchValues1, setPrevWatchValues1] = useState([]);
    const [defaultValues, setDefaultValues] = useState(item ? item : {})
    const [defaultValues1, setDefaultValues1] = useState(item ? item : {})
    const [initDefault, setInitDefault] = useState({})
    const [loadedInitialData, setLoadedInitialData] = useState([])
    const [data, setData] = useState([]);
    const [data1, setData1] = useState([]);
    const [loadAppHist, setloadAppHist] = useState("")
    const [priceList, setPriceList] = useState([]);
    const [globalValidFrom, setGlobalValidFrom] = useState(null);
    const [globalValidTo, setGlobalValidTo] = useState(null);
    const [customerAck, setCustomerAck] = useState(null);
    const [prodCategoryId, setProdCategoryId] = useState(0);
    const history = useHistory();
    const [appHist, setAppHist] = useState([])

    // const normalizeData = (rawData) => {
    //     return rawData.map(group => {
    //         const gsmList = group.gsmRanges.flatMap(g => g.split(",").map(x => x.trim()));
    //         return {
    //             ...group,
    //             gsmRanges: gsmList,
    //             products: group.products.map(product => {
    //                 // expand prices into individual gsm keys
    //                 const newPrices = {};
    //                 gsmList.forEach(gsm => {
    //                     newPrices[gsm] = product.prices[gsm] ?? 0;
    //                 });
    //                 return { ...product, prices: newPrices };
    //             })
    //         };
    //     });
    // };
    const normalizeData = (rawData) => {
        // Define your custom order for groupId
        const customOrder = [1, 2, 6, 3, 4, 5];

        // Step 1: Sort the groups based on the custom order
        const sortedGroups = [...rawData].sort((a, b) => {
            const indexA = customOrder.indexOf(a.groupId);
            const indexB = customOrder.indexOf(b.groupId);
            // If both not in order list, maintain original
            if (indexA === -1 && indexB === -1) return 0;
            if (indexA === -1) return 1;
            if (indexB === -1) return -1;
            return indexA - indexB;
        });

        // Step 2: Normalize each group's data
        return sortedGroups.map(group => {
            const gsmList = group.gsmRanges
                .flatMap(g => g.split(",").map(x => x.trim()));

            return {
                ...group,
                gsmRanges: gsmList,
                products: group.products.map(product => {
                    const newPrices = {};
                    gsmList.forEach(gsm => {
                        newPrices[gsm] = product.prices[gsm] ?? 0;
                    });
                    return { ...product, prices: newPrices };
                })
            };
        });
    };

    const loadInitialCustomers = useCallback(async () => {




        const products = await post(api + `/productGroup/getAllProductGroupsDTO`, { "rand": Math.random() })
        if (products.length > 0) {
            setProductCategory([{value:"",label:"Select"}, ...products])
        }

        const loadRegions = await get(api + `/regionMaster/loadOptions?rand=${Math.random()}`);
        if (loadRegions.length > 0)
            setRegions(loadRegions)
    }, [get, response]);

    useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount


    const handlePriceChange = (groupId, productId, gsmRange, value) => {

        if (item && item?.isCopy) {
            setData(prev => {
                return prev.map(group => {
                    if (group.groupId === groupId) {
                        return {
                            ...group,
                            products: group.products.map(product => {
                                if (product.productId === productId) {
                                    return {
                                        ...product,
                                        prices: {
                                            ...product.prices,
                                            [gsmRange]: Number(value)
                                        }
                                    };
                                }
                                return product;
                            })
                        };
                    }
                    return group;
                });
            });
        } else if (isNew || isEdit) {
            setData(prev => {
                return prev.map(group => {
                    if (group.groupId === groupId) {
                        return {
                            ...group,
                            products: group.products.map(product => {
                                if (product.productId === productId) {
                                    return {
                                        ...product,
                                        prices: {
                                            ...product.prices,
                                            [gsmRange]: Number(value)
                                        }
                                    };
                                }
                                return product;
                            })
                        };
                    }
                    return group;
                });
            });
        } else {
            setLoadedInitialData(prev => {
                return prev.map(group => {
                    if (group.groupId === groupId) {
                        return {
                            ...group,
                            products: group.products.map(product => {
                                if (product.productId === productId) {
                                    return {
                                        ...product,
                                        prices: {
                                            ...product.prices,
                                            [gsmRange]: Number(value)
                                        }
                                    };
                                }
                                return product;
                            })
                        };
                    }
                    return group;
                });
            });
        }
    };


    const handleRevisionChange = (groupId, productId, gsmRange, value) => {


        setData(prev => {
            return prev.map(group => {
                if (group.groupId === groupId) {
                    return {
                        ...group,
                        products: group.products.map(product => {
                            if (product.productId === productId) {
                                return {
                                    ...product,
                                    prices: {
                                        ...product.prices,
                                        [gsmRange]: Number(value)
                                    }
                                };
                            }
                            return product;
                        })
                    };
                }
                return group;
            });
        });

    };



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

    // const handleEditForReview = (action, newVal, rowdata) => {
    //     const calculateAmounts = (item) => {
    //         const stdPrice = parseFloat(item.range1) || 0;
    //         const freightRebate = parseFloat(item.range2) || 0;
    //         const reelRebate = parseFloat(item.range3) || 0;
    //         const dealerDiscount = parseFloat(item.range4) || 0;

    //         const grossAmount = (stdPrice + freightRebate + reelRebate + dealerDiscount);
    //         return {
    //             ...item,
    //             orderPrice: grossAmount.toFixed(2),
    //         };
    //     };

    //     setData(prev =>
    //         prev.map(p => {
    //             if (p.uniqueId === rowdata?.uniqueId) {
    //                 const updated = { ...p, [action]: newVal };
    //                 return calculateAmounts(updated);
    //             }
    //             return p;
    //         })
    //     );
    // };

    const [step, setStep] = useState(1);


    const saveApprovalStatus = async (pr) => {
        //  procMaps
        const orderapi = "/approvalHist/updatePriceApproval";
        const returnObject = await post(api + orderapi, pr);
        console.log(returnObject);
        if (returnObject) {
            // setloadAppHist("load")
            loadHistory()
            dispatch(modalActions.hideModalHandler());
            AlertHandler("Updated Successfully", "success");
        } else {
            dispatch(modalActions.hideModalHandler());
            AlertHandler(returnObject?.error || "Failed to Save", "danger");
        }
    };

    const showFormHandler = (selectedItem, action) => async () => {
        console.log(action);
        if (action === "Edit") {
            setDefaultValues1({ ...selectedItem });
        } else if (action === "showHistory") {

            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...selectedItem },

                    selectedForm: (
                        <ShowPriceHistory
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...selectedItem }}


                        />
                    ),
                    showModal: true,
                })
            );

        } else if (action === "veiwList") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...selectedItem },
                    modalWidth: '90%',
                    modalLeft: '6.5%',
                    selectedForm: (
                        <ShowAllHistory
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                            selectedItem={{ ...selectedItem }}
                            item={item}
                            data={data}
                        />
                    ),
                    showModal: true,
                })
            );
        } else if (action === "priceApproval") {
            dispatch(
                modalActions.showModalHandler({
                    selectedData: { ...selectedItem },

                    selectedForm: (
                        <PriceApproval
                            processName={"PriceRequest"}
                            processId={item.priceId}
                            approvalForm={<></>}
                            selected={selectedItem}
                            saveApprovalStatus={saveApprovalStatus}
                            onCancel={() => dispatch(modalActions.hideModalHandler())}
                        ></PriceApproval>
                    ),
                    showModal: true,
                })
            );
        }

        else if (action === "Ack") {
            const obj = await post(api + `/priceListMaster/updateStatus/${item?.priceId}`, { "rand": Math.random() })
            if (response.ok) {
                // setDefaultValues({ ...obj });
                AlertHandler("Thank You", "success");
                history.push("/master/priceMaster")
            }
        }
    };
    const revisionTemplate = {
        fields: [
           /*  {
                title: "Product Category",
                type: "select",
                name: "productCategoryId",
                contains: "select",
                options: productCategory,
                 validationProps: "Product Category is Required",
            } */ {
                title: "Product Category",
                type: 'disabled',
                name: 'productName',
                contains: 'disabled',
                inpprops: {}

            }, {
                title: "Product",
                type: 'searchMultipleSelect',
                name: 'productIds',
                contains: 'searchMultipleSelect',
                options: productOptions,
                validationProps: "Product is Required"
            }, {
                title: "Region",
                type: 'searchMultipleSelect',
                name: 'regionNames',
                contains: 'searchMultipleSelect',
                options: regions,
                validationProps: "Region is Required"
            },
            {
                title: "Valid From",
                type: "date",
                name: "validFrom",
                contains: "date",
                inpprops: {
                    format: "dd/mm/yy"
                },
                validationProps: "Valid From is Required",
            },
            {
                title: "Valid To",
                type: "date",
                name: "validTo",
                contains: "date",
                inpprops: {
                    format: "dd/mm/yy"
                },
                validationProps: "Valid To is Required",
            }, {
                title: "Revision Type",
                type: "select",
                name: "revisionType",
                contains: "select",

                options: [{ value: "", label: "Select" },
                { value: "Increament", label: "Increament" },
                { value: "Decreament", label: "Decreament" },
                    // { value: "DefaultRange", label: "DefaultRange" }
                ],
                validationProps: "Required",
            }, {


                title: "Price",
                type: "text",
                name: "price",
                contains: "text",
                inpprops: {},
                validationProps: "Required",
            },
            {
                title: "Remarks",
                type: "textarea",
                name: "priceListRemarks",
                contains: "textarea",
                inpprops: {
                    // md : 5
                },
                validationProps: "Remarks is Required",
            },
        ],
    };

    const editTemplate = {
        fields: [
            {
                title: "Product Category",
                type: 'disabled',
                name: 'catName',
                contains: 'disabled',
                inpprops: {}

            }, {
                title: "Region Name",
                type: 'disabled',
                name: 'regionName',
                contains: 'disabled',
                inpprops: {}

            },
            {
                title: "Valid From",
                type: "disabledDate",
                name: "validFrom",
                contains: "disabledDate",
                inpprops: {
                    format: "dd/mm/yy"
                },
                // validationProps: "Valid From is Required",
            },
            {
                title: "Valid To",
                type: "disabledDate",
                name: "validTo",
                contains: "disabledDate",
                inpprops: {
                    format: "dd/mm/yy"
                },
                // validationProps: "Valid To is Required",
            }, {
                title: "Remarks",
                type: "disabled",
                name: "priceListRemarks",
                contains: "disabled",
                inpprops: {
                    // md : 5
                },
                // validationProps: "Remarks is Required",
            },
        ],
    };
    const template = {
        fields: [
            {
                title: "Product Category",
                type: "select",
                name: "productCategoryId",
                contains: "select",
                options: productCategory,
                validationProps: "Product Category is Required",
            },
            // {
            //     title: "Revised On",
            //     type: "date",
            //     name: "revisedOn",
            //     contains: "date",
            //     inpprops: {
            //         format: "dd/mm/yy"
            //     },
            //     // validationProps: "Revised On is Required",
            // },
            {
                title: "Valid From",
                type: "date",
                name: "validFrom",
                contains: "date",
                inpprops: {
                    format: "dd/mm/yy"
                },
                validationProps: "Valid From is Required",
            },
            {
                title: "Valid To",
                type: "date",
                name: "validTo",
                contains: "date",
                inpprops: {
                    format: "dd/mm/yy"
                },
                validationProps: "Valid To is Required",
            },
            // {
            //     title: "Region",
            //     type: 'disabled',
            //     name: 'regionName',
            //     contains: 'disabled',
            //     options: regions,
            // },
             {
                title: "Region",
                type: 'searchSingleSelect',
                name: 'regionName',
                contains: 'searchSingleSelect',
                options: regions,
            },
            {
                title: "Remarks",
                type: "textarea",
                name: "priceListRemarks",
                contains: "textarea",
                inpprops: {
                    // md : 5
                },
                validationProps: "Remarks is Required",
            },
        ],
    };


    const templateAdd = {
        fields: [
            {
                title: "Product Category",
                type: "select",
                name: "productCategoryId",
                contains: "select",
                options: productCategory,
                validationProps: "Product Category is Required",
            },
            // {
            //     title: "Revised On",
            //     type: "date",
            //     name: "revisedOn",
            //     contains: "date",
            //     inpprops: {
            //         format: "dd/mm/yy"
            //     },
            //     // validationProps: "Revised On is Required",
            // },
            {
                title: "Valid From",
                type: "date",
                name: "validFrom",
                contains: "date",
                inpprops: {
                    format: "dd/mm/yy"
                },
                validationProps: "Valid From is Required",
            },
            {
                title: "Valid To",
                type: "date",
                name: "validTo",
                contains: "date",
                inpprops: {
                    format: "dd/mm/yy"
                },
                validationProps: "Valid To is Required",
            }, {
                title: "Region",
                type: 'searchSingleSelect',
                name: 'regionName',
                contains: 'searchSingleSelect',
                options: regions,
            },
            {
                title: "Remarks",
                type: "textarea",
                name: "priceListRemarks",
                contains: "textarea",
                inpprops: {
                    // md : 5
                },
                validationProps: "Remarks is Required",
            },
        ],
    };

    const templateAddNew = {
        fields: [
            {
                title: "Region",
                type: 'searchSingleSelect',
                name: 'regionName',
                contains: 'searchSingleSelect',
                options: regions,
            },

        ],
    };

    const template1 = {
        fields: [
            {
                title: "Region",
                type: 'disabled',
                name: 'regionName',
                contains: 'disabled',
                options: regions,
            }
            /*   {
                  title: "Unit",
                  type: 'searchSingleSelect',
                  name: 'unit',
                  contains: 'searchSingleSelect',
                  options: unit,
              }, */
        ],
    };



    const template2 = {
        fields: [
            {
                title: "Remarks",
                type: "textarea",
                name: "approvedRemarks",
                contains: "textarea",
                inpprops: {},
                validationProps: "Remarks is Required"
            },
        ]
    };


    const loadInitialProductApp = useCallback(async () => {
        if (!item) return;
        if (item.isCopy) {
            // const loadData = await post(api + "/priceListMaster/getProductsByGroupForGsmPriceApproval", {...item,validFrom: item?.copyValidFrom, validTo: item.copyValidTo, "rand": Math.random() });

            const loadData = await post(api + "/priceListMaster/getlistForApproval", { ...item, validFrom: item?.copyValidFrom, validTo: item.copyValidTo, "rand": Math.random() });
            if (loadData) {
                setData(normalizeData(loadData));

            }
        } else {
            const loadData = await post(api + "/priceListMaster/getlistForApproval", { ...item, "rand": Math.random() });
            if (loadData) {
                setData(normalizeData(loadData));
                // setAppHist([{"approvedUserName":payload[0].approvedUserName,"approvedRemarks":payload[0].approvedRemarks, "approvedOn":payload[0].approvedOn}])
            }

        }
        if (userType === "ClientUser") {
            const obj = await post(api + "/customerMaster/getCustomerAck", { customerId: localStorage.userId, priceId: item?.priceId })
            if (obj) {
                setCustomerAck(obj);
            }
        }
    }, [item]);

    useEffect(() => {
        if (item) {
            loadInitialProductApp();
        }
    }, [item, loadInitialProductApp]);


    const loadHistory = useCallback(async () => {
        if (!item) return;

        const loadData = await post(api + "/priceListMaster/getlistForApproval", { ...item, "rand": Math.random() });
        if (loadData) {
            const loadedD = normalizeData(loadData)
            console.log("loaded====true1,", loadedD)
            setData(normalizeData(loadData));
            // setAppHist([{"approvedUserName":payload[0].approvedUserName,"approvedRemarks":payload[0].approvedRemarks, "approvedOn":payload[0].approvedOn}])
        }
        const loadedcusts = await post(api + "/approvalHist/listApprovals", { processName: "PriceRequest", approvalProcessId: item.priceId, random: Math.random() });
        if (loadedcusts) {
            setAppHist(loadedcusts)
        }

    }, [item, loadAppHist]);

    useEffect(() => {
        if (item) {
            loadHistory();
        }
    }, [item, loadHistory, loadAppHist]);

    const loadInitialProduct = useCallback(async () => {
        if (!item) return;

        console.log("Number(item?.productCategoryId", Number(item?.productCategoryId))

        if (Number(item?.productCategoryId) > 0) {

            const loadData = await post(
                api + "/productMaster/listAllProuctOptions",
                { productCategoryId: item?.productCategoryId, rand: Math.random() }
            );
            console.log("loadData", loadData)

            if (loadData) {
                setProductOptions([
                    // { value: "0", label: "Select" },
                    ...loadData])
            }
        } else {
            return;
        }
    }, [item]);

    useEffect(() => {
        if (item) {
            loadInitialProduct();
        }
    }, [item, loadInitialProduct]);

    const loadPriceList = async (region) => {


        const createdUser = localStorage.getItem("userId");
        const updatedValues = { ...initDefault, "regionName": region, "createUserId": createdUser };
        const loadinitalData = await post(api + `/priceListMaster/createPrice`, updatedValues)

        console.log(" test ====>", loadinitalData)
        if (loadinitalData && response.ok) {
            // setLoadedInitialData(loadinitalData)
            setData(normalizeData(loadinitalData));
        } else {
            AlertHandler("Failed To load Data, Duplicate Entried Available", "danger");
            // dispatch(modalActions.hideModalHandler())
        }
    }
    const loadCust1 = async (region, machineName) => {

        // console.lof("regionNaeme  ==>", region)
        if (region) {

            setShowTable(region)
            loadPriceList(region)


        }
        if (machineName)
            setShowUnit(machineName)
    }


    const loadCustNew = async (region) => {


        if (region) {

            setShowTable(region)
            loadPriceList(region)


        }

    }
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    function validate1(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
        if (
            watchValues
                .some((value, index) =>
                    value !== prevWatchValues1[index] &&
                    value !== "" &&
                    value !== undefined
                )
        ) {
            loadCust1(watchValues[0], watchValues[1]);
            setPrevWatchValues1([...watchValues]);
        }
    }

    function validateNewForProductCategory(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
        if (
            watchValues
                .some((value, index) =>
                    value !== prevWatchValues1[index] &&
                    value !== "" &&
                    value !== undefined
                )
        ) {
            setProdCategoryId(watchValues[0])
            setPrevWatchValues1([...watchValues]);
        }
    }

    function validateNew(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
        if (
            watchValues
                .some((value, index) =>
                    value !== prevWatchValues1[index] &&
                    value !== "" &&
                    value !== undefined
                )
        ) {
            loadCustNew(watchValues[0]);
            setPrevWatchValues1([...watchValues]);
        }
    }
    /* const handleSave = async (values) => {


        
        let payload = [];
    const createUserId = localStorage.getItem("userId");
        loadedInitialData.forEach(group => {
            group.products.forEach(product => {
                Object.keys(product.prices).forEach(gsm => {
                    payload.push({
                        groupId: group.groupId,
                        productId: product.productId,
                        gsmRange: gsm,
                        gsmRangePrice: product.prices[gsm],
                        regionName: product.regionName,
                        validFrom: product.validFrom,  
                        validTo: product.validTo,
                        createUserId:createUserId       
                    });
                });
            });
        });

        const issuccessfullsaveddata = await post(api + `/priceListMaster/savePrices`, payload);

        if(response.ok){
            AlertHandler("Price List Saved SuccessFully", "success");
        }else{
            AlertHandler("Failed To Save", "danger");
        }
    } */

    const handleSave = async (values) => {
        const createUserId = localStorage.getItem("userId");

        // Build items list
        const items = [];
        loadedInitialData.forEach(group => {
            group.products.forEach(product => {
                Object.keys(product.prices).forEach(gsm => {
                    items.push({
                        productId: product.productId,
                        gsmRange: gsm,
                        gsmRangePrice: product.prices[gsm],
                        regionName: group.regionName,
                        groupId: group.groupId // only for item
                    });
                });
            });
        });

        // Build master payload
        const payload = {
            regionName: loadedInitialData[0]?.regionName,
            validFrom: loadedInitialData[0]?.validFrom,
            validTo: loadedInitialData[0]?.validTo,
            createUserId: createUserId,
            productCategoryId: loadedInitialData[0]?.productCategoryId,
            priceListRemarks: values?.priceListRemarks || "",
            items: items
        };


        const saveData = await post(api + `/priceListMaster/savePrices`, payload);

        if (response.ok && saveData) {
            AlertHandler("Price List Saved Successfully", "success");
        } else {
            AlertHandler("Failed To Save", "danger");
        }

    };

    console.log("add=====?",data)

    const handleSaveAdd = async () => {
        const createUserId = localStorage.getItem("userId");

        // Build items list
        const items = [];
        data.forEach(group => {
            group.products.forEach(product => {
                Object.keys(product.prices).forEach(gsm => {
                    items.push({
                        productId: product.productId,
                        gsmRange: gsm,
                        gsmRangePrice: product.prices[gsm],
                        regionName: group.regionName,
                        groupId: group.groupId // only for item
                    });
                });
            });
        });

        // Build master payload
        const payload = {
            regionName: defaultValues?.regionName,
            validFrom: defaultValues?.validFrom,
            validTo: defaultValues?.validTo,
            createUserId: createUserId,
            productCategoryId: defaultValues?.productCategoryId,
            priceListRemarks: defaultValues?.priceListRemarks || "",
            items: items
        };


        const saveData = await post(api + `/priceListMaster/savePrices`, payload);

        if (response.ok && saveData) {
            AlertHandler("Price List Saved Successfully", "success");
        } else {
            AlertHandler("Failed To Save", "danger");
        }

    };


    const handleRevisionAdd = async () => {

        const saveData = await post(api + `/priceListMaster/revisebatch`, priceList);

        if (response.ok && saveData) {
            AlertHandler("Price List Revised Successfully", "success");
            history.push("/master/revisionPrice", {})
        } else {
            AlertHandler(saveData, "danger");
        }

    };

    const handleRevisionSave = async (values) => {
        const createUserId = localStorage.getItem("userId");

        // Build items list
        const items = [];
        data.forEach(group => {
            group.products.forEach(product => {
                Object.keys(product.prices).forEach(gsm => {
                    items.push({
                        productId: product.productId,
                        gsmRange: gsm,
                        gsmRangePrice: product.prices[gsm],
                        // regionName: group.regionName,
                        groupId: group.groupId // only for item
                    });
                });
            });
        });

        // Build master payload
        const payload = {
            revisionType: values.revisionType,
            regionName: values.regionName,
            validFrom: values.validFrom,
            validTo: values.validTo,
            oldValidFrom: item.validFrom,
            oldValidTo: item.validTo,
            createUserId: createUserId,
            productCategoryId: values.productCategoryId,
            priceListRemarks: values?.priceListRemarks || "",
            regionNames: values.regionNames,
            productIds: values.productIds,
            price: values.price,
            items: items
        };



        const saveData = await post(api + `/priceListMaster/revise`, payload);
        console.log(payload, "values =====>", saveData)
        if (response.ok && saveData) {
            AlertHandler("Price List Saved Successfully", "success");
        } else {
            AlertHandler("Failed To Save", "danger");
        }

    };

    const handleSubmit = (values) => {
        const {
            regionNames,
            productIds,
            revisionType,
            validFrom,
            validTo,
            oldValidFrom,
            oldValidTo,
            createUserId,
            productCategoryId,
            priceListRemarks,
            price,
        } = values;

        setDefaultValues({
            validFrom,
            validTo,
            oldValidFrom,
            oldValidTo,
            createUserId,
            productCategoryId,
            priceListRemarks, productName: item.productName
        });

        // Store global validFrom/validTo
        if (!globalValidFrom && !globalValidTo) {
            setGlobalValidFrom(validFrom);
            setGlobalValidTo(validTo);
        } else if (validFrom !== globalValidFrom || validTo !== globalValidTo) {
            alert(`You cannot change Valid From / Valid To. Current values must remain: ${globalValidFrom} to ${globalValidTo}`);
            return; // Prevent saving
        }

        let finalArray = [];

        // Case 1: Apply to ALL (both empty)
        // if ((!productIds || productIds.length === 0) && (!regionNames || regionNames.length === 0)) {
        //     finalArray = [
        //         {
        //             revisionType,
        //             validFrom,
        //             validTo,
        //             oldValidFrom,
        //             oldValidTo,
        //             createUserId,
        //             productCategoryId,
        //             priceListRemarks,
        //             regionName: null,
        //             productId: null,
        //             productName: "All Products",
        //             price,
        //             isApplyAll: true,
        //         },
        //     ];
        // } else {
        // Products
        const finalProductIds =
            productIds && productIds.length > 0
                ? productIds
                : productOptions.filter((p) => p.value !== "0").map((p) => p.value);

        // Regions
        const finalRegions =
            regionNames && regionNames.length > 0
                ? regionNames
                : regions.map((r) => (typeof r === "object" ? r.value : r));

        // Expand combinations
        finalArray = finalRegions.flatMap((region) =>
            finalProductIds.map((productId) => {
                // Find product label
                const product = productOptions.find((p) => p.value === productId);
                const productNameLabel = product ? product.label : "";

                return {
                    revisionType,
                    validFrom,
                    validTo,
                    oldValidFrom,
                    oldValidTo,
                    createUserId,
                    productCategoryId,
                    priceListRemarks,
                    regionName: typeof region === "object" ? region.label : region,
                    productId,
                    productNameLabel,
                    price,
                    isApplyAll: false,
                };
            })
        );
        // }

        // Append new rows to the existing priceList
        // setPriceList((prev) => [...prev, ...finalArray]);
        setPriceList((prev) => {
            const combined = [...prev, ...finalArray];

            const uniqueMap = new Map();

            for (const item of combined) {
                const key = `${item.productId}_${item.regionName}_${item.revisionType}_${item.validFrom}_${item.validTo}`;
                // ? Only add if not already present
                if (!uniqueMap.has(key)) {
                    uniqueMap.set(key, item);
                }
            }

            return Array.from(uniqueMap.values());
        });
    };


    const handleRevision = async (values) => {
        const createUserId = localStorage.getItem("userId");



        const regionNames = values.regionNames;
        const productIds = values.productIds;

        // Build master payload
        const payload = {
            revisionType: values.revisionType,
            regionName: values.regionName,
            validFrom: values.validFrom,
            validTo: values.validTo,
            oldValidFrom: item.validFrom,
            oldValidTo: item.validTo,
            createUserId: createUserId,
            productCategoryId: values.productCategoryId,
            priceListRemarks: values?.priceListRemarks || "",

            price: values.price,

        };


        // setRevisionList


    };

    const handleSaveCopy = async (values) => {

        const createUserId = localStorage.getItem("userId");

        // Build items list
        const items = [];
        data.forEach(group => {
            group.products.forEach(product => {
                Object.keys(product.prices).forEach(gsm => {
                    items.push({
                        productId: product.productId,
                        gsmRange: gsm,
                        gsmRangePrice: product.prices[gsm],
                        regionName: group.regionName,
                        groupId: group.groupId // only for item
                    });
                });
            });
        });

        // Build master payload
        const payload = {
            regionName: values?.regionName,
            validFrom: values?.validFrom,
            validTo: values?.validTo,
            createUserId: createUserId,
            productCategoryId: values?.productCategoryId,
            priceListRemarks: values?.priceListRemarks || "",
            items: items
        };


        const saveData = await post(api + `/priceListMaster/savePrices`, payload);

        if (saveData) {
            AlertHandler("Price List Saved Successfully", "success");
        } else {
            AlertHandler("Failed To Save", "danger");
        }


        // let payload = [];
        // const createUserId = localStorage.getItem("userId");
        // data.forEach(group => {
        //     group.products.forEach(product => {
        //         Object.keys(product.prices).forEach(gsm => {
        //             payload.push({
        //                 groupId: group.groupId,
        //                 productId: product.productId,
        //                 gsmRange: gsm,
        //                 gsmRangePrice: product.prices[gsm],
        //                 regionName: showTable,
        //                 validFrom: initDefault.validFrom,
        //                 validTo: initDefault.validTo,
        //                 priceListRemarks: initDefault.priceListRemarks,
        //                 createUserId: createUserId,
        //                 productCategoryId: product.productCategoryId
        //             });
        //         });
        //     });
        // });

        // const issuccessfullsaveddata = await post(api + `/priceListMaster/addPrices`, payload);

        // if (response.ok) {
        //     AlertHandler("Price List Saved SuccessFully", "success");
        // } else {
        //     AlertHandler("Failed To Save", "danger");
        // }
    };



    const handleSavePrice = async (values) => {



        let payload = [];
        const approveUserId = localStorage.getItem("userId");
        data.forEach(group => {
            group.products.forEach(product => {
                Object.keys(product.prices).forEach(gsm => {
                    payload.push({
                        groupId: group.groupId,
                        productId: product.productId,
                        gsmRange: gsm,
                        gsmRangePrice: product.prices[gsm],
                        regionName: product.regionName,
                        validFrom: product.validFrom,
                        validTo: product.validTo,
                        approveUserId: approveUserId,
                        approvedRemarks: values.approvedRemarks
                    });
                });
            });
        });

        const isSaved = await post(api + `/priceListMaster/ApprovesavePrices`, payload);

        if (response.ok) {
            AlertHandler("Price List Approved SuccessFully", "success");
        } else {
            AlertHandler("Failed To Save", "danger");
        }
    };


    async function onSubmit(values) {

        // setEnableOrderItems(true);
        // setStep(2)
        setInitDefault(values)
    }

    const loadPriceListAdd = async (values) => {
        console.log("values ====> load ====> 1", values)

        const createdUser = localStorage.getItem("userId");
        const updatedValues = { ...values, "createUserId": createdUser };
        const loadinitalData = await post(api + `/priceListMaster/createPrice`, {...updatedValues,"rand":Math.random()})


        if (loadinitalData && response.ok) {
            // setLoadedInitialData(loadinitalData)
            setData(normalizeData(loadinitalData));
        } else {
            AlertHandler("Failed To load Data, Duplicate Entried Available", "danger");
            // dispatch(modalActions.hideModalHandler())
        }
    }

    async function onSubmitAdd(values) {
        console.log("values ====> load ====> 11", values)
        setDefaultValues(values)
        loadPriceListAdd(values)
    }

    async function onSubmit1(values) {

        console.log("caled => 10")
        await handleSave(values)
        // // setData([...data, values])
        setDefaultValues1({})
    }

    async function onSubmit1Copy(values) {

       setInitDefault(values);
        await handleSaveCopy(values);
        setDefaultValues(values)
        // // setData([...data, values])
    }
    const onSubmit2 = async (values) => {
        // setAppHist([...appHist,{...values,approvedBy:localStorage.userName,approvedOn:new Date()?.toLocaleDateString("en-GB")}])

        await handleSavePrice(values)
    }

    const handleNext = () => step < steps.length && setStep(step + 1);
    const handleBack = () => step > 1 && setStep(step - 1);

    const formatDateTime = (date) => {
        return new Date(date).toLocaleString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
        });
    };

    const renderContent = () => {
        if (item && item?.isCopy) {
            switch (step) {
                case 1:
                    return <><CreateForm
                        template={template}
                        rowwise={rowWiseFields}
                        rowColors={rowColors}
                        validate={validate}
                        onSubmit={onSubmit1Copy}
                        onCancel={props.onCancel}
                        defaultValues={defaultValues}
                        btButtons={
                            <>

                                <>

                                    <DynamicPriceTables data={data} handlePriceChange={handlePriceChange} />

                                </>

                                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "20px", marginBottom: "10px", marginRight: "10px" }}>
                                    <Button type="submit" name="Save" variant='primary' style={{ marginRight: "10px" }}>Save</Button>
                                    <Button variant='danger'>Cancel</Button>
                                </div>
                            </>}
                        // buttonName={"Save"}
                    />
                    </>;
                // case 2:
                //     return <><CreateForm
                //         template={template1}
                //         rowwise={rowWiseFields1}
                //         watchFields={["regionName", "unit"]}
                //         rowColors={rowColors}
                //         validate={validate1}
                //         onSubmit={onSubmit1Copy}
                //         onCancel={props.onCancel}
                //         defaultValues={defaultValues1}
                //         btButtons={
                //             <>

                //                 <>

                //                     <DynamicPriceTables data={data} handlePriceChange={handlePriceChange} />

                //                 </>

                //                 <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "20px", marginBottom: "10px", marginRight: "10px" }}>
                //                     <Button type="submit" name="Save" variant='primary' style={{ marginRight: "10px" }}>Save</Button>
                //                     <Button variant='danger'>Cancel</Button>
                //                 </div>
                //             </>}
                //     // buttonName={"Save"}
                //     />

                // </>;
                default:
                    return null;
            }
        } else if (isRevision) {

            switch (step) {
                case 1:
                    return (
                        <>
                            <CreateForm
                                template={revisionTemplate}
                                rowwise={rowWiseFields}
                                rowColors={rowColors}
                                validate={validate}
                                // onSubmit={handleRevisionSave}
                                onSubmit={handleSubmit}
                                onCancel={props.onCancel}
                                defaultValues={defaultValues}
                                buttonName={"Save"}
                            /*  btButtons={
                                 <>
                                     <DynamicPriceTables
                                         data={data}
                                         handlePriceChange={handleRevisionChange} showFormHandler={showFormHandler} isApproval={false}
                                     />
                                 </>
                             } */
                            />


                            <NewTable cols={RevisionTable()}
                                data={priceList}
                                rows={5}

                            />

                            {priceList.length > 0 && (
                                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "20px", marginBottom: "20px", marginRight: "10px" }}>
                                    <Button style={{ marginRight: "10px" }} onClick={() => handleRevisionAdd()}>Save All</Button>

                                </div>)}
                            {defaultValues && defaultValues?.productCategoryId == 4 && <>
                                <p style={{ padding: "15px" }}>
                                    <strong style={{ color: "red" }}>Notes : </strong>
                                    News Print: Rs.-500 From Price for Reel Packing Type.
                                </p>
                            </>}
                        </>
                    );

                default:
                    return null;
            }
        } else if (isNew) {

            switch (step) {
                /* case 1:
                    return <><CreateForm
                        template={templateAdd}
                        rowwise={rowWiseFields}
                        rowColors={rowColors}
                        validate={validate}
                        onSubmit={onSubmit}
                        onCancel={props.onCancel}
                        defaultValues={defaultValues}
                        buttonName={"Save"}
                    />
                    </>; */
                case 1:
                    return <><CreateForm
                        template={templateAdd}
                        rowwise={rowWiseFields1}
                        // watchFields={["regionName"]}
                        watchFields={["productCategoryId"]}
                        rowColors={rowColors}
                        validate={validateNewForProductCategory}
                        onSubmit={onSubmitAdd}
                        onCancel={props.onCancel}
                        defaultValues={defaultValues}
                        buttonName={"Save"}
                    /* btButtons={
                        <>
                            
                                
                            
                            
                        </>}
                         */

                    />

                        {data.length > 0 && (
                            <>

                                <DynamicPriceTables data={data} handlePriceChange={handlePriceChange} showFormHandler={showFormHandler} isApproval={false} />

                            </>
                        )}
                        {data.length > 0 && (

                            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "20px", marginBottom: "20px", marginRight: "10px" }}>
                                <Button style={{ marginRight: "10px" }} onClick={() => handleSaveAdd()}>Save All</Button>

                            </div>)}
                        {prodCategoryId == 4 && (<>
                            <p style={{ padding: "15px" }}>
                                <strong style={{ color: "red" }}>Notes : </strong>
                                News Print: Rs.-500 From Price for Reel Packing Type.
                            </p>
                        </>)}
                    </>;

                default:
                    return null;
            }
        } else if (isEdit) {

            switch (step) {

                case 1:
                    return <><CreateForm
                        template={editTemplate}
                        rowwise={rowWiseFields1}
                        // watchFields={["regionName"]}
                        rowColors={rowColors}
                        validate={validateNew}
                        onSubmit={onSubmitAdd}
                        onCancel={props.onCancel}
                        defaultValues={defaultValues}
                    // buttonName={"Save"}
                    /* btButtons={
                        <>
                            
                                
                            
                            
                        </>}
                         */

                    />

                        {data.length > 0 && (
                            <>

                                <DynamicPriceTables data={data} handlePriceChange={handlePriceChange} showFormHandler={showFormHandler} isApproval={false} />

                            </>
                        )}
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "flex-end",
                                alignItems: "center",
                                marginRight: "25px",
                            }}
                        >
                            {data.length > 0 && (
                                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "10px", marginRight: "10px" }}>
                                    <Button style={{ marginRight: "10px" }} onClick={() => handleSaveAdd()}>Save All</Button>
                                </div>
                            )}</div>
                        {defaultValues && defaultValues?.productCategoryId == 4 && <>
                            <p style={{ padding: "15px" }}>
                                <strong style={{ color: "red" }}>Notes : </strong>
                                News Print: Rs.-500 From Price for Reel Packing Type.
                            </p>
                        </>}
                    </>;

                default:
                    return null;
            }
        } else if (isView) {

            switch (step) {
                case 1:
                    return (
                        <>
                            {/* <CreateForm
                                template={template1}
                                rowwise={rowWiseFields}
                                rowColors={rowColors}
                                validate={validate}
                                onSubmit={handleRevisionSave}
                                onCancel={props.onCancel}
                                defaultValues={defaultValues}
                                // buttonName={"Save"}
                                btButtons={ 
                                    
                                       
                                }
                            />*/}
                            <div style={{ marginTop: "10px" }}>
                                <DynamicPriceTables
                                    data={data}
                                    handlePriceChange={handleRevisionChange} showFormHandler={showFormHandler} isApproval={false} isView={true}
                                />
                            </div>
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    marginRight: "25px",
                                }}
                            >
                                {(userType === "ClientUser" &&
                                    (!customerAck?.acknowledgedBy || !customerAck?.acknowledgedOn)) ? (
                                    <div style={{ marginLeft: "auto", marginBottom: "20px" }}>
                                        <Button
                                            variant="primary"
                                            onClick={showFormHandler({}, "Ack")}
                                        >
                                            Acknowledge
                                        </Button>
                                    </div>
                                ) : (userType === "ClientUser" ?
                                    <div style={{ marginBottom: "16px", marginTop: "8px", marginRight: "5px" }}>
                                        <>
                                            <span>
                                                Acknowledged By: <strong>{customerAck?.acknowledgedBy}</strong>
                                            </span>
                                            <br />
                                            <span>
                                                Acknowledged On:{" "}
                                                <strong>{formatDateTime(customerAck?.acknowledgedOn)}</strong>
                                            </span>
                                        </>
                                    </div> : <div />
                                )}
                            </div>
                            {defaultValues && defaultValues?.productCategoryId == 4 && <>
                                <p style={{ padding: "15px" }}>
                                    <strong style={{ color: "red" }}>Notes : </strong>
                                    News Print: Rs.-500 From Price for Reel Packing Type.
                                </p>
                            </>}
                        </>
                    );

                default:
                    return null;
            }
        } else if (!showApproval) {
            switch (step) {
                case 1:
                    return <><CreateForm
                        template={template}
                        rowwise={rowWiseFields}
                        rowColors={rowColors}
                        validate={validate}
                        onSubmit={onSubmit}
                        onCancel={props.onCancel}
                        defaultValues={defaultValues}
                        buttonName={"Save"}
                    />
                    </>;
                case 2:
                    return <><CreateForm
                        template={template1}
                        rowwise={rowWiseFields1}
                        watchFields={["regionName", "unit"]}
                        rowColors={rowColors}
                        validate={validate1}
                        onSubmit={onSubmit1}
                        onCancel={props.onCancel}
                        defaultValues={defaultValues1}
                        btButtons={
                            <>

                                <>

                                    <DynamicPriceTables data={data} handlePriceChange={handlePriceChange} showFormHandler={showFormHandler} isApproval={false} />
                                    {/* <div>
                                            <NewTable cols={PriceListTable(handleEditForReview)}
                                                data={data}
                                                rows={5}
                                                title={`Price List For ${showTable ? showTable : ""} - ${showUnit ? showUnit :""}`}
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
                                        </div> */}
                                </>

                                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "20px", marginBottom: "10px", marginRight: "10px" }}>
                                    <Button type="submit" name="Save" variant='primary' style={{ marginRight: "10px" }}>Save</Button>
                                    <Button variant='danger'>Cancel</Button>
                                </div>
                            </>}
                    // buttonName={"Save"}
                    />

                    </>;
                default:
                    return null;
            }
        } else if (showApproval) {
            switch (step) {
                case 1:
                    return <>
                        {/* <CreateForm
                        template={template1}
                        rowwise={rowWiseFields1}
                        rowColors={rowColors}
                        validate={validate1}
                        onSubmit={onSubmit1}
                        onCancel={props.onCancel}
                        defaultValues={defaultValues1}
                        btButtons={
                            <>
                            </>}
                    /> */}
                        <div style={{ marginTop: "10px" }}>

                            <DynamicPriceTables data={data} handlePriceChange={handlePriceChange} showFormHandler={showFormHandler} isApproval={true} />

                        </div>


                        {appHist && appHist.length > 0 ? (
                            <NewTable
                                cols={PriceApprovalTable(
                                    showFormHandler,
                                    localStorage.userId,
                                    localStorage.roleId,
                                    localStorage.departmentIds
                                )}
                                data={appHist}
                                rows={10}
                                title="Approval"
                            />
                        ) : (
                            <div> No Data Found</div>
                        )}
                        {defaultValues && defaultValues?.productCategoryId == 4 && <>
                            <p style={{ padding: "15px" }}>
                                <strong style={{ color: "red" }}>Notes : </strong>
                                News Print: Rs.-500 From Price for Reel Packing Type.
                            </p>
                        </>}
                    </>;
                default:
                    return null;
            }
        } else {
            switch (step) {
                case 1:
                    return <><CreateForm
                        template={template}
                        rowwise={rowWiseFields}
                        rowColors={rowColors}
                        validate={validate}
                        onSubmit={onSubmit}
                        onCancel={props.onCancel}
                        defaultValues={defaultValues}
                        btButtons={
                            // showTable && (
                            <>

                                <DynamicPriceTables data={data} handlePriceChange={handlePriceChange} />
                                {/*  <div>
                                     <NewTable cols={PriceListTable(handleEditForReview, disable)}
                                        data={data}
                                        rows={5}
                                        title={`Price List For ${showTable ? showTable : ""} - ${showUnit ? showUnit :""}`}
                                    />
                                </div>
                                <div>
                                    <NewTable cols={PriceListTable1(handleEditForReview, disable)}
                                        data={data1}
                                        rows={5}
                                    //    title={"Price List For GROUP B"}
                                    />
                                </div>
                                <div>
                                    <NewTable cols={PriceListTable2(handleEditForReview, disable)}
                                        data={data2}
                                        rows={5}
                                    //    title={"Price List For GROUP C"}
                                    />
                                </div>
                                <div>
                                    <NewTable cols={PriceListTable3(handleEditForReview, disable)}
                                        data={data3}
                                        rows={5}
                                    //    title={"Price List For GROUP D"}
                                    />
                                </div> */}
                            </>
                            // )
                        }
                    />

                        {/* <div
                        style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            margin: "0px 30px 0px 5px",
                        }}
                    >
                        <CreateForm
                            template={template2}
                            rowwise={rowWiseFields}
                            rowColors={rowColors}
                            validate={validate}
                            onSubmit={onSubmit}
                            onCancel={props.onCancel}
                        />
                        <Button type="submit" variant="primary">
                            Verify
                        </Button>
                    </div> */}
                        {appHist && appHist.length > 0 && appHist[0].approvedRemarks ? (
                            <NewTable
                                cols={DiscountApprovalTable(
                                    showFormHandler,
                                    localStorage.userId,
                                    localStorage.roleId,
                                    localStorage.departmentIds
                                )}
                                data={appHist}
                                rows={10}
                                title="Approval"
                            />
                        ) : (
                            <CreateForm
                                template={template2}
                                rowwise={rowWiseFields}
                                rowColors={rowColors}
                                validate={validate}
                                onSubmit={onSubmit2}
                                onCancel={props.onCancel}
                                buttonName="Verify"
                            />
                        )}
                        {defaultValues && defaultValues?.productCategoryId == 4 && <>
                            <p style={{ padding: "15px" }}>
                                <strong style={{ color: "red" }}>Notes : </strong>
                                News Print: Rs.-500 From Price for Reel Packing Type.
                            </p>
                        </>}
                    </>
                default:
                    return null;
            }
        };
    }

    const steps =
        showApproval ? [{ title: `Approval Pricing For ${defaultValues?.regionName}`, icon: <FaIcons.FaEye color="#474746" /> }] :
            isRevision ? [{ title: "Revision", icon: <FaIcons.FaSyncAlt color="#474746" /> }] :
                isEdit ? [{ title: `Price List Structure  For ${defaultValues?.regionName}`, icon: <FaIcons.FaEdit color="#474746" /> }] :
                    isNew ? [{ title: `Price List Structure ${defaultValues?.regionName ? `For ${defaultValues.regionName}` : ''}`, icon: <FaIcons.FaPlus color="#474746" /> }] :
                        isView ? [{ title: `Price List Structure For ${defaultValues?.regionName}`, icon: <FaIcons.FaEye color="#474746" /> }] : 
                        item?.isCopy ? [{ title: `Price List Structure For ${defaultValues?.regionName}`, icon: <FaIcons.FaEye color="#474746" /> }] : [
                            { title: "Price List", icon: <FaIcons.FaMoneyBillWave color="#474746" /> },
                            { title: "Price List", icon: <FaIcons.FaMoneyBillWave color="#474746" /> },
                            // { title: "Review", icon: <FaIcons.FaEye color="#474746" /> }
                        ]

    const totalSteps = steps.length;
    const completedPercent = ((step - 1) / (totalSteps - 1)) * 100;

    const disabledSteps = [];
    if (!enableOrderItems && !disable) {
        disabledSteps.push(2);
    }
    const isNextDisabled = disabledSteps.includes(step + 1);

    return (
        <div className={classes.wizardContainer}>
            {/* <FaIcons.FaHome
                className={classes.addIconTopRight}
                title="Go Back"
                style={{
                    fontSize: "35px",
                    cursor: "pointer",
                    color: "#007bff",
                    filter: "drop-shadow(0 0 1px #007bff)",
                    backgroundColor: "white",
                    borderRadius: "50px",
                    width: "40px",
                    height: "40px",
                    padding: "8px 3px"
                }}
                onClick={() => history.push("/master/priceMaster")}
            /> */}
            {/* <div className={classes.stepper}>
                <div className={classes.stepLineTrack}></div>
                <div
                    className={classes.stepLineOverlay}
                    style={{ width: `${completedPercent}%` }}
                ></div>
                {steps.map((s, index) => {
                    const current = index + 1;
                    const isActive = step === current;
                    const isDisabled = disabledSteps.includes(current);
                    return (
                        <div
                            className={`${classes.stepItem} ${isDisabled ? classes.disabledStep : ""}`}
                            key={current}
                            onClick={!isDisabled ? () => setStep(current) : undefined}
                            style={{
                                cursor: isDisabled ? "not-allowed" : "pointer",
                                pointerEvents: isDisabled ? "none" : "auto",
                                color: isDisabled && "grey"
                            }}
                        >
                            <div
                                className={`${classes.stepIcon} ${isActive ? classes.activeIcon : ""} ${isDisabled ? classes.disabledIcon : ""
                                    }`}
                            >
                                {s.icon}
                            </div>
                            <div
                                className={`${classes.stepLabel} ${isActive ? classes.activeLabel : ""} ${isDisabled ? classes.disabledLabel : ""
                                    }`}
                            >
                                {s.title}
                            </div>
                        </div>
                    );
                })}
            </div> */}



            {/* Wizard Card */}
            <div className={classes.wizardCard} style={{ maxWidth: "1150px" }}>
                <div className={classes.greenHeader} style={{ maxWidth: "1150px" }}>
                    {steps[step - 1].title}

                </div>

                <div className={classes.stepContent} style={{ maxWidth: "1150px", backgroundColor: "white" }}>
                    {renderContent()}
                </div>
            </div>

            {/* Buttons */}
            {/* <div className={classes.stepButtons}>
                <button onClick={handleBack} disabled={step === 1}>
                    Back
                </button>
                <button onClick={handleNext} disabled={step === totalSteps || isNextDisabled}>
                    Next
                </button>
            </div> */}
        </div>
    );
}

export default AddNewPrice;


