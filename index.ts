<template>
  <div class="mv-login-wrap">
    <div class="mv-login-card">
      <div class="mv-login-card__top">
        <span class="mv-login-card__paw">🐾</span>
        <h1 class="mv-login-card__title">Добро пожаловать</h1>
        <p class="mv-login-card__sub">Войдите в личный кабинет MyVet.Uz</p>
      </div>

      <form @submit.prevent>
        <div class="mv-form-group">
          <label for="loginEmail" class="mv-form-label">Email адрес</label>
          <input
            type="email"
            id="loginEmail"
            class="mv-form-input"
            placeholder="ваш@email.com"
            autocomplete="email"
          />
          <div style="font-size:.78rem; color:var(--muted); margin-top:.35rem;">
            Мы никогда не передаём ваши данные третьим лицам.
          </div>
        </div>

        <div class="mv-form-group">
          <label for="loginPassword" class="mv-form-label">Пароль</label>
          <input
            type="password"
            id="loginPassword"
            class="mv-form-input"
            placeholder="••••••••"
            autocomplete="current-password"
          />
        </div>

        <div style="display:flex; align-items:center; gap:.5rem; margin-bottom:1rem;">
          <input type="checkbox" id="stayLoggedIn" style="width:16px;height:16px;accent-color:var(--brand);" />
          <label for="stayLoggedIn" style="font-size:.87rem; color:var(--muted); font-weight:600; cursor:pointer;">
            Оставаться в системе
          </label>
        </div>

        <button type="submit" class="mv-btn-submit">
          Войти →
        </button>
      </form>
    </div>
  </div>
</template>
