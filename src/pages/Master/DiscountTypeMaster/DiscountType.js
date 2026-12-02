import React, { useState, useEffect, useCallback } from 'react';
import SimpleCard from '../../../UI/cards/SimpleCard';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import AddDiscountType from './AddDiscountType';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import Table from '../../../Components/tables/Table';
import DiscountTypeTable from "./DiscountTypeTable"

const rowWiseFields = 4;
function DiscountType(props) {

  const { get, post, response, loading, error } = useFetch({ data: [] });

  const [title, setTitle] = useState([]);
  const [tableTitles, setTableTitles] = useState({});
  const [template, setTemplate] = useState({ fields: [] });
  const [data, setData] = useState([])

  const loadInitialCustomers = useCallback(async () => {
    const obj = await post(api + "/discountMaster/loadDiscountType", { "rand": Math.random() })
    if (obj.length > 0)
      setData(obj)
    // const obj1 = await post(api + "/formConfigMasterForDiscountType/formConfigMaster", { "rand": Math.random() })
    // if (obj1.length > 0) {
    //   setTitle(obj1)
    // }
  }, [get, response]);

  useEffect(() => { loadInitialCustomers() }, [loadInitialCustomers]) // componentDidMount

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

  const ProductSave = async (values) => {
    const obj = await post(api + "/discountMaster/createDiscountType", values);
    if (response.ok) {
      if (values.discountTypeId) {
        setData(prev => prev.map(p => p.discountTypeId == values.discountTypeId ? obj : p))
        AlertHandler("Discount Type is Updated Successfully", "success")
      } else {
        setData([...data, obj])
        AlertHandler("Discount Type is Created Successfully", "success")
      }
    } else {
      AlertHandler("Discount Type Failed to Save", "danger")
    }
    dispatch(modalActions.hideModalHandler())
  }

  const showFormHandler = (item, action) => async () => {
    console.log(action);
    if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '25%',
          modalLeft: '35%',
          selectedForm: (
            <AddDiscountType
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              ProductSave={ProductSave}
            />
          ),
          showModal: true,
        })
      );
    }
    else if (action === "Edit") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          modalWidth: '25%',
          modalLeft: '35%',
          selectedForm: (
            <AddDiscountType
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              ProductSave={ProductSave}
            />
          ),
          showModal: true,
        })
      );
    }
    // else if (action === "Price") {
    //   const newTemplate = await getForms(item)
    //   dispatch(
    //     modalActions.showModalHandler({
    //       selectedData: { ...item },
    //       selectedForm: (
    //         <FormConfigForm1
    //           onCancel={() => dispatch(modalActions.hideModalHandler())}
    //           selectedItem={{ ...item }}
    //           discountType={item?.discountType}
    //           template={newTemplate}
    //           saveFunction={formSaveFunction}
    //         />
    //       ),
    //       showModal: true,
    //     })
    //   );
    // }
    // else if (action === "Form") {
    //   dispatch(
    //     modalActions.showModalHandler({
    //       selectedData: { ...item },
    //       selectedForm: (
    //         <FormConfigForm
    //           selectedItem={{ ...item }}
    //           onCancel={() => dispatch(modalActions.hideModalHandler())}
    //         />
    //       ),
    //       showModal: true,
    //     })
    //   );
    // }
  };

  const formSaveFunction = async (values) => {
    // const saveUrl = values.transactionId > 0 ? '/documentTransaction/edit' : '/documentTransaction/create'
    // const newTransaction = await post(api + saveUrl, values)
    // if (response.ok) {
    //   if (values.transactionId) {
    //     setFilteredData(filteredData.map((cust) => cust.transactionId === values.transactionId ? values : cust))
    //     dispatch(modalActions.hideModalHandler())
    //     AlertHandler("Transaction Updated Successfully", "success")
    //   } else {
    //     setFilteredData([newTransaction, ...filteredData])
    //     dispatch(modalActions.hideModalHandler())
    //     AlertHandler("Transaction Created Succesfully", "success")
    //   }
    // } else {
    //   dispatch(modalActions.hideModalHandler())
    //   AlertHandler("Transaction Details Failed To Save", "danger")
    // }
  }

  const template1 = {
    fields: [
      {
        title: "Discount Type",
        type: "text",
        name: "discountType",
        contains: "text",
        inpprops: {},
        validationProps: "Discount Type is Required",
      }
    ],
  };

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
  }

  async function onSubmit(values) {
    const orderapi = "/discountMaster/searchDiscountType";
    const returnObject = await post(api + orderapi, { ...values, "random": Math.random() });
    if (returnObject.length > 0) {
        setData(returnObject)
    } else {
        setData([])
    }
  }

  // const getForms = async (values) => {
  //   const loadedLists = await post(api + "/formConfigMasterForDiscountType/getListByDocumentTypeId", { discountTypeId: values?.discountTypeId, rand: Math.random() });
  //   if (response.ok && loadedLists.length > 0)
  //     return handleDocumentType({ ...loadedLists[0], "title": values.discountType })
  //   else {
  //     const dummyTemplate = {
  //       fields: [
  //         { type: "hidden", name: "discountTypeId", contains: "text", inpprops: {} },
  //       ],
  //     };
  //     return dummyTemplate;
  //   }
  // }

  // const handleDocumentType = async (item) => {
  //   const name = item.title;
  //   const filteredTableTiltes = title?.find(doc => doc?.discountTypeMaster?.discountType === name);
  //   setTableTitles(filteredTableTiltes)
  //   const filteredItems = data?.filter(doc => doc?.discountTypeMaster?.discountType === name);
  //   const selectedDocument = title?.find(doc => doc?.discountTypeMaster?.discountType === name);
  //   if (selectedDocument) {
  //     const fields = [
  //       { title: selectedDocument.itemOne, type: "text", name: "itemOne", contains: "text", validationProps: "Value is required", inpprops: {} },
  //       { title: selectedDocument.itemTwo, type: "text", name: "itemTwo", contains: "text", validationProps: "Value is required", inpprops: {} },
  //       { title: selectedDocument.itemThree, type: "text", name: "itemThree", contains: "text", validationProps: "Value is required", inpprops: {} },
  //       { title: selectedDocument.itemFour, type: "text", name: "itemFour", contains: "text", validationProps: "Value is required", inpprops: {} },
  //       { title: selectedDocument.itemFive, type: "text", name: "itemFive", contains: "text", validationProps: "Value is required", inpprops: {} },
  //       { title: selectedDocument.itemSix, type: "text", name: "itemSix", contains: "text", validationProps: "Value is required", inpprops: {} },
  //       { title: selectedDocument.itemSeven, type: "text", name: "itemSeven", contains: "text", validationProps: "Value is required", inpprops: {} },
  //       { title: selectedDocument.itemEight, type: "text", name: "itemEight", contains: "text", validationProps: "Value is required", inpprops: {} },
  //       { title: selectedDocument.itemNine, type: "date", name: "itemNine", contains: "date", validationProps: "Value is required", inpprops: {} },
  //       { title: selectedDocument.itemTen, type: "date", name: "itemTen", contains: "date", validationProps: "Value is required", inpprops: {} }, {
  //         title: selectedDocument.itemEleven,
  //         type: "date",
  //         name: "itemEleven",
  //         contains: "date",
  //         inpprops: {
  //           // md:4,itemSixitemSix itemEleven
  //         },
  //       }, {
  //         title: selectedDocument.itemTwelve,
  //         type: "date",
  //         name: "itemTwelve",
  //         contains: "date",
  //         inpprops: {
  //           // md:4, 
  //         },
  //       }, {
  //         title: selectedDocument.itemThirteen,
  //         type: "select",
  //         name: "itemThirteen",
  //         contains: "select",
  //         options: [{ value: "", label: "Select" }],
  //         validationProps: "Value is Required"
  //       }, {
  //         title: selectedDocument.itemFourteen,
  //         type: "select",
  //         name: "itemFourteen",
  //         contains: "select",
  //         options: [{ value: "", label: "Select" }],
  //         validationProps: "Value is Required"
  //       }, {
  //         title: selectedDocument.itemFifteen,
  //         type: "mulitioptions",
  //         name: "itemFifteen",
  //         contains: "mulitioptions",
  //         options: [{ value: "", label: "Select" }],
  //         validationProps: "Value is Required"
  //       },
  //       {
  //         title: selectedDocument.itemSixteen,
  //         type: "mulitioptions",
  //         name: "itemFifteen",
  //         contains: "mulitioptions",
  //         options: [{ value: "", label: "Select" }],
  //         validationProps: "Value is Required"
  //       },
  //     ];

  //     const filteredFields = fields?.filter(field => field.title && field.title.trim() !== "");
  //     const newTemplate = {
  //       fields: [
  //         ...filteredFields,
  //         { type: "hidden", name: "discountTypeId", contains: "text", inpprops: {} },
  //       ],
  //     };
  //     setTemplate(newTemplate);
  //     return newTemplate;
  //   } else {
  //     const dummyTemplate = {
  //       fields: [
  //         { type: "hidden", name: "discountTypeId", contains: "text", inpprops: {} },
  //       ],
  //     };
  //     return dummyTemplate;
  //   }
  // };

  return (
    <div className={classes.container} >
      <SearchCard
        title="Discount Type Search"
        buttonName="Add"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template1}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search" /> </SearchCard>
      <SimpleCard md={12}>
        <Table cols={DiscountTypeTable(showFormHandler)}
          data={data} striped
          rows={10} />
      </SimpleCard>
    </div>
  );
}

export default DiscountType;







//  const [unit, setUnit] = useState([
//       { value: "", label: "Select" },
//       { value: "PM 1", label: "PM 1" },
//       { value: "PM 2", label: "PM 2" },
//       { value: "PM 3", label: "PM 3" },
//       { value: "PM 4", label: "PM 4" },
//       { value: "PM 5", label: "PM 5" },]);
//     const [gsm, setGsm] = useState([
//       { value: "", label: "Select" },
//       { value: "0-45", label: "0-45" },
//       { value: "46-90", label: "46-90" },
//       { value: "91-250", label: "91-250" },
//       { value: "251-400", label: "251-400" },
//        { value: "All Range", label: "All Range" },
//     ]);