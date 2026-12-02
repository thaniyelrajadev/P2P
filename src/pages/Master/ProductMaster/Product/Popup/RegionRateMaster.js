import React, { useState, useEffect, useCallback } from 'react';
import classes from '../../Master.module.css';
import { useSelector, useDispatch } from "react-redux";
import { alertActions } from '../../../../store/alert-slice';
import { modalActions } from '../../../../store/modal-Slice';
import api, { downloadLink } from '../../../../Api';
import useFetch, { Provider } from "use-http";
import Popupcard from '../../../../UI/cards/Popupcard';
import PopupSimpleCard from '../../../../UI/cards/PopupSimpleCard';
import Table from '../../../../Components/tables/Table';
import RegionRateMasterTable from '../Table/RegionRateMasterTable';
import CreateForm from '../../../../Components/Forms/CreateForm';

import { format, differenceInDays, setDate } from 'date-fns';

const rowWiseFields = 4;

function RegionRateMaster(props) {


  const { productId } = props;


  const currentDate = new Date();
  const { get, post, response, loading, error } = useFetch({ data: [] });
  const [savedDate, setSavedDate] = useState("");
  const [data, setData] = useState([]);
  const [defaultValues, setDefaultValues] = useState({});
  

  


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

  
  //const loadInitialDiscount = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
   // const initialDiscounts = await get(api+`/regionMaster/listDiscounts/${productId}`);
    //console.log("initialDiscounts",productId)
   // if (response.ok) setData(initialDiscounts);
   // console.log("iNrEGION",initialDiscounts)
   // console.log(initialDiscounts)
 // }, [get, response]);

 // useEffect(() => { loadInitialDiscount() }, [loadInitialDiscount]) // componentDidMount


  const actions = ["Edit"];
  const showFormHandler = (item, action) => () => {
    if (action === 'Edit') {
      setDefaultValues(item); 
      
  }
    
  }
  
  const template = {

    fields: [
      {
        title: "Pricing For the Month",
        type: "date",
        name: "rateUpdatedDate",
        contains: "date",
        inpprops: {
          format: "dd/mm/yy",
        },
      },
      {
        title: "GSM From",
        type: "text",
        name: "gsmFrom",
        contains: "text",
        inpprops: {},
      },
      {
        title: "GSM To",
        type: "text",
        name: "gsmTo",
        contains: "text",
        inpprops: {},
      },

      {
        title: "Region",
        type: 'select',
        name: 'regionName',
        contains: 'Select',
        options: props.region,
      },
     
      {
        title: "Sheet Price",
        type: "text",
        name: "price",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Reel Price",
        type: "text",
        name: "reelPrice",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Export Price",
        type: "text",
        name: "exportPrice",
        contains: "text",
        inpprops: {},
      },
      {
        title: "Discount",
        type: "text",
        name: "discount",
        contains: "text",
        inpprops: {},
      },
    ],
  };

  

  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;
    if (watchValues[0] != "" && watchValues[0] != savedDate) {
      setSavedDate(watchValues[0]);


    }



  }


  /*
  const saveRegionRate = async (productId, regionRates) => {
    const updatedRegionRates = {
      ...regionRates,
      rateUpdatedDate: savedDate
    };

    /*const updatedRegionRates = regionRates.map(regionRate => ({
      ...regionRate,
      rateUpdatedDate: savedDate
    })); 
    const newArrayData = [updatedRegionRates];
    console.log("sentvaluesregion rate", newArrayData);
    const loadedprods = await post(api + `/productMaster/mapProductRegions/${productId}`, updatedRegionRates);

    if (response.ok) {
      console.log("response ok", loadedprods);
    }
  };
  useEffect(() => {
    console.log("Selected Array Of Items:", savedDate);
  }, [savedDate]); // Log selectedItems whenever it changes

  const handleEdit = (saveValue, value, rowData) => {
    //  const { id } = props.selectedItem; // Corrected line

    if (saveValue === "reelPrice") {
      const newReelDataRow = { ...rowData, reelPrice: value }; // Create a new object with updated price

      saveRegionRate(rowData.id, [newReelDataRow]); // Assuming saveRegionRate expects an array of updated rows
    }
    if (saveValue === "price") {
      const newSheetDataRow = { ...rowData, price: value }; // Create a new object with updated price

      saveRegionRate(rowData.id, [newSheetDataRow]); // Assuming saveRegionRate expects an array of updated rows
    }
  };

  */
  const  regionRateSave = async (RegRate)=>{
    const newRegRate = await post(api+'/regionrates/create', RegRate)
    if (response.ok) {
      if(RegRate.id){
        setData(data.map((reg) => reg.id === RegRate.id ? RegRate : reg))
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Region Updated Successfully","success")
      }else{
        setData([...data, newRegRate])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Region Created Succesfully","success")
      }
    }else{
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Region Details Failed To Save","danger")
    }
  }
  async function onSubmit(values) {
    const regionData = {
      ...values,
      productId: productId, 
    };
    console.log(regionData);
    regionRateSave(regionData);
   // setDate([...data,values])
  }


  return (
    <div className={classes.container} >
      <Popupcard
        title="Region Rate"

      ><PopupSimpleCard >
          <CreateForm
            template={template}
            rowwise={rowWiseFields}
            defaultValues={defaultValues}
            validate={validate}
            onSubmit={onSubmit}
            onCancel={props.onCancel}
            buttonName="Save"
            watchFields={["rateUpdatedDate"]}




          ></CreateForm>
          <Table cols={RegionRateMasterTable(showFormHandler, actions)}
            // includeCheck={1}
            data={data} striped
          /> </PopupSimpleCard>


      </Popupcard>

    </div>
  );
}

export default RegionRateMaster;


