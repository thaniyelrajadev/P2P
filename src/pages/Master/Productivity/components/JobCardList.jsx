import JobCard from './JobCard.jsx';
import styles from './JobCardList.module.css';

export default function JobCardList({ cards, onAdd }) {
  return (
    <div>
      <div className={styles.listMeta}>
        <h2>Job Cards</h2>
        <span>{cards.length} {cards.length === 1 ? 'card' : 'cards'}</span>
      </div>

      {cards.length === 0 ? (
        <div className={styles.empty}>No job cards match that search or scan.</div>
      ) : (
        <div className={styles.cardGrid}>
          {cards.map((card) => (
            <JobCard key={card.id} card={card} onAdd={onAdd} />
          ))}
        </div>
      )}
    </div>
  );
}
