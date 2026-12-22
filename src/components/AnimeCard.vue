<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import AppIcon from './AppIcon.vue'
import BaseTag from './BaseTag.vue'
import RatingBadge from './RatingBadge.vue'

defineProps({
  anime: { type: Object, required: true }
})
const failed = ref(false)
</script>

<template>
  <article class="card">
    <RouterLink :to="{ name: 'anime', params: { id: anime.id } }" class="card__link" :aria-label="anime.title">
      <div class="card__poster">
        <img v-if="!failed" :src="anime.poster" :alt="anime.title" loading="lazy" @error="failed = true" />
        <span v-else class="card__ph"><AppIcon name="image" :size="32" /></span>
        <span v-if="anime.badge" class="card__fav">{{ anime.badge }}</span>
        <RatingBadge :value="anime.rating" size="sm" class="card__rating" />
        <span class="card__more">Подробнее</span>
      </div>
      <div class="card__body">
        <h3 class="card__title">{{ anime.title }}</h3>
        <div class="card__meta">
          <span class="card__year">{{ anime.year }}</span>
          <BaseTag v-for="g in anime.genres" :key="g">{{ g }}</BaseTag>
        </div>
      </div>
    </RouterLink>
  </article>
</template>

<style scoped>
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-lg);
  transition: border-color var(--transition), box-shadow var(--transition), transform var(--transition);
}
.card:hover,
.card:focus-within {
  border-color: var(--color-accent-bright);
  box-shadow: var(--shadow-card);
}
.card__link {
  display: flex;
  flex-direction: column;
  gap: 14px;
  height: 100%;
  padding: 12px;
  border-radius: var(--radius-lg);
}
.card__link:focus-visible {
  outline-offset: 0;
}
.card__poster {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border: 1px solid var(--color-poster-border);
  border-radius: var(--radius-md);
  background: var(--color-input);
}
.card__poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.card__ph {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: var(--color-icon-disabled);
}
.card__rating {
  position: absolute;
  top: 10px;
  right: 10px;
}
.card__fav {
  position: absolute;
  top: 10px;
  left: 10px;
  height: 22px;
  padding: 0 8px;
  display: inline-flex;
  align-items: center;
  background: var(--color-tint-bg);
  border: 1px solid var(--color-tint-border);
  border-radius: 6px;
  color: var(--color-accent-text);
  font-size: var(--fs-tag);
  font-weight: var(--fw-semibold);
}
.card__more {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 10px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  border-radius: var(--radius-md);
  color: var(--color-on-accent);
  font-weight: var(--fw-bold);
  opacity: 0;
  transform: translateY(6px);
  transition: opacity var(--transition), transform var(--transition), background var(--transition);
}
.card:hover .card__more,
.card:focus-within .card__more {
  opacity: 1;
  transform: none;
}
.card__more:hover {
  background: var(--color-primary-hover);
}
.card__body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}
.card__title {
  font-size: var(--fs-h3-card);
  line-height: 1.25;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: auto;
}
.card__year {
  font-size: var(--fs-meta);
  font-weight: var(--fw-semibold);
  color: var(--color-text-meta);
  margin-right: 4px;
}

@media (max-width: 767px) {
  .card__link {
    padding: 8px;
    gap: 10px;
  }
  .card__title {
    font-size: var(--fs-subtitle);
    -webkit-line-clamp: 3;
  }
  .card__more {
    opacity: 1;
    transform: none;
    height: 34px;
    font-size: var(--fs-body-s);
    left: 8px;
    right: 8px;
    bottom: 8px;
  }
}
@media (hover: none) {
  .card__more {
    opacity: 1;
    transform: none;
  }
}
</style>
