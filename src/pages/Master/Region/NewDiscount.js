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
import DiscountTable from './Table/DiscountTable';
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import Table from '../../../Components/tables/Table';
import DiscountForm from './DiscountForm';

const rowWiseFields = 4;
const rowcolumns = [2, 2, 3, 3, 3];
function NewDiscount(props) {

  const { regionId } = props;
    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [data, setData]=useState([]);
    const [defaultValues,setDefaultValues] = useState({});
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

    const loadInitialDiscount = useCallback(async () => {
      // const { ok } = response // BAD, DO NOT DO THIS
      const initialDiscounts = await post(api+`/regionMaster/listDiscounts`,{"regionId":regionId,random:Math.random()});

      if (response.ok) setData(initialDiscounts);
    
    }, [get, response]);
  
    useEffect(() => { loadInitialDiscount() }, [loadInitialDiscount]) // componentDidMount
  

    const actions = ["Edit"];
    const showFormHandler = (item, action) => () => {
      if (action === 'Edit') {
        setDefaultValues(item); 
        
    }
      
    }


      const  DiscountSave = async (Discount)=>{
        const newDiscount = await post(api+'/discountMaster/create', Discount)
        console.log("newDiscount",newDiscount)
        if (response.ok) {
          if(Discount.discountId){
            setData(data.map((dis) => dis.discountId === Discount.discountId ? Discount : dis))
            //dispatch(modalActions.hideModalHandler())
            AlertHandler("Discount Updated Successfully","success")
          }else{
            setData([...data, newDiscount])
           // dispatch(modalActions.hideModalHandler())
            AlertHandler("Discount Created Succesfully","success")
          }
        }else{
          dispatch(modalActions.hideModalHandler())
          AlertHandler("Discount Details Failed To Save","danger")
        }
      }
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;




    }
    function onSubmit(values) {
      const discountData = {
        ...values,
        regionId: regionId, 
      };
      console.log("discountData",discountData);
      DiscountSave(discountData);
    }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Discount"

            >
                <DiscountForm
                   
                   saveFunction={DiscountSave}
            onCancel={props.onCancel}
            regionId={regionId}
                  
                   
                    defaultValues={defaultValues}
                   

                ></DiscountForm>
                  <PopupSimpleCard md={12}>
    
    <Table cols={DiscountTable(showFormHandler,actions)} 
data={data}   striped
       />
</PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default NewDiscount;


