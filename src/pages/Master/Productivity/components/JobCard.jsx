import { FaPlus } from 'react-icons/fa';
import styles from './JobCard.module.css';

export default function JobCard({ card, onAdd }) {
  const done = Boolean(card.finishing);

  return (
    <div className={`${styles.jobCard} ${done ? styles.done : ''}`}>
      <div className={styles.jobCardTop}>
        <div>
          <div className={styles.jcNo}>{card.jobCardNo}</div>
          <div className={styles.jcCustomer}>{card.customer}</div>
        </div>
        <span className={`${styles.badge} ${done ? styles.badgeDone : styles.badgePending}`}>
          {done ? 'Finishing Done' : 'Pending'}
        </span>
      </div>

      <div className={styles.jcFields}>
        <div className={styles.jcField}>
          <label>Child Reel No</label>
          <div className={styles.val}>{card.childReelNo}</div>
        </div>
        <div className={styles.jcField}>
          <label>Product</label>
          <div className={styles.val}>{card.product}</div>
        </div>
        <div className={styles.jcField}>
          <label>GSM</label>
          <div className={styles.val}>{card.gsm}</div>
        </div>
        <div className={styles.jcField}>
          <label>Size</label>
          <div className={styles.val}>{card.sizeA} x {card.sizeB}</div>
        </div>
      </div>

      <button
        type="button"
        className={`${styles.addBtn} ${done ? styles.editing : ''}`}
        title={done ? 'Edit finishing entry' : 'Add finishing entry'}
        onClick={() => onAdd(card.id)}
      >
        {done ? '\u2713' : <FaPlus color='blue'/>}
      </button>
    </div>
  );
}
