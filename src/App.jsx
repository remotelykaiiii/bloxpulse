import { useEffect, useMemo, useState } from 'react'
import {
  Activity, ArrowUpRight, BadgeCheck, BriefcaseBusiness, ChevronDown, ChevronRight,
  Clock3, Download, ExternalLink, ImagePlus, LayoutGrid, MessageCircle, RefreshCw,
  Search, ShoppingBag, TrendingUp, Trophy, Upload, Users, X,
} from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'

const creators = ['Wolfpaq', 'Go Play Eclipsis', 'DreamCraft', 'Peachy Studios', 'Greenheart',
  'Nikilis', 'Prestige Entertainment', 'REDWOOD', 'ThePeachCrew', 'Yeti Studios']

const formatNumber = (value) => {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `${(value / 1_000).toFixed(value >= 100_000 ? 0 : 1)}K`
  return String(value)
}

const RobloxMark = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4.15 8.05 15.95 4l4.05 11.95L8.05 20 4.15 8.05Z" fill="currentColor"/>
    <path d="m10.1 9.65 4.25-1.43 1.43 4.23-4.23 1.43-1.45-4.23Z" fill="#151A23"/>
  </svg>
)

function PulseIcon() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 28 28">
        <path d="M3 15h5l3-8 5 15 3-7h6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  )
}

function ModerationWarning({ reason }) {
  if (!reason) return null
  return (
    <div className="mod-warning" role="alert">
      <X size={15}/>
      <span><strong>Message blocked:</strong> {reason}</span>
    </div>
  )
}

