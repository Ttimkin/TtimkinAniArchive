<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from './AppIcon.vue'
import RatingBadge from './RatingBadge.vue'
import { animeList } from '../data/anime'

const emit = defineEmits(['navigate'])
const router = useRouter()
const query = ref('')
const open = ref(false)
const activeIndex = ref(0)
const root = ref(null)
const failedPosters = ref({})
const results = computed(() => {
  const q = query.value.trim().toLowerCase()

  if (!q) return []

  return animeList
    .filter((a) => a.title.toLowerCase().includes(q))
    .slice(0, 3)
})

watch(query, () => {
  activeIndex.value = 0
  open.value = query.value.trim().length > 0
})

function clear() {
  query.value = ''
  open.value = false
}

function pick(item) {
  router.push({
    name: 'anime',
    params: { id: item.id }
  })

  clear()
  emit('navigate')
}

function showAll() {
  router.push({
    name: 'catalog',
    query: { q: query.value.trim() }
  })

  open.value = false
  emit('navigate')
}

function onPosterError(id) {
  failedPosters.value = {
    ...failedPosters.value,
    [id]: true
  }
}

function onKeydown(e) {
  if (!open.value || !results.value.length) {
    if (e.key === 'Enter' && query.value.trim()) {
      showAll()
    }
    return
  }

  if (e.key === 'ArrowDown') {
    e.preventDefault()

    activeIndex.value =
      (activeIndex.value + 1) % results.value.length

  } else if (e.key === 'ArrowUp') {
    e.preventDefault()

    activeIndex.value =
      (activeIndex.value - 1 + results.value.length) %
      results.value.length

  } else if (e.key === 'Enter') {
    e.preventDefault()
    pick(results.value[activeIndex.value])

  } else if (e.key === 'Escape') {
    open.value = false
  }
}

function onDocClick(e) {
  if (root.value && !root.value.contains(e.target)) {
    open.value = false
  }
}

onMounted(() => {
  document.addEventListener('mousedown', onDocClick)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocClick)
})
</script>

<template>
  <div ref="root" class="search">

    <div
      class="search__box"
      :class="{ 'is-focus': open }"
    >
      <AppIcon
        name="search"
        :size="18"
        class="search__icon"
      />

      <input
        v-model="query"
        class="search__input"
        type="search"
        placeholder="Поиск по названию"
        autocomplete="off"
        aria-label="Поиск по названию"
        @keydown="onKeydown"
        @focus="open = query.trim().length > 0"
      />

      <button
        v-if="query"
        type="button"
        class="search__clear"
        aria-label="Очистить поиск"
        @click="clear"
      >
        <AppIcon name="close" :size="16" />
      </button>
    </div>

    <div
      v-if="open"
      class="search__panel"
      role="listbox"
    >
      <p class="search__caption">
        Подсказки
      </p>

      <template v-if="results.length">

        <button
          v-for="(item, i) in results"
          :key="item.id"
          type="button"
          role="option"
          class="search__item"
          :class="{ 'is-active': i === activeIndex }"
          :aria-selected="i === activeIndex"
          @mouseenter="activeIndex = i"
          @click="pick(item)"
        >

          <span class="search__thumb">

            <img
              v-if="item.poster && !failedPosters[item.id]"
              :src="item.poster"
              :alt="item.title"
              loading="lazy"
              @error="onPosterError(item.id)"
            />

            <AppIcon
              v-else
              name="image"
              :size="20"
            />

          </span>

          <!-- Название и год -->
          <span class="search__info">
            <span class="search__title">
              {{ item.details?.fullTitle || item.title }}
            </span>

            <span class="search__meta">
              {{ item.year }} · Аниме
            </span>
          </span>

          <!-- Оценка -->
          <RatingBadge :value="item.rating" />

        </button>

      </template>

      <p
        v-else
        class="search__empty"
      >
        Ничего не найдено
      </p>

      <button
        type="button"
        class="search__all"
        @click="showAll"
      >
        Показать все результаты
      </button>
    </div>
  </div>
</template>

<style scoped>
.search {
  position: relative;
  width: 100%;
}

.search__box {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 44px;
  padding: 0 14px;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  transition:
    border-color var(--transition),
    box-shadow var(--transition);
}

.search__box:hover {
  border-color: var(--color-poster-border);
}

.search__box:focus-within,
.search__box.is-focus {
  border-color: var(--color-accent-bright);
  box-shadow: var(--shadow-focus);
}

.search__icon {
  color: var(--color-icon-disabled);
}

.search__box:focus-within .search__icon {
  color: var(--color-accent-text);
}

.search__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  background: none;
  border: 0;
  outline: none;
  color: var(--color-text-primary);
  font-size: var(--fs-nav);
}

.search__input::placeholder {
  color: var(--color-text-caption);
}

.search__input::-webkit-search-cancel-button {
  display: none;
}

.search__clear {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  background: none;
  border: 0;
  color: var(--color-text-caption);
}

.search__clear:hover {
  color: var(--color-text-primary);
}

.search__panel {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 60;
  width: min(560px, calc(100vw - 32px));
  padding: 12px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-popover);
}

.search__caption {
  padding: 0 8px 8px;
  font-size: var(--fs-tag);
  font-weight: var(--fw-semibold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-caption);
}

.search__item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 12px;
  background: transparent;
  border: 0;
  border-radius: var(--radius-md);
  text-align: left;
  transition: background var(--transition);
}

.search__item.is-active {
  background: var(--color-tint-bg);
}

.search__thumb {
  position: relative;
  flex-shrink: 0;
  width: 48px;
  height: 64px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-sm);
  color: var(--color-text-caption);
}

.search__thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.search__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.search__title {
  color: var(--color-text-primary);
  font-weight: var(--fw-semibold);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.search__item.is-active .search__title {
  color: var(--color-accent-text);
}

.search__meta {
  font-size: var(--fs-body-s);
  color: var(--color-text-muted);
}

.search__empty {
  padding: 16px 8px;
  text-align: center;
  color: var(--color-text-caption);
}

.search__all {
  display: block;
  width: 100%;
  margin-top: 8px;
  padding: 10px;
  background: none;
  border: 0;
  color: var(--color-accent-text);
  font-size: var(--fs-body-s);
  font-weight: var(--fw-medium);
  text-align: center;
  border-radius: var(--radius-sm);
}

.search__all:hover {
  color: var(--color-primary-hover);
  background: var(--color-tint-bg-soft);
}

@media (max-width: 767px) {
  .search__panel {
    position: static;
    width: 100%;
    margin-top: 8px;
    padding: 8px;
  }

  .search__thumb {
    width: 40px;
    height: 54px;
  }

  .search__item {
    flex-wrap: wrap;
    gap: 10px;
  }
}
</style>