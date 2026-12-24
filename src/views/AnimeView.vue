<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'
import BaseButton from '../components/BaseButton.vue'
import BaseTag from '../components/BaseTag.vue'
import BaseAccordion from '../components/BaseAccordion.vue'
import LinkPickerModal from '../components/LinkPickerModal.vue'
import { getAnime } from '../data/anime'
import { getAnimeGroup } from '../data/animeGroups'
import { useToast } from '../composables/useToast'

const props = defineProps({ id: { type: String, required: true } })
const toast = useToast()

const anime = computed(() => getAnime(props.id))
const d = computed(() => {
  const a = anime.value
  const x = a.details || {}
  return {
    fullTitle: x.fullTitle || a.title,
    originalTitle: x.originalTitle || '',
    kind: x.kind || 'ТВ Сериал',
    year: x.yearRelease || a.year,
    genres: x.genres || a.genres,
    studio: x.studio || '—',
    episodes: x.episodes || '—',
    age: x.age || '—',
    cover: x.cover || a.poster,
    verdict: x.verdict || '',
    description: x.description || [],
    links: x.links || [],
    allSeasons: a.allSeasons || [],
    seasons: x.seasons || []
  }
})

// Получаем полный список сезонов из общей группы франшизы.
// Связи собираются симметрично, поэтому пропущенный в одном сезоне
// элемент всё равно появится на страницах остальных сезонов.
const relatedSeasons = computed(() => {
  return getAnimeGroup(anime.value.id).filter((season) => season.id !== anime.value.id)
})

const pickerOpen = ref(false)
const coverFailed = ref(false)
const failedSeasons = ref({})

