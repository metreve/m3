export interface Media {
  title: string
  thumbnail: string
  year: number
  category: "Movie" | "TV Series"
  rating: string
  isBookmarked: boolean
  isTrending: boolean
}

export const initialData: Media[] = [
  { title: "Beyond Earth", thumbnail: "/Thumbnails/Beyond Earth.png", year: 2019, category: "Movie", rating: "PG", isBookmarked: false, isTrending: true },
  { title: "Bottom Gear", thumbnail: "/Thumbnails/Bottom Gear.png", year: 2021, category: "Movie", rating: "PG", isBookmarked: false, isTrending: true },
  { title: "Undiscovered Cities", thumbnail: "/Thumbnails/Undiscovered Cities.png", year: 2019, category: "TV Series", rating: "E", isBookmarked: false, isTrending: true },
  { title: "1998", thumbnail: "/Thumbnails/1998.png", year: 2021, category: "Movie", rating: "18+", isBookmarked: false, isTrending: true },
  { title: "Dark Side of the Moon", thumbnail: "/Thumbnails/Dark Side of the Moon.png", year: 2018, category: "TV Series", rating: "PG", isBookmarked: true, isTrending: true },
  { title: "The Great Lands", thumbnail: "/Thumbnails/The Great Lands.png", year: 2019, category: "Movie", rating: "E", isBookmarked: false, isTrending: false },
  { title: "The Diary", thumbnail: "/Thumbnails/The Diary.png", year: 2019, category: "TV Series", rating: "PG", isBookmarked: false, isTrending: false },
  { title: "Earth's Untouched", thumbnail: "/Thumbnails/Earth's Untouched.png", year: 2017, category: "Movie", rating: "18+", isBookmarked: true, isTrending: false },
  { title: "No Land Beyond", thumbnail: "/Thumbnails/No Land Beyond.png", year: 2019, category: "Movie", rating: "E", isBookmarked: false, isTrending: false },
  { title: "During the Hunt", thumbnail: "/Thumbnails/During the Hunt.png", year: 2016, category: "TV Series", rating: "PG", isBookmarked: false, isTrending: false },
  { title: "Autosport the Series", thumbnail: "/Thumbnails/Autosport the Series.png", year: 2016, category: "TV Series", rating: "18+", isBookmarked: false, isTrending: false },
  { title: "Same Answer II", thumbnail: "/Thumbnails/Same Answer II.png", year: 2017, category: "Movie", rating: "E", isBookmarked: false, isTrending: false },
  { title: "Below Echo", thumbnail: "/Thumbnails/Below Echo.png", year: 2016, category: "TV Series", rating: "PG", isBookmarked: false, isTrending: false },
  { title: "The Rockies", thumbnail: "/Thumbnails/The Rockies.png", year: 2015, category: "TV Series", rating: "E", isBookmarked: true, isTrending: false },
  { title: "Relentless", thumbnail: "/Thumbnails/Relentless.png", year: 2017, category: "Movie", rating: "PG", isBookmarked: true, isTrending: false },
  { title: "Community of Ours", thumbnail: "/Thumbnails/Community of Ours.png", year: 2018, category: "TV Series", rating: "18+", isBookmarked: false, isTrending: false },
  { title: "Van Life", thumbnail: "/Thumbnails/Van Life.png", year: 2015, category: "Movie", rating: "PG", isBookmarked: false, isTrending: false },
  { title: "The Heiress", thumbnail: "/Thumbnails/The Heiress.png", year: 2021, category: "Movie", rating: "PG", isBookmarked: true, isTrending: false },
  { title: "Off the Track", thumbnail: "/Thumbnails/Off the Track.png", year: 2017, category: "Movie", rating: "18+", isBookmarked: true, isTrending: false },
  { title: "Whispering Hill", thumbnail: "/Thumbnails/Whispering Hill.png", year: 2017, category: "Movie", rating: "E", isBookmarked: false, isTrending: false },
  { title: "112", thumbnail: "/Thumbnails/112.png", year: 2013, category: "TV Series", rating: "PG", isBookmarked: false, isTrending: false },
  { title: "Lone Heart", thumbnail: "/Thumbnails/Lone Heart.png", year: 2017, category: "Movie", rating: "E", isBookmarked: true, isTrending: false },
  { title: "Production Line", thumbnail: "/Thumbnails/Production Line.png", year: 2018, category: "TV Series", rating: "PG", isBookmarked: false, isTrending: false },
  { title: "Dogs", thumbnail: "/Thumbnails/Dogs.png", year: 2016, category: "TV Series", rating: "E", isBookmarked: true, isTrending: false },
  { title: "Asia in 24 Days", thumbnail: "/Thumbnails/Asia in 24 Days.png", year: 2020, category: "TV Series", rating: "PG", isBookmarked: false, isTrending: false },
  { title: "The Tasty Tour", thumbnail: "/Thumbnails/The Tasty Tour.png", year: 2016, category: "TV Series", rating: "PG", isBookmarked: false, isTrending: false },
  { title: "Darker", thumbnail: "/Thumbnails/Darker.png", year: 2017, category: "Movie", rating: "18+", isBookmarked: true, isTrending: false },
  { title: "Unresolved Cases", thumbnail: "/Thumbnails/Unresolved Cases.png", year: 2018, category: "TV Series", rating: "18+", isBookmarked: false, isTrending: false },
  { title: "Mission: Saturn", thumbnail: "/Thumbnails/Mission Saturn.png", year: 2017, category: "Movie", rating: "PG", isBookmarked: true, isTrending: false },
]