import type { Media } from "../../../data.ts"
import MediaCard from "../molecules/MediaCard.tsx";
import "../../../index.css"

function Grid({ title, items, onToggle }: { title: string; items: Media[]; onToggle: (t: string) => void }) {
  if (!items.length) return null
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-white text-2xl font-light">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map(i => <MediaCard key={i.title} item={i} onToggle={() => onToggle(i.title)} />)}
      </div>
    </div>
  )
}

export default Grid