import "../../../index.css"

function BookmarkBtn({ bookmarked, onToggle }: { bookmarked: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={e => { e.stopPropagation(); onToggle() }}
      className="w-8 h-8 rounded-full flex items-center justify-center transition-colors font-[Outfit] flex-shrink-0"
      style={{ background: bookmarked ? "#fff" : "rgba(16,20,30,0.7)" }}
    >
      <svg width="10" height="13" viewBox="0 0 10 13" fill={bookmarked ? "#10141e" : "none"}>
        <path d="M1 1h8v11l-4-3-4 3V1Z" stroke={bookmarked ? "#10141e" : "#fff"} strokeWidth="1.5" />
      </svg>
    </button>
  )
}

export default BookmarkBtn