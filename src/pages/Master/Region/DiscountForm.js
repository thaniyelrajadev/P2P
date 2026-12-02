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

const rowWiseFields = 4;
const rowcolumns = [2, 2, 3, 3, 3];
function DiscountForm(props) {

  

    const template = {
        fields: [
          {
            title: 'Machine',
            type: 'select',
            name: 'machine',
            contains: 'Select',
            options: [
              { value: '', label: 'Select' },
              { value: 'PM 1', label: 'PM 1' },
              { value: 'PM 2', label: 'PM 2' },
              { value: 'PM 3', label: 'PM 3' },
              { value: 'PM 4', label: 'PM 4' },
              { value: 'PM 5', label: 'PM 5' },
            ]
          },
          {
            title: "Fright",
            type: "text",
            name: "freight",
            contains: "text",
            inpprops: {
             
            },
          },
          {
            title: "Fright Rebate Per MT",
            type: "text",
            name: "freightRebate",
            contains: "text",
            inpprops: {
             
            },
          },
          {
            title: "Cash Discount per MT",
            type: "text",
            name: "cashDiscount",
            contains: "text",
            inpprops: {
             
            },
          },
          {
            title: "CD Days",
            type: "text",
            name: "cdDays",
            contains: "text",
            inpprops: {
             
            },
          },
          {
            title: "Delay Charges",
            type: "text",
            name: "delayCharges",
            contains: "text",
            inpprops: {
             
            },
          },
          {
            title: "Penalty Start Days",
            type: "text",
            name: "penaltyStartDays",
            contains: "text",
            inpprops: {
             
            },
          },
          {
            title: "Reel Discount per MT",
            type: "text",
            name: "reelDiscount",
            contains: "text",
            inpprops: {
             
            },
          },
          {
            title: "Deckle Size Range From",
            type: "text",
            name: "deckleSizeRangeFrom",
            contains: "text",
            inpprops: {
             
            },
          },
          {
            title: "Deckle Size Range To",
            type: "text",
            name: "deckleSizeRangeTo",
            contains: "text",
            inpprops: {
             
            },
          },
         
          {
            title: "T & C 1",
            type: "textarea",
            name: "termsNcont1",
            contains: "textarea",
          //  validationProps: "projectDescribtion is required",
            inpprops: {
                md: 6
            },
        },
           
        {
          title: "T & C 2",
          type: "textarea",
          name: "termsNcont2",
          contains: "textarea",
        //  validationProps: "projectDescribtion is required",
          inpprops: {
              md: 6
          },
      },
         
      {
        title: "T & C 3",
        type: "textarea",
        name: "termsNcont3",
        contains: "textarea",
      //  validationProps: "projectDescribtion is required",
        inpprops: {
            md: 6
        },
    },
       
    {
      title: "T & C 4",
      type: "textarea",
      name: "termsNcont4",
      contains: "textarea",
    //  validationProps: "projectDescribtion is required",
      inpprops: {
          md: 6
      },
  },
     
  {
    title: "T & C 5",
    type: "textarea",
    name: "termsNcont5",
    contains: "textarea",
  //  validationProps: "projectDescribtion is required",
    inpprops: {
        md: 6
    },
},

   
{
  title: "T & C 6",
  type: "textarea",
  name: "termsNcont6",
  contains: "textarea",
//  validationProps: "projectDescribtion is required",
  inpprops: {
      md: 6
  },
},
   
{
  title: "T & C 7",
  type: "textarea",
  name: "termsNcont7",
  contains: "textarea",
//  validationProps: "projectDescribtion is required",
  inpprops: {
      md: 6
  },
},
   
{
  title: "T & C 8",
  type: "textarea",
  name: "termsNcont8",
  contains: "textarea",
//  validationProps: "projectDescribtion is required",
  inpprops: {
      md: 6
  },
},
   
{
  title: "T & C 9",
  type: "textarea",
  name: "termsNcont9",
  contains: "textarea",
//  validationProps: "projectDescribtion is required",
  inpprops: {
      md: 6
  },
},
   
{
  title: "T & C 10",
  type: "textarea",
  name: "termsNcont10",
  contains: "textarea",
//  validationProps: "projectDescribtion is required",
  inpprops: {
      md: 6
  },
},
{
  title: "T & C 11",
  type: "textarea",
  name: "termsNcont11",
  contains: "textarea",
//  validationProps: "projectDescribtion is required",
  inpprops: {
      md: 6
  },
},
   
{
  title: "T & C 12",
  type: "textarea",
  name: "termsNcont12",
  contains: "textarea",
//  validationProps: "projectDescribtion is required",
  inpprops: {
      md: 6
  },
},
   
{
  title: "T & C 13",
  type: "textarea",
  name: "termsNcont13",
  contains: "textarea",
//  validationProps: "projectDescribtion is required",
  inpprops: {
      md: 6
  },
},
   
{
  title: "T & C 14",
  type: "textarea",
  name: "termsNcont14",
  contains: "textarea",
//  validationProps: "projectDescribtion is required",
  inpprops: {
      md: 6
  },
},
   
{
  title: "T & C 15",
  type: "textarea",
  name: "termsNcont15",
  contains: "textarea",
//  validationProps: "projectDescribtion is required",
  inpprops: {
      md: 6
  },
},
{
    type: 'hidden',
    name: 'regionId',
    contains:"number",
    value:props.regionId,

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
      
      function validate(watchValues, errorMethods) {
        let { errors, setError, clearErrors } = errorMethods;




    }
   
    function onSubmit(values) {
    /*  const discountData = {
        ...values,
        regionId: props.regionId, 
      };*/
      console.log("discountData",values);
      props.saveFunction(values);
    }
    
    return (
       
            
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                   // rowcolumns={rowcolumns}
                    validate={validate}
                    onSubmit={onSubmit}
                    onCancel={props.onCancel}
                    defaultValues={props.defaultValues}
                    buttonName="Save"

                ></CreateForm>
                  
    );
}

export default DiscountForm;


