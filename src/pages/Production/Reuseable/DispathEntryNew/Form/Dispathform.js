import React, { useState, useEffect, useCallback } from 'react';
import Table from '../../../../../Components/tables/Table';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../../store/alert-slice';
import modelActions from '../../../../../store/modal-Slice';
import Dispathitemform from './Dispathitemform';
import Dispathentrynewtable from '../Table/Dispathentrynewtable'

const Dispathform = (props) => {
  const { dispathItem,  selectedPODate, handleEdit, selectedUnit, quality, range, selectedCategory  } = props;
  const [selectedItem, setSelectedItem] = useState({});
  const [data, setData] = useState ([
   
]);
const  customerSave = (entry)=>{

    setData([entry])
    AlertHandler("Region Created Succesfully","success")
  }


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
  useEffect(() => {
    console.log("selectedUnit value item",selectedUnit)
   
    
      }, [ selectedUnit]);

      useEffect(() => {
        console.log("range value item",range)
       
        
          }, [ range]);
  const actions = ["Delete","Office"];
  const showFormHandler = (rowData, action) => () => {
    if (action === "Delete") {
      // Update the state with the selected item
      setSelectedItem({...rowData});
      handleEdit(action,rowData)
    }
    // else if (action === "Office") {
    //   dispatch(
    //     modalActions.showModalHandler({
    //       selectedData: { ...rowData },
    //       modalWidth: '48%',
    //     modalLeft: '26%',
    //       selectedForm: (
    //         <OfficeUse
    //           onCancel={()=>dispatch(modalActions.hideModalHandler())}
    //           selectedItem={{...rowData}}
    //           handleEdit={handleEdit}
    //         />
    //       ),
    //       showModal: true,
    //     })
    //   );
    // }
  }
  useEffect(() => { console.log("selectedUnit",selectedUnit) }, [selectedUnit]) 
  return (
    <>
    <Dispathitemform 
    saveOrder={props.saveOrder} 
    selectedItem={selectedItem}
    selectedUnit={selectedUnit}
    selectedPODate={selectedPODate}
    showFormHandler={showFormHandler}
    handleEdit={handleEdit}
    quality={quality}
    minvalueRange={range}
    selectedCategory={selectedCategory}></Dispathitemform>
    <div style={{padding:"0 1.5rem"}}>
    <Table data={data} cols={Dispathentrynewtable(showFormHandler,actions)} ></Table>
    </div >
 {/*   <OrderFooterTwo
    saveValues = {
    onSubmit={onSubmit}></OrderFooterTwo>
    <OrderFooterOne></OrderFooterOne> */}
   
    </>
  )
}

export default Dispathform

