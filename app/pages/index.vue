<script setup lang="ts">
const heroImage = '/images/caesar3-logo.png'
</script>

<template>
  <section class="intro">
    <div class="intro__layout">
      <div class="intro__content">
        <h2 class="intro__title"><em>Caesar III на русском</em></h2>
        <p class="intro__text">
          Энциклопедическая информация, стратегические советы, моды, помощь с установкой,
          полезные материалы сообщества и личные прохождения одной из самых любимых
          градостроительных игр на русском языке.
        </p>
      </div>

      <div class="intro__media" aria-hidden="true">
        <img :src="heroImage" alt="" class="intro__image" />
      </div>
    </div>
  </section>

  <section class="feature-grid" aria-label="Основные разделы сайта">
    <FeatureCard
      icon="🏛"
      title="Прохождения"
      text="Гайды по миссиям, практичные схемы городов, советы по выживанию и личные стратегии прохождения."
      to="/learn"
    />

    <FeatureCard
      icon="⚒"
      title="Установка"
      text="Подсказки по запуску Caesar III, Julius и Augustus на современных системах."
      to="/install"
    />

    <FeatureCard
      icon="🧭"
      title="Ресурсы"
      text="Полезные ссылки, инструменты, фан-сайты, форумы, коллекции карт и другие материалы сообщества."
      to="/links"
    />

    <FeatureCard
      icon="📜"
      title="Материалы"
      text="База заметок и справочных материалов в формате статей проекта."
      to="/links"
    />
  </section>
</template>
