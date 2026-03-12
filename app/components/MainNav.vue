<script setup lang="ts">
const navItems = [
  { label: 'Главная', to: '/' },
  { label: 'Прохождения', to: '/learn' },
  { label: 'Установка', to: '/install' },
  { label: 'Ссылки', to: '/links' }
]
</script>

<template>
  <nav class="top-nav" aria-label="Основная навигация">
    <ul class="top-nav__list">
      <li v-for="item in navItems" :key="item.to">
        <NuxtLink :to="item.to">
          {{ item.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
