import { useState, useEffect, useCallback, useMemo } from 'react'
import Topbar    from './components/Topbar'
import Controls  from './components/Controls'
import UserGrid  from './components/UserGrid'
import ProfileModal from './components/ProfileModal'
import Pagination from './components/Pagination'
import styles from './App.module.css'

const API = 'https://api.freeapi.app/api/v1/public/randomusers'


const norm = (item) => item?.data ?? item

export default function App() {
  const [users,      setUsers]      = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState(null)
  const [page,       setPage]       = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalItems, setTotalItems] = useState(0)

  const [search,     setSearch]     = useState('')
  const [gender,     setGender]     = useState('all')
  const [sort,       setSort]       = useState('default')
  const [view,       setView]       = useState('grid')   // grid | list

  const [selected,   setSelected]   = useState(null)
  const [favs, setFavs] = useState(() => {
    try { return JSON.parse(localStorage.getItem('Persona-favs') || '[]') } catch { return [] }
  })
  const [showFavs,   setShowFavs]   = useState(false)

  /* ── fetch ── */
  const load = useCallback(async (p) => {
    setLoading(true); setError(null)
    try {
      const res = await fetch(`${API}?page=${p}&limit=12`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = await res.json()
      const d = json.data
      setUsers((d.data || []).map(norm))
      setTotalPages(d.totalPages ?? 1)
      setTotalItems(d.totalItems ?? 0)
    } catch (e) { setError(e.message) }
    finally     { setLoading(false) }
  }, [])

  useEffect(() => { load(page) }, [page, load])
  useEffect(() => {
    localStorage.setItem('Persona-favs', JSON.stringify(favs))
  }, [favs])

  const uid = (u) => u?.login?.uuid || u?.email || ''

  const toggleFav = (u) => {
    const id = uid(u)
    setFavs(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])
  }

  
  const visible = useMemo(() => {
    let list = showFavs ? users.filter(u => favs.includes(uid(u))) : [...users]
    if (gender !== 'all') list = list.filter(u => u?.gender === gender)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(u => {
        const name = `${u?.name?.first ?? ''} ${u?.name?.last ?? ''}`.toLowerCase()
        const mail = (u?.email ?? '').toLowerCase()
        const city = (u?.location?.city ?? '').toLowerCase()
        const country = (u?.location?.country ?? '').toLowerCase()
        return name.includes(q) || mail.includes(q) || city.includes(q) || country.includes(q)
      })
    }
    if (sort === 'az')   list.sort((a,b) => (a?.name?.first??'').localeCompare(b?.name?.first??''))
    if (sort === 'za')   list.sort((a,b) => (b?.name?.first??'').localeCompare(a?.name?.first??''))
    if (sort === 'young') list.sort((a,b) => (a?.dob?.age??0) - (b?.dob?.age??0))
    if (sort === 'old')   list.sort((a,b) => (b?.dob?.age??0) - (a?.dob?.age??0))
    return list
  }, [users, showFavs, favs, gender, search, sort])

  const changePage = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <div className={styles.app}>
      <Topbar
        total={totalItems}
        favCount={favs.length}
        showFavs={showFavs}
        onFavToggle={() => setShowFavs(p => !p)}
      />

      <main className={styles.main}>
        <Controls
          search={search} onSearch={setSearch}
          gender={gender} onGender={setGender}
          sort={sort}     onSort={setSort}
          view={view}     onView={setView}
          count={visible.length}
        />

        <UserGrid
          users={visible}
          loading={loading}
          error={error}
          view={view}
          favs={favs}
          uid={uid}
          onToggleFav={toggleFav}
          onSelect={setSelected}
          onRetry={() => load(page)}
        />

        {!loading && !error && (
          <Pagination page={page} total={totalPages} onChange={changePage} />
        )}
      </main>

      {selected && (
        <ProfileModal
          user={selected}
          isFav={favs.includes(uid(selected))}
          onFav={() => toggleFav(selected)}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  )
}
