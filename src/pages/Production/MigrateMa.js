import React, { useState } from "react";
import { useDispatch } from "react-redux";
import useFetch from "use-http";
import { alertActions } from "../../store/alert-slice";

import styles from "./migrate.module.css";
import api from "../../Api";

const MigrateMa = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const { post, loading } = useFetch();
  const dispatch = useDispatch();

  const AlertHandler = (message, type) => {
    dispatch(
      alertActions.showAlertHandler({
        showAlert: true,
        alertMessage: message,
        alertVariant: type,
      })
    );
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleMigrate = async () => {
    if (!selectedFile) {
      AlertHandler("Please select an Excel file before migrating.", "warning");
      return;
    }

    try {
      const formData = new FormData();
      // FIX: Change "excelFile" to "file" to match backend @RequestParam("file")
      formData.append("file", selectedFile);

      const result = await post(api + "/machineOrder/migrate", formData);

      if (result) {
        AlertHandler(typeof result === "string" ? result : "Machine Order migration successful", "success");
      } else {
        AlertHandler("Machine Order migration failed", "danger");
      }

    } catch (error) {
      console.error("Migration error:", error);
      AlertHandler("Machine Order migration failed", "danger");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.fileGroup}>
        <label htmlFor="excelUpload">Upload Machine Order Excel File</label>
        <input 
          id="excelUpload"
          type="file" 
          accept=".xlsx, .xls" 
          onChange={handleFileChange} 
          disabled={loading}
        />
      </div>

      <button
        type="button"
        className={styles.migrateButton}
        onClick={handleMigrate}
        disabled={loading || !selectedFile}
      >
        {loading ? "Migrating..." : "Migrate Machine Order"}
      </button>
    </div>
  );
};

export default MigrateMa;