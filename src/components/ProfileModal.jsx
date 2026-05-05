import { useEffect, useState } from 'react'
import styles from './ProfileModal.module.css'

const ACCENTS = ['#d4a853','#c94836','#3a8c7e','#7b5fa0','#4a7fb5','#b56b3a']
const accent = (str = '') =>
  ACCENTS[str.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % ACCENTS.length]

const formatDate = (str) => {
  if (!str) return '—'
  return new Date(str).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function ProfileModal({ user, isFav, onFav, onClose }) {
  const [imgErr, setImgErr] = useState(false)

  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', h)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = '' }
  }, [onClose])

  const u = user
  const name    = `${u?.name?.first ?? ''} ${u?.name?.last ?? ''}`.trim()
  const title   = u?.name?.title ?? ''
  const email   = u?.email ?? ''
  const phone   = u?.phone ?? ''
  const cell    = u?.cell ?? ''
  const gender  = u?.gender ?? ''
  const age     = u?.dob?.age ?? '?'
  const dob     = formatDate(u?.dob?.date)
  const regDate = formatDate(u?.registered?.date)
  const regAge  = u?.registered?.age ?? ''
  const nat     = u?.nat ?? ''
  const pic     = u?.picture?.large || u?.picture?.medium
  const loc     = u?.location ?? {}
  const login   = u?.login ?? {}
  const ac      = accent(email)

  const address = [loc.street?.number, loc.street?.name, loc.city, loc.state, loc.postcode, loc.country]
    .filter(Boolean).join(', ')

  const rows = [
    ['EMAIL',    email],
    ['PHONE',    phone],
    ['CELL',     cell],
    ['GENDER',   gender],
    ['DATE OF BIRTH', dob],
    ['AGE',      `${age} years`],
    ['NATIONALITY', nat],
    ['REGISTERED', regDate],
    ['MEMBER FOR', regAge ? `${regAge} years` : '—'],
    ['USERNAME', login.username ?? '—'],
  ].filter(([, v]) => v && v !== '—')

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} style={{ '--ac': ac }} onClick={e => e.stopPropagation()}>

        {/* Accent bar */}
        <div className={styles.acBar} />

        {/* Header */}
        <div className={styles.head}>
          <div className={styles.avatarWrap}>
            {!imgErr && pic ? (
              <img src={pic} alt={name} className={styles.avatar} onError={() => setImgErr(true)} />
            ) : (
              <div className={styles.avatarFb}>
                {`${(u?.name?.first??'?')[0]}${(u?.name?.last??'?')[0]}`.toUpperCase()}
              </div>
            )}
            <span className={styles.genderPip} data-gender={gender} />
          </div>

          <div className={styles.headInfo}>
            <div className={styles.titleRow}>
              {title && <span className={styles.honorific}>{title}.</span>}
              <h2 className={styles.fullName}>{name}</h2>
            </div>
            <div className={styles.headMeta}>
              <span className={styles.metaPill} style={{ background: ac + '22', color: ac, border: `1px solid ${ac}44` }}>
                {gender} · {age}y
              </span>
              {nat && <span className={styles.metaPill}>{nat}</span>}
            </div>
            {address && <p className={styles.address}>{address}</p>}
          </div>

          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Data table */}
        <div className={styles.body}>
          <h3 className={styles.sectionTitle}>PROFILE DATA</h3>
          <div className={styles.table}>
            {rows.map(([label, value]) => (
              <div key={label} className={styles.row}>
                <span className={styles.rowLabel}>{label}</span>
                <span className={styles.rowValue}>{value}</span>
              </div>
            ))}
          </div>

          {/* Coordinates */}
          {loc.coordinates && (
            <div className={styles.coordRow}>
              <span className={styles.coordLabel}>COORDINATES</span>
              <span className={styles.coord}>
                {parseFloat(loc.coordinates.latitude).toFixed(4)}, {parseFloat(loc.coordinates.longitude).toFixed(4)}
              </span>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className={styles.foot}>
          <button
            className={`${styles.favBtn} ${isFav ? styles.favOn : ''}`}
            onClick={onFav}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            {isFav ? 'SAVED' : 'SAVE'}
          </button>
          <a href={`mailto:${email}`} className={styles.mailBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            EMAIL
          </a>
        </div>
      </div>
    </div>
  )
}
