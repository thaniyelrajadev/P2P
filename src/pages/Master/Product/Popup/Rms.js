import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../../UI/cards/SearchCard';
import CreateForm from '../../../../Components/Forms/CreateForm';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, { downloadLink } from '../../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';
import DiscountTable from '../../Region/Table/DiscountTable';
import PopupSimpleCard from '../../../../UI/cards/PopupSimpleCard';
import Table from '../../../../Components/tables/Table';
import RmsTable from '../Table/RmsTable';

const rowWiseFields = 4;
const rowcolumns = [2, 2, 3, 3, 3];
function Rms(props) {

  const { productId } = props;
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

   

    const actions = ["Edit"];
    const showFormHandler = (item, action) => () => {
    
    }


    const template = {

        fields: [
         
          {
            title: "Type",
            type: "text",
            name: "type",
            contains: "text",
            inpprops: {},
          },
          {
            title: "RM Name",
            type: "text",
            name: "rmName",
            contains: "text",
            inpprops: {},
          },
    
       
          {
            title: "Quantity",
            type: "text",
            name: "quanity",
            contains: "text",
            inpprops: {},
          },
    
       
          {
            title: "UOM",
            type: "text",
            name: "price",
            contains: "text",
            inpprops: {},
          },
      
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
    
      const  DiscountSave = async (Product)=>{
        const newProduct = await post(api+'/regionrates/create', Product)
        console.log("newProduct",newProduct)
        if (response.ok) {
          if(Product.productId){
            setData(data.map((dis) => dis.productId === Product.productId ? Product : dis))
          //  dispatch(modalActions.hideModalHandler())
            AlertHandler("Rate Updated Successfully","success")
          }else{
            setData([...data, newProduct])
          //  dispatch(modalActions.hideModalHandler())
            AlertHandler("Rate Created Succesfully","success")
          }
        }else{
        //  dispatch(modalActions.hideModalHandler())
          AlertHandler("Rate Details Failed To Save","danger")
        }
      }
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;




    }
    function onSubmit(values) {
    /*  const discountData = {
        ...values,
        productId: productId, 
      }; */
     
     // DiscountSave(values);
     setData([...data,values])
    }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="RMS"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName="Save"

                ></CreateForm>
                  <PopupSimpleCard md={12}>
    
    <Table cols={RmsTable(showFormHandler,actions)} 
data={data}   striped
       />
</PopupSimpleCard>{}
            </Popupcard>

        </div>
    );
}

export default Rms;


