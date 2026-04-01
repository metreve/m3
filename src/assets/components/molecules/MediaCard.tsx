import { useState } from "react";
import type { Media } from "../../../data.ts"
import "../../../index.css"
import BookmarkBtn from "../atoms/BookmarkBtn.tsx";
import MoviesIcon from "../../images/Movies.svg"
import SeriesIcon from "../../images/Series.svg"

function MediaCard({ item, onToggle }: { item: Media; onToggle: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div className="flex flex-col gap-2 cursor-pointer"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="relative rounded-lg overflow-hidden aspect-video bg-[#161d2f]">
        <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
        {hovered && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="flex items-center gap-3 bg-white/25 rounded-full px-5 py-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M5 3l14 9-14 9V3Z" /></svg>
              <span className="text-white font-medium text-sm">Play</span>
            </div>
          </div>
        )}
        <div className="absolute top-2 right-2">
          <BookmarkBtn bookmarked={item.isBookmarked} onToggle={onToggle} />
        </div>
      </div>
      <div>
        <p className="text-[rgba(255,255,255,0.5)] text-xs flex items-center gap-1 flex-wrap font-[Outfit]">
          {item.year}
          <span className="w-[3px] h-[3px] rounded-full bg-[rgba(255,255,255,0.5)] inline-block font-[Outfit]" />
          <span className="flex items-center gap-1">
            <img src={item.category === "Movie" ? MoviesIcon : SeriesIcon} alt="" className="w-3 h-3 opacity-50" style={{ filter: "invert(1)" }} />
            {item.category}
          </span>
          <span className="w-[3px] h-[3px] rounded-full bg-[rgba(255,255,255,0.5)] inline-block font-[Outfit]" />
          {item.rating}
        </p>
        <p className="text-white font-medium text-sm mt-0.5 font-[Outfit]">{item.title}</p>
      </div>
    </div>
  )
}

export default MediaCard