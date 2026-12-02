import { useCallback, useEffect, useState } from 'react';
import classes from './OrderSpecification.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import Popupcard from '../../../../UI/cards/Popupcard';
import { api, Button, Form, useFetch } from '../../../../Components/CommonImports/CommonImports';

function OrderSpecification(props) {
  const [defaultValues, setDefaultValues] = useState(props?.selectedItem);
  const [formFields, setFormFields] = useState({});
  const { get, post, response, put } = useFetch({ data: [] });
  const [products, setProducts] = useState([]);
  const [calculatedValues, setCalculatedValues] = useState({
    reamWeight: "",
    sheets: 0,
  });

  useEffect(() => {
    loadInitialData();
  }, [props?.orderType, props?.productCategoryId, defaultValues?.modeOfPacking]);

  const loadInitialData = useCallback(async () => {
    const obj = await post(api + `/orderSpecification/getSpecsBasedOnOrderType`, {
      orderType: props.orderType,
      productCategoryId: props.productCategoryId,
      modeOfPacking: defaultValues.modeOfPacking,
      random: Math.random()
    });
    if (response.ok && obj) {
      setFormFields({ ...obj });
    } else {
      setFormFields({});
    }

    const initialreg = await get(api + `/productMaster/productMaster`);
    if (response.ok && initialreg.length > 0) {
      setProducts(initialreg);
    } else setProducts([]);

  }, []);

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

  function onSubmit() {
    props?.saveDetails("Edit", { ...defaultValues, specStatus: props?.buttonName === "Save" ? "Pending" : "Completed" });
    AlertHandler("Item Spec Updated Successfully", "success");
  }

  const handleEditForOrder = (action, newVal) => {
    setDefaultValues(prev => ({ ...prev, [action]: newVal }));
  };

  // ?? Ream Weight Calculation
  const calculateReamWeight = (values) => {
    const sizeA = parseFloat(values.sizeA ?? 0);
    const sizeB = parseFloat(values.sizeB ?? 1);
    const gsm = parseFloat(values.gsm ?? 0);
    const noOfSheets = parseFloat(values.noOfSheets ?? 0);

    const reamWeightCalculation = (
      Math.round((sizeA * sizeB * gsm * noOfSheets) / 10000000 * 10) / 10
    ).toFixed(1);

    setCalculatedValues({
      reamWeight: reamWeightCalculation,
      sheets: noOfSheets,
    });
  };

  // ?? Run calculation whenever dependent fields change
  useEffect(() => {
    if (defaultValues?.noOfSheets || defaultValues?.gsm || defaultValues?.sizeA || defaultValues?.sizeB) {
      calculateReamWeight({
        sizeA: defaultValues?.sizeA,
        sizeB: defaultValues?.sizeB,
        gsm: defaultValues?.gsm,
        noOfSheets: defaultValues?.noOfSheets,
      });
    }
  }, [defaultValues?.noOfSheets, defaultValues?.gsm, defaultValues?.sizeA, defaultValues?.sizeB]);

  const renderSelect = (field, value, options, uid) => (
    <Form.Group controlId={`${field}${uid}-${Math.random()}`}>
      <Form.Select
        value={value || ""}
        onChange={(e) => handleEditForOrder(field, e.target.value)}
        style={{ minWidth: '120px' }}
      >
        {options.map(({ value, label }, i) => (
          <option key={i} value={value}>{label}</option>
        ))}
      </Form.Select>
    </Form.Group>
  );

  const rows = [
    ...((defaultValues?.modeOfPacking === "Sheet" && formFields?.grain === "YES")
      ? [{ label: "Grain", value: defaultValues?.grain }]
      : []),
    { label: "Packing Type", value: defaultValues?.modeOfPacking },
    ...(defaultValues?.modeOfPacking === "Sheet"
      ? [{
        label: "No Of Sheets",
        value: renderSelect(
          "noOfSheets",
          defaultValues?.noOfSheets,
          formFields?.noOfSheets
            ? formFields.noOfSheets.split(",").map((val) => ({
              value: val,
              label: val.trim(),
            }))
            : [],
          defaultValues?.uniqueId
        )
      }]
      : []),

    ...(formFields?.reamWeight === "YES"
      ? [{ label: "Ream Weight", value: calculatedValues?.reamWeight || "0.0" }]
      : []),

    ...(formFields?.pckType !== "NO"
      ? [{
        label: "Mode Of Packing",
        value: renderSelect(
          "pckType",
          defaultValues?.pckType,
          formFields?.pckType
            ? formFields.pckType.split(",").map((val) => ({
              value: val,
              label: val.trim(),
            }))
            : [],
          defaultValues?.uniqueId
        )
      }]
      : []),

    ...(products?.find(p => p.quality === defaultValues?.productQuality)?.colors?.toLowerCase().trim() === "yes"
      ? [{
        label: "Color Shade",
        value: renderSelect(
          "colorShade",
          defaultValues?.colorShade,
          products?.find(p => p.quality === defaultValues?.productQuality)?.colorShade?.split(",")?.map((val) => ({
            value: val,
            label: val
          })),
          defaultValues?.uniqueId
        )
      }]
      : []),

    ...(formFields?.coreID !== "NO"
      ? [{
        label: "Core Internal Dia.",
        value: renderSelect(
          "coreID",
          defaultValues?.coreID,
          formFields?.coreID ? formFields?.coreID?.split(",")?.map((val) => ({
            value: val.split(" ")[0],
            label: val
          })) : [],
          defaultValues?.uniqueId
        )
      }]
      : []),

    ...(formFields?.reamOD !== "NO"
      ? [{
        label: "Reel Outer Dia. (CM)",
        value: renderSelect(
          "reamOD",
          defaultValues?.reamOD,
          formFields?.reamOD ? formFields?.reamOD?.split(",")?.map((val) => ({
            value: val.split(" ")[0],
            label: val
          })) : [],
          defaultValues?.uniqueId
        )
      }]
      : []),

    ...(formFields?.hsnCode && formFields?.hsnCode === "YES"
      ? [{
        label: "HS Code",
        value: (
          <Form.Group key="hsnCode">
            <Form.Control
              type="text"
              id={`hsnCode-${defaultValues?.uniqueId}`}
              name={`hsnCode`}
              value={defaultValues?.hsnCode}
              onChange={(e) => handleEditForOrder("hsnCode", e.target.value)}
            />
          </Form.Group>
        )
      }]
      : []),

    ...(formFields?.nomenclature && formFields?.nomenclature === "YES"
      ? [{
        label: "NomenClature",
        value: (
          <Form.Group key="nomenclature">
            <Form.Control
              type="text"
              id={`nomenclature-${defaultValues?.uniqueId}`}
              name={`nomenclature`}
              value={defaultValues?.nomenclature}
              onChange={(e) => handleEditForOrder("nomenclature", e.target.value)}
            />
          </Form.Group>
        )
      }]
      : []),

    {
      label: "Special Instructions",
      value: (
        <Form.Group key="specialInstructions">
          <Form.Control
            type="text"
            id={`specialInstructions-${defaultValues?.uniqueId}`}
            name={`specialInstructions`}
            value={defaultValues?.specialInstructions}
            onChange={(e) => handleEditForOrder("specialInstructions", e.target.value)}
          />
        </Form.Group>
      )
    },
  ];

  return (
    <div className={classes.container}>
      <Popupcard title={`Order Specification - ${props?.orderType} || ${props?.productCategoryId == 1 ? "Duplex" : props?.productCategoryId == 2 ? "Kraft" :  props?.productCategoryId == 3  ? "Printing" : "News Print"} || ${defaultValues?.modeOfPacking}`}>
        <div className={classes.responsiveTable}>
          {rows.map((item, i) => (
            <div key={i} style={{ display: "contents" }}>
              <div className={classes.labelCell}>{item.label}</div>
              <div className={classes.valueCell}>{item.value || <em>N/A</em>}</div>
            </div>
          ))}
        </div>
        {(props?.buttonName === "Verify" && defaultValues?.specStatus === "Completed") ? (
          <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 10px" }}>
            <Button>Verified</Button>
          </div>
        ) : (
          !props?.disabledSave && (
            <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 10px" }}>
              <Button variant='primary' onClick={onSubmit} style={{ marginRight: "15px" }}>
                {props?.buttonName || "Save"}
              </Button>
              <Button variant='danger' onClick={props?.onCancel}>Cancel</Button>
            </div>
          )
        )}
      </Popupcard>
    </div>
  );
}

