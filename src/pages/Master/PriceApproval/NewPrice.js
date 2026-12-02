import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../UI/cards/SearchCard';
import CreateForm from '../../../Components/Forms/CreateForm';
import classes from '../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../store/alert-slice';
import { modalActions } from '../../../store/modal-Slice';
import api, { downloadLink } from '../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import Table from '../../../Components/tables/Table';
import PriceTable from './Table/PriceTable';
import NewStatus from './NewStatus';


const rowWiseFields = 2;


function NewPrice(props) {
  const {selectedItem}=props;
    const [data, setData] = useState([
       
        {
            "region": "Export",
            "approvalStatus":"Approval Status"
            
          },
          {
            "region": "Over All",
            "approvalStatus":"Approval Status"
            
          },
          {
            "region": "Madurai",
            "approvalStatus":"Approval Status"
            
          },
          {
            "region": "Chennai",
            "approvalStatus":"Approval Status"
            
          },
          {
            "region": "Trichy",
            "approvalStatus":"Approval Status"
          }
    ])
    const { get, post, response, loading, error } = useFetch({ data: [] });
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


    const actions = ["Status"];
    const showFormHandler = (item, action) => () => {
      console.log(action);
      if (action === "Status") {
          dispatch(
            modalActions.showModalHandler({
              selectedData: { ...item },
              modalWidth: '38%',
              modalLeft: '31%',
             
              selectedForm: (
                <NewStatus
                  onCancel={()=>dispatch(modalActions.hideModalHandler())}
                  selectedItem={item}
               //   saveDetails = {editDetails}
                />
              ),
              showModal: true,
            })
          );
        }   
      
        
    };

    const template = {
        fields: [
          
        ],
    };

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;




    }

    function onSubmit(values) {
        console.log(values);
        setData([...data, values])

    }



    return (
        <div className={classes.container}>
            <Popupcard
              title={selectedItem.unit ? `Price List For ${selectedItem.unit}` : 'Price List'}



            >
             
                   <PopupSimpleCard md={12}>
    
    <Table cols={PriceTable(showFormHandler,actions)} 
data={data}   striped
       />
</PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default NewPrice;


