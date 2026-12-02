import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,Popupcard,PopupSimpleCard,SimpleCard,CreateForm,ApprovalForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'

import MCQtyTable from '../Table/MCQtyTable';


const rowWiseFields = 2;
const rowcolumns = [2, 2, 3, 3, 3];


function MCQtyPopup(props) {

  const { regionId } = props;
    const [defaultValues,setDefaultValues] = useState({});
    const [data,setData] = useState([{
      "date": "11-06-2024",
      "production": "ABC",
      "qty":"12" ,
      
    },]);
  
      function onSubmit(values) {
        // props.saveFunction(values);
        console.log(values);        //props.saveFunction(values);
      }
  
    const template = {
        fields: [

          {
            title: "Dispatch Date",
            type: "date",
            name: "date",
            contains: "disable",
            inpprops: {
            },},
            
            
           
        {
          title: "FG Stock Qty",
          type: "text",
          name: "Qty",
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
                title="Dispatch Entry"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    defaultValues={{"date":"11/06/2024"}}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    buttonName="Save"

                ></CreateForm>
    
   
                
                <PopupSimpleCard><Table  cols={MCQtyTable(showFormHandler,actions)}  
                data={data}></Table></PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default MCQtyPopup;


