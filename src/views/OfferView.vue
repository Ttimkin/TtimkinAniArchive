<script setup>
import { computed, reactive, ref } from 'vue'
import AppIcon from '../components/AppIcon.vue'
import BaseButton from '../components/BaseButton.vue'
import BaseInput from '../components/BaseInput.vue'
import BaseTextarea from '../components/BaseTextarea.vue'
import BaseModal from '../components/BaseModal.vue'
import BaseAccordion from '../components/BaseAccordion.vue'

const MAX_LINKS = 5
let uid = 1

const form = reactive({
  title: '',
  links: [{ id: uid++, value: '' }],
  comment: ''
})
const errors = reactive({ title: '', links: {} })
const success = ref(false)

const rules = [
  { title: 'Ссылка на тайтл', text: 'Принимаются прямые ссылки на страницу аниме, например old.yummyani.me.' },
  { title: 'Одна ссылка — один тайтл', text: 'Не смешивайте разные аниме в одной заявке.' },
  { title: 'Точное название', text: 'Пишите название так, как оно указано на странице источника.' },
  { title: 'Без спойлеров', text: 'В описании не раскрывайте сюжет и концовку.' }
]

const canAdd = computed(() => form.links.length < MAX_LINKS)

function addLink() {
  if (canAdd.value) form.links.push({ id: uid++, value: '' })
}
function removeLink(id) {
  form.links = form.links.filter((l) => l.id !== id)
  delete errors.links[id]
}
function validateLink(link) {
  const v = link.value.trim()
  errors.links[link.id] = /^https:\/\/\S+\.\S+/.test(v) ? '' : 'Введите корректную ссылку, начинающуюся с https://'
}
function validate() {
  errors.title = form.title.trim() ? '' : 'Укажите название аниме'
  form.links.forEach(validateLink)
  return !errors.title && form.links.every((l) => !errors.links[l.id])
}
function reset() {
  form.title = ''
  form.links = [{ id: uid++, value: '' }]
  form.comment = ''
  errors.title = ''
  errors.links = {}
}
function submit() {
  if (!validate()) return
  success.value = true
}
function onSuccessClose() {
  reset()
}
</script>

<template>
  <div class="container offer">
    <div class="offer__head">
      <span class="eyebrow">Новая заявка</span>
      <h1>Предложить аниме в архив</h1>
      <p class="offer__lead">
        Не нашли тайтл в каталоге? Заполните форму, и мы проверим заявку и добавим аниме в архив.
      </p>
    </div>

    <div class="offer__grid">
      <form class="panel offer__form" novalidate @submit.prevent="submit">
        <BaseInput
          v-model="form.title"
          label="Название аниме"
          required
          placeholder="Например: Поднятие уровня в одиночку"
          :error="errors.title"
          @blur="errors.title = form.title.trim() ? '' : 'Укажите название аниме'"
        />

        <div class="offer__links">
          <BaseInput
            v-for="(link, i) in form.links"
            :key="link.id"
            v-model="link.value"
            :label="i === 0 ? 'Ссылка(и) для просмотра' : ''"
            :required="i === 0"
            icon="link"
            type="url"
            placeholder="https://old.yummyani.me/..."
            :error="errors.links[link.id]"
            :removable="form.links.length > 1"
            @blur="validateLink(link)"
            @remove="removeLink(link.id)"
          />
          <BaseButton v-if="canAdd" variant="tint" class="offer__add" @click="addLink">
            <template #icon><AppIcon name="plus" :size="18" /></template>
            Добавить ещё ссылку
          </BaseButton>
        </div>

        <BaseTextarea
          v-model="form.comment"
          label="Что вам больше всего нравится в этом аниме (опционально)"
          placeholder="Расскажите, за что вы любите этот тайтл..."
          :maxlength="500"
        />

        <div class="offer__actions">
          <BaseButton type="submit">
            <template #icon><AppIcon name="send" :size="18" /></template>
            Отправить заявку
          </BaseButton>
          <BaseButton variant="secondary" @click="reset">Очистить</BaseButton>
        </div>
      </form>

      <aside class="panel offer__rules">
        <BaseAccordion title="Правила оформления" icon="info">
          <ul class="rules">
            <li v-for="r in rules" :key="r.title" class="rules__item">
              <span class="rules__check"><AppIcon name="check" :size="14" /></span>
              <div>
                <h3 class="rules__title">{{ r.title }}</h3>
                <p class="rules__text">{{ r.text }}</p>
              </div>
            </li>
          </ul>
        </BaseAccordion>
      </aside>
    </div>

    <BaseModal v-model="success" title="Заявка отправлена" width="640px" @close="onSuccessClose">
      <template #default="{ close }">
        <div class="done">
          <span class="done__icon"><AppIcon name="check" :size="28" /></span>
          <p class="done__text">
            Спасибо! Мы проверим вашу заявку и добавим аниме в архив после модерации.
          </p>
          <BaseButton block @click="close">Отлично</BaseButton>
        </div>
      </template>
    </BaseModal>
  </div>
</template>

<style scoped>
.offer__head {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
}
h1 {
  font-size: var(--fs-h1);
}
.offer__lead {
  max-width: 720px;
  font-size: var(--fs-body-s);
  color: var(--color-text-muted);
}
.offer__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 400px;
  gap: 32px;
  align-items: start;
}
.offer__form {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px;
}
.offer__links {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.offer__add {
  align-self: flex-start;
}
.offer__actions {
  display: flex;
  gap: 12px;
}
.offer__rules {
  padding: 24px;
}
.rules {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.rules__item {
  display: flex;
  gap: 12px;
}
.rules__check {
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  margin-top: 2px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--color-tint-bg);
  border: 1px solid var(--color-tint-border);
  color: var(--color-accent-text);
}
.rules__title {
  font-size: var(--fs-body-s);
  color: var(--color-text-primary);
}
.rules__text {
  margin-top: 2px;
  font-size: var(--fs-caption);
  color: var(--color-text-muted);
}
.done {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 8px 0;
  text-align: center;
}
.done__icon {
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--color-primary);
  color: var(--color-on-accent);
}
.done__text {
  color: var(--color-text);
}

@media (max-width: 1199px) {
  .offer__grid {
    grid-template-columns: 1fr;
  }
  .offer__rules {
    order: 2;
  }
}
@media (max-width: 767px) {
  .offer__head {
    margin-bottom: 20px;
  }
  .offer__form {
    padding: 16px;
    gap: 20px;
  }
  .offer__rules {
    padding: 16px;
  }
  .offer__actions {
    flex-direction: column;
  }
  .offer__actions .btn {
    width: 100%;
  }
  .offer__add {
    align-self: stretch;
  }
}
</style>