async function copyLink() {
  const url = window.location.href
  try {
    await navigator.clipboard.writeText(url)
  } catch (e) {
    const ta = document.createElement('textarea')
    ta.value = url
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  toast.show('Ссылка скопирована')
}
function onCopyFromPicker(url) {
  navigator.clipboard?.writeText(url)
  toast.show('Ссылка скопирована')
}
</script>

<template>
  <div class="container detail">
    <div class="detail__nav">
      <RouterLink to="/" class="back">
        <AppIcon name="arrow-left" :size="18" /> Назад в каталог
      </RouterLink>
      <p class="crumbs">
        <RouterLink to="/">Каталог</RouterLink> <span>/</span> <span class="crumbs__cur">{{ d.fullTitle }}</span>
      </p>
    </div>

    <div class="detail__grid">
      <aside class="detail__side">
        <div class="cover">
          <img v-if="!coverFailed" :src="d.cover" :alt="d.fullTitle" @error="coverFailed = true" />
          <span v-else class="cover__ph"><AppIcon name="image" :size="40" /></span>
        </div>

        <div class="panel box">
          <span class="eyebrow">Личная оценка</span>
          <div class="my-rating">
            <span class="my-rating__label">Моя оценка:</span>
            <strong class="my-rating__value">{{ anime.rating }} / 10</strong>
          </div>
          <div class="stars" :aria-label="`Оценка ${anime.rating} из 10`">
            <AppIcon
              v-for="n in 10"
              :key="n"
              name="star"
              :size="20"
              class="stars__i"
              :class="{ 'is-on': n <= anime.rating }"
            />
          </div>
        </div>

        <div class="panel box">
          <span class="eyebrow">Где посмотреть</span>
          <ul class="watch">
            <li v-for="l in d.links.slice(0, 2)" :key="l.url">
              <BaseButton variant="link" :href="l.url">
                {{ l.label }}
                <template #icon><span /></template>
                <AppIcon name="external" :size="16" />
              </BaseButton>
            </li>
          </ul>
          <button v-if="d.links.length" type="button" class="watch__all" @click="pickerOpen = true">
            Все ссылки и озвучки
          </button>
          <BaseButton variant="secondary" block @click="copyLink">
            <template #icon><AppIcon name="link" :size="16" /></template>
            Скопировать ссылку
          </BaseButton>
        </div>

        <!-- Блок с гифкой и затемнением по краям -->
        <div class="detail__gif">
          <img src="/images/saitamaGif.gif" alt="" aria-hidden="true" loading="lazy" />
        </div>
      </aside>

      <section class="detail__main">
        <div class="head">
          <span class="eyebrow">{{ d.kind }} · Аниме</span>
          <h1>{{ d.fullTitle }}</h1>
          <p v-if="d.originalTitle" class="head__orig">{{ d.originalTitle }}</p>
        </div>

        <dl class="panel facts">
          <div class="facts__row"><dt>Тип</dt><dd>{{ d.kind }}</dd></div>
          <div class="facts__row"><dt>Год выхода</dt><dd>{{ d.year }}</dd></div>
          <div class="facts__row">
            <dt>Жанры</dt>
            <dd class="facts__tags"><BaseTag v-for="g in d.genres" :key="g">{{ g }}</BaseTag></dd>
          </div>
          <div class="facts__row"><dt>Студия</dt><dd>{{ d.studio }}</dd></div>
          <div class="facts__row"><dt>Количество серий</dt><dd>{{ d.episodes }}</dd></div>
          <div class="facts__row"><dt>Возрастной рейтинг</dt><dd>{{ d.age }}</dd></div>
        </dl>

        <div v-if="d.verdict" class="verdict">
          <div class="verdict__top">
            <span class="eyebrow">Вердикт автора</span>
            <strong class="verdict__score">{{ anime.rating }} / 10</strong>
          </div>
          <p class="verdict__text">{{ d.verdict }}</p>
        </div>

        <section v-if="d.description.length" class="panel box box--lg">
          <BaseAccordion title="Описание сюжета">
            <div class="desc">
              <p v-for="(p, i) in d.description" :key="i">{{ p }}</p>
            </div>
          </BaseAccordion>
        </section>

        <section v-if="relatedSeasons.length" class="seasons">
          <h2>Связанные сезоны</h2>
          <ul class="seasons__list">
            <li v-for="s in relatedSeasons" :key="s.id" class="season">
              <RouterLink :to="{ name: 'anime', params: { id: s.id } }" class="season__link">
                <span class="season__thumb">
                  <img
                    v-if="!failedSeasons[s.id]"
                    :src="s.poster"
                    :alt="s.title"
                    loading="lazy"
                    @error="failedSeasons[s.id] = true"
                  />
                  <AppIcon v-else name="image" :size="20" />
                </span>
                <span class="season__info">
                  <span class="season__title">{{ s.title }}</span>
                  <span class="season__meta">{{ s.meta }}</span>
                </span>
                <AppIcon name="arrow-right" :size="18" class="season__arrow" />
              </RouterLink>
            </li>
          </ul>
        </section>
      </section>
    </div>

    <LinkPickerModal v-model="pickerOpen" :links="d.links" @copy="onCopyFromPicker" />
  </div>
</template>

<style scoped>
.detail__nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}
.back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 14px;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  color: var(--color-text);
  font-size: var(--fs-body-s);
  font-weight: var(--fw-medium);
  transition: background var(--transition), color var(--transition);
}
.back:hover {
  background: var(--color-tint-bg);
  color: var(--color-accent-text);
}
.crumbs {
  display: flex;
  gap: 8px;
  font-size: var(--fs-body-s);
  color: var(--color-text-caption);
  min-width: 0;
}
.crumbs a:hover {
  color: var(--color-accent-text);
}
.crumbs__cur {
  color: var(--color-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.detail__grid {
  display: grid;
  grid-template-columns: 380px minmax(0, 1fr);
  gap: 40px;
  align-items: start;
}
.detail__side {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.cover {
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: var(--color-input);
  border: 1px solid var(--color-poster-border);
  border-radius: var(--radius-xl);
}
.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cover__ph {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  color: var(--color-icon-disabled);
}
.box {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px;
}
.box--lg {
  padding: 28px;
}
.my-rating {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.my-rating__label {
  color: var(--color-text-muted);
}
.my-rating__value {
  font-size: var(--fs-h2);
  color: var(--color-accent-text);
}
.stars {
  display: flex;
  gap: 2px;
}
.stars__i {
  color: var(--color-input-border);
}
.stars__i.is-on {
  color: var(--color-primary);
}
.watch {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.watch__all {
  align-self: flex-start;
  padding: 0;
  background: none;
  border: 0;
  color: var(--color-accent-text);
  font-size: var(--fs-body-s);
  font-weight: var(--fw-medium);
}
.watch__all:hover {
  color: var(--color-primary-hover);
  text-decoration: underline;
}

/* Блок с гифкой */
.detail__gif {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: 22px;
  background: #000;
  border: 1px solid rgba(0, 0, 0, 0.65);
  box-shadow: 0 14px 34px rgba(39, 42, 52, 0.5);
  isolation: isolate;
}
.detail__gif img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.detail__gif::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  background: radial-gradient(
    ellipse at center,
    rgba(0, 0, 0, 0) 38%,
    rgba(30, 35, 51, 0.32) 68%,
    rgba(30, 35, 51, 0.72) 100%
  );
  box-shadow: inset 0 0 46px 16px rgba(0, 0, 0, 0.78);
}

.detail__main {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.head {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
h1 {
  font-size: var(--fs-h1);
}
.head__orig {
  font-size: var(--fs-body-s);
  color: var(--color-text-muted);
}
.facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px 32px;
  padding: 24px;
  margin: 0;
}
.facts__row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.facts dt {
  font-size: var(--fs-caption);
  color: var(--color-text-caption);
}
.facts dd {
  margin: 0;
  color: var(--color-text-primary);
  font-weight: var(--fw-semibold);
}
.facts__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.verdict {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  background: var(--color-tint-bg-soft);
  border: 1px solid var(--color-tint-border);
  border-radius: var(--radius-xl);
}
.verdict__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.verdict__score {
  font-size: var(--fs-h2);
  color: var(--color-accent-text);
}
.verdict__text {
  color: var(--color-text-menu);
  font-style: italic;
}
.desc {
  display: flex;
  flex-direction: column;
  gap: 14px;
  color: var(--color-text);
}
.seasons {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.seasons h2 {
  font-size: var(--fs-h2);
}
.seasons__list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.season {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--color-surface);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-lg);
  transition: border-color var(--transition), background var(--transition);
  cursor: pointer;
}
.season:hover {
  border-color: var(--color-accent-bright);
  background: var(--color-tint-bg-soft);
}
.season__link {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}
.season__thumb {
  flex-shrink: 0;
  width: 48px;
  height: 64px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--color-input);
  border: 1px solid var(--color-poster-border);
  border-radius: var(--radius-sm);
  color: var(--color-icon-disabled);
}
.season__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.season__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.season__title {
  color: var(--color-text-primary);
  font-weight: var(--fw-semibold);
  font-size: var(--fs-body-s);
}
.season__meta {
  font-size: var(--fs-caption);
  color: var(--color-text-muted);
}
.season__arrow {
  color: var(--color-text-caption);
}
.season:hover .season__arrow {
  color: var(--color-accent-text);
}

@media (max-width: 1199px) {
  .detail__grid {
    grid-template-columns: 300px minmax(0, 1fr);
    gap: 28px;
  }
  .seasons__list {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 767px) {
  .detail__nav {
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: 16px;
  }
  .detail__grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .cover {
    aspect-ratio: 4 / 3;
  }
  .detail__main {
    order: -1;
    gap: 16px;
  }
  .detail__side {
    order: 0;
  }
  .facts {
    grid-template-columns: 1fr;
    padding: 16px;
    gap: 14px;
  }
  .box--lg {
    padding: 16px;
  }
  .verdict {
    padding: 16px;
  }
  .detail__gif {
    max-width: 300px;
    margin: 0 auto;
    border-radius: 18px;
  }
}
</style>