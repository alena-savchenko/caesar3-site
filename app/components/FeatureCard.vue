<script setup lang="ts">
defineProps<{
  icon: string
  title: string
  text: string
  to: string
}>()
</script>

<template>
  <NuxtLink class="feature-card" :to="to">
    <div class="feature-card__icon" aria-hidden="true">{{ icon }}</div>
    <h3 class="feature-card__title">{{ title }}</h3>
    <p class="feature-card__text">{{ text }}</p>
  </NuxtLink>
</template>
