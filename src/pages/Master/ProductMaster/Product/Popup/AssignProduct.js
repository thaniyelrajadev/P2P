import React, { useState, useEffect, useCallback } from 'react';
import classes from '../../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../../store/alert-slice';
import { modalActions } from '../../../../../store/modal-Slice';
import api, { downloadLink } from '../../../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../../../UI/cards/PopupSimpleCard';
import Table from '../../../../../Components/tables/Table';
import AssignProductTable from '../Table/AssignProductTable';
import 'bootstrap/dist/css/bootstrap.css';
import { Container, Form, Button, Row, Col } from "react-bootstrap";
const rowWiseFields = 4;

function AssignProduct(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
    let [selectedItems, setSelectedItems] = useState([]);
    const [selectedChecks, setSelectedChecks] = useState(0);
    const [data,setData]=useState([
        {"id":"1",
         "unitName":"PM 1"
        },
        {
            "id":2,
          "unitName":"PM 2"
        },
        {   "id":3,
            "unitName":"PM 3"
           },
           { "id":4,
             "unitName":"PM 4"
           },
           { "id":5,
            "unitName":"PM 5"
          }
      ]
      )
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


    const actions = ["Add","AddBooking","status","payment","document"];
    const showFormHandler = (item, action) => () => {
    if (action === "Add"){
        console.log("hellow")
    }
    console.log("hello")
    };

   

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;




    }

    const saveRegionRate = async () => {
        // const { ok } = response // BAD, DO NOT DO THIS
        const { id } = props.selectedItem;
        const loadedprods = await post(api+`/productMaster/mapProductUnits/${id}`, selectedItems);
        if (response.ok) {
              dispatch(modalActions.hideModalHandler())
              AlertHandler("Units Updated Successfully","success")
            }else{
              dispatch(modalActions.hideModalHandler())
              AlertHandler("Units Updated Failed","danger")
            }
      };
   const checkBoxEvent = (item, checked) => {
  if (checked) {
    setSelectedItems((prevItems) => [...prevItems, item]);
  } else {
    setSelectedItems((prevItems) => prevItems.filter((obj) => obj.id !== item.id));
  }
};

      useEffect(() => {
        console.log("Selected Array Of Items:", selectedItems);
      }, [selectedItems]); // Log selectedItems whenever it changes
    
    async function onSubmit(values) {
        props.roleSave({...values});
      }
    

    return (
        <div className={classes.container} >
            <Popupcard
                title="Assign Product" 

            ><PopupSimpleCard >
    
            <Table cols={AssignProductTable(actions,showFormHandler)} 
            includeCheck={1}
            hideSNo = {true}
            checkBoxEvent={checkBoxEvent}
        data={data}   striped
               /> 
               
               <div className="d-flex justify-content-end" style={{ padding: "1rem" }}>
    <Button variant="primary" /* disabled={selectedChecks === 0} */
    onClick={saveRegionRate}>
      Add Units
    </Button>
  </div>

               </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default AssignProduct;


