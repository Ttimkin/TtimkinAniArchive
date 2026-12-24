<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import AnimeCard from '../components/AnimeCard.vue'
import BaseTag from '../components/BaseTag.vue'
import RatingBadge from '../components/RatingBadge.vue'
import BaseButton from '../components/BaseButton.vue'
import FilterDropdown from '../components/FilterDropdown.vue'
import ViewToggle from '../components/ViewToggle.vue'
import { genresList, ratingLabels } from '../data/anime'
import { getCatalogAnimeList } from '../data/animeGroups'

const route = useRoute()
const router = useRouter()

// Получаем каталог, в котором каждая франшиза представлена один раз.
const catalogAnimeList = getCatalogAnimeList()

const view = ref('grid')
const sort = ref('rating')

const sortOptions = [
  { value: 'rating', label: 'По оценке' },
  { value: 'title', label: 'По названию А—Я' },
  { value: 'new', label: 'По новизне' }
]

const yearPresets = [
  { value: 2026, label: '2026' },
  { value: 2025, label: '2025' },
  { value: 2024, label: '2024' },
  { value: 'old', label: '2023 и ранее' }
]

const year = ref(null)
const range = reactive({ from: '', to: '' })

const ratingScale = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]

const myRating = ref(null)
const genresDraft = ref([])
const genresApplied = ref([])

const q = computed(() =>
  String(route.query.q || '').trim().toLowerCase()
)

const sortLabel = computed(() =>
  sortOptions.find((o) => o.value === sort.value).label
)

const yearLabel = computed(() => {
  if (range.from || range.to) {
    return `${range.from || '…'}—${range.to || '…'}`
  }

  const p = yearPresets.find((o) => o.value === year.value)

  return p ? p.label : 'Год'
})

const ratingLabel = computed(() =>
  myRating.value ? `${myRating.value}/10` : 'Оценка '
)

const genreLabel = computed(() =>
  genresApplied.value.length
    ? `Жанр · ${genresApplied.value.length}`
    : 'Жанр'
)

// Поиск, фильтрация и сортировка.
const items = computed(() => {
  let list = catalogAnimeList.filter((a) => {
    // Поиск учитывает названия всех сезонов франшизы.
    if (
      q.value &&
      !(a.searchTitles || [a.title]).some((title) =>
        title.toLowerCase().includes(q.value)
      )
    ) {
      return false
    }

    if (myRating.value && a.rating !== myRating.value) {
      return false
    }

    if (
      genresApplied.value.length &&
      !genresApplied.value.some((g) => a.genres.includes(g))
    ) {
      return false
    }

    if (range.from && a.year < Number(range.from)) {
      return false
    }

    if (range.to && a.year > Number(range.to)) {
      return false
    }

    if (year.value === 'old' && a.year > 2023) {
      return false
    }

    if (
      typeof year.value === 'number' &&
      a.year !== year.value
    ) {
      return false
    }

    return true
  })

  list = [...list]

  if (sort.value === 'rating') {
    list.sort(
      (a, b) =>
        b.rating - a.rating ||
        a.title.localeCompare(b.title, 'ru')
    )
  }

  if (sort.value === 'title') {
    list.sort((a, b) =>
      a.title.localeCompare(b.title, 'ru')
    )
  }

  if (sort.value === 'new') {
    list.sort(
      (a, b) =>
        b.year - a.year ||
        b.rating - a.rating
    )
  }

  return list
})

function pickYear(value, close) {
  year.value = year.value === value ? null : value

  range.from = ''
  range.to = ''

  close()
}

function pickRating(value, close) {
  myRating.value = myRating.value === value ? null : value
  close()
}

function toggleGenre(g) {
  const i = genresDraft.value.indexOf(g)

  if (i === -1) {
    genresDraft.value.push(g)
  } else {
    genresDraft.value.splice(i, 1)
  }
}

function applyGenres(close) {
  genresApplied.value = [...genresDraft.value]
  close()
}

function resetGenres() {
  genresDraft.value = []
  genresApplied.value = []
}

function resetAll() {
  year.value = null

  range.from = ''
  range.to = ''

  myRating.value = null

  resetGenres()

  if (route.query.q) {
    router.replace({ name: 'catalog' })
  }
}
</script>

