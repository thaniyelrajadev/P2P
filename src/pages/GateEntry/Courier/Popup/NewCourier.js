import React, { useState, useEffect, useCallback } from 'react';
import {

  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../../Components/CommonImports/CommonImports'



const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];
function NewCourier(props) {

const {selctType} = props;
console.log("select",selctType)
    
    const [defaultValues, setDefaultValues] = useState(props.selectedItem && props.selectedItem.courierEntryid ? props.selectedItem : {});
    const [Purpose,setPurpose]=useState("");
   



    const template = {
      fields: [
        {
          title: "Unit",
          type: "select",
          name: "unitId",
          contains: "select",
        options:props.units
         
        },
        {
            title: "Date ",
            type: "date",
            name: "entryDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
          }
            ,
          },
          {
            title: "Type",
            type: "select",
            name: "typeId",
            contains: "select",
           options:props.type,
          },
          {
            title: "Courier Name",
            type: "text",
            name: "courierName",
            contains: "text",
            inpprops: {
             
            },
           
          },
          
          {
            title: "From",
            type: "text",
            name: "fromDetails",
            contains: "text",
            inpprops: {
             
            },
           
          },

          {
            title: "To",
            type: "text",
            name: "toDetails",
            contains: "text",
            inpprops: {
             
            },
           
          },
          {
            title: "Department",
            type: "text",
            name: "department",
            contains: "text",
            inpprops: {
             
            },
           
          },
                    
          {
            title: "Remark",
            type: "text",
            name: "remarks",
            contains: "text",
            inpprops: {
             
            },
           
          },


      ],
    };
  
    function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;
         
        if (watchValues[0] != ""  && watchValues[0] != Purpose) {
          setPurpose(watchValues[0]);
         
                 }
      


    }
    async function onSubmit(values) {
        props.saveDetails({...values});
      }
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Courier"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   
                   watchFields={["mode"]}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props.selectedItem}
                    buttonName="Save"

                ></CreateForm>
            </Popupcard>

        </div>
    );
}

export default NewCourier;


