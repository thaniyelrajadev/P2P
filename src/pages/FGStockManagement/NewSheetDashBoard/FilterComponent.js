import { Button } from "../../../Components/CommonImports/CommonImports";
import { Autocomplete, Popover, TextField } from "@mui/material";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { enGB } from "date-fns/locale";
import { format, isValid } from 'date-fns';
import { useState } from "react";
import * as FaIcons from "react-icons/fa";

const FilterComponent =({ 
       anchorEl,
       filters,
       setFilters,
       searchFields,
       handleApplyFilter,
       handleFilterChange,
       handleClose
    })=>{


      const [errors, setErrors] = useState({});
    
      const handleApply = () => {
        const newErrors = {};
        searchFields?.forEach((field) => {
          const value = filters?.[field?.name];
    
          if (field?.required && (!value || (typeof value === "string" && !value.trim()))) {
            newErrors[field?.name] = `${field?.label} is required`;
          }
        });
    
        setErrors(newErrors);
    
        if (Object.keys(newErrors).length === 0) {
          handleApplyFilter?.();
        }
      };

    return (
         <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12, width: 280 }}>
          {searchFields
            ?.filter((field) => field.type !== "hidden")
            ?.map((field) => {
              const value = filters?.[field.name] || "";
              const showError = errors[field.name];

              const commonProps = {
                key: field.name,
                label: field.label,
                name: field.name,
                value,
                onChange: handleFilterChange,
                size: "small",
                error: Boolean(showError),
                helperText: showError,
                fullWidth: true,
              };

              if (field.type === "select") {
                return (
                  <Autocomplete
                    key={field.name}
                    size="small"
                    options={field.options || []}
                    value={field.options?.find((opt) => opt.value === value) || null}
                    getOptionLabel={(option) => option.label || ""}
                    onChange={(_, newValue) => {
                      handleFilterChange({ target: { name: field.name, value: newValue ? newValue.value : "" } });
                    }}
                    renderInput={(params) => <TextField {...params} label={field.label} error={Boolean(showError)} helperText={showError} />}
                  />
                );
              }

              if (field.type === "date") {
                return (
                  <LocalizationProvider key={field.name} dateAdapter={AdapterDateFns} adapterLocale={enGB}>
                    <DatePicker
                      label={field.label || "Date"}
                      value={value ? new Date(value) : null}
                      onChange={(newValue) => {
                        setFilters((prev) => ({
                          ...prev,
                          [field.name]: newValue && isValid(newValue) ? format(newValue, "yyyy-MM-dd") : null,
                        }));
                      }}
                      format="dd/MM/yyyy"
                      slotProps={{
                        textField: { size: "small", fullWidth: true, error: Boolean(showError), helperText: showError },
                        field: { clearable: true },
                      }}
                    />
                  </LocalizationProvider>
                );
              }

              return <TextField {...commonProps} type={field.type} />;
            })}

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Button variant="primary" size="small" onClick={handleApply}>
              Apply
            </Button>

            <FaIcons.FaUndo
              title="Reset Filters"
              style={{ color: "#555", cursor: "pointer", fontSize: "18px", transition: "transform 0.2s" }}
              onClick={() => {
                const reset = {};
                searchFields?.forEach((field) => (reset[field.name] = ""));
                setFilters(reset);
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
        </div>
      </Popover>
    )
}
export default FilterComponent;