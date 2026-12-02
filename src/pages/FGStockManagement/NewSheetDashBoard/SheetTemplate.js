import { api, classes, Col, NewTable, Row, SearchCard, SimpleCard, useFetch } from "../../../Components/CommonImports/CommonImports";
import { useCallback, useEffect, useState } from "react";
import ProductDashBoardTable from "./Table/ProductDashBoardTable";
import Spinner from "../../../Components/loader/Spinner";

export default function SheetTemplate() {

    const { post } = useFetch({ data: [] });

    const [waiting, setWaiting] = useState(false);
    const [selectedUnit, setSelectedUnit] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedGsm, setSelectedGsm] = useState(null);
    const [anchorEl, setAnchorEl] = useState(null);

    const searchFields = [

        {
            label: "From Date", name: "fromDate", type: "date"
            , required: true
        },
        { label: "To Date", name: "toDate", type: "date" },
    ];

    const [filters, setFilters] = useState({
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
    const [data2, setData2] = useState([]);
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
        const obj = await post(api + "/reportAnalysis/loadUnitWise", {
            ...updateFilters,
            rand: Math.random()
        })
        if (obj.length > 0) setData3(obj)
        setWaiting(false)
    }, [])

    const showFormHandler = (action, item) => () => {
        if (action === "unit") {
            loadProductWise(item);
        } else if (action === "prod") {
            loadGsmWiseData(item);
        } else if (action === "gsm") {
            loadSizeWiseData(item);
        }
    };

    const loadProductWise = async (item) => {
        setWaiting(true)
        setSelectedUnit(item.unit);
        setSelectedProduct(null);
        setSelectedGsm(null);
        setData([])
        setData1([])
        setData2([])
        const obj = await post(api + "/reportAnalysis/loadCustomerAndProductWise", { ...item, customerName: null, rand: Math.random() })
        if (obj.length > 0) {
            setData(obj)
        }
        setWaiting(false)
    }

    const loadGsmWiseData = async (item) => {
        setWaiting(true)
        setSelectedProduct(item.product);
        setSelectedGsm(null);
        setData1([])
        setData2([])
        const obj = await post(api + "/reportAnalysis/loadCustomerAndProductAndGsmWise", { ...item, rand: Math.random() })
        if (obj.length > 0) {
            setData1(obj)
        }
        setWaiting(false)
    }

    const loadSizeWiseData = async (item) => {
        setWaiting(true)
        setSelectedGsm(item.gsm);
        setData2([])
        const obj = await post(api + "/reportAnalysis/loadCustomerAndProductAndGsmAndSizeWise", { ...item, rand: Math.random() })
        if (obj.length > 0) {
            setData2(obj)
        }
        setWaiting(false)
    }

    const productToShow = selectedUnit ? data : [];
    const gsmToShow = selectedProduct ? data1 : [];
    const sizeToShow = selectedGsm ? data2 : [];

    const handleApplyFilter = async () => {
        setWaiting(true)
        setData([])
        setData1([])
        setData2([])
        setSelectedProduct(null)
        setSelectedGsm(null)
        const obj = await post(api + "/reportAnalysis/loadUnitWise", { ...filters, rand: Math.random() })
        if (obj.length > 0) {
            setData3(obj);
        }
        setWaiting(false)
        handleClose();
    };

    return (
        <div className={classes.container}>
            {waiting && <Spinner />}
            {/* <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ width: "1400px" }}> */}
            <SearchCard title={`Analyse Product Sales ${filters?.fromDate ? ` - From Date : ${new Date(filters?.fromDate)?.toLocaleDateString("en-GB")}` : ""} ${(filters?.toDate && filters?.fromDate) ? `|` : ""} ${filters?.toDate ? `To Date : ${new Date(filters?.toDate)?.toLocaleDateString("en-GB")}` : ""}`} hideMinusBtn={true} />
            {/* </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "20%",
                        width: "50px",
                        height: "40px",
                        cursor: "pointer",
                        marginRight: "25px",
                        marginBottom: "15px",
                    }}
                    onClick={handleFilterClick}
                    title="Filter Options"
                >
                    <FaIcons.FaFilter size={30} style={{ color: Object.values(filters).some((val) => val) ? "red" : "#298a1cff", transition: "transform 0.2s" }} onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")} />
                </div>
            </div>

            <FilterComponent
                anchorEl={anchorEl}
                filters={filters}
                setFilters={setFilters}
                searchFields={searchFields}
                handleApplyFilter={handleApplyFilter}
                handleFilterChange={handleFilterChange}
                handleClose={handleClose}
            /> */}

            {/* --- Product and GSM tables --- */}
            <SimpleCard md={12}>
                <Row>
                    <Col md={6}>
                        <NewTable cols={ProductDashBoardTable(showFormHandler, "Unit")} title="Unit Wise" data={data3} rows={5}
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
                    <Col md={6}>
                        <NewTable cols={ProductDashBoardTable(showFormHandler, "")} title={selectedUnit ? `Unit - ${selectedUnit}` : "Product Wise"} data={productToShow} rows={5} />
                    </Col>
                </Row>
            </SimpleCard>

            <SimpleCard md={12}>
                <Row>
                    <Col md={12}>
                        <NewTable
                            cols={ProductDashBoardTable(showFormHandler, "Product")}
                            title={selectedProduct ? selectedProduct : "GSM Wise"}
                            data={gsmToShow}
                            rows={5}
                        />
                    </Col>
                </Row>
            </SimpleCard>

            {/* --- Size tables --- */}
            <SimpleCard md={12}>
                <Row>
                    <Col md={12}>
                        <NewTable
                            cols={ProductDashBoardTable(showFormHandler, "Gsm")}
                            title={selectedGsm ? `GSM - ${selectedGsm}` : "Size Wise"}
                            data={sizeToShow}
                            rows={5}
                        />
                    </Col>
                </Row>
            </SimpleCard>
        </div>
    );
}
