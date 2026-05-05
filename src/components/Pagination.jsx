import styles from './Pagination.module.css'

export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null

  const pages = []
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= page - 2 && i <= page + 2)) pages.push(i)
  }

  const withDots = []
  pages.forEach((p, idx) => {
    if (idx > 0 && p - pages[idx - 1] > 1) withDots.push('…')
    withDots.push(p)
  })

  return (
    <nav className={styles.nav}>
      <button className={styles.arrow} disabled={page === 1} onClick={() => onChange(page - 1)}>
        ← PREV
      </button>

      <div className={styles.pages}>
        {withDots.map((p, i) =>
          p === '…' ? (
            <span key={`e${i}`} className={styles.dots}>…</span>
          ) : (
            <button
              key={p}
              className={`${styles.page} ${p === page ? styles.pageOn : ''}`}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          )
        )}
      </div>

      <button className={styles.arrow} disabled={page === total} onClick={() => onChange(page + 1)}>
        NEXT →
      </button>
    </nav>
  )
}
