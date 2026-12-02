import { useEffect, useRef } from 'react';
import { calcNoOfReams } from '../utils/calculations.js';
import styles from './FormFields.module.css';

export default function BundleForm({ form, onChange }) {
  const {
    primeReams,
    holdReams,
    reamsPerBundle,
    carryForwardReams,
    reamWt,
    looseCount,
    remarks,
  } = form;

  const firstFieldRef = useRef(null);

  useEffect(() => {
    firstFieldRef.current?.focus();
  }, []);

  const noOfReams = calcNoOfReams(primeReams, holdReams);

  function updateField(field, value) {
    onChange({ ...form, [field]: value });
  }

  return (
    <div>
      {/* Auto calculation box at the top */}
      <div className={styles.autoBox}>
        <div>
          <div className={styles.lbl}>No. of Reams (auto)</div>
          <div className={styles.formula}>Prime + Hold</div>
        </div>
        <div className={styles.num}>{noOfReams}</div>
      </div>

      {/* Entry fields below */}
      <div className={styles.grid3}>
        <div className={styles.fieldRow}>
          <label>No. Prime Reams</label>
          <input
            ref={firstFieldRef}
            type="text"
            inputMode="decimal"
            placeholder="0"
            value={primeReams}
            onChange={(e) => updateField('primeReams', e.target.value)}
          />
        </div>
        <div className={styles.fieldRow}>
          <label>Carry Fwd Reams</label>
          <input
            type="text"
            inputMode="decimal"
            placeholder="0"
            value={carryForwardReams}
            onChange={(e) => updateField('carryForwardReams', e.target.value)}
          />
        </div>
        <div className={styles.fieldRow}>
          <label>Reams on Hold</label>
          <input
            type="text"
            inputMode="decimal"
            placeholder="0"
            value={holdReams}
            onChange={(e) => updateField('holdReams', e.target.value)}
          />
        </div>

      </div>

      <div className={styles.grid3}>
        <div className={styles.fieldRow}>
          <label>Reams / Bundle</label>
          <input
            type="text"
            inputMode="decimal"
            placeholder="0"
            value={reamsPerBundle}
            onChange={(e) => updateField('reamsPerBundle', e.target.value)}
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
