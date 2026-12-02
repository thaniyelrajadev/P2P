// Standard sheets-per-ream assumption used to derive loose sheet count.
// Change this in one place if your mill uses a different conversion.
export const SHEETS_PER_REAM = 500;

export function calcNoOfReams(primeReams, holdReams) {
  return (Number(primeReams) || 0) + (Number(holdReams) || 0);
}

export function calcLeftoverTotal(leftovers) {
  return leftovers.reduce((sum, w) => sum + (Number(w) || 0), 0);
}

export function calcLooseSheetCount(leftovers, reamWt) {
  const total = calcLeftoverTotal(leftovers);
  const wt = Number(reamWt) || 0;
  if (wt <= 0) return 0;
  return Math.round((total / wt) * SHEETS_PER_REAM);
}
