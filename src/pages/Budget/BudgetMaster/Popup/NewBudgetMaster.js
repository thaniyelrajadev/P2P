import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'


const rowWiseFields = 1;

function NewBudgetMaster(props) {
 
    useEffect(() => {
    
  }, []);


    const template = {
      fields: [
        ...(props?.selectedItem?.budgetId ? [
          {
            title: "Status",
            type: "select",
            name: "isActive",
            contains: "select",
            options:[{
                value:"",label:"Select"},
                {value:"Yes",label:"Active"},
                {value:"No",label:"In Active"}
            ]
          }
        ]:[ {
          title: "Unit Name",
          type: "select",
          name: "unit",
          contains: "select",
          options:props?.units,
          validationProps:"Unit Name is Required"
        },
          {
            title: "Budget Name",
            type: "text",
            name: "budgetName",
            contains: "text",
            inpprops: {
            }, 
            validationProps:"Budget Name is Required"
          },
          {
            title: "Description",
            type: "text",
            name: "description",
            contains: "text",
            inpprops: {
            },
          },
          {
              title: "Display Order",
              type: "text",
              name: "displayOrder",
              contains: "text",
              inpprops: {
              },
            },   
        ]),

      ],
    };
  
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
    }
    
    async function onSubmit(values) {
      if(!props?.selectedItem?.budgetId)
          values.isActive=1;
        props.saveDetails({...values});
    }
    
      return (
        <div className={classes.container}>
            <Popupcard
                title={props?.selectedItem?.budgetId ? "Edit Budget":"New Budget"}
            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props?.selectedItem}
                    buttonName={props?.selectedItem?.budgetId ?"Save":"Add"}
                ></CreateForm>
            </Popupcard>
        </div>
    );
}

export default NewBudgetMaster;


