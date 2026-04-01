import { useState } from "react";
import type { Media } from "../../../data.ts"
import "../../../index.css"
import MoviesIcon from "../../images//Movies.svg"
import SeriesIcon from "../../images/Series.svg"
import BookmarkBtn from "../atoms/BookmarkBtn.tsx";

function TrendingCard({ item, onToggle }: { item: Media; onToggle: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div className="relative rounded-xl overflow-hidden flex-shrink-0 w-[470px] h-[230px] cursor-pointer bg-[#161d2f]"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      {hovered && (
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <div className="flex items-center gap-3 bg-white/25 rounded-full px-5 py-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M5 3l14 9-14 9V3Z" /></svg>
            <span className="text-white font-medium text-sm">Play</span>
          </div>
        </div>
      )}
      <div className="absolute top-3 right-3">
        <BookmarkBtn bookmarked={item.isBookmarked} onToggle={onToggle} />
      </div>
      <div className="absolute bottom-4 left-5">
        <p className="text-[rgba(255,255,255,0.7)] text-xs flex items-center gap-1 mb-1 font-[Outfit]">
          {item.year}
          <span className="w-[3px] h-[3px] rounded-full bg-[rgba(255,255,255,0.5)] inline-block font-[Outfit]" />
          <img src={item.category === "Movie" ? MoviesIcon : SeriesIcon} alt="" className="w-3 h-3 opacity-60" style={{ filter: "invert(1)" }} />
          {item.category}
          <span className="w-[3px] h-[3px] rounded-full bg-[rgba(255,255,255,0.5)] inline-block" />
          {item.rating}
        </p>
        <p className="text-white font-semibold text-xl leading-tight">{item.title}</p>
      </div>
    </div>
  )
}

export default TrendingCard