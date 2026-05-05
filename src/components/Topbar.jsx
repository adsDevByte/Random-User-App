import styles from './Topbar.module.css'

export default function Topbar({ total, favCount, showFavs, onFavToggle }) {
  return (
    <header className={styles.wrap}>
      <div className={styles.inner}>

        {}
        <div className={styles.ticker} aria-hidden>
          <span>PERSONA&nbsp;·&nbsp;PEOPLE DIRECTORY&nbsp;·&nbsp;RANDOM USERS&nbsp;·&nbsp;</span>
          <span>PERSONA&nbsp;·&nbsp;PEOPLE DIRECTORY&nbsp;·&nbsp;RANDOM USERS&nbsp;·&nbsp;</span>
        </div>

        {/* Hero title */}
        <div className={styles.hero}>
          <div className={styles.heroLeft}>
            <span className={styles.slash}>/</span>
            <div className={styles.tagline}>
              <span>Global</span>
              <span>Directory</span>
            </div>
          </div>

          <h1 className={styles.title}>Random User</h1>

          <div className={styles.heroRight}>
            <div className={styles.metaBlock}>
              <span className={styles.metaNum}>{total.toLocaleString()}</span>
              <span className={styles.metaLabel}>profiles</span>
            </div>
            <button
              className={`${styles.favBtn} ${showFavs ? styles.favBtnOn : ''}`}
              onClick={onFavToggle}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill={showFavs ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {favCount > 0 ? `${favCount} saved` : 'Saved'}
            </button>
          </div>
        </div>

        {/* Bottom border strip */}
        <div className={styles.bottomStrip}>
          <div className={styles.stripLine}/>
          <span className={styles.stripLabel}>EST. FREEAPI · RANDOMUSERS v1</span>
          <div className={styles.stripLine}/>
        </div>
      </div>
    </header>
  )
}
