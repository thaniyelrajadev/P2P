import React, { useState, useEffect, useCallback } from 'react';
import OrderItemsForm from './OrderItemsForm';
import Table from '../../../Components/tables/Table'
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import OrderGridTable from './Table/OrderGridTable';
import OrderFooterTwo from './OrderFooterTwo';
import OfficeUse from '../NewOrder/OfficeUse';
import { Card, Col, Modal, Row } from 'react-bootstrap'
import api from '../../../Api';
import useFetch from 'use-http';
import classes from "../OrderItem/OrderItem.module.css";


const OrderItems = (props) => {
  const { orderItems, handleEdit, defaultValues, selectedUnit, selectedPODate, quality, range, selectedCategory } = props;
  const [selectedItem, setSelectedItem] = useState(props?.selectedItem);
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [products, setProducts] = useState(null)

  useEffect(() => {
    loadInitialData()
  }, [props.changedNo])

  const loadInitialData = useCallback(async () => {
    const initialreg = await get(api + `/productMaster/productMaster`);
    if (response.ok) {
      setProducts(initialreg)
    }
  }, []);

  console.log("products=======>", selectedCategory)

  const [showFormParams, setShowformparams] = useState({
    showForm: false,
    selectedItem: {},
    selectedForm: <></>,
  })

  console.log("selectedUnit", selectedUnit)
  const actions = ["Delete", "Office"];
  const showFormHandler = (rowData, action) => () => {
    if (action === "Delete") {
      // Update the state with the selected item
      setSelectedItem({ ...rowData });
      handleEdit(action, rowData)
    }
    else if (action == "Edit") {
      setSelectedItem({ ...rowData })
    }
    else if (action === "Office") {
      const newState = {
        showForm: true,
        selectedForm: (
          <OfficeUse
            onCancel={hideFormHandler}

            selectedItem={{ ...rowData }}
            handleEdit={handleEdit}
          />
        ),
        selectedItem: { ...rowData },
      };
      setShowformparams({ ...showFormParams, ...newState });
    }
  }

  const hideFormHandler = () => {
    setShowformparams({
      ...showFormParams,
      showForm: false,
      selectedItem: {},
      selectedForm: <></>,
    })

  }

  return (
    <Row style={{ width: "100%" }} className={classes.topReduce}>

      <Col md={16}>
        {products != null && <>

          <Modal {...props} showFormHandler={showFormHandler}
            size="xl"
            aria-labelledby="contained-modal-title-vcenter"
            centered show={showFormParams.showForm} onHide={hideFormHandler}
            style={{ width: "68%", left: "21%", padding: "0" }}>

            <Modal.Body style={{ padding: "0" }}>{showFormParams.selectedForm}</Modal.Body>
          </Modal>
          <OrderItemsForm
            products={products}
            saveOrder={props.saveOrder}
            selectedItem={selectedItem}
            selectedUnit={selectedUnit}
            selectedPODate={selectedPODate}
            quality={quality}
            showFormHandler={showFormHandler}
            handleEdit={handleEdit}
            minvalueRange={range}
            selectedCategory={selectedCategory}>

          </OrderItemsForm>
          {/* <div style={{ padding: "0 1.5rem" }}>
          <Table data={orderItems} cols={OrderGridTable(showFormHandler, actions)} ></Table>
        </div > */}
        </>
          //  <OrderFooterTwo
          //   saveValues = {commentWatchVal}
          //   selectedItem={selectedItem}
          //   defaultValues={defaultValues}
          //   ></OrderFooterTwo>
          //   <OrderFooterOne></OrderFooterOne> 
        }
      </Col>
    </Row>
  )
}

export default OrderItems

