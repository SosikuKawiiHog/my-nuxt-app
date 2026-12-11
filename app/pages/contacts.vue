<template>
  <div>
    <h1>Контакты и связь с сервером</h1>

    <div v-if="data" class="server-box">
      <p><strong>Ответ сервера:</strong> {{ data.message }}</p>
      <p><strong>Время на сервере:</strong> {{ data.serverTime }}</p>
    </div>
  </div>
</template>

<script setup>
useSeoMeta({ title: 'Контакты' })

// Запрашиваем данные с нашего собственного API из папки server/api/hello.js
const { data } = await useFetch('/api/hello')
</script>

<style scoped>
.server-box { background: #e6fffa; border: 1px solid #00dc82; padding: 15px; border-radius: 8px; }
</style>