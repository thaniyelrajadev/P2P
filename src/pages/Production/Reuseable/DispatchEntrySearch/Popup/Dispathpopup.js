import React, { useState, useEffect, useCallback } from 'react';
import SearchCard from '../../../../../UI/cards/SearchCard';
import CreateForm from '../../../../../Components/Forms/CreateForm';
import classes from '../../MaSearch/Masearch.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../../store/alert-slice';
import { modalActions } from '../../../../../store/modal-Slice';
import api, { downloadLink } from '../../../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../../../UI/cards/PopupSimpleCard';

import Table from '../../../../../Components/tables/Table';
import Dispathpopuptable from '../Table/Dispathpopuptable';

const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];
function Dispathpopup(props) {



  const { regionId } = props;

    const { get, post, response, loading, error } = useFetch({ data: [] });
    const [defaultValues,setDefaultValues] = useState({});
    const [data,setData] = useState([{
      "unit": "PM 1",
      "ordernumber": "6889979",
      "MAdate":"12/23/2001" ,
      "dealername": "Sripathi",
      "productname": "net",
      "gsn": "567",
      "sizeA": "9376",
      "sizeB": "9689",
      "edit": "Started",
      "dispathquantity": "638",
      
      

      
    },]);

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
  /*     const loadInitialOptions1 = useCallback(async () => {
        // const { ok } = response // BAD, DO NOT DO THIS
      // const loadedprods = await get(api + "/product/loadOptions");
        const loadedprods = await get(api + "/customer/loadOptions");
      // setProds([...prods, ...loadedprods]);
      setCusts([...custs,...loadedprods])
        // console.log({...props.selectedItem})
      }, [get, response]); */
  
  
    /*   useEffect(() => {
        loadInitialOptions1();
      }, []); // componentDidMount
   */
      function onSubmit(values) {
      
        props.saveFunction(values);
        console.log(values);        //props.saveFunction(values);
      }
  
  

    const template = {
        fields: [
          {
            title: "Unit",
            type: "select",
            name: "unit",
            contains: "select",
          options:[
            {value: "",label:"select"},
                {value:"PM 1",label:"PM 1"},
                {value:"PM 2",label:"PM 2"},
                {value:"PM 3",label:"PM 3"},
                {value:"PM 4",label:"PM 4"},
                {value:"PM 5",label:"PM 5"},
          ]
           
          },
          {
            title: "Order Number",
            type: "text",
            name: "Order Number",
            contains: "text",
            inpprops: {
            },},
            {
              title: "Dealer Name",
              type: "select",
              name: "dealername",
              contains: "select",
            options:[
              {value: "",label:"select"},
                  {value:"Sripathi",label:"Sripathi"},
                  {value:"Olo",label:"olo"},
                  {value:"Material-mode",label:"Material-mode"},    
            ]  
            },
            {
              title: "Production Name",
              type: "select",
              name: "productionname",
              contains: "select",
            options:[
              {value: "",label:"select"},
                  {value:"metal",label:"metal"},
                  {value:"steel",label:"steel"},
                  {value:"net",label:"net"},    
            ]  
            },
            {
              title: "GSM",
              type: "text",
              name: "gsm",
              contains: "text",
              inpprops: {},
          },
          {
            title: "Size A",
            type: "text",
            name: "sizeA",
            contains: "text",
            inpprops: {},
        },
        {
          title: "Size B",
          type: "text",
          name: "sizeB",
          contains: "text",
          inpprops: {},
      },
          
        {
          title: "FG Quantity",
          type: "text",
          name: "balancedquantity",
          contains: "text",
          inpprops: {},
      },
      {
        title: "Dispath Quantity",
        type: "text",
        name: "maquantity",
        contains: "text",
        inpprops: {},
    },
      
      
    
        ],
      };
      
    //   const  TermsSave = async (Terms)=>{
    //     const newTerms = await post(api+'/termsandconditions/create', Terms)
    //     console.log("received",Terms)
    //     console.log("api",newTerms)
    // //     if (response.ok) {
          
    //       //props.updateTerms(props.regionId, newTerms);
    //       //  dispatch(modalActions.hideModalHandler())
    //         AlertHandler("Terms Updated Successfully","success");
    //         setDefaultValues(newTerms);
         
    //     }else{
    //      // dispatch(modalActions.hideModalHandler())
    //       AlertHandler("Terms Details Failed To Save","danger")
    //     }
        
    //   }

    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;




    }
    // async function onSubmit(values) {

    const actions = ["Add","edit"];
    const showFormHandler = (rowData, action) => () => {}
      
    //   TermsSave(values);
    //   LoadInitialTerms();
    //   }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title= "Dispath Entry"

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
                   
              /*       btButtons={<Masearchpopup
                        data={deliveries}
                        onDeliveryUpdate={addDeliveriesHandler}
                        maxQty = {maxQty}/>} */
                ></CreateForm>
                <PopupSimpleCard><Table  cols={Dispathpopuptable(showFormHandler,actions)}  
                data={data}></Table>
              
             


                </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default Dispathpopup;


