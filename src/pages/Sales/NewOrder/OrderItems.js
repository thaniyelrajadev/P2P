import React, { useState, useEffect, useCallback } from 'react';
import OrderItemsForm from './OrderItemsForm';
import Table from '../../../Components/tables/Table'
import OrderGridTable from './Table/OrderGridTable';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import OrderFooterTwo from './OrderFooterTwo';
import OfficeUse from './OfficeUse';
import Instruction from './popup/Instruction';
import { Button } from 'react-bootstrap';
import Popupcard from '../../../UI/cards/Popupcard';
import { api, classes, useFetch } from '../../../Components/CommonImports/CommonImports';

const OrderItems = (props) => {
  const { orderItems, selectedPODate, handleEdit, selectedUnit, quality, range, selectedCategory,defaultValue,showCRDate=true } = props;
  const [selectedItem, setSelectedItem] = useState(props?.selectedItem ? props?.selectedItem : {});
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [products, setProducts] = useState(null)

  console.log("selec====>",products)

  useEffect(() => {
    loadInitialData()
  }, [props?.changedNo])

  const loadInitialData = useCallback(async () => {
    const initialreg = await get(api + `/productMaster/productMaster`);
    if (initialreg.length>0) {
      setProducts(initialreg)
    }
  }, []);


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
  // useEffect(() => {
  //   console.log("selectedUnit value item",selectedUnit)


  //     }, [ selectedUnit]);

  //     useEffect(() => {
  //       console.log("range value item",range)


  //         }, [ range]);
  const actions = ["Delete", "Office"];
  const showFormHandler = (rowData, action) => () => {
    if (action === "Instruction") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...rowData },
          modalWidth: '68%',
          modalLeft: '16%',
          selectedForm: (
            <Instruction
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={rowData}
            //   saveDetails = {editDetails}
            />
          ),
          showModal: true,
        })
      );
    }
    if (action === "Delete") {
      // Update the state with the selected item
      // setSelectedItem({ ...rowData });
      handleEdit(action, rowData)
    }
    else if (action === "Office") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...rowData },
          modalWidth: '48%',
          modalLeft: '26%',
          selectedForm: (
            <OfficeUse
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...rowData }}
              handleEdit={handleEdit}
            />
          ),
          showModal: true,
        })
      );
    }
  }

   useEffect(() => { console.log("defaultValueForOrderItem",props.selectedItem) }, [props.selectedItem]) 
  return (
    <>
      {products!=null && 
      <div >
        {/* <Popupcard
          title={`${props?.defaultValue?.customerName || props?.defaultValue?.customers?.customerName || ""} || ${props?.defaultValue?.poNumber || ""}`}
        > */} 
          <OrderItemsForm
            saveOrder={props.saveOrder}
            selectedItem={props.selectedItem}
            selectedUnit={selectedUnit}
            selectedPODate={selectedPODate}
            showFormHandler={showFormHandler}
            products={products}
            handleEdit={handleEdit}
            quality={quality}
            minvalueRange={range}
            custDetails={defaultValue}
            selectedCategory={selectedCategory}
            showCRDate={showCRDate}
            changedNo={Math.random()}></OrderItemsForm>
        {/* </Popupcard> */}
        {/* <div style={{padding:"0 1.5rem"}}>
    <Table data={orderItems} cols={OrderGridTable(showFormHandler,actions)} ></Table>
    <Button onClick={showFormHandler({}, "Instruction")} style={{marginTop:"25px"}}>Instruction</Button>
    </div > */}
        {/*   <OrderFooterTwo
    saveValues = {
    onSubmit={onSubmit}></OrderFooterTwo>
    <OrderFooterOne></OrderFooterOne> */}

      </div>}
    </>
  )
}

export default OrderItems

