import React, { useCallback, useEffect, useState } from "react";
import NewTable from "../../../Components/NewTable/NewTable";
import JumboRollTable from "./JumboRollTable";
import Spinner from "../../../Components/loader/Spinner";
import {classes, useHistory } from "../../../Components/CommonImports/CommonImports";
 

const rowWiseFields = 4;

const actions = ["action"]


const JumboRollSearch = () => {

    const history = useHistory()

    const [waiting, setWaiting] = useState(false);
    const [data, setData] = useState([
        { createdDate: "01/04/2026", jumboRollNumber: "2026/04/0001" },
        { createdDate: "02/04/2026", jumboRollNumber: "2026/04/0002" },
        { createdDate: "03/04/2026", jumboRollNumber: "2026/04/0003" },
        { createdDate: "04/04/2026", jumboRollNumber: "2026/04/0004" },
        { createdDate: "05/04/2026", jumboRollNumber: "2026/04/0005" },
        { createdDate: "06/04/2026", jumboRollNumber: "2026/04/0006" },
        { createdDate: "07/04/2026", jumboRollNumber: "2026/04/0007" },
        { createdDate: "08/04/2026", jumboRollNumber: "2026/04/0008" },
        { createdDate: "09/04/2026", jumboRollNumber: "2026/04/0009" },
        { createdDate: "10/04/2026", jumboRollNumber: "2026/04/0010" },
      ]);


    const template = {
        fields: [
          {
            title: "From Date",
            type: "date",
            name: "fromDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
            },
          }, {
            title: "To Date",
            type: "date",
            name: "toDate",
            contains: "date",
            inpprops: {
              format: "dd/mm/yy",
            },
          }
        ],
      };


      const handleAddClick = async () => {
  
    
      
        
          //  history.push("/production/jumboEntry")
         history.push("/production/jumboMapping")
    
        
            
          }

  const showFormHandler = (item, action, poType) => () => {

  }

  function onSubmit(values) {
  }
    return (
        <div className={classes.container}>
          {waiting && <Spinner />}
          
  
  
          <NewTable
          cols={JumboRollTable()}
          data={data}
          
          striped
          rows={25}
          showPlusCircle={true}
          title="JUMBO Search"
          
          handleAddClick={handleAddClick}
          template={template}
          rowwise={rowWiseFields}
          validate={validate}
          onSubmit={onSubmit}
        //   onCancel={props?.onCancel}
          buttonName="Search"
          showExcelIcon={false}
          
     
  
  
        />
        </div>
      );
    }
  
    export default JumboRollSearch
  
  
  
    function validate(watchValues, errorMethods) {
      let { errors, setError, clearErrors } = errorMethods;
  
      // Firstname validation
      if (watchValues["firstname"] === "Admin") {
        if (!errors["firstname"]) {
          setError("firstname", {
            type: "manual",
            message: "You cannot use this first name",
          });
        }
      } else {
        if (errors["firstname"] && errors["firstname"]["type"] === "manual") {
          clearErrors("firstname");
        }
      }
    }
  
