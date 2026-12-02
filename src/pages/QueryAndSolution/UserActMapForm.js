import React, { useCallback, useEffect, useState } from 'react';
import {
    CreateForm,
    PopupSimpleCard,
    Popupcard,
    Table, alertActions,
    api,
    classes,
    modalActions,
    useDispatch,
    useFetch,
    useSelector
} from '../../Components/CommonImports/CommonImports';
import RoleTable from './MenuMaster/Table/RoleTable';
import { generateToken } from '../../Components/GenerateToken';
import UserActTable from './MenuMaster/Table/UserActTable';




const rowWiseFields = 3;

function UserActMapForm(props) {


    const { get, post, response, loading, error } = useFetch({ data: [] });
     
  const [data, setData] = useState ([]);
  const [processList,setProcessList]=useState([{ value: "", label: "Select" }]);
  const [funcOpt,setFuncOpt]=useState([{ value: "", label: "Select" }]);
  const [actOpt,setActOpt]=useState([{ value: "", label: "Select" }]);
  const [prevWatchValues, setPrevWatchValues] = useState([]);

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
   
    const loadInitialLists = useCallback(async () => {
      // const { ok } = response // BAD, DO NOT DO THIS
      const initProcess = await post(api + "/processMaster/loadOptions", {"random" : generateToken()})
     const loadedLists = await post(api + "/activityMaster/findByUserId",{userId:props?.selectedItem?.userId,rand:Math.random()});
     console.log(loadedLists)
console.log("props?.selectedItem?.userId", props?.selectedItem?.userId)
     if(loadedLists && loadedLists.length > 0){
        setData([...loadedLists]);
     }
     if(initProcess){
     
      setProcessList([{ value: "", label: "Select" },...initProcess]);
     } 
     
      // console.log({...props.selectedItem})
    }, [get, response]);
  
    useEffect(() => {
      loadInitialLists();
    }, []);


    const saveFunction = async(values)=>{


        const saveUrl = values.activityFeatureId > 0 ? '/activityMaster/createActivityRole': '/activityMaster/createActivityRole'
    
        const newDoc = await post(api+saveUrl, values)
    
        if (response.ok) {

          

          if(values.activityFeatureId){
            setData(data.map((doc) => doc.activityFeatureId === values.activityFeatureId ? values : doc))
            // dispatch(modalActions.hideModalHandler())
            AlertHandler("Feature Updated Successfully","success")
          }else{
            setData([...data, newDoc])
            // dispatch(modalActions.hideModalHandler())
            AlertHandler("Feature Created Succesfully","success")
          }
        }else{
          // dispatch(modalActions.hideModalHandler())
          AlertHandler("Feature Details Failed To Save","danger")
        }
      }
    

   

      const handleDelete = async (values) => {

        console.log("values",values)
      
        // const deleteFile = await post(api+ "/docUserMaster/delete", values)
        const deleteFeat = await post(api +"/activityMaster/deleteActivityFeature",{...values,"rand":Math.random()})
        if (response.ok) {
        //    dispatch(modalActions.hideModalHandler());
        const deleteRecord = data.filter(item => item.activityFeatureId != values.activityFeatureId);
        setData(deleteRecord);

            AlertHandler("User Deleted Successfully","success")
          }else{
          // dispatch(modalActions.hideModalHandler())
          AlertHandler("User Details Failed To Delete","danger")
        }   
    
    }
    const actions = ["delete"];
    const showFormHandler = (item, action) => () => {
      if (action === "delete") {
        handleDelete(item)
    }
      
    };

    const template = {
        fields: [
            {
                title: 'Process',
                type: 'searchSingleSelect',
                name: 'processId',
                contains: 'searchSingleSelect',
                options: processList,
              },{
                title: 'Function',
                type: 'searchSingleSelect',
                name: 'functionId',
                contains: 'searchSingleSelect',
                options: funcOpt,
              },{
                title: 'Activity',
                type: 'searchSingleSelect',
                name: 'activityId',
                contains: 'searchSingleSelect',
                options: actOpt,
              },{
                type: "hidden",
                name: "activityFeatureId",
                contains: "text",
                inpprops: {
                 
                },
              },
          
        ],
    };


    const ValidateValues = async(processId,functionId) =>{
        if (processId) {
           
            const funcOption = await post(api + `/functionMaster/loadOptions`, { "processId":processId, "random": generateToken() })
            if (funcOption) {
               
                setFuncOpt([{value:"",label:"Select"}, ...funcOption])
            }
        }

        if (functionId) {
           
            const actOption = await post(api + `/activityMaster/loadOptions`, { "functionId":functionId, "random": generateToken() })
            if (actOption) {
               
                setActOpt([{value:"",label:"Select"}, ...actOption])
            }
        }
    }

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
               ValidateValues(watchValues[0],watchValues[1]);
               setPrevWatchValues([...watchValues]);
           }
       }

    function onSubmit(values) {
      values.userId = values.userId || props?.selectedItem?.userId
    saveFunction(values)


  }

    return (
        <div className={classes.container}>
            <Popupcard
                title="Add Activity"

            >
                <CreateForm
                    template={template}
                    rowwise={rowWiseFields}
                    validate={validate}
                    onSubmit={onSubmit}
                    watchFields={["processId", "functionId"]}
                    onCancel={props.onCancel}
                    buttonName="Save"

                ></CreateForm>

<PopupSimpleCard>
    
    <Table cols={UserActTable(showFormHandler, actions)} 
data={data}   striped
       rows={10} /> </PopupSimpleCard>
            </Popupcard>

        </div>
    );
}

export default UserActMapForm;



