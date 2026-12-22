<script setup>
import { onBeforeUnmount, watch } from 'vue'
import { RouterLink } from 'vue-router'
import AppLogo from './AppLogo.vue'
import AppIcon from './AppIcon.vue'
import SearchAutocomplete from './SearchAutocomplete.vue'

const props = defineProps({ modelValue: { type: Boolean, default: false } })
const emit = defineEmits(['update:modelValue'])

function close() {
  emit('update:modelValue', false)
}
function onKey(e) {
  if (e.key === 'Escape') close()
}
function onResize() {
  if (window.innerWidth > 767) close()
}

watch(
  () => props.modelValue,
  (open) => {
    document.body.classList.toggle('is-locked', open)
    if (open) {
      window.addEventListener('keydown', onKey)
      window.addEventListener('resize', onResize)
    } else {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }
)
onBeforeUnmount(() => {
  document.body.classList.remove('is-locked')
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="modelValue" class="drawer" @mousedown.self="close">
        <aside class="drawer__panel" role="dialog" aria-modal="true" aria-label="Меню навигации">
          <div class="drawer__top">
            <AppLogo @click="close" />
            <button type="button" class="drawer__close" aria-label="Закрыть меню" @click="close">
              <AppIcon name="close" :size="22" />
            </button>
          </div>

          <SearchAutocomplete @navigate="close" />

          <nav class="drawer__nav" aria-label="Мобильная навигация">
            <RouterLink to="/" class="drawer__link" exact-active-class="is-active" @click="close">Каталог</RouterLink>
            <RouterLink to="/offer" class="drawer__link" active-class="is-active" @click="close">
              Предложить аниме
            </RouterLink>
          </nav>

          <div class="drawer__contacts">
            <p class="eyebrow">Контакты и обратная почта</p>
            <a class="drawer__contact" href="mailto:tignatenok@mail.ru">
              <AppIcon name="mail" :size="18" /> tignatenok@mail.ru
            </a>
            <a class="drawer__contact" href="tel:+79991234567">
              <AppIcon name="phone" :size="18" /> +7 (999) 123-45-67
            </a>
            <div class="drawer__socials">
              <a class="drawer__social" href="https://t.me/" target="_blank" rel="noopener noreferrer">
                <AppIcon name="telegram" :size="18" /> Telegram
              </a>
              <a class="drawer__social" href="https://vk.com/" target="_blank" rel="noopener noreferrer">
                <AppIcon name="vk" :size="18" /> VK
              </a>
            </div>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(10, 11, 16, 0.7);
}
.drawer__panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-height: 100vh;
  overflow-y: auto;
  padding: 16px;
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
  border-radius: 0 0 var(--radius-xl) var(--radius-xl);
}
.drawer__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.drawer__close {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
}
.drawer__close:hover {
  background: var(--color-tint-bg);
  color: var(--color-accent-text);
}
.drawer__nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.drawer__link {
  display: flex;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  color: var(--color-text-menu);
  font-size: var(--fs-subtitle);
  font-weight: var(--fw-medium);
}
.drawer__link:hover {
  background: var(--color-surface);
}
.drawer__link:active {
  background: var(--color-selected);
}
.drawer__link.is-active {
  background: var(--color-tint-bg);
  border-color: var(--color-tint-border);
  color: var(--color-accent-text);
  font-weight: var(--fw-semibold);
}
.drawer__contacts {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid var(--color-border);
}
.drawer__contact {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-text);
  font-size: var(--fs-body-s);
}
.drawer__contact:hover {
  color: var(--color-accent-text);
}
.drawer__socials {
  display: flex;
  gap: 8px;
}
.drawer__social {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  color: var(--color-text);
  font-size: var(--fs-body-s);
  font-weight: var(--fw-medium);
}
.drawer__social:hover {
  background: var(--color-tint-bg);
  border-color: var(--color-tint-border);
  color: var(--color-accent-text);
}
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.2s ease;
}
.drawer-enter-active .drawer__panel,
.drawer-leave-active .drawer__panel {
  transition: transform 0.25s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from .drawer__panel,
.drawer-leave-to .drawer__panel {
  transform: translateY(-24px);
}
@media (min-width: 768px) {
  .drawer {
    display: none;
  }
}
</style>
