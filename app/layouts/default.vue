<template>
  <div class="wrapper">
    <header class="header">
      <!-- NuxtLink работает как router-link, но импортировать его не нужно -->
      <NuxtLink to="/">Главная</NuxtLink> |
      <NuxtLink to="/about">О проекте</NuxtLink> |
      <NuxtLink to="/contacts">Контакты</NuxtLink>
    </header>

    <main class="content">
      <!-- Сюда Nuxt автоматически подставит содержимое текущей страницы -->
      <slot />
    </main>

    <footer class="footer">
      <p>© 2026 Учебный проект на Nuxt</p>
    </footer>
  </div>
</template>

<style scoped>
.wrapper { font-family: sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
.header { padding: 15px; background: #f0f4f8; border-radius: 8px; margin-bottom: 20px; }
.header a { text-decoration: none; color: #00dc82; font-weight: bold; margin: 0 10px; }
.footer { margin-top: 40px; border-top: 1px solid #eee; color: #888; font-size: 14px; }
</style>