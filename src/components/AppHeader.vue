<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import AppLogo from './AppLogo.vue'
import AppIcon from './AppIcon.vue'
import SearchAutocomplete from './SearchAutocomplete.vue'
import MobileDrawer from './MobileDrawer.vue'

const drawerOpen = ref(false)
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <AppLogo />

      <nav class="header__nav" aria-label="Основная навигация">
        <RouterLink to="/" class="nav-link" exact-active-class="is-active">Каталог</RouterLink>
        <RouterLink to="/offer" class="nav-link" active-class="is-active">Предложить аниме</RouterLink>
      </nav>

      <div class="header__search"><SearchAutocomplete /></div>

      <button
        type="button"
        class="header__burger"
        aria-label="Открыть меню"
        :aria-expanded="drawerOpen"
        @click="drawerOpen = true"
      >
        <AppIcon name="menu" :size="24" />
      </button>
    </div>

    <MobileDrawer v-model="drawerOpen" />
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--header-h);
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-surface);
}
.header__inner {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 32px;
}
.header__nav {
  display: flex;
  align-items: center;
  gap: 8px;
}
.nav-link {
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 16px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  color: var(--color-text);
  font-size: var(--fs-nav);
  font-weight: var(--fw-medium);
  transition: background var(--transition), color var(--transition), border-color var(--transition);
}
.nav-link:hover {
  background: var(--color-surface);
  color: var(--color-text-primary);
}
.nav-link.is-active {
  background: var(--color-tint-bg);
  border-color: var(--color-tint-border);
  color: var(--color-accent-text);
  font-weight: var(--fw-semibold);
}
.header__search {
  margin-left: auto;
  width: 320px;
}
.header__burger {
  display: none;
  width: 44px;
  height: 44px;
  margin-left: auto;
  place-items: center;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  transition: background var(--transition), border-color var(--transition);
}
.header__burger:hover {
  background: var(--color-tint-bg);
  border-color: var(--color-tint-border);
  color: var(--color-accent-text);
}

@media (max-width: 1199px) {
  .header__inner {
    gap: 20px;
  }
  .header__search {
    width: 240px;
  }
}

@media (max-width: 767px) {
  .header__nav,
  .header__search {
    display: none;
  }
  .header__burger {
    display: grid;
  }
}
</style>
