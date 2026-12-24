import { animeList } from './anime'

// Строим связи между сезонами по всем упоминаниям в allSeasons и details.seasons.
// Объединение симметричное: если хотя бы одна часть знает о другой,
// обе части и все остальные связанные сезоны попадут в одну группу.
const animeById = new Map(animeList.map((anime) => [anime.id, anime]))
const parent = new Map(animeList.map((anime) => [anime.id, anime.id]))

function find(id) {
  const currentParent = parent.get(id)
  if (currentParent !== id) parent.set(id, find(currentParent))
  return parent.get(id)
}

function unite(firstId, secondId) {
  if (!parent.has(firstId) || !parent.has(secondId)) return

  const firstRoot = find(firstId)
  const secondRoot = find(secondId)

  if (firstRoot !== secondRoot) {
    parent.set(secondRoot, firstRoot)
  }
}

for (const anime of animeList) {
  const references = [
    ...(anime.allSeasons || []),
    ...(anime.details?.seasons || [])
  ]

  for (const season of references) {
    if (season?.id && animeById.has(season.id)) {
      unite(anime.id, season.id)
    }
  }
}

const groups = new Map()

for (const anime of animeList) {
  const root = find(anime.id)
  if (!groups.has(root)) groups.set(root, [])
  groups.get(root).push(anime)
}

function sortSeasons(seasons) {
  return [...seasons].sort((a, b) => {
    const yearDifference = (a.year || 0) - (b.year || 0)
    return yearDifference || a.title.localeCompare(b.title, 'ru')
  })
}

// Возвращает все части одной франшизы независимо от того,
// в каком именно сезоне пользователь находится.
export function getAnimeGroup(id) {
  const anime = animeById.get(id)
  if (!anime) return []

  const group = groups.get(find(anime.id)) || [anime]

  return sortSeasons(group).map((season) => ({
    id: season.id,
    title: season.details?.fullTitle || season.title,
    meta: `${season.details?.yearRelease || season.year} · ${season.details?.kind || 'ТВ Сериал'}`,
    poster: season.poster
  }))
}

// Для каталога оставляем только одну карточку на франшизу.
// Представителем становится самая ранняя часть — обычно первый сезон.
export function getCatalogAnimeList() {
  return [...groups.values()]
    .map((group) => {
      const representative = sortSeasons(group)[0]
      return {
        ...representative,
        searchTitles: group.map((anime) => anime.details?.fullTitle || anime.title)
      }
    })
    .sort((a, b) => a.title.localeCompare(b.title, 'ru'))
}
