<template>
  <section class="inner-intro">
    <h2 class="inner-intro__title"><em>Примеры прохождения миссий</em></h2>
    <p class="inner-intro__text">
      На этой странице собраны демонстрационные материалы: краткие планы миссий,
      частые ошибки, проверенные стратегии развития экономики и способы
      удерживать рейтинг процветания на стабильном уровне.
    </p>

    <form class="content-search" role="search" aria-label="Поиск по прохождениям" @submit.prevent>
      <label class="content-search__label" for="guide-search">Поиск по содержимому</label>
      <div class="content-search__row">
        <input
          id="guide-search"
          class="content-search__input"
          name="guide-search"
          type="search"
          placeholder="Например: импорт пшеницы, старт миссии, рейтинг мира"
        />
        <button class="content-search__button" type="submit">Найти</button>
      </div>
    </form>

    <div class="tag-cloud" aria-label="Популярные тэги">
      <a class="tag-cloud__item" href="#">Старт миссии</a>
      <a class="tag-cloud__item" href="#">Экономика</a>
      <a class="tag-cloud__item" href="#">Торговля</a>
      <a class="tag-cloud__item" href="#">Рейтинг мира</a>
      <a class="tag-cloud__item" href="#">Армия и защита</a>
      <a class="tag-cloud__item" href="#">Планировка города</a>
      <a class="tag-cloud__item" href="#">Ошибки новичков</a>
    </div>
  </section>

  <section class="guide-list" aria-label="Список прохождений">
    <article class="guide-card guide-card--quickstart">
      <p class="guide-card__pin">Закреплено</p>
      <h3 class="guide-card__title">Быстрый старт — гайд для новичков</h3>
      <p class="guide-card__meta">Сложность: для начинающих · Длительность: 10–15 минут</p>
      <p class="guide-card__text">
        Короткий маршрут для первого уверенного города: где строить базовый квартал,
        как не уйти в минус по бюджету и в какой момент расширять производство.
      </p>
      <ul class="guide-card__list">
        <li>Начните с компактного жилого блока рядом с водой и рынком.</li>
        <li>Сначала еда и занятость, затем услуги и украшения.</li>
        <li>Держите запас в казне и не расширяйтесь до стабилизации дохода.</li>
      </ul>
    </article>

    <article class="guide-card">
      <h3 class="guide-card__title">Миссия «Пограничный рынок» — торговля и баланс</h3>
      <p class="guide-card__meta">Сложность: средняя · Длительность: 40–55 минут</p>
      <p class="guide-card__text">
        Главная цель — быстро открыть экспорт без просадки по безопасности.
        Приоритет: дороги к рынку, склад под экспортный товар и ранняя защита.
      </p>
      <ul class="guide-card__list">
        <li>Не открывайте лишние отрасли до появления первого стабильного дохода.</li>
        <li>Проверьте доступность рынков сбыта перед расширением ремесла.</li>
        <li>Разнесите жилые и производственные зоны по разным кластерам.</li>
      </ul>
    </article>
  </section>
</template>
