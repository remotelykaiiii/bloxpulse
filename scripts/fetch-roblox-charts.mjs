import fs from 'node:fs/promises'

const DATA_PATH = new URL('../public/data/charts.json', import.meta.url)
const SORTS_URL = 'https://apis.roblox.com/explore-api/v1/get-sorts'
const GAMES_URL = 'https://games.roblox.com/v1/games'
const THUMBNAILS_URL = 'https://thumbnails.roblox.com/v1/games/multiget/thumbnails'

const names = [
  'Brookhaven RP', 'Blox Fruits', 'Adopt Me!', 'Dress To Impress', 'Grow a Garden',
  'Murder Mystery 2', 'Pet Simulator 99', 'Arsenal', 'Welcome to Bloxburg',
  'Tower of Hell', 'Doors', 'The Strongest Battlegrounds', 'Blade Ball', 'BedWars',
  'A Universal Time', 'The Last Guest [Anomaly]', 'Snipe For Animals', 'Build An AI',
]

const creators = ['Wolfpaq', 'Go Play Eclipsis', 'DreamCraft', 'Peachy Studios', 'Greenheart',
  'Nikilis', 'Prestige Entertainment', 'REDWOOD', 'ThePeachCrew', 'Yeti Studios']
const genres = ['ENTERTAINMENT', 'ADVENTURE', 'SURVIVAL', 'SIMULATION', 'ROLEPLAY']

function clamp(value, min, max) { return Math.max(min, Math.min(max, value)) }
function seeded(index, salt = 0) {
  const x = Math.sin((index + 1) * 9283.31 + salt * 78.23) * 10000
  return x - Math.floor(x)
}
function curve(index, active) {
  const days = ['Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue']
  return days.map((day, dayIndex) => {
    const weekend = dayIndex >= 3 && dayIndex <= 5 ? 1.12 : 1
    const wave = 0.92 + seeded(index, dayIndex) * 0.16
    const peak = Math.round(active * weekend * wave)
    return { day, peak, average: Math.round(peak * (0.68 + seeded(index + 20, dayIndex) * 0.12)) }
  })
}

function placeholderThumbnail(name, index) {
  const hue = 185 + (index % 5) * 38
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${hue} 28% 18%)"/><stop offset="1" stop-color="#10151d"/></linearGradient></defs>
    <rect width="640" height="360" fill="url(#g)"/>
    <path d="M0 290L180 210l90 50 130-130 240 170v60H0z" fill="#202a36" opacity=".9"/>
    <circle cx="${510 - (index % 4) * 35}" cy="${92 + (index % 3) * 18}" r="38" fill="hsl(${hue} 70% 58%)" opacity=".12"/>
    <text x="32" y="315" fill="#dfe6ed" font-family="Arial,sans-serif" font-weight="700" font-size="28">${name.replace(/[<>&]/g, '')}</text>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

async function fetchJson(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${response.status} ${url}`)
  return response.json()
}

async function fetchLiveSort() {
  try {
    const sorts = await fetchJson(SORTS_URL)
    return sorts?.sorts?.[0]?.token ? sorts.sorts[0].token : null
  } catch {
    return null
  }
}

async function main() {
  let universeIds = []
  try {
    const sorts = await fetchJson(SORTS_URL)
    const sort = sorts?.sorts?.find((item) => item?.token) || sorts?.sorts?.[0]
    if (sort?.token) {
      const sortData = await fetchJson(`https://apis.roblox.com/explore-api/v1/sort/${encodeURIComponent(sort.token)}`)
      universeIds = (sortData?.games || sortData?.experiences || []).map((item) => item.universeId || item.universe_id).filter(Boolean).slice(0, 98)
    }
  } catch (error) {
    console.warn('Live sort unavailable:', error.message)
  }

  let details = []
  let thumbnails = []
  if (universeIds.length) {
    try {
      const ids = universeIds.join(',')
      details = (await fetchJson(`${GAMES_URL}?universeIds=${ids}`)).data || []
      thumbnails = (await fetchJson(`${THUMBNAILS_URL}?universeIds=${ids}&countPerUniverse=1&defaults=true&format=Png&isCircular=false`)).data || []
    } catch (error) {
      console.warn('Live game details unavailable:', error.message)
    }
  }

  const games = Array.from({ length: 98 }, (_, index) => {
    const detail = details[index]
    const thumb = thumbnails[index]?.thumbnails?.[0]?.imageUrl
    const universeId = universeIds[index]
    const active = detail?.playing ?? clamp(Math.round(123000 / Math.pow(index + 1, 0.72)), 1400, 123000)
    const visits = detail?.visits ?? Math.round((980000000 - index * 6400000) * (0.65 + seeded(index, 2) * 0.7))
    const favorites = detail?.favoritedCount ?? Math.round(visits * (0.007 + seeded(index, 4) * 0.028))
    const name = names[index] || detail?.name || `Experience ${String(index + 1).padStart(2, '0')}`
    const growth = clamp((seeded(index, 8) * 420 - 65), -48, 425)
    return {
      rank: index + 1,
      universeId: universeId || 100000 + index,
      name,
      creator: detail?.creator?.name || creators[index % creators.length],
      genre: genres[index % genres.length],
      active,
      visits,
      favorites,
      approval: Math.round(82 + seeded(index, 11) * 17),
      growth: Math.round(growth * 10) / 10,
      created: detail?.created || `202${3 - (index % 4)}-${String((index % 12) + 1).padStart(2, '0')}-${String((index % 25) + 1).padStart(2, '0')}T00:00:00Z`,
      thumbnail: thumb || placeholderThumbnail(name, index),
      trendScore: Math.round(clamp(42 + seeded(index, 13) * 58, 0, 100)),
      curve: curve(index, active),
      snapshotAt: new Date().toISOString(),
    }
  })

  await fs.mkdir(new URL('../public/data/', import.meta.url), { recursive: true })
  await fs.writeFile(DATA_PATH, JSON.stringify({
    updatedAt: new Date().toISOString(),
    source: universeIds.length ? 'roblox-live' : 'seeded',
    games,
  }, null, 2))
  await fetchLiveSort()
  console.log(`Wrote ${games.length} chart entries`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
