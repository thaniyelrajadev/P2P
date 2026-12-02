import React from 'react';
import * as BsIcons from 'react-icons/bs'
import * as FaIcons from 'react-icons/fa'
import {AiOutlinePullRequest,AiOutlineReconciliation} from 'react-icons/ai'
import {FaDailymotion} from 'react-icons/fa';
import { format, differenceInDays } from 'date-fns';
import { Button } from 'react-bootstrap';


export const Table2 = (showFormHandler,actions) => {
 
  
  return [
    {
      title: 'GSM',
      align:'center',
      render: rowData => {
        return <span >{rowData.gsm}</span>;
      },
    },
    {
        title: '0-10 Days',
     
          align:'center',
          render: rowData => {
            return <span onClick={showFormHandler(rowData,actions[1],0, 10)}  style={{ color: 'blue',cursor:"pointer" }}>{rowData.FirstTenDaysBundles} / {rowData.FirstTenDaysReams}  ( {rowData.FirstTenDaysWeight} )</span>;
          },
        },
      {
        title: '11-30 Days',
        align:'center',
        render: rowData => {
          return <span onClick={showFormHandler(rowData,actions[1],11, 30)}  style={{ color: 'blue',cursor:"pointer" }}>{rowData.ElevenToThirtyDaysBundles} / {rowData.ElevenToThirtyDaysReams}  ( {rowData.ElevenToThirtyDaysWeight} )</span>;
        },
      },
      {
        title: '31-45 Days',
        align:'center',
        render: rowData => {
          return <span onClick={showFormHandler(rowData,actions[1],31, 60)}  style={{ color: 'blue',cursor:"pointer" }}>{rowData.ThirtyToFourtyfiveDaysBundles} / {rowData.ThirtyToFourtyfiveDaysReams}  ( {rowData.ThirtyToFourtyfiveDaysWeight} )</span>;
        },
      },
      {
        title: '46-60 Days',
        align:'center',
          render: rowData => {
            return <span onClick={showFormHandler(rowData,actions[1],46, 60)}  style={{ color: 'blue',cursor:"pointer" }}>{rowData.FourtyFiveToSixtyDaysBundles} / {rowData.FourtyFiveToSixtyDaysReams}  ( {rowData.FourtyFiveToSixtyDaysWeight} )</span>;
          },
        },
      {
        title: '61-90 Days',
        align:'center',
          render: rowData => {
            return <span onClick={showFormHandler(rowData,actions[1],61, 90)}  style={{ color: 'blue',cursor:"pointer" }}>{rowData.SixtyToNinetyDaysBundles} / {rowData.SixtyToNinetyDaysReams}  ( {rowData.SixtyToNinetyDaysWeight} )</span>;
          },
        },
      {
        title: '91-120 Days',
        align:'center',
          render: rowData => {
            return <span onClick={showFormHandler(rowData,actions[1],91, 120)}  style={{ color: 'blue',cursor:"pointer" }}>{rowData.NinetyToOneTwentyDaysBundles} / {rowData.NinetyToOneTwentyDaysReams}  ( {rowData.NinetyToOneTwentyDaysWeight} )</span>;
          },
        },
       {
        title: '> 120 Days',
        align:'center',
          render: rowData => {
            return <span onClick={showFormHandler(rowData,actions[1], 121, null)}  style={{ color: 'blue',cursor:"pointer" }}>{rowData.GreaterThanOneTwentyDaysBundles} / {rowData.GreaterThanOneTwentyDaysReams}  ( {rowData.GreaterThanOneTwentyDaysWeight} )</span>;
          },
        }, 
    ];
  };
  
  export default Table2;
  