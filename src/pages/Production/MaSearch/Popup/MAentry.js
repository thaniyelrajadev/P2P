import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,Popupcard,PopupSimpleCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'
import Masearchpopuptable from '../Table/Masearchpopuptable';


const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];


function MAentry(props) {

  const { regionId } = props;
    const [defaultValues,setDefaultValues] = useState({});
    const [data,setData] = useState([{
      "unit": "PM 1",
      "ordernumber": "6889979",
      "madate":"12/23/2001" ,
      "dealername": "Sripathi",
      "productname": "net",
      "gsn": "567",
      "sizeA": "9376",
      "sizeB": "9689",
      "edit": "Started",  
    },]);
  
      function onSubmit(values) {
        // props.saveFunction(values);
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
          title: "Balanced Quantity",
          type: "text",
          name: "balancedquantity",
          contains: "text",
          inpprops: {},
      },
      {
        title: "MA Quantity",
        type: "text",
        name: "maquantity",
        contains: "text",
        inpprops: {},
    }, 
      ],
      };
      
  
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }

    const actions = ["Add","edit"];
    const showFormHandler = (rowData, action) => () => {}
      
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="MA Entry"
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={defaultValues}
                    buttonName="Add"
                ></CreateForm>
                <PopupSimpleCard><Table  cols={Masearchpopuptable(showFormHandler,actions)}  
                data={data}></Table></PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default MAentry;


