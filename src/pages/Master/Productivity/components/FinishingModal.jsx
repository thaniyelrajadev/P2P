import { useEffect, useState } from 'react';
import BundleForm from './BundleForm.jsx';
import PalletForm from './PalletForm.jsx';
import fieldStyles from './FormFields.module.css';
import styles from './FinishingModal.module.css';

const emptyBundle = { primeReams: '', holdReams: '', reamWt: '', leftovers: [], remarks: '' };
const emptyPallet = { noOfPallets: '', remarks: '' };

function buildInitialState(card) {
  // Determine mode from card's existing finishing data or card property
  const mop = card.finishing?.mop || card.mop || 'bundle'; // defaults to 'bundle' if not specified
  
  if (mop === 'bundle') {
    return {
      mop: 'bundle',
      bundle: {
        primeReams: card.finishing?.primeReams ?? '',
        holdReams: card.finishing?.holdReams ?? '',
        reamWt: card.finishing?.reamWt ?? '',
        leftovers: card.finishing?.leftovers ?? [],
        remarks: card.finishing?.remarks ?? '',
      },
      pallet: emptyPallet,
    };
  }
  
  return {
    mop: 'pallets',
    bundle: emptyBundle,
    pallet: {
      noOfPallets: card.finishing?.noOfPallets ?? '',
      remarks: card.finishing?.remarks ?? '',
    },
  };
}

export default function FinishingModal({ card, onClose, onSave }) {
  const [state, setState] = useState(() => buildInitialState(card));

  // Re-hydrate whenever a different job card is opened
  useEffect(() => {
    setState(buildInitialState(card));
  }, [card]);

  function handleSave() {
    let finishing;
    if (state.mop === 'bundle') {
      const prime = Number(state.bundle.primeReams) || 0;
      const hold = Number(state.bundle.holdReams) || 0;
      const reamWt = Number(state.bundle.reamWt) || 0;
      const leftovers = state.bundle.leftovers.map((w) => Number(w) || 0);
      finishing = {
        mop: 'bundle',
        primeReams: prime,
        holdReams: hold,
        noOfReams: prime + hold,
        reamWt,
        leftovers,
        remarks: state.bundle.remarks.trim(),
      };
    } else {
      finishing = {
        mop: 'pallets',
        noOfPallets: Number(state.pallet.noOfPallets) || 0,
        remarks: state.pallet.remarks.trim(),
      };
    }

    onSave(card.id, finishing);
  }

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.modalHead}>
          <div>
            <h3>{card.finishing ? 'Edit Finishing Entry' : 'New Finishing Entry'}</h3>
            <div className={styles.sub}>{card.jobCardNo} &middot; {card.childReelNo}</div>
          </div>
          <button className={styles.closeX} onClick={onClose}>&times;</button>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.headerStrip}>
            {[
              ['Job Card No', card.jobCardNo],
              ['Child Reel No', card.childReelNo],
              ['Customer', card.customer],
              ['Product', card.product],
              ['GSM', card.gsm],
              ['Size (A x B)', `${card.sizeA} x ${card.sizeB}`],
            ].map(([label, value]) => (
              <div className={styles.hf} key={label}>
                <label>{label}</label>
                <div className={styles.v}>{value}</div>
              </div>
            ))}
          </div>

          {state.mop === 'bundle' && (
            <BundleForm form={state.bundle} onChange={(bundle) => setState({ ...state, bundle })} />
          )}
          {state.mop === 'pallets' && (
            <PalletForm form={state.pallet} onChange={(pallet) => setState({ ...state, pallet })} />
          )}
        </div>

        <div className={styles.modalFooter}>
          <button className={`${styles.btn} ${styles.ghost}`} onClick={onClose}>Cancel</button>
          <button className={`${styles.btn} ${styles.primary}`} onClick={handleSave}>Save Finishing Entry</button>
        </div>
      </div>
    </div>
  );
}
