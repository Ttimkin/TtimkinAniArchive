<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <RouterLink to="/" class="logo" aria-label="TtimkinAniArchive — на главную">
    <img class="logo__mark" src="/favicon.svg" alt="TtimkinAniArchive" width="32" height="32" />
    <span class="logo__text">TtimkinAni<span class="logo__accent">Archive</span></span>
  </RouterLink>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: var(--fs-logo);
  font-weight: var(--fw-bold);
  color: var(--color-accent-text);
  white-space: nowrap;
  transition: opacity var(--transition);
}
.logo:hover {
  opacity: 0.85;
}
.logo__accent {
  color: var(--color-accent-bright);
}
.logo__mark {
  flex-shrink: 0;
  border-radius: 9px;
}
@media (max-width: 767px) {
  .logo__mark {
    width: 28px;
    height: 28px;
  }
}
</style>
