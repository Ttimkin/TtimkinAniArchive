import { animeList } from './anime.js'

const titleOverrides = {
  'mayo-chiki': 'Эй, цыпочка!',
  'death-march': 'Марш смерти в рапсодию параллельного мира',
  'tensai-ouji': 'Гениальный принц избавляет страну от долгов',
  'monster-girl-daily-life': 'Повседневная жизнь с девушками-монстрами',

  'one-kill-neesan': 'Сестра-убийца из другого мира',
  'saikyou-no-ansatsusha':
    'Лучший в мире ассасин, переродившийся в другом мире как аристократ',

  'seiken-gakuin': 'Мастер демонического клинка из академии «Святого Меча»',
  'shijou-saikyou':
    'Сильнейший в истории владыка демонов перерождается как обычный человек',

  'seven-deadly-sins-2':
    'Семь смертных грехов: Возрождение заповедей',

  'hachinan': 'Восьмой сын? Да сколько можно?!',
  'dosanko-gal': 'Гяру из Хоккайдо очень милые!',

  'gotoubun-no-hanayome': 'Пять невест',
  'gotoubun-no-hanayome-2': 'Пять невест 2',

  'spirit-chronicles': 'Хроники духов',

  'demon-lord-elf-wife':
    'Я, владыка демонов, взял эльфийку-рабыню в жёны. И как же мне её любить?',

  'horimiya-piece': 'Хоримия: Кусочки',
  'highschool-of-the-dead': 'Школа мертвецов',
  'wistoria': 'Вистория: Жезл и меч',

  'mobseka': 'Мир отомэ-игр — это тяжёлый мир для мобов',
  'midnight-heart-motif': 'Полуночный мотив сердца',

  'angel-next-door': 'Ангел по соседству меня избаловал',

  'friend-little-sister':
    'Младшая сестра моего друга досаждает только мне',

  'parry-adventurer':
    'Я парирую всё, чтобы стать сильнейшим авантюристом',

  'why-everyone-ignored-my-world':
    'Почему все забыли мой мир?',

    'experienced-you-inexperienced-me':
    'Искушённая ты и незрелый я',

    'peach-boy-riverside':
    'Персиковый мальчик с другого берега'
}

export function applyAnimeTitleOverrides() {
  const correctedTitles = new Map()

  for (const anime of animeList) {
    const correctedTitle = titleOverrides[anime.id]

    if (correctedTitle) {
      anime.title = correctedTitle

      if (anime.details) {
        anime.details.fullTitle = correctedTitle
      }
    }

    correctedTitles.set(
      anime.id,
      anime.details?.fullTitle || anime.title
    )
  }

  for (const anime of animeList) {
    const seasonLists = [
      anime.allSeasons,
      anime.details?.seasons
    ]

    for (const seasons of seasonLists) {
      if (!Array.isArray(seasons)) continue

      for (const season of seasons) {
        const correctedTitle = correctedTitles.get(season.id)

        if (correctedTitle) {
          season.title = correctedTitle
        }
      }
    }
  }
}