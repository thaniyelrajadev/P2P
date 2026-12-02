import React, { useMemo } from "react";

import {
    Box,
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

import {
    groupByMA,
    groupBySet,
    getSetColor
} from "./helpers";

import styles from "./ChildProductionPreview.module.css";

const ChildProductionPreview = ({
    rows,
    onBack,
    onApprove // (maNo, setNo) => void   called per-set
}) => {

    const groupedMA = useMemo(() => {
        return groupByMA(rows);
    }, [rows]);

    /**
     * Approve every set across every MA in this preview
     */
    const handleApproveAll = () => {
        Object.entries(groupedMA).forEach(([maNo, maRows]) => {
            const groupedSets = groupBySet(maRows);
            Object.keys(groupedSets).forEach((setNo) => {
                onApprove(maNo, setNo);
            });
        });
    };

    return (

        <div className={styles.container}>

            <Typography className={styles.title}>
                Production Preview
            </Typography>

            {
                Object.entries(groupedMA).map(
                    ([maNo, maRows]) => {

                        const groupedSets = groupBySet(maRows);

                        const sortedSets =
                            Object.entries(groupedSets)
                                .sort(
                                    ([, rowsA], [, rowsB]) =>
                                        rowsB[0].gsm - rowsA[0].gsm
                                );

                        return (

                            <Card key={maNo} className={styles.maCard}>

                                <CardContent>

                                    <Typography className={styles.maTitle}>
                                        {maNo}
                                    </Typography>

                                    {
                                        sortedSets.map(
                                            ([setNo, rows]) => (

                                                <Box
                                                    key={setNo}
                                                    className={styles.setCard}
                                                >

                                                    <div
                                                        className={styles.setHeader}
                                                        style={{
                                                            background: getSetColor(setNo)
                                                        }}
                                                    >

                                                        <Typography className={styles.setTitle}>
                                                            SET {setNo}
                                                        </Typography>

                                                        <Typography>
                                                            GSM : <b>{rows[0].gsm}</b>
                                                        </Typography>

                                                        <Typography>
                                                            Product Group : <b>{rows[0].productGroup}</b>
                                                        </Typography>

                                                        <Button
                                                            size="small"
                                                            variant="contained"
                                                            color="success"
                                                            onClick={() => onApprove(maNo, setNo)}
                                                        >
                                                            Approve Set
                                                        </Button>

                                                    </div>

                                                    <Table size="small">

                                                        <TableHead>
                                                            <TableRow>
                                                                <TableCell>Child Reel</TableCell>
                                                                <TableCell>Product Group</TableCell>
                                                                <TableCell>Product</TableCell>
                                                                <TableCell>GSM</TableCell>
                                                                <TableCell>Size A</TableCell>
                                                                <TableCell>Size B</TableCell>
                                                                <TableCell>Weight</TableCell>
                                                                <TableCell>Length</TableCell>
                                                            </TableRow>
                                                        </TableHead>

                                                        <TableBody>
                                                            {
                                                                rows.map(row => (
                                                                    <TableRow key={row.id}>
                                                                        <TableCell>{row.childReel}</TableCell>
                                                                        <TableCell>{row.productGroup}</TableCell>
                                                                        <TableCell>{row.product}</TableCell>
                                                                        <TableCell>{row.gsm}</TableCell>
                                                                        <TableCell>{row.sizeA}</TableCell>
                                                                        <TableCell>{row.sizeB}</TableCell>
                                                                        <TableCell>{row.reelWeight}</TableCell>
                                                                        <TableCell>{row.reelLength}</TableCell>
                                                                    </TableRow>
                                                                ))
                                                            }
                                                        </TableBody>

                                                    </Table>

                                                </Box>

                                            )
                                        )
                                    }

                                </CardContent>

                            </Card>

                        );
                    }
                )
            }

            <div className={styles.footer}>

                <Button variant="outlined" onClick={onBack}>
                    Back
                </Button>

                <Button
                    variant="contained"
                    color="success"
                    onClick={handleApproveAll}
                >
                    Approve All Sets
                </Button>

            </div>

        </div>

    );

};

export default ChildProductionPreview;