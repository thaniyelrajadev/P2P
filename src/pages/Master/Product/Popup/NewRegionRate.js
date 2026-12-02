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
import RegionRateMasterTable from '../Table/RegionRateMasterTable';

const rowWiseFields = 4;
const rowcolumns = [2, 2, 3, 3, 3];
function NewRegionRate(props) {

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

    const loadInitialDiscount = useCallback(async () => {
      // const { ok } = response // BAD, DO NOT DO THIS
      const initialDiscounts = await post(api+`/productMaster/listRegionRates`,{productMaster: { id: productId },random:Math.random()});
     
      if (response.ok) setData(initialDiscounts);
      
    }, [get, response]);
  
    useEffect(() => { loadInitialDiscount() }, [loadInitialDiscount]) // componentDidMount
  

    const actions = ["Edit"];
    const showFormHandler = (item, action) => () => {
      if (action === 'Edit') {
        setDefaultValues(item); 
        
    }
      
    }


    const template = {

        fields: [
          {
            title: "Pricing For the Month",
            type: "date",
            name: "rateUpdatedDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
            },
          },
          {
            title: "GSM From",
            type: "text",
            name: "gsmFrom",
            contains: "text",
            inpprops: {},
          },
          {
            title: "GSM To",
            type: "text",
            name: "gsmTo",
            contains: "text",
            inpprops: {},
          },
    
         {
            title: "Region",
            type: 'select',
            name: 'regionName',
            contains: 'Select',
            options: props.region,
          }, 
         
          {
            title: "Sheet Price",
            type: "text",
            name: "price",
            contains: "text",
            inpprops: {},
          },
          {
            title: "Reel Price",
            type: "text",
            name: "reelPrice",
            contains: "text",
            inpprops: {},
          },
          {
            title: "Export Price",
            type: "text",
            name: "exportPrice",
            contains: "text",
            inpprops: {},
          },
          {
            title: "Discount",
            type: "text",
            name: "discountPrice",
            contains: "text",
            inpprops: {},
          },
          {
            type: 'hidden',
            name: 'regionId',
            contains:"number",
            value:productId,
        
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
     
      DiscountSave(values);
    }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Region Rate"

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
    
    <Table cols={RegionRateMasterTable(showFormHandler,actions)} 
data={data}   striped
       />
</PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default NewRegionRate;


