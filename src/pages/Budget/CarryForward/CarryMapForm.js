import React, { useState, useEffect, useCallback } from 'react';
import {
  SearchCard,Popupcard,SimpleCard,CreateForm,Table,alertActions,modalActions,useSelector,useDispatch,api,downloadLink,useFetch,Provider,classes,Row, Button, NavCreateForm
  } from '../../../Components/CommonImports/CommonImports'
import PopupSimpleCard from '../../../UI/cards/PopupSimpleCard';
import CarryTable from './CarryTable';


const rowWiseFields = 3;
const rowcolumns = [2, 2, 3, 3, 3];

function CarryMapForm(props) {

    const { get, post, response, loading, error } = useFetch({ data: [] });
        const [data,setData]=useState([]);


  
    const loadInitial = useCallback(async () => {
        const loadedData =await post(api + "/carryMap/byCurrentBudget",{"currentBudgetId":props?.selectedItem?.budgetAmountId,random:Math.random()})
        console.log("currentBudgetId",props?.selectedItem?.budgetId,"loadedData",loadedData)
        if(response.ok && loadedData.length > 0){
          setData(loadedData)
        }else{
            setData([])
        }
      }, [post, response,]);
      useEffect(() => {
        loadInitial();
      }, []); 

      
  
  
    
    
    return (
        <div className={classes.container}>
            <Popupcard
                title="Carry Forward"
            >
              <PopupSimpleCard>
              <Table
      
          
            cols={CarryTable()}
            data={data}
            rows={10}
            striped
          /> </PopupSimpleCard>
            </Popupcard>
        </div>
    );
}

export default CarryMapForm;



