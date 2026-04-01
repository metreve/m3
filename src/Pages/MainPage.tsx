import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { initialData } from "../data"
import type { Media } from "../data"
import { clearSession } from "../auth"
import Logo from "../assets/images/Logo.svg"
import HomeIcon from "../assets/images/Menu.png"
import MoviesIcon from "../assets/images/Movies.svg"
import SeriesIcon from "../assets/images/Series.svg"
import BookmarkIcon from "../assets/images/Favorites.svg"
import SearchIcon from "../assets/images/Magnifier.svg"
import ProfilePic from "../assets/images/ProfilePic.png"
import Grid from "../assets/components/atoms/Grid"
import TrendingCard from "../assets/components/molecules/TrendingCard"
import "../index.css"

type Nav = "home" | "movies" | "tv" | "bookmarked"
const STORAGE_KEY = "media_bookmarks"

function loadBookmarks(): Record<string, boolean> {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") } catch { return {} }
}

const navItems: { key: Nav; icon: string; label: string }[] = [
  { key: "home", icon: HomeIcon, label: "Home" },
  { key: "movies", icon: MoviesIcon, label: "Movies" },
  { key: "tv", icon: SeriesIcon, label: "TV Series" },
  { key: "bookmarked", icon: BookmarkIcon, label: "Bookmarked" },
]

function MainPage() {
  const navigate = useNavigate()
  const [nav, setNav] = useState<Nav>("home")
  const [search, setSearch] = useState("")
  const [media, setMedia] = useState<Media[]>(() => {
    const saved = loadBookmarks()
    return initialData.map(m => ({ ...m, isBookmarked: saved[m.title] ?? m.isBookmarked }))
  })

  const toggleBookmark = (title: string) => {
    setMedia(prev => {
      const next = prev.map(m => m.title === title ? { ...m, isBookmarked: !m.isBookmarked } : m)
      const bm: Record<string, boolean> = {}
      next.forEach(m => { bm[m.title] = m.isBookmarked })
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bm))
      return next
    })
  }

  const handleLogout = () => { clearSession(); navigate("/login") }

  const q = search.toLowerCase().trim()
  const trending = media.filter(m => m.isTrending)
  const recommended = media.filter(m => !m.isTrending)
  const movies = media.filter(m => m.category === "Movie")
  const tvSeries = media.filter(m => m.category === "TV Series")
  const bookmarkedMovies = media.filter(m => m.isBookmarked && m.category === "Movie")
  const bookmarkedTV = media.filter(m => m.isBookmarked && m.category === "TV Series")

  const searchPlaceholder =
    nav === "movies" ? "Search for movies" :
    nav === "tv" ? "Search for TV series" :
    nav === "bookmarked" ? "Search for bookmarked shows" :
    "Search for movies or TV series"

  const applySearch = (items: Media[]) =>
    q ? items.filter(m => m.title.toLowerCase().includes(q)) : items

  const allFiltered = applySearch(media)

  return (
    <div className="flex flex-col lg:flex-row h-full bg-[#10141e]">

      <aside className="
        flex lg:flex-col items-center justify-between
        px-6 lg:px-0 py-4 lg:py-8
        gap-8
        bg-[#161d2f]
        rounded-2xl m-4
        lg:w-[96px] lg:flex-shrink-0
        w-[calc(100%-2rem)] lg:w-[96px]
        lg:h-[calc(100vh-2rem)]
      ">
        <img src={Logo} alt="Logo" className="w-8 h-8 mb-10" />

        <nav className="flex lg:flex-col items-center gap-6 lg:gap-8 lg:flex-1">
          {navItems.map(({ key, icon, label }) => (
            <button key={key} onClick={() => { setNav(key); setSearch("") }}
              title={label}
              className="transition-opacity hover:opacity-100"
              style={{ opacity: nav === key ? 1 : 0.4 }}>
              <img src={icon} alt={label} className="w-5 h-5"
                style={{ filter: "brightness(0) invert(1)" }} />
            </button>
          ))}
        </nav>

        <button onClick={handleLogout} title="Log out"
          className="w-8 h-8 rounded-full overflow-hidden border border-white hover:border-red-400 transition-colors flex-shrink-0 lg:mt-auto">
          <img src={ProfilePic} alt="profile" className="w-full h-full object-cover" />
        </button>
      </aside>

      <main className="flex-1 overflow-y-auto py-8 px-6 lg:px-10 flex flex-col gap-8">

        <div className="flex items-center gap-4 border-b border-transparent focus-within:border-[rgba(255,255,255,0.15)] transition-colors pb-2">
          <img src={SearchIcon} alt="search" className="w-6 h-6 flex-shrink-0" style={{ filter: "brightness(0) invert(1)" }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={searchPlaceholder}
            className="bg-transparent text-white placeholder-[rgba(255,255,255,0.3)] outline-none text-lg w-full font-[Outfit]"
          />
        </div>

        {q && (
          <Grid
            title={`Found ${allFiltered.length} result${allFiltered.length !== 1 ? "s" : ""} for '${search}'`}
            items={allFiltered}
            onToggle={toggleBookmark}
          />
        )}

        {!q && nav === "home" && <>
          <div className="flex flex-col gap-5">
            <h2 className="text-white text-2xl font-light font-[Outfit]">Trending</h2>
            <div className="flex gap-6 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-1">
              {trending.map(i => <TrendingCard key={i.title} item={i} onToggle={() => toggleBookmark(i.title)} />)}
            </div>
          </div>
          <Grid title="Recommended for you" items={recommended} onToggle={toggleBookmark} />
        </>}

        {!q && nav === "movies" && <Grid title="Movies" items={applySearch(movies)} onToggle={toggleBookmark} />}

        {!q && nav === "tv" && <Grid title="TV Series" items={applySearch(tvSeries)} onToggle={toggleBookmark} />}

        {!q && nav === "bookmarked" && (
          <div className="flex flex-col gap-10">
            <Grid title="Bookmarked Movies" items={applySearch(bookmarkedMovies)} onToggle={toggleBookmark} />
            <Grid title="Bookmarked TV Series" items={applySearch(bookmarkedTV)} onToggle={toggleBookmark} />
            {!bookmarkedMovies.length && !bookmarkedTV.length && (
              <p className="text-[rgba(255,255,255,0.4)] text-lg">No bookmarks yet.</p>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default MainPage