import React, { useEffect, useMemo, useState } from 'react'
import { dict } from './i18n'
import { auth, doSignIn, doSignOut } from './firebase'
import { onAuthStateChanged } from 'firebase/auth'

function useLang(){
  const [lang, setLang] = useState(navigator.language?.startsWith('es') ? 'es' : 'en')
  return [lang, setLang]
}

export default function App(){
  const [lang, setLang] = useLang()
  const t = useMemo(()=>dict[lang], [lang])
  const [query, setQuery] = useState('')
  const [user, setUser] = useState(null)
  const [results, setResults] = useState([])
  const [status, setStatus] = useState('idle')
  const [langFilter, setLangFilter] = useState('all') // 'es' | 'en' | 'all'
  const [ifcnFirst, setIfcnFirst] = useState(true)
  const [showAll, setShowAll] = useState(false)

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, (u)=> setUser(u))
    return ()=>unsub()
  },[])

  async function doSearch(){
    if(!query.trim()) return
    setStatus('loading')
    try{
      const params = new URLSearchParams({ q: query, lang: langFilter, ifcnFirst: String(ifcnFirst), showAll: String(showAll) })
      const res = await fetch(`/api/search?${params.toString()}`)
      const json = await res.json()
      setResults(json.claims || [])
      setStatus('done')
    }catch(e){
      console.error(e)
      setStatus('error')
    }
  }

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <div>
            <div className="title">{t.appName}</div>
            <div className="kicker">{t.tagline}</div>
          </div>
          <div>
            <label>{t.language}:</label>
            <select className="langToggle" value={lang} onChange={e=>setLang(e.target.value)}>
              <option value="es">ES</option>
              <option value="en">EN</option>
            </select>
            {!user
              ? <button onClick={doSignIn} style={{marginLeft:8}}>{t.signin}</button>
              : <button onClick={doSignOut} style={{marginLeft:8}}>{t.signout}</button>
            }
          </div>
        </div>

        <div className="search">
          <input type="text" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.placeholder}/>
          <button onClick={doSearch}>{t.search}</button>
        </div>

        <div className="filters">
          <span className="badge">{t.filters}</span>
          <select value={langFilter} onChange={e=>setLangFilter(e.target.value)}>
            <option value="all">{t.allLangs}</option>
            <option value="es">{t.esOnly}</option>
            <option value="en">{t.enOnly}</option>
          </select>
          <label><input type="checkbox" checked={ifcnFirst} onChange={e=>setIfcnFirst(e.target.checked)}/> {t.ifcnFirst}</label>
          <label><input type="checkbox" checked={showAll} onChange={e=>setShowAll(e.target.checked)}/> {t.allSources}</label>
        </div>

        <div className="footer">{t.legal}</div>
      </div>

      <Results status={status} results={results} lang={lang} />

      <div className="card sift">
        <h4>{t.guideTitle}</h4>
        <ol>
          <li>{t.step1}</li>
          <li>{t.step2}</li>
          <li>{t.step3}</li>
          <li>{t.step4}</li>
        </ol>
      </div>
    </div>
  )
}

function Results({ status, results, lang }){
  const t = dict[lang]
  return (
    <div className="card" style={{marginTop:12}}>
      <div className="title">{t.results}</div>
      {status==='idle' && <div className="kicker">—</div>}
      {status==='loading' && <div className="kicker">Buscando… / Searching…</div>}
      {status==='error' && <div className="kicker">Error al buscar.</div>}
      {status==='done' && (!results || results.length===0) && <div className="kicker">{t.noResults}</div>}
      {results && results.map((c, idx)=>(<ClaimCard key={idx} c={c} lang={lang} />))}
    </div>
  )
}

function ClaimCard({ c, lang }){
  const review = c.claimReview?.[0]
  const publisher = review?.publisher?.name || '—'
  const url = review?.url
  const text = review?.text || c.text || ''
  const title = review?.title || c.claimant || '—'
  const date = review?.reviewDate || c.claimDate || ''
  const rating = review?.textualRating || ''

  return (
    <div className="result">
      <div className="resultTitle">{title} <span className="tag">{publisher}</span></div>
      <div className="kicker">{rating} — {date ? new Date(date).toLocaleDateString(lang) : ''}</div>
      <div style={{marginTop:6}}>{text}</div>
      <div style={{marginTop:8}}>
        {url && <a href={url} target="_blank" rel="noreferrer"><button>Open / Abrir</button></a>}
      </div>
    </div>
  )
}