<template>
  <div class="container catalog">
    <div class="catalog__head">
      <span class="eyebrow">
        Личный аниме-архив от Ttimkin
      </span>

      <div class="catalog__title">
        <h1>Просмотренные аниме</h1>

        <span class="catalog__count">
          {{ items.length }}
        </span>
      </div>
    </div>

    <section class="panel catalog__panel">
      <div class="toolbar">
        <div class="toolbar__filters">

          <!-- Жанр -->
          <FilterDropdown
            :label="genreLabel"
            :active="genresApplied.length > 0"
          >
            <template #default="{ close }">
              <ul class="menu menu--scroll">
                <li
                  v-for="g in genresList"
                  :key="g"
                >
                  <label class="check">
                    <input
                      type="checkbox"
                      :checked="genresDraft.includes(g)"
                      @change="toggleGenre(g)"
                    />

                    <span class="check__box">
                      <AppIcon
                        name="check"
                        :size="12"
                      />
                    </span>

                    <span class="check__label">
                      {{ g }}
                    </span>
                  </label>
                </li>
              </ul>

              <div class="menu__footer">
                <button
                  type="button"
                  class="menu__reset"
                  @click="resetGenres"
                >
                  Сбросить
                </button>

                <BaseButton @click="applyGenres(close)">
                  Применить · {{ genresDraft.length }}
                </BaseButton>
              </div>
            </template>
          </FilterDropdown>

          <!-- Год -->
          <FilterDropdown
            :label="yearLabel"
            :active="year !== null || !!range.from || !!range.to"
          >
            <template #default="{ close }">
              <ul class="menu">
                <li
                  v-for="p in yearPresets"
                  :key="p.value"
                >
                  <button
                    type="button"
                    class="menu__item"
                    :class="{
                      'is-selected': year === p.value
                    }"
                    @click="pickYear(p.value, close)"
                  >
                    <span>{{ p.label }}</span>

                    <AppIcon
                      v-if="year === p.value"
                      name="check"
                      :size="16"
                    />
                  </button>
                </li>
              </ul>

              <div class="range">
                <input
                  v-model="range.from"
                  class="range__input"
                  type="number"
                  inputmode="numeric"
                  placeholder="2009"
                  aria-label="Год от"
                />

                <span class="range__dash">—</span>

                <input
                  v-model="range.to"
                  class="range__input"
                  type="number"
                  inputmode="numeric"
                  placeholder="2026"
                  aria-label="Год до"
                />
              </div>
            </template>
          </FilterDropdown>

          <!-- Моя оценка -->
          <FilterDropdown
            :label="ratingLabel"
            :active="myRating !== null"
          >
            <template #default="{ close }">
              <ul class="menu menu--scroll">
                <li
                  v-for="n in ratingScale"
                  :key="n"
                >
                  <button
                    type="button"
                    class="menu__item menu__item--rating"
                    :class="{
                      'is-selected': myRating === n
                    }"
                    @click="pickRating(n, close)"
                  >
                    <RatingBadge
                      :value="n"
                      :light="myRating === n"
                    />

                    <span class="menu__grow">
                      {{ ratingLabels[n] }}
                    </span>

                    <AppIcon
                      v-if="myRating === n"
                      name="check"
                      :size="16"
                    />
                  </button>
                </li>
              </ul>
            </template>
          </FilterDropdown>

          <!-- Сортировка -->
          <FilterDropdown
            :label="sortLabel"
            icon="sort"
            :active="true"
          >
            <template #default="{ close }">
              <ul class="menu">
                <li
                  v-for="o in sortOptions"
                  :key="o.value"
                >
                  <button
                    type="button"
                    class="menu__item"
                    :class="{
                      'is-selected': sort === o.value
                    }"
                    @click="sort = o.value; close()"
                  >
                    <span>{{ o.label }}</span>

                    <AppIcon
                      v-if="sort === o.value"
                      name="check"
                      :size="16"
                    />
                  </button>
                </li>
              </ul>
            </template>
          </FilterDropdown>
        </div>

        <ViewToggle
          v-model="view"
          class="toolbar__toggle"
        />
      </div>

      <!-- Grid -->
      <ul
        v-if="view === 'grid' && items.length"
        class="grid"
      >
        <li
          v-for="a in items"
          :key="a.id"
        >
          <AnimeCard :anime="a" />
        </li>
      </ul>

      <!-- Table list -->
      <div
        v-else-if="view === 'table' && items.length"
        class="table"
        role="table"
      >
        <div
          class="table__row table__row--head"
          role="row"
        >
          <span role="columnheader">Название</span>
          <span role="columnheader">Год</span>

          <span
            role="columnheader"
            class="table__genres"
          >
            Жанры
          </span>

          <span role="columnheader">Оценка</span>
        </div>

        <RouterLink
          v-for="a in items"
          :key="a.id"
          :to="{
            name: 'anime',
            params: { id: a.id }
          }"
          class="table__row"
          role="row"
        >
          <span
            class="table__title"
            role="cell"
          >
            {{ a.title }}
          </span>

          <span
            class="table__year"
            role="cell"
          >
            {{ a.year }}
          </span>

          <span
            class="table__genres"
            role="cell"
          >
            <BaseTag
              v-for="g in a.genres"
              :key="g"
            >
              {{ g }}
            </BaseTag>
          </span>

          <span role="cell">
            <RatingBadge
              :value="a.rating"
              size="sm"
            />
          </span>
        </RouterLink>
      </div>

      <!-- Empty -->
      <div v-else class="empty">
        <p>
          Ничего не найдено по заданным условиям.
        </p>

        <BaseButton
          variant="secondary"
          @click="resetAll"
        >
          Сбросить фильтры
        </BaseButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
