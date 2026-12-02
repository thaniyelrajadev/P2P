import React, { useState, useEffect, useCallback } from 'react';

import {

  SearchCard, SimpleCard, CreateForm, Table, alertActions, modalActions, useSelector, useDispatch, api, downloadLink, useFetch, Provider, classes, Row, Button, NavCreateForm
} from '../../../Components/CommonImports/CommonImports'
import CatSearchTable from './CatSearchTable';
import AddCategories from './AddCategories';
import NewTable from "../../../Components/NewTable/NewTable";









const rowWiseFields = 4;

function CategoriesSearch(props) {


  const [data, setData] = useState([]);
  const [loadType, setLoadType] = useState([{ value: "", label: "Select" }]);
  const [prevWatchValues, setPrevWatchValues] = useState([]);

  const { get, post, cache, response, loading, error } = useFetch({ data: [] });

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
  const loadInitialData = useCallback(async () => {
    // const { ok } = response // BAD, DO NOT DO THIS
    const loadData = await post(api + "/loadCategories/loadCategories", { random: Math.random(), "loadTime": Date().toLocaleString() });

    const loadType = await get(api + "/loadCategories/loadOptionsCatType");
    if (response.ok) {


      if (loadData.length > 0) {
        setData(loadData)
      }

    }
    if (loadType.length > 0) {
      setLoadType([{ value: "", label: "Select" }, ...loadType])
    }

    //  console.log(initialCusts)
  }, [get, post, response]);

  useEffect(() => {
    loadInitialData();

  }, []);


  const saveFunction = async (cat) => {

    const newCat = await post(api + "/loadCategories/create", cat)

    if (response.ok) {





      if (cat.categoryId > 0) {


        setData(data.map((cust) => cust.categoryId === cat.categoryId ? cat : cust))
        //

        dispatch(modalActions.hideModalHandler())
        AlertHandler("Category Updated Successfully", "success")
      } else {
        setData([...data, newCat])
        dispatch(modalActions.hideModalHandler())
        AlertHandler("Category Created Succesfully", "success")
      }
    } else {
      dispatch(modalActions.hideModalHandler())
      AlertHandler("Category Details Failed To Save", "danger")
    }
    //  setProduct([{ value: "", label: "Select" }])
  }

  const actions = ["Add"];
  const showFormHandler = (item, action) => () => {
    console.log(action);
    if (action === "Add") {
      dispatch(
        modalActions.showModalHandler({
          selectedData: { ...item },
          // modalWidth: '24%',
          // modalLeft: '38%',
          selectedForm: (
            <AddCategories
              onCancel={() => dispatch(modalActions.hideModalHandler())}
              selectedItem={{ ...item }}
              loadType={loadType}
              saveFunction={saveFunction}

            />
          ),
          showModal: true,
        })
      );
    }
  };


  const template = {

    fields: [

      {
        title: "Category Name",
        type: "text",
        name: "categoryName",
        contains: "text",
        inpprops: {

        },
      }, {

        title: "Categories Type",
        type: "select",
        name: "categoryType",
        contains: "select",
        options: loadType
      },
      {

        title: "Show",
        type: "select",
        name: "toShow",
        contains: "select",
        options: [
          { value: "Select", label: "Select" },
          { value: "Yes", label: "Yes" },
          { value: "No", label: "No" }

        ]
      }

    ],
  };

  const searchTemplate = {
    heading: "search",
    fields: [

    ],
  };



  function validate(watchValues, errorMethods) {
    let { errors, setError, clearErrors } = errorMethods;

    if (
      watchValues.some(
        (value, index) =>
          value !== prevWatchValues[index] &&
          value !== "" &&
          value !== undefined
      )
    ) {
      //  validateValues(watchValues[0],watchValues[1]);
      setPrevWatchValues([...watchValues]);
    }
  }

  function onSubmit(values) {
    console.log(values)

    searchDetails(values);
  }
  const searchDetails = async (values) => {
    // if(values.clicked=="Search"){
    const orderapi = "/loadCategories/searchCategories";

    const returnObject = await post(api + orderapi, values);

    console.log("return type ====>", returnObject)
    if (returnObject.length > 0) {
      console.log("return type ====>", returnObject)
      setData(returnObject);
    } else {
      setData([])
    }
    // }

  };


  return (
    <div className={classes.container} >

      {/* <SearchCard
        title="Search category"
     
        buttonName="Add"
        onHeaderClick={showFormHandler({}, "Add")}
        bottonShow={showModal}
      >
        <CreateForm
          template={template}
          rowwise={rowWiseFields}
         // watchFields={["palTrStatusId","unitName"]}
          validate={validate}
          onSubmit={onSubmit}
          onCancel={props.onCancel}
          buttonName="Search"
         
          /> </SearchCard>
            
            <SimpleCard md={12}>
<Table cols={CatSearchTable(showFormHandler, actions)}
          data={data} 
          striped
          rows={10} /> 
      </SimpleCard>*/}


      <NewTable
        cols={CatSearchTable(
          showFormHandler,
          actions

        )}
        data={data}

        striped

        rows={25}
        title="Search category"
        showPlusCircle={true}
        handleAddClick={showFormHandler({}, "Add")}
        template={template}
        rowwise={rowWiseFields}
        validate={validate}
        onSubmit={onSubmit}
        onCancel={props.onCancel}
        buttonName="Search"
      />
    </div>
  );
}

export default CategoriesSearch;