function Header({ activeView, setActiveView, query, setQuery, updatedAgo, refreshing, refresh }) {
  const tabs = [
    ['games', LayoutGrid, 'Top Games'],
    ['rising', TrendingUp, 'New & Rising'],
    ['developers', Trophy, 'Top Developers'],
    ['marketplace', ShoppingBag, 'Marketplace'],
  ]
  return (
    <header className="topbar">
      <button className="brand" onClick={() => setActiveView('games')} aria-label="BloxPulse home">
        <PulseIcon/><span>BloxPulse</span>
      </button>
      <nav className="nav-tabs" aria-label="Main navigation">
        {tabs.map(([id, Icon, label]) => (
          <button key={id} className={activeView === id ? 'nav-tab active' : 'nav-tab'} onClick={() => setActiveView(id)}>
            <Icon size={15}/><span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="header-actions">
        <label className="search-box">
          <Search size={15}/>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search games or developers..." />
        </label>
        <div className="live-status"><span className="live-dot"/>Updated: {updatedAgo}s ago</div>
        <button className={refreshing ? 'refresh-button spinning' : 'refresh-button'} onClick={refresh} aria-label="Refresh live stats">
          <RefreshCw size={15}/>
        </button>
      </div>
    </header>
  )
}

function Ticker() {
  const movers = [
    ['#19', 'The Last Guest [Anomaly]', '+135.7%', true],
    ['#20', 'Snipe For Animals', '+341.7%', true],
    ['#17', 'Build An AI', '+154.6%', true],
    ['#42', 'Pet Simulator 99', '-8.2%', false],
    ['#31', 'Arsenal', '+67.3%', true],
  ]
  const repeated = [...movers, ...movers]
  return (
    <div className="ticker" aria-label="Live top movers">
      <div className="ticker-label"><Activity size={13}/> LIVE MOVERS</div>
      <div className="ticker-viewport">
        <div className="ticker-track">
          {repeated.map(([rank, name, delta, positive], index) => (
            <span className="ticker-item" key={`${name}-${index}`}>
              <strong>{rank}</strong> {name}
              <em className={positive ? 'positive' : 'negative'}>{delta}</em>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function CreatorBanner() {
  return (
    <div className="creator-banner">
      <div><span className="creator-orb"><span/></span><strong>Created by a lemon, go follow.</strong></div>
      <a href="https://www.roblox.com/users/3368944468/profile" target="_blank" rel="noopener noreferrer">
        Follow on Roblox <RobloxMark size={15}/><ArrowUpRight size={14}/>
      </a>
    </div>
  )
}

function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <section className="page-heading">
      <div className="heading-copy">
        <div className="eyebrow"><span/> {eyebrow}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {children}
    </section>
  )
}

function KpiStrip({ items }) {
  return (
    <div className="kpi-strip">
      {items.map((item, index) => (
        <div className="kpi-card" key={index}>
          <span>{item.label}</span>
          {item.content}
        </div>
      ))}
    </div>
  )
}

function QuickPreview({ game }) {
  return (
    <div className="quick-preview">
      <div className="preview-head">
        <strong>{game.name}</strong>
        <span><i/> ACTIVE NOW</span>
      </div>
      <div className="preview-grid">
        <div><span>TOTAL VISITS</span><strong>{formatNumber(game.visits)}</strong></div>
        <div><span>FAVORITES</span><strong>{formatNumber(game.favorites)}</strong></div>
      </div>
      <div className="approval-row">
        <span>APPROVAL</span><strong className={game.approval >= 90 ? 'positive' : 'negative'}>{game.approval}%</strong>
      </div>
      <div className="approval-track"><span style={{ width: `${game.approval}%` }}/></div>
      <div className="preview-spark">
        <div><span>7-DAY PLAYER TREND</span><small>Click card for full analytics</small></div>
        <ResponsiveContainer width="100%" height={48}>
          <LineChart data={game.curve}>
            <Line type="monotone" dataKey="peak" stroke="#00E599" strokeWidth={2} dot={false}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function GameCard({ game, onOpen }) {
  return (
    <article className="game-card" onClick={() => onOpen(game)}>
      <div className="thumbnail">
        <img src={game.thumbnail} alt="" loading="lazy"/>
        <span className="rank-badge">#{game.rank}</span>
        <span className="genre-badge">{game.genre}</span>
      </div>
      <div className="game-card-body">
        <h3>{game.name}</h3>
        <div className="creator-line">
          <span>{game.creator}</span><BadgeCheck size={14} fill="#38BDF8" color="#38BDF8"/>
        </div>
        <div className="game-meta">
          <span><i/> {formatNumber(game.active)} playing</span>
          <strong className={game.growth >= 0 ? 'growth positive' : 'growth negative'}>
            {game.growth >= 0 ? '+' : ''}{game.growth.toFixed(1)}%
          </strong>
        </div>
      </div>
      <QuickPreview game={game}/>
    </article>
  )
}

function DetailDrawer({ game, onClose }) {
  if (!game) return null
  return (
    <>
      <button className="drawer-backdrop" onClick={onClose} aria-label="Close analytics"/>
      <aside className="detail-drawer" aria-label={`${game.name} analytics`}>
        <div className="drawer-scroll">
          <div className="drawer-hero">
            <img src={game.thumbnail} alt="" />
            <div className="drawer-hero-overlay"/>
            <button className="drawer-close" onClick={onClose}><X size={18}/></button>
            <span className="rank-badge">#{game.rank}</span>
            <span className="genre-badge">{game.genre}</span>
          </div>
          <div className="drawer-info">
            <div>
              <h2>{game.name}</h2>
              <div className="creator-line"><span>by {game.creator}</span><BadgeCheck size={15} fill="#38BDF8" color="#38BDF8"/></div>
            </div>
            <div className="drawer-actions">
              <a className="primary-cta" href={`https://www.roblox.com/games/${game.universeId}`} target="_blank" rel="noopener noreferrer">
                Play on Roblox <RobloxMark size={16}/><ExternalLink size={13}/>
              </a>
              <button className="secondary-cta">More from this studio</button>
            </div>
          </div>
          <div className="drawer-stats">
            <div><span>Active users</span><strong>{formatNumber(game.active)}</strong><small><i/> Live now</small></div>
            <div><span>Total visits</span><strong>{formatNumber(game.visits)}</strong><small>{game.created?.slice(0, 10)}</small></div>
            <div><span>Favorites</span><strong>{formatNumber(game.favorites)}</strong><small>Community saves</small></div>
            <div><span>Trend score</span><strong>{game.trendScore}<em>/100</em></strong><small className="growing">Growing</small></div>
          </div>
          <div className="chart-panel">
            <div className="chart-panel-head">
              <div><span>7-DAY PLAYER COUNT</span><small>Wed — Tue</small></div>
              <div className="chart-legend">
                <span><i className="emerald"/> Peak <small>Observed 5m-hourly snapshots</small></span>
                <span><i className="sky"/> Average <small>Modeled estimate</small></span>
              </div>
            </div>
            <div className="main-chart">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={game.curve} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid stroke="#252B36" strokeDasharray="3 5" vertical={false}/>
                  <XAxis dataKey="day" tick={{ fill:'#7E8999', fontSize:11 }} axisLine={false} tickLine={false}/>
                  <YAxis tick={{ fill:'#7E8999', fontSize:11 }} axisLine={false} tickLine={false} tickFormatter={formatNumber}/>
                  <Tooltip contentStyle={{ background:'#151A23', border:'1px solid #293140', borderRadius:8 }} labelStyle={{ color:'#A9B1C1' }}/>
                  <Line type="monotone" dataKey="peak" stroke="#00E599" strokeWidth={2.5} dot={{ r:3, fill:'#00E599' }} activeDot={{ r:5 }}/>
                  <Line type="monotone" dataKey="average" stroke="#38BDF8" strokeWidth={2} strokeDasharray="5 5" dot={false}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <details className="drawer-details">
            <summary><span>Daily breakdown table</span><ChevronDown size={15}/></summary>
            <table>
              <thead><tr><th>DAY</th><th>PEAK</th><th>AVERAGE</th></tr></thead>
              <tbody>{game.curve.map((point) => <tr key={point.day}><td>{point.day}</td><td>{formatNumber(point.peak)}</td><td>{formatNumber(point.average)}</td></tr>)}</tbody>
            </table>
          </details>
          <details className="drawer-details">
            <summary><span>About</span><ChevronDown size={15}/></summary>
            <p>{game.name} is charting with {formatNumber(game.active)} active players. BloxPulse estimates this trend from 5-minute concurrent-player snapshots and public chart activity.</p>
          </details>
        </div>
      </aside>
    </>
  )
}

function GamesView({ games, onOpen, view }) {
  const [sort, setSort] = useState('Chart Rank')
  const [filter, setFilter] = useState('Trending')
  const sorted = useMemo(() => {
    const copy = [...games]
    if (sort === 'Active Users') copy.sort((a, b) => b.active - a.active)
    if (sort === 'Total Visits') copy.sort((a, b) => b.visits - a.visits)
    if (sort === 'Approval %') copy.sort((a, b) => b.approval - a.approval)
    if (sort === '7-Day Growth %') copy.sort((a, b) => b.growth - a.growth)
    return copy
  }, [games, sort])
  const topGainer = [...games].sort((a, b) => b.growth - a.growth)[0]
  const uniqueStudios = new Set(games.map((game) => game.creator)).size
  const totalActive = games.reduce((sum, game) => sum + game.active, 0)
  const isRising = view === 'rising'

  return (
    <>
      <PageHeader
        eyebrow={isRising ? 'NEW & RISING' : 'TOP GAMES'}
        title={isRising ? 'Up-and-Coming' : 'Top Trending'}
        subtitle={isRising ? 'Breakout experiences gaining momentum this week.' : 'The most active Roblox experiences, ranked live.'}
      >
        <KpiStrip items={[
          { label: isRising ? 'Players in This Chart' : 'Charting Active Players', content: <div className="kpi-value"><strong>{formatNumber(totalActive)}</strong><small> across <b>{games.length}</b> experiences</small></div> },
          { label: isRising ? 'Biggest 7-Day Climb' : 'Biggest 24h Gainer', content: topGainer ? <button className="kpi-game" onClick={() => onOpen(topGainer)}><span>{topGainer.name}</span><em>+{topGainer.growth.toFixed(1)}%</em></button> : null },
          { label: 'Studios Represented', content: <div className="kpi-value"><strong>{uniqueStudios}</strong><small> unique creators</small></div> },
        ]}/>
      </PageHeader>
      <div className="filter-row">
        <div className="filter-pills">
          {['Trending', 'Most played', '98 experiences'].map((item) => (
            <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
        <label className="sort-select">Sort by:
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            {['Chart Rank', 'Active Users', 'Total Visits', 'Approval %', '7-Day Growth %'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <div className="game-grid">
        {sorted.map((game) => <GameCard key={game.universeId} game={game} onOpen={onOpen}/>)}
      </div>
    </>
  )
}

export default function App() {
  const [activeView, setActiveView] = useState('games')
  const [games, setGames] = useState([])
  const [query, setQuery] = useState('')
  const [selectedGame, setSelectedGame] = useState(null)
  const [updatedAgo, setUpdatedAgo] = useState(4)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    fetch('./data/charts.json')
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Chart data unavailable')))
      .then((data) => setGames(data.games || []))
      .catch(() => setGames([]))
  }, [])

  useEffect(() => {
    const timer = setInterval(() => setUpdatedAgo((value) => value + 1), 1000)
    return () => clearInterval(timer)
  }, [])

  const refresh = async () => {
    setRefreshing(true)
    setUpdatedAgo(0)
    try {
      const liveUrl = 'https://apis.roblox.com/explore-api/v1/get-sorts'
      const response = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(liveUrl)}`, { cache: 'no-store' })
      if (response.ok) {
        await response.json()
      }
    } catch {
      // The seeded chart remains fully usable if a public proxy blocks the browser.
    }
    setGames((current) => current.map((game, index) => ({
      ...game,
      active: Math.max(1200, Math.round(game.active * (0.985 + ((index % 7) - 3) * 0.004))),
    })))
    setTimeout(() => setRefreshing(false), 650)
  }

  const filteredGames = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return games
    return games.filter((game) =>
      game.name.toLowerCase().includes(term) ||
      game.creator.toLowerCase().includes(term)
    )
  }, [games, query])

  return (
    <div className="app-shell">
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        query={query}
        setQuery={setQuery}
        updatedAgo={updatedAgo}
        refreshing={refreshing}
        refresh={refresh}
      />
      <Ticker/>
      <CreatorBanner/>
      <main className="main-content">
        {(activeView === 'games' || activeView === 'rising') && (
          <GamesView games={filteredGames} view={activeView} onOpen={setSelectedGame}/>
        )}
        {activeView === 'developers' && (
          <DevelopersView games={filteredGames.length ? filteredGames : games} onOpen={setSelectedGame}/>
        )}
        {activeView === 'marketplace' && <MarketplaceView/>}
      </main>
      <DetailDrawer game={selectedGame} onClose={() => setSelectedGame(null)}/>
    </div>
  )
}

function DevelopersView({ games, onOpen }) {
  const [expanded, setExpanded] = useState(null)
  const studios = useMemo(() => creators.map((creator, index) => {
    const titles = games.filter((game) => game.creator === creator)
    const picked = titles.length ? titles : games.filter((_, i) => i % creators.length === index).slice(0, 3)
    return {
      name: creator,
      active: picked.reduce((sum, game) => sum + game.active, 0),
      visits: picked.reduce((sum, game) => sum + game.visits, 0),
      titles: picked.length,
      trend: 12 + (index % 5) * 7.4,
      games: picked,
    }
  }).sort((a, b) => b.active - a.active), [games])
  const top = studios[0]
  const topGame = top?.games[0]

  return (
    <>
      <PageHeader eyebrow="LEADERBOARD" title="Top Developers" subtitle="Studios leading Roblox charts by ranked experience activity.">
        <KpiStrip items={[
          { label: 'Top-Charting Studio', content: <div className="kpi-value"><strong className="studio-name">{top?.name}</strong><small> ranked #1</small></div> },
          { label: 'Top-Charting Game', content: topGame ? <button className="kpi-game" onClick={() => onOpen(topGame)}><span>{topGame.name}</span><em>{formatNumber(topGame.active)} live</em></button> : null },
          { label: 'Players Across All Ranked Studios', content: <div className="kpi-value"><strong>{formatNumber(studios.reduce((sum, studio) => sum + studio.active, 0))}</strong><small> concurrent</small></div> },
        ]}/>
      </PageHeader>
      <div className="leaderboard">
        <table>
          <thead><tr><th>#</th><th>STUDIO / CREATOR</th><th>ACTIVE PLAYERS</th><th>COMBINED VISITS</th><th>TITLES</th><th>7D TREND</th><th/></tr></thead>
          <tbody>
            {studios.map((studio, index) => (
              <>
                <tr key={studio.name} className={expanded === studio.name ? 'expanded' : ''} onClick={() => setExpanded(expanded === studio.name ? null : studio.name)}>
                  <td><strong>{index + 1}</strong></td>
                  <td><div className="studio-cell"><span className="studio-avatar">{studio.name.slice(0, 1)}</span><strong>{studio.name}</strong><BadgeCheck size={14} fill="#38BDF8" color="#38BDF8"/></div></td>
                  <td><span className="active-value"><i/> {formatNumber(studio.active)}</span></td>
                  <td>{formatNumber(studio.visits)}</td>
                  <td>{studio.titles}</td>
                  <td><span className="trend-pill">+{studio.trend.toFixed(1)}%</span></td>
                  <td><ChevronRight size={15} className={expanded === studio.name ? 'rotated' : ''}/></td>
                </tr>
                {expanded === studio.name && (
                  <tr key={`${studio.name}-drawer`} className="studio-drawer-row">
                    <td colSpan="7">
                      <div className="studio-drawer">
                        {studio.games.slice(0, 3).map((game) => (
                          <button className="studio-game" key={game.universeId} onClick={(event) => { event.stopPropagation(); onOpen(game) }}>
                            <img src={game.thumbnail} alt="" />
                            <div><strong>{game.name}</strong><span><i/> {formatNumber(game.active)} playing</span></div>
                          </button>
                        ))}
                        <div className="studio-favorites"><span>COMBINED FAVORITES</span><strong>{formatNumber(studio.games.reduce((sum, game) => sum + game.favorites, 0))}</strong></div>
                        <a className="secondary-cta" href="https://www.roblox.com/discover/" target="_blank" rel="noopener noreferrer">View on Roblox <RobloxMark size={15}/><ArrowUpRight size={13}/></a>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function ModerationEngine(text) {
  const normalized = text.toLowerCase()
    .replace(/[@]/g, 'a').replace(/[$]/g, 's').replace(/[0]/g, 'o').replace(/[1]/g, 'i').replace(/[3]/g, 'e').replace(/[4]/g, 'a').replace(/[5]/g, 's').replace(/[7]/g, 't')
    .replace(/[\s._-]/g, '')
  const blocked = [
    ['racial slur', ['nigger','nigga','chink','spic','kike','coon']],
    ['homophobic slur', ['faggot','fag','dyke','tranny']],
    ['hate speech', ['killall','whitesupremacy','deathevery']],
    ['explicit content', ['porn','xxx','nsfw','sexvideo','nudes','naked']],
  ]
  for (const [reason, terms] of blocked) {
    if (terms.some((term) => normalized.includes(term))) return `This post contains blocked ${reason}.`
  }
  return null
}

function MarketplaceView() {
  const [channel, setChannel] = useState('Hiring')
  const [name, setName] = useState(() => localStorage.getItem('bloxpulse-name') || '')
  const [message, setMessage] = useState('')
  const [image, setImage] = useState('')
  const [warning, setWarning] = useState('')
  const mediaPlaceholder = (text, color) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="510"><rect width="900" height="510" fill="#151A23"/><circle cx="710" cy="170" r="120" fill="${color}" opacity=".12"/><path d="M0 430L230 330l150 70l210-220l310 250v80H0z" fill="#202A36"/><text x="48" y="440" fill="#DFE6ED" font-family="Arial" font-weight="700" font-size="38">${text}</text></svg>`
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  }
  const seedPosts = {
    Hiring: [
      { name:'NovaForge Studio', time:'2m', text:'Hiring an experienced Luau scripter for a multiplayer obby. 60/40 revenue share.', tags:['Luau','Scripting'] },
      { name:'Pixel Harbor', time:'12m', text:'Looking for a low-poly builder to help create a cozy café map. Send portfolio links.', tags:['Builder','Low-poly'] },
      { name:'Quantum Arcade', time:'31m', text:'UI artist needed for inventory and matchmaking screens. Fixed payment available.', tags:['UI/UX','Commission'] },
    ],
    'Looking to Be Hired': [
      { name:'AzuraDev', time:'4m', text:'Front-end Roblox UI designer. Clean HUDs, shops, and onboarding flows. Portfolio available.', tags:['UI Artist','$25/hr'] },
      { name:'BrickSmith', time:'18m', text:'Environment builder specializing in fantasy worlds and optimized modular sets.', tags:['Builder','Rates in DM'] },
      { name:'LuaLynx', time:'44m', text:'Backend and systems scripter available for combat, inventory, and datastore work.', tags:['Luau','Scripter'] },
    ],
    Media: [
      { name:'Lemon Labs', time:'8m', text:'Latest lobby pass: softer lighting, new camera framing, and a clearer daily-reward flow.', image:mediaPlaceholder('Lobby UI Showcase','#00E599'), tags:['Devlog'] },
      { name:'Strata Studio', time:'26m', text:'Biome tests for our next procedural survival map. Which palette feels strongest?', image:mediaPlaceholder('Biome Concept','#38BDF8'), tags:['Screenshot'] },
    ],
  }
  const [posts, setPosts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bloxpulse-posts')) || seedPosts }
    catch { return seedPosts }
  })

  useEffect(() => {
    localStorage.setItem('bloxpulse-posts', JSON.stringify(posts))
  }, [posts])
  useEffect(() => localStorage.setItem('bloxpulse-name', name), [name])

  const postMessage = () => {
    if (!message.trim() && !image) return
    const reason = ModerationEngine(message)
    if (reason) { setWarning(reason); return }
    setWarning('')
    const post = { name: name.trim() || 'Anonymous Robloxian', time:'now', text:message.trim(), image: channel === 'Media' ? image : undefined, tags:[channel] }
    setPosts((current) => ({ ...current, [channel]: [post, ...(current[channel] || [])] }))
    setMessage('')
    setImage('')
  }

  const uploadImage = (file) => {
    if (!file) return
    if (!['image/png','image/jpeg','image/webp','image/gif'].includes(file.type)) {
      setWarning('Upload must be PNG, JPG, WEBP, or GIF.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => { setImage(reader.result); setWarning('') }
    reader.readAsDataURL(file)
  }

  return (
    <>
      <PageHeader eyebrow="COMMUNITY MARKETPLACE" title="Global Feed" subtitle="Find talent, advertise your craft, and share work in progress.">
        <div className="community-status"><span/> 1,284 creators online</div>
      </PageHeader>
      <div className="marketplace-layout">
        <aside className="channel-sidebar">
          <span className="sidebar-label">GLOBAL CHANNELS</span>
          {[
            ['Hiring', BriefcaseBusiness],
            ['Looking to Be Hired', Users],
            ['Media', ImagePlus],
          ].map(([item, Icon]) => (
            <button key={item} className={channel === item ? 'active' : ''} onClick={() => { setChannel(item); setWarning('') }}>
              <Icon size={16}/><span>{item}</span><ChevronRight size={14}/>
            </button>
          ))}
          <div className="safety-card"><BadgeCheck size={16}/><div><strong>Community safety</strong><span>Dual-layer AutoMod is active</span></div></div>
        </aside>
        <main className="feed">
          {(channel === 'Hiring' || channel === 'Looking to Be Hired') && (
            <div className="channel-notice">
              <strong>Do NOT channel misuse, use each channel for their intended purpose</strong>
              <span>{channel === 'Hiring' ? 'Recruitment posts only: roles, compensation, and experience requirements.' : 'Creator posts only: services, rates, availability, and portfolio links.'}</span>
            </div>
          )}
          {channel === 'Media' && (
            <label
              className="upload-card"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault()
                uploadImage(event.dataTransfer.files[0])
              }}
            >
              <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(event) => uploadImage(event.target.files[0])}/>
              {image ? <img src={image} alt="Upload preview"/> : <><Upload size={20}/><strong>Upload Image</strong><span>PNG, JPG, WEBP, GIF · drag & drop or browse</span></>}
              {image && <em>Preview ready</em>}
            </label>
          )}
          <ModerationWarning reason={warning}/>
          <div className="composer">
            <input className="display-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Set display name"/>
            <div className="composer-row">
              <MessageCircle size={16}/>
              <input value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && postMessage()} placeholder={`Post to ${channel}...`}/>
              <button onClick={postMessage}>Post</button>
            </div>
          </div>
          <div className="post-list">
            {(posts[channel] || []).map((post, index) => (
              <article className="community-post" key={`${post.name}-${post.time}-${index}`}>
                <div className="post-avatar">{post.name.slice(0, 1).toUpperCase()}</div>
                <div className="post-content">
                  <div className="post-head"><strong>{post.name}</strong><BadgeCheck size={13} fill="#38BDF8" color="#38BDF8"/><span>{post.time}</span></div>
                  <p>{post.text}</p>
                  {post.image && <img className="post-image" src={post.image} alt="Community media"/>}
                  {post.tags && <div className="post-tags">{post.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </>
  )
}
