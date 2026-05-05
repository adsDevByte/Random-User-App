import { useState } from 'react'
import styles from './UserCard.module.css'

/* Deterministic accent color per user */
const ACCENTS = ['#d4a853','#c94836','#3a8c7e','#7b5fa0','#4a7fb5','#b56b3a']
const accent = (str = '') =>
  ACCENTS[str.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % ACCENTS.length]

const flag = (country) => {
  const codes = {
    'United States': '🇺🇸','Australia': '🇦🇺','Canada': '🇨🇦',
    'Germany': '🇩🇪','France': '🇫🇷','Netherlands': '🇳🇱',
    'Spain': '🇪🇸','Brazil': '🇧🇷','New Zealand': '🇳🇿',
    'Norway': '🇳🇴','Finland': '🇫🇮','Denmark': '🇩🇰',
    'Switzerland': '🇨🇭','Ireland': '🇮🇪','United Kingdom': '🇬🇧',
    'Turkey': '🇹🇷','Iran': '🇮🇷','Serbia': '🇷🇸',
  }
  return codes[country] || '🌍'
}

export default function UserCard({ user, isFav, listMode, index, onFav, onClick }) {
  const [imgErr, setImgErr] = useState(false)

  const name    = `${user?.name?.title ?? ''} ${user?.name?.first ?? ''} ${user?.name?.last ?? ''}`.trim()
  const initials = `${(user?.name?.first??'?')[0]}${(user?.name?.last??'?')[0]}`.toUpperCase()
  const email   = user?.email ?? ''
  const phone   = user?.phone ?? ''
  const city    = user?.location?.city ?? ''
  const country = user?.location?.country ?? ''
  const age     = user?.dob?.age ?? '?'
  const gender  = user?.gender ?? ''
  const pic     = user?.picture?.large || user?.picture?.medium
  const nat     = user?.nat ?? ''
  const ac      = accent(email)

  return (
    <article
      className={`${styles.card} ${listMode ? styles.cardList : ''}`}
      style={{ '--ac': ac, animationDelay: `${(index % 12) * 0.04}s` }}
      onClick={onClick}
    >
      {/* Accent top border */}
      <div className={styles.topBar} />

      {/* Avatar */}
      <div className={styles.avatarWrap}>
        {!imgErr && pic ? (
          <img
            src={pic}
            alt={name}
            className={styles.avatar}
            onError={() => setImgErr(true)}
            loading="lazy"
          />
        ) : (
          <div className={styles.avatarFallback}>{initials}</div>
        )}
        <span className={styles.genderDot} data-gender={gender} />
      </div>

      {/* Info */}
      <div className={styles.info}>
        <div className={styles.nameRow}>
          <h3 className={styles.name}>{name}</h3>
          <span className={styles.age}>{age}y</span>
        </div>

        {!listMode && (
          <p className={styles.email}>{email}</p>
        )}

        <div className={styles.location}>
          <span className={styles.flagEmoji}>{flag(country)}</span>
          <span className={styles.locText}>{city}{city && country ? ', ' : ''}{country}</span>
          {nat && <span className={styles.nat}>{nat}</span>}
        </div>

        {listMode && (
          <div className={styles.listExtra}>
            <span className={styles.listEmail}>{email}</span>
            {phone && <span className={styles.listPhone}>{phone}</span>}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className={styles.actions} onClick={e => e.stopPropagation()}>
        <button
          className={`${styles.favBtn} ${isFav ? styles.favOn : ''}`}
          onClick={onFav}
          title={isFav ? 'Remove from saved' : 'Save'}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <button className={styles.profileBtn} onClick={onClick}>
          VIEW
          <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 10 10 2M10 2H4M10 2v6"/>
          </svg>
        </button>
      </div>
    </article>
  )
}