.catalog__head {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.catalog__title {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

h1 {
  font-size: var(--fs-h1);
}

.catalog__count {
  display: inline-grid;
  place-items: center;
  min-width: 36px;
  height: 28px;
  padding: 0 10px;
  background: var(--color-tint-bg);
  border: 1px solid var(--color-tint-border);
  border-radius: var(--radius-pill);
  color: var(--color-accent-text);
  font-size: var(--fs-body-s);
  font-weight: var(--fw-bold);
}

.catalog__panel {
  padding: 24px;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.toolbar__filters {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

/* Dropdown content */
.menu {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.menu--scroll {
  max-height: 340px;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--color-input-border) transparent;
}

.menu__item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 44px;
  padding: 0 12px;
  background: transparent;
  border: 0;
  border-radius: var(--radius-md);
  color: var(--color-text-menu);
  font-size: var(--fs-nav);
  text-align: left;
  transition: background var(--transition), color var(--transition);
}

.menu__item:hover {
  background: var(--color-selected);
  color: var(--color-text-primary);
}

.menu__item:active {
  background: var(--color-bg);
}

.menu__item.is-selected {
  background: var(--color-tint-bg);
  color: var(--color-accent-text);
  font-weight: var(--fw-bold);
}

.menu__item--rating {
  justify-content: flex-start;
}

.menu__grow {
  flex: 1;
}

.menu__footer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 4px 4px;
}

.menu__footer .btn {
  flex: 1;
}

.menu__reset {
  background: none;
  border: 0;
  padding: 0 8px;
  color: var(--color-text-muted);
  font-size: var(--fs-body-s);
}

.menu__reset:hover {
  color: var(--color-accent-text);
}

.check {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 12px;
  border-radius: var(--radius-md);
  color: var(--color-text-menu);
  cursor: pointer;
}

.check:hover {
  background: var(--color-selected);
}

.check input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.check__box {
  width: 20px;
  height: 20px;
  display: grid;
  place-items: center;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: 6px;
  color: transparent;
  transition: background var(--transition), border-color var(--transition);
}

.check input:checked + .check__box {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-on-accent);
}

.check input:checked ~ .check__label {
  font-weight: var(--fw-bold);
  color: var(--color-text-primary);
}

.check input:focus-visible + .check__box {
  box-shadow: var(--shadow-focus);
}

.range {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 4px 4px;
}

.range__input {
  flex: 1;
  min-width: 0;
  height: 44px;
  padding: 0 12px;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-size: var(--fs-nav);
}

.range__input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: var(--shadow-focus);
}

.range__dash {
  color: var(--color-text-caption);
}

/* Table */
.table {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.table__row {
  display: grid;
  grid-template-columns: minmax(0, 3fr) 80px minmax(0, 2fr) 90px;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  transition: background var(--transition), border-color var(--transition);
}

a.table__row:hover {
  background: var(--color-input);
  border-color: var(--color-card-border);
}

.table__row--head {
  font-size: var(--fs-tag);
  font-weight: var(--fw-semibold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-caption);
}

.table__title {
  color: var(--color-text-primary);
  font-weight: var(--fw-semibold);
}

.table__year {
  color: var(--color-text-meta);
  font-weight: var(--fw-semibold);
}

.table__genres {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 64px 0;
  color: var(--color-text-muted);
}

@media (max-width: 1199px) {
  .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }
}

@media (max-width: 767px) {
  .catalog__panel {
    padding: 12px;
    border-radius: var(--radius-lg);
  }

  .toolbar {
    flex-direction: column;
    align-items: stretch;
    margin-bottom: 16px;
  }

  .toolbar__filters {
    flex-wrap: nowrap;
    overflow-x: auto;
    margin: 0 -12px;
    padding: 0 12px 4px;
    scrollbar-width: none;
  }

  .toolbar__filters::-webkit-scrollbar {
    display: none;
  }

  .menu--scroll {
    max-height: 50vh;
  }

  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .table__row {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 6px 12px;
  }

  .table__row--head,
  .table__genres {
    display: none;
  }

  .table__year {
    grid-column: 1;
    grid-row: 2;
    font-size: var(--fs-caption);
  }

  .table__row > span:last-child {
    grid-column: 2;
    grid-row: 1 / span 2;
  }
}
</style>