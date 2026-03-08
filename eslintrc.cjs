<template>
  <!-- ══ HERO ══ -->
  <section class="mv-hero">
    <div class="container">
      <div class="mv-hero__inner">
        <!-- Left: text -->
        <div class="mv-hero__content">
          <div class="mv-hero__badge">
            <span class="mv-hero__dot"></span>
            Круглосуточно · 24/7
          </div>
          <h1 class="mv-hero__title">
            Забота о вашем<br/>
            <span>любимце</span> — <br/>наша миссия
          </h1>
          <p class="mv-hero__sub">
            Ветеринарная клиника MyVet.Uz в Ташкенте. Профессиональный уход, современное оборудование и настоящая любовь к животным.
          </p>
          <div class="mv-hero__actions">
            <a href="tel:+998994425080" class="btn-hero-primary">
              📞 Позвонить сейчас
            </a>
            <a href="https://t.me/myvetuz" target="_blank" class="btn-hero-ghost">
              ✈️ Telegram
            </a>
          </div>
        </div>

        <!-- Right: animal photo collage -->
        <div class="mv-hero__imgs">
          <div class="mv-hero__img-main">
            <img src="/photos/animals/kitty-1.jpg" alt="Кошка в клинике" />
          </div>
          <div class="mv-hero__img-side">
            <div><img src="/photos/animals/puppy-1.jpg" alt="Щенок" /></div>
            <div><img src="/photos/animals/kitty-2.jpg" alt="Котёнок" /></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Wave SVG divider -->
    <svg class="mv-hero__wave" viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
      <path d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" fill="#f7f9ff"/>
    </svg>
  </section>

  <!-- ══ STATS BAR ══ -->
  <div class="mv-stats">
    <div class="container">
      <div class="mv-stats__inner">
        <div class="mv-stat">
          <span class="mv-stat__icon">🕐</span>
          <div>
            <div class="mv-stat__num">24/7</div>
            <div class="mv-stat__label">Работаем</div>
          </div>
        </div>
        <div class="mv-stat">
          <span class="mv-stat__icon">🐾</span>
          <div>
            <div class="mv-stat__num">1000+</div>
            <div class="mv-stat__label">Пациентов</div>
          </div>
        </div>
        <div class="mv-stat">
          <span class="mv-stat__icon">💉</span>
          <div>
            <div class="mv-stat__num">50+</div>
            <div class="mv-stat__label">Видов услуг</div>
          </div>
        </div>
        <div class="mv-stat">
          <span class="mv-stat__icon">📋</span>
          <div>
            <div class="mv-stat__num">Лицензия</div>
            <div class="mv-stat__label">Официальная</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ══ SERVICES PREVIEW ══ -->
  <section class="mv-section">
    <div class="container">
      <div class="mv-section__tag">Наши услуги</div>
      <h2 class="mv-section__title">Всё для здоровья вашего питомца</h2>
      <p class="mv-section__lead">Мы предлагаем полный спектр ветеринарных услуг с профессиональным подходом и любовью к каждому животному.</p>

      <div class="mv-cards-grid">
        <div class="mv-card">
          <span class="mv-card__emoji">🩺</span>
          <div class="mv-card__title">Консультация и осмотр</div>
          <div class="mv-card__text">Профессиональный осмотр, диагностика и консультация ветеринарного врача для кошек, собак и других животных.</div>
        </div>
        <div class="mv-card">
          <span class="mv-card__emoji">💉</span>
          <div class="mv-card__title">Вакцинация и инъекции</div>
          <div class="mv-card__text">Все виды прививок, в/м и в/в инъекции, установка катетеров и капельницы.</div>
        </div>
        <div class="mv-card">
          <span class="mv-card__emoji">🔬</span>
          <div class="mv-card__title">Диагностика</div>
          <div class="mv-card__text">УЗИ брюшной полости, микроскопия, люминесцентная диагностика, бак посев и другие исследования.</div>
        </div>
        <div class="mv-card">
          <span class="mv-card__emoji">🏥</span>
          <div class="mv-card__title">Хирургия</div>
          <div class="mv-card__text">Стерилизация, кастрация, удаление новообразований, абдоминальные операции и офтальмология.</div>
        </div>
        <div class="mv-card">
          <span class="mv-card__emoji">✂️</span>
          <div class="mv-card__title">Груминг и уход</div>
          <div class="mv-card__text">Гигиеническая стрижка кошек и собак, чистка ушей, обрезка когтей, санация.</div>
        </div>
        <div class="mv-card">
          <span class="mv-card__emoji">🏠</span>
          <div class="mv-card__title">Вызов на дом</div>
          <div class="mv-card__text">Выезд ветеринарного врача к вам домой — с 9:00 до 21:00 и круглосуточно.</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ══ PHOTO + QUOTE ══ -->
  <section class="mv-section mv-section--alt">
    <div class="container">
      <div class="mv-quote-card">
        <div class="mv-quote__left">
          <span class="mv-quote__paw">🐾</span>
          <p class="mv-quote__text">{{ currentThought.text }}</p>
          <p class="mv-quote__author">{{ currentThought.author }}</p>
        </div>
        <div class="mv-quote__right" style="display:flex; flex-direction:column; align-items:flex-start; gap:1.25rem;">
          <div style="border-radius:20px; overflow:hidden; box-shadow:0 12px 36px rgba(0,0,0,.25); max-width:100%;">
            <img :src="currentAnimalImg" alt="Наш пациент" style="width:100%; height:220px; object-fit:cover; display:block;" />
          </div>
          <a href="tel:+998994425080" class="mv-quote__cta">
            📞 (99) 442 50 80
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

interface Thought {
  text: string;
  author: string;
}

const thoughts: Thought[] = [
  {
    text: "Животные суть не что иное, как прообразы наших добродетелей и пороков, блуждающих пред нашим взором, призраки наших душ...",
    author: "© Виктор Гюго",
  },
  {
    text: "Моральный прогресс нации можно измерить тем, как эта нация относится к животным.",
    author: "© Махатма Ганди",
  },
  {
    text: "Следует спрашивать не о том, могут ли животные мыслить или говорить, а о том, могут ли они страдать.",
    author: "© Иеремия Бентам",
  },
  {
    text: "Звери — не братья и не слуги. Это другие расы, вместе с нами пойманные в сеть земного существования.",
    author: "© Генри Бестон",
  },
];

const animalImgs = [
  "/photos/animals/kitty-3.jpeg",
  "/photos/animals/puppy-2.jpg",
  "/photos/animals/kitty-4.jpeg",
  "/photos/animals/puppy-3.jpg",
];

const thoughtIdx = ref(Math.floor(Math.random() * thoughts.length));
const imgIdx = ref(Math.floor(Math.random() * animalImgs.length));

const currentThought = ref(thoughts[thoughtIdx.value]);
const currentAnimalImg = ref(animalImgs[imgIdx.value]);

let interval: ReturnType<typeof setInterval> | null = null;

onMounted(() => {
  interval = setInterval(() => {
    thoughtIdx.value = (thoughtIdx.value + 1) % thoughts.length;
    imgIdx.value = (imgIdx.value + 1) % animalImgs.length;
    currentThought.value = thoughts[thoughtIdx.value];
    currentAnimalImg.value = animalImgs[imgIdx.value];
  }, 6000);
});

onUnmounted(() => {
  if (interval) clearInterval(interval);
});
</script>
