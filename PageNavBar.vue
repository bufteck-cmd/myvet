<template>
  <section class="mv-section">
    <div class="container">
      <!-- Header -->
      <div class="mv-section__tag">О нас</div>
      <h1 class="mv-section__title">MyVet.Uz — ваш надёжный ветеринар</h1>
      <p class="mv-section__lead">
        Мы посвятили эту клинику нашему Семёну — любимому члену семьи. С тех пор помогаем сотням питомцев оставаться здоровыми и счастливыми.
      </p>

      <!-- Photo strip -->
      <div class="mv-about-photos">
        <div class="mv-about-photos__item">
          <img src="/photos/animals/kitty-5.jpeg" alt="Котик" class="img-animal" />
        </div>
        <div class="mv-about-photos__item mv-about-photos__item--tall">
          <img src="/photos/animals/puppy-4.jpg" alt="Щенок" class="img-animal" style="height:100%; object-fit:cover;" />
        </div>
        <div class="mv-about-photos__item">
          <img src="/photos/animals/kitty-6.jpeg" alt="Кошка" class="img-animal" />
        </div>
      </div>

      <!-- Contact grid -->
      <div class="mv-contact-grid" style="margin-top:2.5rem;">

        <!-- Address -->
        <div class="mv-contact-card">
          <div class="mv-contact-card__header">
            <div class="mv-contact-card__icon">📍</div>
            <div class="mv-contact-card__title">Наш адрес</div>
          </div>
          <div class="mv-contact-card__body">
            г. Ташкент<br/>
            Яшнабадский р-н<br/>
            улица Чигил, дом 32А
          </div>
          <a href="tel:+998994425080" class="mv-phone-btn">
            📞 (99) 442 50 80
          </a>
          <div style="display:flex; flex-wrap:wrap; margin-top:.75rem;">
            <a href="https://yandex.uz/maps/-/CCUVnNx2dD" target="_blank" class="mv-chip">🗺 Яндекс Карты</a>
          </div>
        </div>

        <!-- Social -->
        <div class="mv-contact-card">
          <div class="mv-contact-card__header">
            <div class="mv-contact-card__icon">💬</div>
            <div class="mv-contact-card__title">Мы в соцсетях</div>
          </div>
          <div class="mv-contact-card__body" style="margin-bottom:.75rem;">
            Следите за нами, задавайте вопросы и записывайтесь онлайн.
          </div>
          <div>
            <a href="https://t.me/myvetuz" target="_blank" class="mv-chip">✈️ Telegram</a>
            <a href="https://www.instagram.com/p/B_SFawJJtfM/" target="_blank" class="mv-chip">📸 Instagram</a>
          </div>

          <div class="mv-contact-card__header" style="margin-top:1.25rem;">
            <div class="mv-contact-card__icon">💳</div>
            <div class="mv-contact-card__title">Оплата</div>
          </div>
          <div>
            <a href="https://transfer.paycom.uz/632d940f0076c5b9e24df061" target="_blank" class="mv-chip">Payme</a>
            <a href="https://indoor.click.uz/pay?id=050148&t=0" target="_blank" class="mv-chip">Click</a>
          </div>
        </div>

        <!-- License -->
        <div class="mv-contact-card">
          <div class="mv-contact-card__header">
            <div class="mv-contact-card__icon">📋</div>
            <div class="mv-contact-card__title">Лицензия</div>
          </div>
          <a target="_blank" href="/photos/license.png">
            <img src="/photos/license.png" class="mv-license-img" alt="Лицензия клиники" />
          </a>
        </div>

        <!-- About -->
        <div class="mv-contact-card">
          <div class="mv-contact-card__header">
            <div class="mv-contact-card__icon">🐾</div>
            <div class="mv-contact-card__title">О клинике</div>
          </div>
          <img src="/Logo-Small.png" alt="MyVet логотип" style="border-radius:12px; margin-bottom:1rem; width:100%;" />
          <div class="mv-contact-card__body">
            Мы посвятили этот сайт нашему Семёну, который был любимым членом нашей семьи, и чью безвременную потерю мы так и не приняли до конца...
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mv-about-photos {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
  margin-top: 1.5rem;
}
.mv-about-photos__item { border-radius: 16px; overflow: hidden; box-shadow: 0 6px 24px rgba(20,38,110,.12); }
.mv-about-photos__item img { width: 100%; height: 180px; object-fit: cover; display: block; transition: transform .3s ease; }
.mv-about-photos__item:hover img { transform: scale(1.04); }
.mv-about-photos__item--tall img { height: 220px; }

@media (max-width: 576px) {
  .mv-about-photos { grid-template-columns: 1fr 1fr; }
  .mv-about-photos__item--tall { display: none; }
}
</style>