export default OrderSpecification;


// import { useCallback, useEffect, useState } from 'react';
// import classes from './OrderSpecification.module.css';
// import { useSelector, useDispatch } from "react-redux";
// import { alertActions } from '../../../../store/alert-slice';
// import Popupcard from '../../../../UI/cards/Popupcard';
// import { api, Button, Form, useFetch } from '../../../../Components/CommonImports/CommonImports';

// function OrderSpecification(props) {
//     const [defaultValues, setDefaultValues] = useState(props?.selectedItem);
//     const [formFields, setFormFields] = useState({})
//     const { get, post, response, put } = useFetch({ data: [] });
//     const [products, setProducts] = useState([])

//     useEffect(() => {
//         loadInitialData();
//     }, [props?.orderType, props?.productCategoryId, defaultValues?.modeOfPacking])

//     const loadInitialData = useCallback(async () => {
//         const obj = await post(api + `/orderSpecification/getSpecsBasedOnOrderType`, {
//             orderType: props.orderType,
//             productCategoryId: props.productCategoryId,
//             modeOfPacking: defaultValues.modeOfPacking,
//             random: Math.random()
//         })
//         if (response.ok && obj) {
//             setFormFields({ ...obj })
//         } else {
//             setFormFields({})
//         }

//         const initialreg = await get(api + `/productMaster/productMaster`);
//         if (response.ok && initialreg.length > 0) {
//             setProducts(initialreg)
//         } else setProducts([])

