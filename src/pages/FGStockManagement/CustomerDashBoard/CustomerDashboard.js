import { api, classes, Col, NewTable, Row, SearchCard, SimpleCard, useFetch } from "../../../Components/CommonImports/CommonImports";
import { useCallback, useEffect, useState } from "react";
import CustomerDashBoardTable from "./Table/CustomerDashBoardTable";
import Spinner from "../../../Components/loader/Spinner";

export default function CustomerDashboard() {

    const { post, get } = useFetch({ data: [] });

    const [waiting, setWaiting] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [anchorEl, setAnchorEl] = useState(null);
    // const [consigneName, setConsigneName] = useState([{ value: "", label: "Select" }])

    const searchFields = [
        // {
        //     label: "Customer Name",
        //     name: "dealerDirectCustomer",
        //     type: "select",
        //     options: consigneName,
        //     required: true
        // },
        {
            label: "Unit",
            name: "unit",
            type: "select",
            options: [
                // { value: "PM 1", label: "PM 1" },
                { value: "PM 2", label: "PM 2" },
                // { value: "PM 3", label: "PM 3" },
                { value: "PM 4", label: "PM 4" },
                // { value: "PM 5", label: "PM 5" },
                { value: "All", label: "All" },
              ],
            required: true
        },
        {
            label: "From Date", name: "fromDate", type: "date"
            , required: true
        },
        { label: "To Date", name: "toDate", type: "date" },
    ];

    const [filters, setFilters] = useState({
        unit: "All",
        fromDate: "",
        toDate: "",
    });

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleFilterClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const [data, setData] = useState([]);
    const [data1, setData1] = useState([]);
    const [data3, setData3] = useState([]);

    useEffect(() => {
        loadInitialData()
    }, [])

    const loadInitialData = useCallback(async () => {
       setWaiting(true)
        const fromDate = new Date();
        const toDate = new Date();
        fromDate.setMonth(toDate.getMonth() - 1);
         const updateFilters = {
            ...filters, fromDate: fromDate.toISOString().split("T")[0],
            toDate: toDate.toISOString().split("T")[0],
        }
        setFilters(updateFilters);
        const obj = await post(api + "/reportAnalysis/loadCustomerWise", {
            ...updateFilters,
            rand: Math.random()
        })
        if(obj.length>0) setData3(obj)
        setWaiting(false)
    }, [])

    const showFormHandler = (action, item) => () => {
        if (action === "customer") {
            loadProductWise(item);
        } else if (action === "prod") {
            loadGsmWiseData(item);
        }
    };

    const loadProductWise = async (item) => {
        setWaiting(true)
        setSelectedCustomer(item.customerName);
        setSelectedProduct(null);
        setData([])
        setData1([])
        const obj = await post(api + "/reportAnalysis/loadCustomerAndProductWise", { ...item, rand: Math.random() })
        if (obj.length > 0) {
            setData(obj)
        }
        setWaiting(false)
    }

    const loadGsmWiseData = async (item) => {
        setWaiting(true)
        setSelectedProduct(item.product);
        setData1([])
        const obj = await post(api + "/reportAnalysis/loadCustomerAndProductAndGsmWise", { ...item, rand: Math.random() })
        if (obj.length > 0) {
            setData1(obj)
        }
        setWaiting(false)
    }

    const productToShow = selectedCustomer ? data : [];
    const gsmToShow = selectedProduct ? data1 : [];

    const handleApplyFilter = async () => {
        setWaiting(true)
        setData([])
        setData1([])
        setSelectedProduct(null)
        setSelectedCustomer(null)
        setData3([]);
        const obj = await post(api + "/reportAnalysis/loadCustomerWise", { ...filters, rand: Math.random() })
        if (obj.length > 0) {
            setData3(obj);
        }
        setWaiting(false)
        handleClose();
    };

    return (
        <div className={classes.container}>
            {waiting && <Spinner />}
            <SearchCard title={`Analyse Customer Orders ${filters?.fromDate ? ` - From Date : ${new Date(filters?.fromDate)?.toLocaleDateString("en-GB")}` : ""} ${(filters?.toDate && filters?.fromDate) ? `|` : ""} ${filters?.toDate ? `To Date : ${new Date(filters?.toDate)?.toLocaleDateString("en-GB")}` : ""}`} hideMinusBtn={true} />
            {/* --- Product and GSM tables --- */}
            <SimpleCard md={12}>
                <Row>
                    <Col md={12}>
                        <NewTable
                            cols={CustomerDashBoardTable(showFormHandler, "Customer")}
                            title="Customer Wise"
                            data={data3}
                            rows={5}
                            anchorEl={anchorEl}
                            filters={filters}
                            setFilters={setFilters}
                            searchFields={searchFields}
                            handleApplyFilter={handleApplyFilter}
                            handleFilterChange={handleFilterChange}
                            handleClose={handleClose}
                            handleFilterClick={handleFilterClick}
                        />
                    </Col>
                </Row>
            </SimpleCard>

            <SimpleCard md={12}>
                <Row>
                    <Col md={12}>
                        <NewTable cols={CustomerDashBoardTable(showFormHandler, "")} title={selectedCustomer ? ` ${selectedCustomer}` : "Product Wise"} data={productToShow} rows={5} />
                    </Col>
                </Row>
            </SimpleCard>

            {/* --- Size tables --- */}
            <SimpleCard md={12}>
                <Row>
                    <Col md={12}>
                        <NewTable
                            cols={CustomerDashBoardTable(showFormHandler, "Product")}
                            title={selectedProduct ? selectedProduct : "GSM Wise"}
                            data={gsmToShow}
                            rows={5}
                        />
                    </Col>
                </Row>
            </SimpleCard>
        </div>
    );
}
