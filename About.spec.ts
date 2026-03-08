<template>
  <footer class="mv-footer mt-auto">
    <div class="container">
      <div class="mv-footer__inner">
        <div class="mv-footer__brand">
          <span>🐾</span> MyVet.Uz
        </div>
        <div class="mv-footer__copy">
          &copy; {{ getFullYear() }} MyVet.Uz — All Rights Reserved. Все права защищены.
        </div>
        <div class="d-flex gap-3 flex-wrap">
          <a href="https://t.me/myvetuz" target="_blank" class="mv-footer__link">Telegram</a>
          <a href="https://yandex.uz/maps/-/CCUVnNx2dD" target="_blank" class="mv-footer__link">Карты</a>
          <a href="tel:+998994425080" class="mv-footer__link">(99) 442 50 80</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
function getFullYear() {
  return new Date().getFullYear();
}
</script>
