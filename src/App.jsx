import React, { useMemo, useState, useEffect, useCallback } from 'react'
import works from './works.json'
import './styles.css'

const STATEMENT = `My work begins with a digital manuscript drawn from special collections archives. I select images that speak to me and rework them—altering color, lines, and form to bridge past and present. This process carries a paradox: the manuscript, a fragile survivor of centuries, becomes the raw material for a digital collage—a form both immediate and unstable. In this tension, a new kind of ruin emerges, one shaped by the complexity and destruction of our digital language.

Among these images, the figure of Mother Mary appears again and again—sacred, mysterious, and weighted with centuries of prayers and unanswered questions. She inhabits my dreams, invites continual study, and leads me through shifting light and shadow. In reimagining her image, I recast ruins through visual détournement, revealing how they endure—not as static relics, but as sites where loss and renewal coexist.

This work inhabits the threshold between presence and absence, belief and doubt, memory and forgetting. At its core is the maternal—not idealized, but seen in its complexity: nurturing amid uncertainty, enduring beyond absence.

Her love exists before memory, and persists beyond loss.`

export default function App() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return works
    return works.filter(w => [w.title, w.year, w.medium, w.size].some(v => (v||'').toLowerCase().includes(q)))
  }, [query])

  const openAt = useCallback((i) => setActive(i), [])
  const close = useCallback(() => setActive(null), [])
  const prev = useCallback(() => setActive(i => i === null ? i : (i + works.length - 1) % works.length), [])
  const next = useCallback(() => setActive(i => i === null ? i : (i + 1) % works.length), [])

  useEffect(() => {
    function onKey(e) {
      if (active === null) return
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, close, prev, next])

  return (
    <div>
      <header className="hero">
        <div className="container">
          <h1>Anterior Love</h1>
          <p className="sub">“Love is anterior to Life—” — Emily Dickinson</p>
          <p className="lead">Digital détournement of archival manuscripts exploring the maternal, the sacred image, and the endurance of ruin in a language of pixels and light.</p>
          <div className="actions">
            <a className="btn" href="#works">View Works</a>
            <a className="btn outline" href="#statement">Artist Statement</a>
          </div>
        </div>
      </header>

      <section id="statement" className="section">
        <div className="container">
          <h2>Artist Statement</h2>
          <div className="statement">{STATEMENT}</div>
        </div>
      </section>

      <section id="works" className="section">
        <div className="container">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', gap:12}}>
            <div>
              <h2>Works</h2>
              <p className="muted">Click any image to view large, with details. Use ← → keys to navigate.</p>
            </div>
            <div className="search">
              <input placeholder="Search title, year, medium…" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
          </div>

          <div className="grid">
            {filtered.map((w, i) => (
              <div key={w.src} className="card" onClick={() => openAt(works.indexOf(w))}>
                <div className="thumb">{w.src ? <img src={w.src} alt={w.alt||w.title} /> : <span className="muted">Add image</span>}</div>
                <div className="meta">
                  <h3>{w.title}</h3>
                  <p>{w.year} • {w.medium} • {w.size}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {active !== null && (
        <div className="lightbox-backdrop" onClick={close} role="dialog" aria-modal="true">
          <div className="controls" aria-hidden>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">◀</button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">▶</button>
          </div>
          <div className="lightbox" onClick={(e) => e.stopPropagation()}>
            <img src={works[active].src} alt={works[active].alt||works[active].title} />
            <div className="lightbox-bar">
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:12}}>
                <div>
                  <div style={{fontWeight:600}}>{works[active].title}</div>
                  <div className="muted" style={{marginTop:4}}>{works[active].year} • {works[active].medium} • {works[active].size}</div>
                </div>
                <div>
                  <a className="btn outline" href={works[active].src}} target="_blank" rel="noreferrer">Open Full Image</a>
                  <button className="btn" onClick={close} style={{marginLeft:8}}>Close ✕</button>
                </div>
              </div>
              {works[active].alt && <div className="muted" style={{marginTop:8}}>{works[active].alt}</div>}
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="container">
          <div className="grid3">
            <div>
              <h3>About the Series</h3>
              <p className="muted">Archival manuscripts reworked through digital collage, tracing the paradox between fragile survivals and unstable code. Ruin as a living form; the maternal as enduring force.</p>
            </div>
            <div>
              <h3>Credits & Texts</h3>
              <ul className="muted">
                <li>Title: <em>Anterior Love</em></li>
                <li>Epigraph: “Love is anterior to Life—” — Emily Dickinson</li>
                <li>Text: Artist Statement (Prose)</li>
              </ul>
            </div>
            <div>
              <h3>Contact</h3>
              <div style={{display:'flex', gap:8, flexWrap:'wrap', marginTop:8}}>
                <a className="btn outline" href="mailto:your@email.com">Email</a>
                <a className="btn outline" href="https://instagram.com/yourhandle" target="_blank" rel="noreferrer">Instagram</a>
              </div>
            </div>
          </div>
          <div className="copy">© {new Date().getFullYear()} Anterior Love — All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}
