import styles from './Controls.module.css'

export default function Controls({ search, onSearch, gender, onGender, sort, onSort, view, onView, count }) {
  return (
    <div className={styles.bar}>
      {/* Search */}
      <div className={styles.searchWrap}>
        <svg className={styles.searchIco} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          className={styles.search}
          type="text"
          placeholder="Search name, email, city…"
          value={search}
          onChange={e => onSearch(e.target.value)}
        />
        {search && <button className={styles.clear} onClick={() => onSearch('')}>✕</button>}
      </div>

      {/* Gender */}
      <div className={styles.pills}>
        {[['all','All'],['male','♂ Male'],['female','♀ Female']].map(([v,l]) => (
          <button key={v} className={`${styles.pill} ${gender===v ? styles.pillOn : ''}`} onClick={() => onGender(v)}>
            {l}
          </button>
        ))}
      </div>

      {/* Sort */}
      <select className={styles.sel} value={sort} onChange={e => onSort(e.target.value)}>
        <option value="default">Default</option>
        <option value="az">Name A→Z</option>
        <option value="za">Name Z→A</option>
        <option value="young">Youngest</option>
        <option value="old">Oldest</option>
      </select>

      {/* Count */}
      <span className={styles.count}><b>{count}</b> shown</span>

      {/* View toggle */}
      <div className={styles.views}>
        {[
          ['grid', <GridIcon/>],
          ['list', <ListIcon/>],
        ].map(([v, ico]) => (
          <button key={v} className={`${styles.vBtn} ${view===v ? styles.vBtnOn : ''}`} onClick={() => onView(v)} title={`${v} view`}>
            {ico}
          </button>
        ))}
      </div>
    </div>
  )
}

function GridIcon() {
  return <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
    <rect x="0" y="0" width="7" height="7" rx="1"/><rect x="9" y="0" width="7" height="7" rx="1"/>
    <rect x="0" y="9" width="7" height="7" rx="1"/><rect x="9" y="9" width="7" height="7" rx="1"/>
  </svg>
}
function ListIcon() {
  return <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
    <rect x="0" y="1" width="16" height="3.5" rx="1"/><rect x="0" y="6.5" width="16" height="3.5" rx="1"/>
    <rect x="0" y="12" width="16" height="3.5" rx="1"/>
  </svg>
}
