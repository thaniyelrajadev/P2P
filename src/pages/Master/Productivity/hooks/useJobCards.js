import { useCallback, useState } from 'react';
import initialJobCards from '../data/jobCards';

export function useJobCards() {
  const [jobCards, setJobCards] = useState(initialJobCards);

  const saveFinishing = useCallback((jobCardId, finishing) => {
    setJobCards((prev) =>
      prev.map((card) =>
        card.id === jobCardId ? { ...card, finishing } : card
      )
    );
  }, []);

  return { jobCards, status: 'success', error: null, saveFinishing };
}