//     }, [])

//     const [showAlert, alertMessage, alertVariant] = useSelector((state) => [
//         state.alertProps.showAlert,
//         state.alertProps.alertMessage,
//         state.alertProps.alertVariant,
//     ]);

//     const dispatch = useDispatch();
//     const AlertHandler = (alertContent, alertType) => {
//         dispatch(
//             alertActions.showAlertHandler({
//                 showAlert: !showAlert,
//                 alertMessage: alertContent,
//                 alertVariant: alertType,
//             })
//         );
//     };

//     function onSubmit() {
//         props?.saveDetails("Edit", { ...defaultValues, specStatus: props?.buttonName === "Save" ? "Pending" : "Completed" });
//         AlertHandler("Item Spec Updated Successfully","success")
//     }

//     const handleEditForOrder = (action, newVal) => {
//         setDefaultValues(prev => ({ ...prev, [action]: newVal }));
//     };

//     const renderSelect = (field, value, options, uid) => (
//         <> {console.log("pring===>", field, value, options, uid)}
//             <Form.Group controlId={`${field}${uid}-${Math.random()}`}>
//                 <Form.Select
//                     value={value || ""}
//                     onChange={(e) => handleEditForOrder(field, e.target.value)}
//                     style={{ minWidth: '120px' }}
//                 >
//                     {options.map(({ value, label }, i) => (
//                         <option key={i} value={value}>{label}</option>
//                     ))}
//                 </Form.Select>
//             </Form.Group></>
//     );

//     const rows = [
//         // { label: "Unit", value: defaultValues?.unit },
//         ...((defaultValues?.modeOfPacking === "Sheet" && formFields?.grain === "YES") ? [{ label: "Grain", value: defaultValues?.grain }] : []),
//         { label: "Packing Type", value: defaultValues?.modeOfPacking },
//         ...(defaultValues?.modeOfPacking === "Sheet" ? [{
//             label: "No Of Sheets",
//             value:
//                 renderSelect("noOfSheets", defaultValues?.noOfSheets, formFields?.noOfSheets
//                     ? formFields.noOfSheets.split(",").map((val) => ({
//                         value: val,
//                         label: val.trim(),
//                     }))
//                     : [], defaultValues?.uniqueId)
//         }] : []),

//         ...(formFields?.reamWeight === "YES" ? [{ label: "Ream Weight", value: defaultValues?.reamWeight }] : []),

//         ...(formFields?.pckType !== "NO" ? [{
//             label: "Mode Of Packing",
//             value:
//                 renderSelect("pckType", defaultValues?.pckType, formFields?.pckType
//                     ? formFields.pckType.split(",").map((val) => ({
//                         value: val,
//                         label: val.trim(),
//                     }))
//                     : [], defaultValues?.uniqueId)
//         }] : []),

