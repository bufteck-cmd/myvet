<template>
  <section class="mv-section">
    <div class="container">
      <div class="mv-section__tag">Наши пациенты</div>
      <h2 class="mv-section__title">Они доверяют нам 🐾</h2>
      <p class="mv-section__lead">Каждый день мы помогаем сотням животных — с любовью и профессионализмом.</p>

      <div
        id="myvetCarousel"
        class="carousel slide mv-carousel-wrap"
        data-bs-ride="carousel"
      >
        <div class="carousel-indicators">
          <button
            v-for="(_, i) in slides"
            :key="i"
            type="button"
            data-bs-target="#myvetCarousel"
            :data-bs-slide-to="i"
            :class="{ active: i === 0 }"
            :aria-current="i === 0 ? 'true' : undefined"
          ></button>
        </div>

        <div class="carousel-inner">
          <div
            v-for="(slide, i) in slides"
            :key="i"
            :class="['carousel-item', { active: i === 0 }]"
          >
            <img :src="slide.src" :alt="slide.alt" class="d-block w-100" />
            <div class="carousel-caption d-none d-md-block">
              <h5 style="font-weight:800; text-shadow: 0 2px 8px rgba(0,0,0,.4);">{{ slide.caption }}</h5>
            </div>
          </div>
        </div>

        <button
          class="carousel-control-prev"
          type="button"
          data-bs-target="#myvetCarousel"
          data-bs-slide="prev"
        >
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Назад</span>
        </button>
        <button
          class="carousel-control-next"
          type="button"
          data-bs-target="#myvetCarousel"
          data-bs-slide="next"
        >
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Вперёд</span>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const slides = [
  { src: "/photos/vka-1_240x320.png",          alt: "Ветеринар с животным",  caption: "Профессиональная помощь" },
  { src: "/photos/animals/vkk-2_240x320.png",  alt: "Кошка на приёме",       caption: "Ваш питомец в надёжных руках" },
  { src: "/photos/animals/vkd-1_240x320.png",  alt: "Собака на осмотре",     caption: "Забота и внимание к каждому" },
  { src: "/photos/animals/vkd-2_240x320.png",  alt: "Собака у ветеринара",   caption: "Здоровье вашего друга — наш приоритет" },
  { src: "/photos/animals/vkd-3_240x320.png",  alt: "Собака на процедуре",   caption: "Современное оборудование" },
];
</script>
