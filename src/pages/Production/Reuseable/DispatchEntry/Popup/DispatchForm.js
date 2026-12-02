import React, { useState, useEffect, useCallback } from 'react';
import {

  Popupcard,CreateForm,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider, classes, PopupSimpleCard, Table
  } from '../../../../../Components/CommonImports/CommonImports'
import DispatchFormTable from '../Table/DispatchFormTable';


const rowWiseFields = 4;
const rowcolumns = [2, 2, 3, 3, 3];
function DispatchForm(props) {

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
                title: "Dispatch Date",
                type: "date",
                name: "fromDate",
                contains: "date",
                inpprops: {
                    format: "dd/mm/yy",
                },
            },
          {
            title: "Dispatch Number",
            type: "text",
            name: "type",
            contains: "text",
            inpprops: {},
          },
          {
            title: "Transport Name",
            type: "text",
            name: "rmName",
            contains: "text",
            inpprops: {},
          },
    
       
          {
            title: "Transport Vechicle No",
            type: "text",
            name: "quanity",
            contains: "text",
            inpprops: {},
          },
    
       
          {
            title: "Driver Name",
            type: "text",
            name: "price",
            contains: "text",
            inpprops: {},
          },
          {
            title: "Contact No",
            type: "text",
            name: "price",
            contains: "text",
            inpprops: {},
          },
          {
            title: "Delivery Address",
            type: "text",
            name: "price",
            contains: "text",
            inpprops: {},
          },
          {
            title: "Remarks",
            type: "textarea",
            name: "projectDescribtion",
            contains: "textarea",
            validationProps: "projectDescribtion is required",
            inpprops: {
                md: 3
            },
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
                title="Dispatch"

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
                    btButtons={   <div style={{padding:"0rem 1rem"}}>
    
                    <Table cols={DispatchFormTable(showFormHandler,actions)} 
                data={data}   striped
                       />
                </div>}
                ></CreateForm>
             
            </Popupcard>

        </div>
    );
}

export default DispatchForm;


