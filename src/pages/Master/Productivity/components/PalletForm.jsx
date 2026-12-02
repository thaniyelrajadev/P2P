import { useEffect, useRef } from 'react';
import styles from './FormFields.module.css';

export default function PalletForm({ form, onChange }) {
  const { noOfPallets, reamWt, looseCount, remarks } = form;
  const firstFieldRef = useRef(null);

  useEffect(() => {
    firstFieldRef.current?.focus();
  }, []);

  function updateField(field, value) {
    onChange({ ...form, [field]: value });
  }

  return (
    <div>
      <div className={styles.grid3}>
        <div className={styles.fieldRow}>
          <label>No. of Pallets</label>
          <input
            ref={firstFieldRef}
            type="text"
            inputMode="decimal"
            placeholder="0"
            value={noOfPallets}
            onChange={(e) => updateField('noOfPallets', e.target.value)}
          />
        </div>
        <div className={styles.fieldRow}>
          <label>Ream Wt (kg)</label>
          <input
            type="text"
            inputMode="decimal"
            placeholder="0.00"
            value={reamWt}
            onChange={(e) => updateField('reamWt', e.target.value)}
          />
        </div>
        <div className={styles.fieldRow}>
          <label>Loose Count</label>
          <input
            type="text"
            inputMode="decimal"
            placeholder="0"
            value={looseCount}
            onChange={(e) => updateField('looseCount', e.target.value)}
          />
        </div>
      </div>

      <div className={styles.fieldRow}>
        <label>Remarks for QC</label>
        <textarea
          placeholder="Notes for quality check..."
          value={remarks}
          onChange={(e) => updateField('remarks', e.target.value)}
        />
      </div>
    </div>
  );
}
