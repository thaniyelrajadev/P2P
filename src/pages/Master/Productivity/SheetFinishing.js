import { useMemo, useState } from 'react';
import { useJobCards } from './hooks/useJobCards.js';
import SearchScanBar from './components/SearchScanBar.jsx';
import JobCardList from './components/JobCardList.jsx';
import FinishingModal from './components/FinishingModal.jsx';
import styles from './SheetFinishing.module.css';

export default function SheetFinishing() {
  const { jobCards, status, error, saveFinishing } = useJobCards();
  const [query, setQuery] = useState('');
  const [activeCardId, setActiveCardId] = useState(null);

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return jobCards;
    return jobCards.filter((c) =>
      c.jobCardNo.toLowerCase().includes(q) ||
      c.childReelNo.toLowerCase().includes(q) ||
      c.product.toLowerCase().includes(q) ||
      c.customer.toLowerCase().includes(q)
    );
  }, [jobCards, query]);

  function handleScan(code) {
    if (!code) return;
    const match = jobCards.find(
      (c) => c.jobCardNo.toLowerCase() === code.toLowerCase() ||
             c.childReelNo.toLowerCase() === code.toLowerCase()
    );
    if (match) {
      setActiveCardId(match.id);
      setQuery('');
    }
  }

  function handleSave(cardId, finishing) {
    saveFinishing(cardId, finishing);
    setActiveCardId(null);
  }

  const activeCard = jobCards.find((c) => c.id === activeCardId) || null;

  return (
    <div className={styles.app}>
     

      <SearchScanBar value={query} onChange={setQuery} onScan={handleScan} />

      {status === 'loading' && <div className={styles.statusMsg}>Loading job cards...</div>}
      {status === 'error' && (
        <div className={styles.statusMsg}>
          Couldn&apos;t load job cards{error ? `: ${error.message}` : ''}.
        </div>
      )}
      {status === 'success' && (
        <JobCardList cards={filteredCards} onAdd={setActiveCardId} />
      )}

      {activeCard && (
        <FinishingModal
          card={activeCard}
          onClose={() => setActiveCardId(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}