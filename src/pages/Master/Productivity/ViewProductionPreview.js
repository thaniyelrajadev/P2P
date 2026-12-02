
import React from "react";

import {
    Card,
    CardContent,
    Typography,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Button
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LayersIcon from "@mui/icons-material/Layers";

import styles from "./ViewProductionPreview.module.css";

const ViewProductionPreview = ({
    rows,
    header,
    onBack
}) => {

    return (

        <div className={styles.container}>

            {/* Top bar: Title + MA No (left)  |  Sets badge + Back (right) */}
            <div className={styles.topBar}>

                <div className={styles.topBarLeft}>
                    <Typography className={styles.title}>
                        View Production
                    </Typography>

                    <span className={styles.divider}>-</span>

                    <Typography className={styles.maTitle}>
                        {header?.maNo}
                    </Typography>
                </div>

                <div className={styles.topBarRight}>
                    <span className={styles.maBadge}>
                        <LayersIcon className={styles.maBadgeIcon} />
                        {header?.totalSets} Sets
                    </span>

                    <Button
                        variant="outlined"
                        startIcon={<ArrowBackIcon />}
                        onClick={onBack}
                        className={styles.backBtn}
                    >
                        Back
                    </Button>
                </div>

            </div>

            {/* MA Header */}

            <Card className={styles.maCard}>

                <CardContent className={styles.maCardContent}>

                    <div className={styles.headerGrid}>

                        <div className={styles.headerItem}>
                            <span className={styles.label}>Product</span>
                            <strong>{header?.product}</strong>
                        </div>

                        <div className={styles.headerItem}>
                            <span className={styles.label}>GSM</span>
                            <strong>{header?.gsm}</strong>
                        </div>

                        <div className={styles.headerItem}>
                            <span className={styles.label}>Total Sets</span>
                            <strong>{header?.totalSets}</strong>
                        </div>

                        <div className={styles.headerItem}>
                            <span className={styles.label}>Deckle Size</span>
                            <strong>{header?.deckleSize}</strong>
                        </div>

                    </div>

                    <div className={styles.infoBar}>
                        The below child reel configuration is common for all{" "}
                        <b>{header?.totalSets}</b> sets.
                    </div>

                </CardContent>

            </Card>

            {/* Child Reel Table */}

            <Card className={styles.tableCard}>

                <div className={styles.tableWrapper}>

                    <Table className={styles.table}>

                        <TableHead>

                            <TableRow className={styles.headRow}>

                                {/* <TableCell>Child Reel</TableCell> */}
                                <TableCell>CC Date</TableCell>
                                <TableCell>Product</TableCell>
                                <TableCell>Product Group</TableCell>
                                <TableCell>GSM</TableCell>
                                <TableCell>Size A</TableCell>
                                <TableCell>Size B</TableCell>
                                <TableCell>Set Weight</TableCell>
                                <TableCell>Set Length</TableCell>

                            </TableRow>

                        </TableHead>

                        <TableBody>

                            {

                                rows.map((row) => (

                                    <TableRow key={row.id} className={styles.bodyRow}>

                                        {/* <TableCell>
                                            <span className={styles.reelTag}>
                                                {row.childReel}
                                            </span>
                                        </TableCell> */}

                                        <TableCell className={styles.mutedCell}>
                                            {row.ccDate}
                                        </TableCell>

                                        <TableCell>{row.product}</TableCell>
                                        <TableCell>{row.productGroup}</TableCell>

                                        <TableCell className={styles.centerCell}>
                                            {row.gsm}
                                        </TableCell>

                                        <TableCell className={styles.centerCell}>
                                            {row.sizeA}
                                        </TableCell>

                                        <TableCell className={styles.centerCell}>
                                            {row.sizeB}
                                        </TableCell>

                                        <TableCell className={styles.weightCell}>
                                            {row.reelWeight} kg
                                        </TableCell>
                                        <TableCell className={styles.weightCell}>
                                            {row.reelLength} m
                                        </TableCell>

                                    </TableRow>

                                ))

                            }

                        </TableBody>

                    </Table>

                </div>

            </Card>

        </div>

    );

};

export default ViewProductionPreview;