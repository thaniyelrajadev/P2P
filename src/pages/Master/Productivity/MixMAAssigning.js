

import React, { useMemo, useState } from "react";

import {
    Typography,
    Button,
    IconButton,
    TextField,
    MenuItem,
    Paper,
    ClickAwayListener
} from "@mui/material";

import { FaFilter } from "react-icons/fa";
import AddIcon from "@mui/icons-material/Add";

import dummyData from "./dummyData";

import {
    groupByMA,
    groupBySet,
    getMAHeader,
    getSetNumbers,
    getMAStatus
} from "./helpers";

import styles from "./ChildProductionAssigning.module.css";

import ViewProductionPreview from "./ViewProductionPreview";
import ChildProductionPreview from "./ChildProductionPreview";
import MAMixTable  from "./MAMixTable";
import { AddCircleOutline } from "@mui/icons-material";

const emptyForm = {
    maNo: "",
    productGroup: "",
    product: "",
    gsm: "",
    sizeA: "",
    sizeB: "",
    deckle: ""
};

const ChildProductionAssigning = () => {

    // MA / reel data now lives in state so we can add / edit / delete rows.
    const [data, setData] = useState(dummyData);

    const [previewRows, setPreviewRows] = useState([]);
    const [previewHeader, setPreviewHeader] = useState(null);
    const [showViewPreview, setShowViewPreview] = useState(false);
    const [showProductionPreview, setShowProductionPreview] = useState(false);

    const [showFilter, setShowFilter] = useState(false);

    const [productionDate, setProductionDate] = useState("");

    const [setStatus, setSetStatus] = useState({});
    const [filter, setFilter] = useState({
        ccDate: "",
        productGroup: "",
        gsm: "",
        product: "",
        status: ""
    });
    const [searchFilter, setSearchFilter] = useState({
        ccDate: "",
        productGroup: "",
        gsm: "",
        product: "",
        status: ""
    });

    const [editableDates, setEditableDates] = useState({});

    // ---- Add / Edit popup state ----
    const [showAddForm, setShowAddForm] = useState(false);
    const [formData, setFormData] = useState(emptyForm);
    const [editingMaNo, setEditingMaNo] = useState(null);

    const groupedMA = useMemo(() => {
        return groupByMA(data);
    }, [data]);

    const { productGroups, uniqueProducts } = useMemo(() => {
        const groups = new Set();
        const products = new Set();

        Object.values(groupedMA).forEach(rows => {
            const header = getMAHeader(rows);

            if (header.productGroup) groups.add(header.productGroup);
            if (header.product) products.add(header.product);
        });

        return {
            productGroups: [...groups],
            uniqueProducts: [...products]
        };
    }, [groupedMA]);

    const sortedMAs = useMemo(() => {
        return Object.entries(groupedMA)
            .filter(([, rows]) => {
                const header = getMAHeader(rows);

                const currentCCDate =
                    editableDates[header.maNo] ||
                    header.oldestCCDate;

                if (
                    filter.ccDate &&
                    currentCCDate !== filter.ccDate
                ) {
                    return false;
                }

                if (
                    filter.productGroup &&
                    header.productGroup !== filter.productGroup
                ) {
                    return false;
                }

                if (
                    filter.product &&
                    header.product !== filter.product
                ) {
                    return false;
                }

                if (
                    filter.gsm &&
                    !String(header.gsm)
                        .toLowerCase()
                        .includes(filter.gsm.toLowerCase())
                ) {
                    return false;
                }
                if (filter.status) {
                    const setNumbers = getSetNumbers(rows);
                    const currentStatus = getMAStatus(
                        header.maNo,
                        setNumbers,
                        setStatus
                    );

                    if (currentStatus !== filter.status) {
                        return false;
                    }
                }

                return true;
            })
            .sort(
                ([, rowsA], [, rowsB]) => {
                    const headerA = getMAHeader(rowsA);
                    const headerB = getMAHeader(rowsB);

                    const dateA =
                        editableDates[headerA.maNo] ||
                        headerA.oldestCCDate;

                    const dateB =
                        editableDates[headerB.maNo] ||
                        headerB.oldestCCDate;

                    return new Date(dateA) - new Date(dateB);
                }
            )
            .map(([maNo, rows]) => {
                const header = getMAHeader(rows);

                return [
                    maNo,
                    {
                        ...header,
                        oldestCCDate:
                            editableDates[maNo] ||
                            header.oldestCCDate
                    }
                ];
            });
    }, [groupedMA, filter, editableDates, setStatus]);

    /*
     * Change CC Date directly from the table.
     */
    const handleCCDateChange = (maNo, newDate) => {
        setEditableDates(prev => ({
            ...prev,
            [maNo]: newDate
        }));
    };

    const handleView = (maNo) => {
        const maRows = groupedMA[maNo];
        const groupedSets = groupBySet(maRows);
        const firstSetNo = Object.keys(groupedSets)[0];
        const firstSetRows = groupedSets[firstSetNo];

        setPreviewRows(firstSetRows);
        setPreviewHeader({
            ...getMAHeader(maRows),
            oldestCCDate:
                editableDates[maNo] ||
                getMAHeader(maRows).oldestCCDate
        });

        setShowViewPreview(true);
    };

    // ---- Add / Edit / Delete handlers ----

    const handleOpenAdd = () => {
        setFormData(emptyForm);
        setEditingMaNo(null);
        setShowAddForm(true);
    };

    const handleEdit = (maNo) => {
        const rows = groupedMA[maNo];
        const header = getMAHeader(rows);

        setFormData({
            maNo: header.maNo,
            productGroup: header.productGroup,
            product: header.product,
            gsm: header.gsm,
            sizeA: header.sizeA,
            sizeB: header.sizeB,
            deckle: header.deckleSize
        });

        setEditingMaNo(maNo);
        setShowAddForm(true);
    };

    const handleDelete = (maNo) => {
        if (!window.confirm(`Delete ${maNo}? This will remove all its sets/reels.`)) {
            return;
        }

        setData(prev => prev.filter(row => row.maNo !== maNo));
    };

    const handleFormChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSaveForm = () => {
        if (!formData.maNo || !formData.productGroup || !formData.product) {
            alert("MA No, Product Group and Product are required.");
            return;
        }

        if (editingMaNo) {
            // Update header-level fields across every row belonging to this MA.
            setData(prev =>
                prev.map(row => {
                    if (row.maNo !== editingMaNo) return row;

                    return {
                        ...row,
                        maNo: formData.maNo,
                        productGroup: formData.productGroup,
                        product: formData.product,
                        gsm: formData.gsm,
                        sizeA: formData.sizeA,
                        sizeB: formData.sizeB,
                        deckle: formData.deckle
                    };
                })
            );
        } else {
            // Create a brand new MA with a single set / single reel.
            const newRow = {
                id: Date.now(),
                childReel: `${formData.maNo}-S1-R1`,
                maNo: formData.maNo,
                setNo: 1,
                productGroup: formData.productGroup,
                product: formData.product,
                gsm: formData.gsm,
                ccDate: new Date().toISOString().slice(0, 10),
                deckle: formData.deckle,
                reelLength: 0,
                sizeA: formData.sizeA,
                sizeB: formData.sizeB,
                grain: "",
                reelWeight: 0,
                orderNumber: ""
            };

            setData(prev => [...prev, newRow]);
        }

        setShowAddForm(false);
        setEditingMaNo(null);
        setFormData(emptyForm);
    };

    if (showViewPreview) {
        return (
            <ViewProductionPreview
                rows={previewRows}
                header={previewHeader}
                onBack={() => setShowViewPreview(false)}
            />
        );
    }

    if (showProductionPreview) {
        return (
            <ChildProductionPreview
                rows={previewRows}
                onBack={() => setShowProductionPreview(false)}
                onApprove={(maNo, setNo) => {
                    setSetStatus(prev => ({
                        ...prev,
                        [`${maNo}_${setNo}`]: "Scheduled"
                    }));
                }}
            />
        );
    }

    return (
        <div className={styles.container}>

            <div className={styles.pageHeader}>

                <div className={styles.topLeftHeaderGroup}>

                    <Typography className={styles.headerTitle}>
                       Manage Mix MA
                    </Typography>

                    {/* <TextField
                        type="date"
                        label="Production Date"
                        size="small"
                        value={productionDate}
                        onChange={(e) =>
                            setProductionDate(e.target.value)
                        }
                        InputLabelProps={{
                            shrink: true
                        }}
                        className={styles.productionDatePicker}
                        sx={{
                            '& .MuiInputBase-input': {
                                padding: '8.5px 14px'
                            }
                        }}
                    /> */}

                </div>

                <div className={styles.filterContainer}>

                    <IconButton onClick={handleOpenAdd}>
                        <AddCircleOutline style={{ color: "#1976d2" }} />
                    </IconButton>

                    <IconButton
                        onClick={() =>
                            setShowFilter(!showFilter)
                        }
                    >
                        <FaFilter
                            style={{
                                color: "#1976d2"
                            }}
                        />
                    </IconButton>

                    {showAddForm && (
                        <ClickAwayListener
                            onClickAway={() => {
                                setShowAddForm(false);
                                setEditingMaNo(null);
                            }}
                        >
                            <Paper className={styles.filterPopup}>

                                <TextField
                                    label="MA No"
                                    size="small"
                                    value={formData.maNo}
                                    onChange={(e) =>
                                        handleFormChange("maNo", e.target.value)
                                    }
                                    fullWidth
                                    disabled={!!editingMaNo}
                                />

                                <TextField
                                    label="Product Group"
                                    size="small"
                                    value={formData.productGroup}
                                    onChange={(e) =>
                                        handleFormChange("productGroup", e.target.value)
                                    }
                                    fullWidth
                                />

                                <TextField
                                    label="Product"
                                    size="small"
                                    value={formData.product}
                                    onChange={(e) =>
                                        handleFormChange("product", e.target.value)
                                    }
                                    fullWidth
                                />

                                <TextField
                                    label="GSM"
                                    size="small"
                                    value={formData.gsm}
                                    onChange={(e) =>
                                        handleFormChange("gsm", e.target.value)
                                    }
                                    fullWidth
                                />

                                <TextField
                                    label="Size A"
                                    size="small"
                                    value={formData.sizeA}
                                    onChange={(e) =>
                                        handleFormChange("sizeA", e.target.value)
                                    }
                                    fullWidth
                                />

                                <TextField
                                    label="Size B"
                                    size="small"
                                    value={formData.sizeB}
                                    onChange={(e) =>
                                        handleFormChange("sizeB", e.target.value)
                                    }
                                    fullWidth
                                />

                                <TextField
                                    label="Deckle Combo"
                                    size="small"
                                    value={formData.deckle}
                                    onChange={(e) =>
                                        handleFormChange("deckle", e.target.value)
                                    }
                                    fullWidth
                                />

                                <div className={styles.filterButtonGroup}>

                                    <Button
                                        variant="outlined"
                                        onClick={() => {
                                            setShowAddForm(false);
                                            setEditingMaNo(null);
                                        }}
                                        className={styles.clearBtn}
                                    >
                                        Cancel
                                    </Button>

                                    <Button
                                        variant="contained"
                                        onClick={handleSaveForm}
                                        className={styles.searchBtn}
                                    >
                                        {editingMaNo ? "Update" : "Add"}
                                    </Button>

                                </div>

                            </Paper>
                        </ClickAwayListener>
                    )}

                    {showFilter && (
                        <ClickAwayListener
                            onClickAway={() =>
                                setShowFilter(false)
                            }
                        >
                            <Paper
                                className={
                                    styles.filterPopup
                                }
                            >

                                <TextField
                                    type="date"
                                    label="CC Date"
                                    size="small"
                                    value={
                                        searchFilter.ccDate
                                    }
                                    onChange={(e) =>
                                        setSearchFilter({
                                            ...searchFilter,
                                            ccDate:
                                                e.target.value
                                        })
                                    }
                                    InputLabelProps={{
                                        shrink: true
                                    }}
                                    fullWidth
                                />

                                <TextField
                                    select
                                    label="Product Group"
                                    size="small"
                                    value={
                                        searchFilter.productGroup
                                    }
                                    onChange={(e) =>
                                        setSearchFilter({
                                            ...searchFilter,
                                            productGroup:
                                                e.target.value
                                        })
                                    }
                                    fullWidth
                                >
                                    <MenuItem value="">
                                        All
                                    </MenuItem>

                                    {productGroups.map(
                                        group => (
                                            <MenuItem
                                                key={group}
                                                value={group}
                                            >
                                                {group}
                                            </MenuItem>
                                        )
                                    )}
                                </TextField>

                                <TextField
                                    select
                                    label="Product"
                                    size="small"
                                    value={
                                        searchFilter.product
                                    }
                                    onChange={(e) =>
                                        setSearchFilter({
                                            ...searchFilter,
                                            product:
                                                e.target.value
                                        })
                                    }
                                    fullWidth
                                >
                                    <MenuItem value="">
                                        All
                                    </MenuItem>

                                    {uniqueProducts.map(
                                        prod => (
                                            <MenuItem
                                                key={prod}
                                                value={prod}
                                            >
                                                {prod}
                                            </MenuItem>
                                        )
                                    )}
                                </TextField>
                                <TextField
                                    select
                                    label="Status"
                                    size="small"
                                    value={
                                        searchFilter.status
                                    }
                                    onChange={(e) =>
                                        setSearchFilter({
                                            ...searchFilter,
                                            status:
                                                e.target.value
                                        })
                                    }
                                    fullWidth
                                >
                                    <MenuItem value="">
                                        All
                                    </MenuItem>

                                    <MenuItem value="Scheduled">
                                        Scheduled
                                    </MenuItem>

                                    <MenuItem value="Partially Scheduled">
                                        Partially Scheduled
                                    </MenuItem>

                                    <MenuItem value="Unplanned">
                                        Unplanned
                                    </MenuItem>
                                </TextField>


                                <TextField
                                    label="GSM"
                                    size="small"
                                    value={
                                        searchFilter.gsm
                                    }
                                    onChange={(e) =>
                                        setSearchFilter({
                                            ...searchFilter,
                                            gsm:
                                                e.target.value
                                        })
                                    }
                                    fullWidth
                                />

                                <div
                                    className={
                                        styles.filterButtonGroup
                                    }
                                >

                                    <Button
                                        variant="outlined"
                                        onClick={() => {
                                            const empty = {
                                                ccDate: "",
                                                productGroup: "",
                                                gsm: "",
                                                product: "",
                                                status: ""
                                            };

                                            setSearchFilter(
                                                empty
                                            );

                                            setFilter(
                                                empty
                                            );

                                            setShowFilter(
                                                false
                                            );
                                        }}
                                        className={
                                            styles.clearBtn
                                        }
                                    >
                                        Clear
                                    </Button>

                                    <Button
                                        variant="contained"
                                        onClick={() => {
                                            setFilter(
                                                searchFilter
                                            );

                                            setShowFilter(
                                                false
                                            );
                                        }}
                                        className={
                                            styles.searchBtn
                                        }
                                    >
                                        Search
                                    </Button>

                                </div>

                            </Paper>
                        </ClickAwayListener>
                    )}

                </div>

            </div>

            <MAMixTable
                rows={sortedMAs}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onCCDateChange={handleCCDateChange}
            />

        </div>
    );
};

export default ChildProductionAssigning;