//         ...(products?.find(p => p.quality === defaultValues?.productQuality)?.colors?.toLowerCase().trim() === "yes"
//             ? [{
//                 label: "Color Shade",
//                 value:
//                     renderSelect("colorShade", defaultValues?.colorShade, products?.find(p => p.quality === defaultValues?.productQuality)?.colorShade?.split(",")?.map((val) => ({
//                         value: val,
//                         label: val
//                     })), defaultValues?.uniqueId)
//             }] : []),

//         ...(formFields?.coreID !== "NO" ? [{
//             label: "Core Internal Dia.",
//             value:
//                 renderSelect("coreID", defaultValues?.coreID, formFields?.coreID ? formFields?.coreID?.split(",")?.map((val) => ({
//                     value: val.split(" ")[0],
//                     label: val
//                 })) : [], defaultValues?.uniqueId)
//         }] : []),

//         ...(formFields?.reamOD !== "NO" ? [{
//             label: "Reel Outer Dia. (CM)",
//             value:
//                 renderSelect("reamOD", defaultValues?.reamOD, formFields?.reamOD ? formFields?.reamOD?.split(",")?.map((val) => ({
//                     value: val.split(" ")[0],
//                     label: val
//                 })) : [], defaultValues?.uniqueId)
//         }] : []),

//         ...(formFields?.hsnCode && formFields?.hsnCode === "YES" ? [{
//             label: "HS Code",
//             value: (
//                 <Form.Group key="hsnCode">
//                     <Form.Control
//                         type="text"
//                         id={`hsnCode-${defaultValues?.uniqueId}`}
//                         name={`hsnCode`}
//                         value={defaultValues?.hsnCode}
//                         onChange={(e) => handleEditForOrder("hsnCode", e.target.value)}
//                     />
//                 </Form.Group>
//             ),
//         }] : []),
//         ...(formFields?.nomenclature && formFields?.nomenclature === "YES" ? [{
//             label: "NomenClature",
//             value: (
//                 <Form.Group key="nomenclature">
//                     <Form.Control
//                         type="text"
//                         id={`nomenclature-${defaultValues?.uniqueId}`}
//                         name={`nomenclature`}
//                         value={defaultValues?.nomenclature}
//                         onChange={(e) => handleEditForOrder("nomenclature", e.target.value)}
//                     />
//                 </Form.Group>
//             ),
//         }] : []),
//         {
//             label: "Special Instructions",
//             value: (
//                 <Form.Group key="specialInstructions">
//                     <Form.Control
//                         type="text"
//                         id={`specialInstructions-${defaultValues?.uniqueId}`}
//                         name={`specialInstructions`}
//                         value={defaultValues?.specialInstructions}
//                         onChange={(e) => handleEditForOrder("specialInstructions", e.target.value)}
//                     />
//                 </Form.Group>
//             ),
//         },
//     ];

//     return (
//         <div className={classes.container}>
//             <Popupcard title={`Order Specification - ${props?.orderType} || ${props?.productCategoryId == 1 ? "Duplex" : props?.productCategoryId == 2 ? "Printing" : "Kraft"} || ${defaultValues?.modeOfPacking}`}>
//                 <div className={classes.responsiveTable}>
//                     {rows.map((item, i) => (
//                         <>
//                             <div className={classes.labelCell}>{item.label}</div>
//                             <div className={classes.valueCell}>{item.value || <em>N/A</em>}</div>
//                         </>
//                     ))}
//                 </div>
//                 {(props?.buttonName === "Verify" && defaultValues?.specStatus === "Completed") ? (
//                 <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 10px" }}>
//                     <Button>Verified</Button>
//                 </div>) : (
//                     !props?.disabledSave && (
//                         <div style={{ display: "flex", justifyContent: "flex-end", padding: "10px 10px" }}>
//                             <Button variant='primary' onClick={onSubmit} style={{ marginRight: "15px" }}>
//                                 {props?.buttonName || "Save"}
//                             </Button>
//                             <Button variant='danger' onClick={props?.onCancel}>Cancel</Button>
//                         </div>
//                     )
//                 )}
//             </Popupcard>
//         </div>
//     );
// }

// export default OrderSpecification;