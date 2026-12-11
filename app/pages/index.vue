<template>
  <div>
    <h1>Главная страница</h1>
    <p>Этот сайт работает на Nuxt с серверным рендерингом (SSR).</p>

    <!-- Проверяем авто-импорт: ref работает БЕЗ строчки import { ref } from 'vue'! -->
    <button @click="count++">Кликов: {{ count }}</button>
  </div>
</template>

<script setup>
// Никаких import Nuxt сам подтянул ref и useSeoMeta
const count = ref(0)

// Фича Nuxt: управление заголовком и описанием страницы для поисковиков
useSeoMeta({
  title: 'Главная — Мой первый Nuxt сайт',
  description: 'Изучаем мета-фреймворк Nuxt на практике'
})
</script>