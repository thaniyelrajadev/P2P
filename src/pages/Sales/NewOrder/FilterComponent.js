import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import Select from 'react-select';
import 'react-datepicker/dist/react-datepicker.css';
import { Button } from 'react-bootstrap';
import styles from './FilterComponent.module.css';

const FilterComponent = (props) => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);

  const handleFilter = () => {
    props.setShowSearchBar(false);
    props.setShowDrop(true)
    console.log('From:', fromDate, 'To:', toDate, 'Status:', selectedStatus?.value);
  };

  return (
    <div className={styles.filterContainer}>
      <DatePicker
        className={styles.customDatepicker}
        popperClassName={styles.highZIndex}
        selected={fromDate}
        onChange={setFromDate}
        placeholderText="From Date"
      />
      <DatePicker
        className={styles.customDatepicker}
        popperClassName={styles.highZIndex}
        selected={toDate}
        onChange={setToDate}
        placeholderText="To Date"
      />
      <div className={styles.selectWrapper}>
        <Select
          styles={{
            container: (base) => ({
              ...base,
              minWidth: '180px',
              fontSize: '14px',
            }),
            control: (base) => ({
              ...base,
              minHeight: '38px',
              borderColor: '#ced4da',
              boxShadow: 'none',
              '&:hover': {
                borderColor: '#86b7fe',
              },
            }),
            menu: (base) => ({
              ...base,
              zIndex: 9999,
            }),
            singleValue: (base) => ({
              ...base,
              color: '#000',
            }),
          }}
          options={[
            { value: 'pending', label: 'Pending' },
            { value: 'approved', label: 'Approved' },
            { value: 'rejected', label: 'Rejected' },
          ]}
          value={selectedStatus}
          onChange={setSelectedStatus}
          placeholder="Select Status"
        />
      </div>
      <Button variant="primary" onClick={handleFilter}>
        Filter
      </Button>
    </div>
  );
};

export default FilterComponent;