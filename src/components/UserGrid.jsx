import UserCard from './UserCard'
import styles from './UserGrid.module.css'

export default function UserGrid({ users, loading, error, view, favs, uid, onToggleFav, onSelect, onRetry }) {
  if (loading) {
    return (
      <div className={view === 'list' ? styles.listWrap : styles.gridWrap}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className={`${styles.skel} ${view === 'list' ? styles.skelList : ''}`}
               style={{ animationDelay: `${i * 0.05}s` }}>
            <div className={styles.skelAvatar} />
            <div className={styles.skelBody}>
              <div className={styles.skelLine} style={{ width: '55%' }} />
              <div className={styles.skelLine} style={{ width: '80%', height: '10px' }} />
              <div className={styles.skelLine} style={{ width: '40%', height: '10px' }} />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) return (
    <div className={styles.state}>
      <span className={styles.stateCode}>ERR</span>
      <p className={styles.stateMsg}>{error}</p>
      <button className={styles.retryBtn} onClick={onRetry}>RETRY</button>
    </div>
  )

  if (users.length === 0) return (
    <div className={styles.state}>
      <span className={styles.stateCode}>404</span>
      <p className={styles.stateMsg}>No users match your filters</p>
    </div>
  )

  return (
    <div className={view === 'list' ? styles.listWrap : styles.gridWrap}>
      {users.map((u, i) => (
        <UserCard
          key={uid(u) || i}
          user={u}
          isFav={favs.includes(uid(u))}
          listMode={view === 'list'}
          index={i}
          onFav={() => onToggleFav(u)}
          onClick={() => onSelect(u)}
        />
      ))}
    </div>
  )
}
