import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../Master.module.css';
import Popupcard from '../../../../UI/cards/Popupcard';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { alertActions } from '../../../../store/alert-slice';

const rowWiseFields = 3;
function NewProduct(props) {

  const { notButtonShow } = props;
  const [prevWatchValues, setPrevWatchValues] = useState([])
  const [colorShade, showColorShade] = useState(true)
  const [defaultValues, setDefaultValues] = useState(props.selectedItem ? props.selectedItem : {})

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

  const template = {
    fields: [
      {
        title: 'Product Category',
        type: 'select',
        name: 'productCategoryId',
        contains: 'Select',
        options: props?.productCategory,
        validationProps: "Product Category is Required"
      },
      {
        title: 'Machine',
        type: 'select',
        name: 'machineName',
        contains: 'Select',
        options: [
          { value: '', label: 'Select' },
          { value: 'PM 1', label: 'PM 1' },
          { value: 'PM 2', label: 'PM 2' },
          { value: 'PM 3', label: 'PM 3' },
          { value: 'PM 4', label: 'PM 4' },
          { value: 'PM 5', label: 'PM 5' },
        ],
        validationProps: "Primary Machine is Required"
      },
      {
        title: "Colors",
        type: "select",
        name: "colors",
        contains: "select",
        options: [{ value: "Yes", label: "Yes" }, { value: "No", label: "No" }],
      },
      ...(colorShade ? [{
        title: 'Color Shade',
        type: 'searchMultipleSelected',
        name: 'colorShade',
        contains: 'searchMultipleSelected', //mulitioptions
        options: [
          { value: 'White', label: 'White' },
          { value: 'Golden Yellow', label: 'Golden Yellow' },
          { value: 'Yellow', label: 'Yellow' },
          { value: 'Pink', label: 'Pink' },
          { value: 'Natural', label: 'Natural' },
        ],
        validationProps: "Color Shade is Required"
      }] : []),
      {
        title: "Product Code",
        type: "text",
        name: "productCode",
        contains: "text",
        inpprops: {
        },
        validationProps: "Product Code is Required"
      },
      {
        title: "Quality",
        type: "text",
        name: "quality",
        contains: "text",
        inpprops: {

        },
        validationProps: "Quality is Required"
      },

      {
        title: "GST %",
        type: "text",
        name: "gstPercentage",
        contains: "text",
        inpprops: {

        },
        validationProps: "GST % is Required"
      },
      {
        title: "GSM Values (Comma Separated)",
        type: "textarea",
        name: "gsmValues",
        contains: "textarea",
        inpprops: {

        },
        validationProps: "GSM Value is Required"
      },
      {
        title: "Min. Reel Qty (MT)",
        type: "text",
        name: "minReelQty",
        contains: "text",
        inpprops: {

        },
      },
      {
        title: "Min. Sheet Qty (MT)",
        type: "text",
        name: "minSheetQty",
        contains: "text",
        inpprops: {

        },
      },
      {
        title: 'UOM',
        type: 'select',
        name: 'uom',
        contains: 'select', //mulitioptions
        options: [
          { value: 'CM', label: 'CM' },
          { value: 'inches', label: 'Inches' },
        ],
      },
      {
        title: "Size A Min.",
        type: "text",
        name: "sizeaMin",
        contains: "text",
        inpprops: {

        },
      },
      {
        title: "Size A Max.",
        type: "text",
        name: "sizeaMax",
        contains: "text",
        inpprops: {

        },
      },
      {
        title: "Size B Min.",
        type: "text",
        name: "sizebMin",
        contains: "text",
        inpprops: {

        },
      },
      {
        title: "Size B Max.",
        type: "text",
        name: "sizebMax",
        contains: "text",
        inpprops: {

        },
      },
      {
        title: "Size A Min. Reel",
        type: "text",
        name: "sizeaMinReel",
        contains: "text",
        inpprops: {

        },
      },
      {
        title: "Size A Max. Reel",
        type: "text",
        name: "sizeaMaxReel",
        contains: "text",
        inpprops: {

        },
      },
      {
        title: "Machine2 (Comma Separated)",
        type: "textarea",
        name: "machineName2",
        contains: "textarea",
        inpprops: {
        },
      },
      {
        title: "Gsm Range Group",
        type: "select",
        name: "groupId",
        contains: "select",
        options: props?.gsmRangeGroup,
        // validationProps:"Value is Required"
      },
      ...(props?.selectedItem?.id ? [{
        title: "Status",
        type: "select",
        name: "status",
        contains: "select",
        options: [{ value: "Active", label: "Active" }, { value: "In-Active", label: "In-Active" }]
      }] : []),
      {
        title: "HSN Code",
        type: "text",
        name: "hsnCode",
        contains: "text",
        inpprops: {

        },
      },
      {
        title: 'Same Sheet And Reel price',
        type: 'select',
        name: 'isEqualSheetnReel',
        contains: 'Select',
        options: [
          { value: true, label: 'Yes' },
          { value: false, label: 'No' },

        ]
      },
       {
        title: "Order Sequence",
        type: "text",
        name: "orderSequence",
        contains: "text",
        inpprops: {

        },
      },
      // {
      //   type: "hidden",
      //   name: "region",
      //   contains: "text",
      //   inpprops: {
      //     minlength: 0,
      //     maxlength: 999999,
      //   },
      // },
      {
        type: "hidden",
        name: "id",
        contains: "text",
        inpprops: {
          minlength: 0,
          maxlength: 999999,
        },
      },
    ],
  };

  const loadCust = (color) => {
    showColorShade(color === "Yes")
  }

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    if (watchValues.some((values, index) =>
      values !== prevWatchValues[index] &&
      values !== "" &&
      values !== undefined
    )) {
      loadCust(watchValues[0]);
      setPrevWatchValues([...watchValues])
    }

  }
  async function onSubmit(values) {

    if (values.machineName2 && values.machineName2
      .split(",")
      .map(item => item.trim().toUpperCase()) // trim each machine name
      .includes(values.machineName)) {
      AlertHandler("Unit Name Must be Unique", "danger");
      setDefaultValues({ ...values, machineName2: "" })
      return;
    }
    if (values.colors === "No") {
      values.colorShade = null
    } else {
      values.colorShade = values.colorShade.map((selected) => selected?.value).join(",");
    }
    props.ProductSave({ ...values });
  }

  return (
    <div className={classes.container}>
      <Popupcard
        title={props?.selectedItem?.id ? "Edit Product" : "New Product"}

      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
          watchFields={["colors"]}
          // rowcolumns={rowcolumns}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          defaultValues={defaultValues}
          buttonName={notButtonShow ? "" : "Save"}

        ></CreateForm>


      </Popupcard>

    </div>
  );
}

export default NewProduct;


