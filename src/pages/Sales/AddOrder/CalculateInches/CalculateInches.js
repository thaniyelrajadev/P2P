import { useCallback, useEffect, useState } from 'react';
import classes from './CalculateInches.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import Popupcard from '../../../../UI/cards/Popupcard';
import { api, Button, Form, useFetch } from '../../../../Components/CommonImports/CommonImports';

function CalculateInches(props) {
    const [defaultValues, setDefaultValues] = useState(props?.selectedItem);
    const [calculatedValues, setCalculatedValues] = useState({
        cm: "",
        inches: 0,
    });

    const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
        state.alertProps.showAlert,
        state.alertProps.alertMessage,
        state.alertProps.alertVariant,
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

    const handleEditForOrder = (action, newVal) => {
        setDefaultValues(prev => ({ ...prev, "inches": newVal }));
    };

    // ?? Ream Weight Calculation
    const calculateReamWeight = (inches) => {
        const cmValue = parseFloat(inches) * 2.54;
        setCalculatedValues({
            cm: cmValue,
            inches: inches,
        });
    };

    useEffect(() => {
        if (defaultValues?.inches) {
            calculateReamWeight(defaultValues?.inches);
        }
    }, [defaultValues?.inches]);

    const rows = [

        {
            label: "Inches",
            value: (
                <Form.Control
                    type="number"
                    value={defaultValues?.inches || ""}
                    onChange={(e) => handleEditForOrder("inches", e.target.value)}
                    placeholder="Enter inches"
                />
            )
        },
        { label: "CM", value: calculatedValues?.cm || "0.0" }

    ];

    return (
        <div className={classes.container}>
            <Popupcard title='Calculate Inches to CM'>
                <div className={classes.responsiveTable}>
                    {rows.map((item, i) => (
                        <div key={i} className={classes.row}>
                            <div className={classes.labelCell}>{item.label}</div>
                            <div className={classes.valueCell}>{item.value || <em>N/A</em>}</div>
                        </div>
                    ))}
                </div>
            </Popupcard>
        </div>
    );
}

export default CalculateInches;