<script setup>
import { RouterLink } from 'vue-router'
import AppLogo from './AppLogo.vue'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <AppLogo />
          <p class="footer__text">
            TtimkinAniArchive — личный каталог просмотренных аниме с оценками, жанрами и заметками.
          </p>
          <span class="footer__source">
            <AppIcon name="info" :size="16" />
            Описания взяты с old.yummyani.me
          </span>
        </div>

        <div class="footer__col">
          <h4 class="eyebrow">Навигация</h4>
          <RouterLink to="/" class="footer__link" exact-active-class="is-active">Каталог</RouterLink>
          <RouterLink to="/offer" class="footer__link" active-class="is-active">Предложить аниме</RouterLink>
        </div>

        <div class="footer__col">
          <h4 class="eyebrow">Контакты и обратная связь</h4>
          <a class="footer__link footer__link--icon" href="mailto:tignatenok@mail.ru">
            <AppIcon name="mail" :size="16" /> tignatenok@mail.ru
          </a>
          <a class="footer__link footer__link--icon" href="tel:+79991234567">
            <AppIcon name="phone" :size="16" /> +7 (999) 123-45-67
          </a>
          <div class="footer__socials">
            <a class="footer__social" href="https://t.me/" target="_blank" rel="noopener noreferrer">
              <AppIcon name="telegram" :size="16" /> Telegram
            </a>
            <a class="footer__social" href="https://vk.com/" target="_blank" rel="noopener noreferrer">
              <AppIcon name="vk" :size="16" /> VK
            </a>
          </div>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© 2026 TtimkinAniArchive. Все права защищены.</span>
        <span class="footer__legal">
          <a href="#">Политика конфиденциальности</a>
          <a href="#">Условия использования</a>
        </span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: var(--space-12);
  background: var(--color-bg);
  border-top: 1px solid var(--color-surface);
}
.footer__grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1.2fr;
  gap: 48px;
  padding: 48px 0 32px;
}
.footer__brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  max-width: 420px;
}
.footer__text {
  font-size: var(--fs-body-s);
  color: var(--color-text-muted);
}
.footer__source {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 12px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: var(--fs-caption);
  color: var(--color-text-muted);
}
.footer__col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.footer__col .eyebrow::before {
  display: none;
}
.footer__link {
  font-size: var(--fs-body-s);
  color: var(--color-text);
  transition: color var(--transition);
}
.footer__link--icon {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.footer__link:hover {
  color: var(--color-accent-text);
}
.footer__link.is-active {
  color: var(--color-accent-text);
  font-weight: var(--fw-semibold);
}
.footer__socials {
  display: flex;
  gap: 8px;
}
.footer__social {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 14px;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-sm);
  font-size: var(--fs-body-s);
  font-weight: var(--fw-medium);
  color: var(--color-text);
  transition: background var(--transition), color var(--transition), border-color var(--transition);
}
.footer__social:hover {
  background: var(--color-tint-bg);
  border-color: var(--color-tint-border);
  color: var(--color-accent-text);
}
.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 0 28px;
  border-top: 1px solid var(--color-surface);
  font-size: var(--fs-caption);
  color: var(--color-text-caption);
}
.footer__legal {
  display: flex;
  gap: 24px;
}
.footer__legal a:hover {
  color: var(--color-accent-text);
}

@media (max-width: 1199px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
  .footer__brand {
    grid-column: 1 / -1;
    max-width: none;
  }
}
@media (max-width: 767px) {
  .footer {
    margin-top: var(--space-8);
  }
  .footer__grid {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 32px 0 24px;
  }
  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
  .footer__legal {
    flex-direction: column;
    gap: 8px;
  }
}
</style>
