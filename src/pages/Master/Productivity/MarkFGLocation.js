import React, { useMemo, useState } from "react";
import Barcode from "react-barcode";
import {
    FaMapMarkedAlt,
    FaPrint,
    FaSearch,
    FaArrowLeft,
    FaSave,
    FaWarehouse,
    FaTimes,
    FaCheckCircle,
} from "react-icons/fa";
import classes from "./PalletLocationAllocation.module.css";

const PalletLocationAllocation = () => {

    const [currentView, setCurrentView] = useState("list");

    const [selectedPallet, setSelectedPallet] = useState(null);

    const [selectedZone, setSelectedZone] = useState("");

    const [selectedLocation, setSelectedLocation] = useState("");

    const [showSticker, setShowSticker] = useState(false);

    const [search, setSearch] = useState("");

    const palletData = [

        {
            palletNo: "PLT240001",
            orderNo: "ORD1001",
            customer: "ABC Printing",
            product: "Maplitho",
            gsm: 70,
            sizeA: 23,
            sizeB: 36,
            shade: "White",
            finish: "Matt",
            weight: 845,
            bundles: 16
        },

        {
            palletNo: "PLT240002",
            orderNo: "ORD1002",
            customer: "ABC Printing",
            product: "Maplitho",
            gsm: 70,
            sizeA: 23,
            sizeB: 36,
            shade: "White",
            finish: "Matt",
            weight: 812,
            bundles: 14
        },

        {
            palletNo: "PLT240003",
            orderNo: "ORD1003",
            customer: "Global Papers",
            product: "Art Paper",
            gsm: 120,
            sizeA: 25,
            sizeB: 36,
            shade: "Cream",
            finish: "Gloss",
            weight: 720,
            bundles: 12
        },

        {
            palletNo: "PLT240004",
            orderNo: "ORD1004",
            customer: "Sun Paper",
            product: "Kraft",
            gsm: 80,
            sizeA: 20,
            sizeB: 30,
            shade: "Brown",
            finish: "Natural",
            weight: 640,
            bundles: 10
        }

    ];

    const existingStock = [

        {
            palletNo: "PLT220011",
            product: "Maplitho",
            gsm: 70,
            sizeA: 23,
            sizeB: 36,
            zone: "Zone-A",
            location: "A-01-01"
        },

        {
            palletNo: "PLT220012",
            product: "Maplitho",
            gsm: 70,
            sizeA: 23,
            sizeB: 36,
            zone: "Zone-A",
            location: "A-01-02"
        },

        {
            palletNo: "PLT220013",
            product: "Art Paper",
            gsm: 120,
            sizeA: 25,
            sizeB: 36,
            zone: "Zone-C",
            location: "C-04-01"
        }

    ];

    const locations = {

        "Zone-A": [
            "A-01-01",
            "A-01-02",
            "A-01-03",
            "A-01-04"
        ],

        "Zone-B": [
            "B-01-01",
            "B-01-02",
            "B-02-01",
            "B-02-02"
        ],

        "Zone-C": [
            "C-01-01",
            "C-02-01",
            "C-03-01",
            "C-04-01"
        ]

    };

    const filteredPallets = useMemo(() => {

        return palletData.filter(item =>

            item.product.toLowerCase().includes(search.toLowerCase()) ||

            item.customer.toLowerCase().includes(search.toLowerCase()) ||

            item.orderNo.toLowerCase().includes(search.toLowerCase())

        );

    }, [search]);

    const matchedLocations = useMemo(() => {

        if (!selectedPallet) return [];

        return existingStock.filter(item =>

            item.product === selectedPallet.product &&

            item.gsm === selectedPallet.gsm &&

            item.sizeA === selectedPallet.sizeA &&

            item.sizeB === selectedPallet.sizeB

        );

    }, [selectedPallet]);

    const handleAllocate = (row) => {

        setSelectedPallet(row);

        setSelectedZone("");

        setSelectedLocation("");

        setCurrentView("allocation");

    };

    const handleSave = () => {

        if (!selectedZone || !selectedLocation) {

            alert("Select Zone and Location");

            return;

        }

        setShowSticker(true);

    };

    return (

        <div className={classes.container}>

            {currentView === "list" && (

                <>

                    <div className={classes.header}>

                        <h4>

                            Mark FG Location

                        </h4>
                        <div className={classes.searchBox}>

                            <FaSearch />

                            <input

                                placeholder="Search Product / Customer / Order"

                                value={search}

                                onChange={(e) => setSearch(e.target.value)}

                            />

                        </div>

                    </div>

                    <div className={classes.tableWrapper}>

                        <table className={classes.table}>

                            <thead>

                                <tr>

                                    <th>Pallet</th>

                                    <th>Order</th>

                                    <th>Customer</th>

                                    <th>Product</th>

                                    <th>GSM</th>

                                    <th>Size A</th>

                                    <th>Size B</th>

                                    <th>Shade</th>

                                    <th>Finish</th>

                                    <th>Bundles</th>

                                    <th>Weight</th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {filteredPallets.map(row => (

                                    <tr key={row.palletNo}>

                                        <td>{row.palletNo}</td>

                                        <td>{row.orderNo}</td>

                                        <td>{row.customer}</td>

                                        <td>{row.product}</td>

                                        <td>{row.gsm}</td>

                                        <td>{row.sizeA}</td>

                                        <td>{row.sizeB}</td>

                                        <td>{row.shade}</td>

                                        <td>{row.finish}</td>

                                        <td>{row.bundles}</td>

                                        <td>{row.weight} kg</td>

                                        <td>

                                            <button

                                                className={classes.allocateBtn}

                                                onClick={() => handleAllocate(row)}

                                            >

                                                <FaMapMarkedAlt />

                                                Allocate

                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </>

            )}
            {currentView === "allocation" && (

                <>

                    <div className={classes.topBar}>

                        <button
                            className={classes.backBtn}
                            onClick={() => setCurrentView("list")}
                        >
                            <FaArrowLeft />
                            Back
                        </button>

                        <h4>Allocate Storage Location</h4>

                    </div>

                    <div className={classes.matchCard}>

                        <h3>Allocate Storage Location</h3>

                        <table className={classes.table}>

                            <thead>

                                <tr>

                                    <th>Pallet</th>
                                    <th>Order No</th>
                                    <th>Customer</th>
                                    <th>Product</th>
                                    <th>GSM</th>
                                    <th>Size</th>
                                    <th>Zone</th>
                                    <th>Location</th>
                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                <tr>

                                    <td>{selectedPallet.palletNo}</td>

                                    <td>{selectedPallet.orderNo}</td>

                                    <td>{selectedPallet.customer}</td>

                                    <td>{selectedPallet.product}</td>

                                    <td>{selectedPallet.gsm}</td>

                                    <td>{selectedPallet.sizeA} × {selectedPallet.sizeB}</td>

                                    <td>

                                        <select
                                            value={selectedZone}
                                            onChange={(e) => {

                                                setSelectedZone(e.target.value);

                                                setSelectedLocation("");

                                            }}
                                        >

                                            <option value="">Select Zone</option>

                                            {Object.keys(locations).map(zone => (

                                                <option key={zone} value={zone}>

                                                    {zone}

                                                </option>

                                            ))}

                                        </select>

                                    </td>

                                    <td>

                                        <select
                                            value={selectedLocation}
                                            onChange={(e) => setSelectedLocation(e.target.value)}
                                        >

                                            <option value="">Select Location</option>

                                            {selectedZone &&
                                                locations[selectedZone].map(loc => (

                                                    <option key={loc} value={loc}>

                                                        {loc}

                                                    </option>

                                                ))
                                            }

                                        </select>

                                    </td>

                                    <td>

                                        <button
                                            className={classes.saveBtn}
                                            onClick={handleSave}
                                        >
                                            <FaPrint />
                                            Print
                                        </button>

                                    </td>

                                </tr>

                            </tbody>

                        </table>

                    </div>

                    <div className={classes.matchCard}>

                        <h4>Existing Stock of Same Product</h4>

                        <table className={classes.table}>

                            <thead>

                                <tr>

                                    <th>Pallet</th>

                                    <th>Product</th>

                                    <th>GSM</th>

                                    <th>Size</th>

                                    <th>Zone</th>

                                    <th>Location</th>

                                </tr>

                            </thead>

                            <tbody>

                                {matchedLocations.length === 0 ? (

                                    <tr>

                                        <td colSpan="6">

                                            No Existing Stock Found

                                        </td>

                                    </tr>

                                ) : (

                                    matchedLocations.map(item => (

                                        <tr key={item.palletNo}>

                                            <td>{item.palletNo}</td>

                                            <td>{item.product}</td>

                                            <td>{item.gsm}</td>

                                            <td>{item.sizeA} × {item.sizeB}</td>

                                            <td>{item.zone}</td>

                                            <td>{item.location}</td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>



                </>

            )}
            {showSticker && (

                <div className={classes.finalizedLabelOverlay}>

                    <div className={classes.smallSticker}>

                        <div className={classes.profileHeader}>

                            <h4>

                                Location Sticker

                            </h4>

                            <button onClick={() => setShowSticker(false)}>×</button>

                        </div>

                        <div className={classes.smallStickerBody}>

                            <div className={classes.locationBox}>

                                <div className={classes.locationLabel}>
                                    Storage Location
                                </div>

                                <div className={classes.locationValue}>
                                    {selectedLocation}
                                </div>

                                <div className={classes.zoneValue}>
                                    {selectedZone}
                                </div>

                            </div>

                            <hr />

                            <table>

                                <tbody>

                                    <tr>

                                        <td>Order</td>

                                        <td>{selectedPallet.orderNo}</td>

                                    </tr>

                                    <tr>

                                        <td>Product</td>

                                        <td>{selectedPallet.product}</td>

                                    </tr>

                                    <tr>

                                        <td>GSM</td>

                                        <td>{selectedPallet.gsm}</td>

                                    </tr>

                                    <tr>

                                        <td>Size</td>

                                        <td>{selectedPallet.sizeA} × {selectedPallet.sizeB}</td>

                                    </tr>

                                </tbody>

                            </table>

                            <div className={classes.barcodeSection}>

                                <Barcode

                                    value={`${selectedPallet.orderNo}-${selectedLocation}`}

                                    width={1.2}

                                    height={45}

                                    fontSize={10}

                                />

                            </div>

                            <button

                                className={classes.printButton}

                                onClick={() => window.print()}

                            >

                                <FaPrint />

                                Print Sticker

                            </button>

                        </div>

                    </div>

                </div>

            )}
        </div>

    );

};

export default PalletLocationAllocation;