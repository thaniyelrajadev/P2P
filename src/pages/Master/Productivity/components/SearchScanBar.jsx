import styles from './SearchScanBar.module.css';

export default function SearchScanBar({ value, onChange, onScan }) {
  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      onScan(value.trim());
    }
  }

  return (
    <div>
      <div className={styles.scanBar}>
        <div className={styles.scanIcon}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M3 12h18" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search or scan Job Card No. / Child Reel No..."
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
      <div className={styles.scanHint}>
        Scan a barcode into this field and press Enter — matching job card opens directly.
      </div>
    </div>
  );
}
