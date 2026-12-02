import classes from '../../Master.module.css';
import Popupcard from '../../../../UI/cards/Popupcard';
import { useCallback, useEffect, useState } from 'react';
import SimpleCard from '../../../../UI/cards/SimpleCard';
import { api, NewTable, useFetch } from '../../../../Components/CommonImports/CommonImports';
import { DiscountHistoryTable } from "./DiscountHistoryTable"

function DiscountHistory(props) {

  const { post } = useFetch({ data: [] })

  const [data, setData] = useState([]);

  useEffect(() => {
    loadInitialData();
  }, [])

  const loadInitialData = useCallback(async () => {
    const obj = await post(api + `/requestDiscountHdr/getAllReqDiscountHistoryForDiscountApprovalByRequestDiscountId/${props?.selectedItem?.requestDiscountId}`, { "rand": Math.random() })
    if (obj.length > 0) {
      setData(obj)
    }
  }, [])

  return (
    <div className={classes.container}>
      <Popupcard
        title={props?.selectedItem?.dealers?.customerName === props?.selectedItem?.customers?.customerName ? `${props?.selectedItem?.dealers?.customerName} - Discount History` : `${props?.selectedItem?.dealers?.customerName} / ${props?.selectedItem?.customers?.customerName}`}
      >
        <NewTable
          data={data}
          title={`Discount Name : ${props?.selectedItem?.discountName === "Others" ? props?.selectedItem?.discountName1 : props?.selectedItem?.discountName} For ${props?.selectedItem?.productGroupMaster?.groupName}`}
          cols={DiscountHistoryTable()}
          rows={5}
        />
      </Popupcard>
    </div>
  );
}

export default DiscountHistory;


