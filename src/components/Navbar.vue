<template>
  <nav class="nav">
    <div class="brand">{{ $t('app.title') }}</div>
    <div class="controls">
      <select v-model="local" @change="changeLocale" class="lang-select">
        <option value="fr">FR</option>
        <option value="ar">AR</option>
      </select>

      <button @click="$emit('toggle-theme')" class="icon-btn">
        {{ $t('app.dark_mode') }}
      </button>

      <router-link to="/login" class="link">{{ $t('app.login') }}</router-link>
    </div>
  </nav>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const local = ref(locale.value)

// دالة تغيير اللغة
function changeLocale() {
  locale.value = local.value
  // ضبط اتجاه الصفحة حسب اللغة
  document.body.dir = local.value === 'ar' ? 'rtl' : 'ltr'
}

// لمزامنة التغييرات إذا تغيرت من مكان آخر
watch(locale, (newVal) => {
  local.value = newVal
  document.body.dir = newVal === 'ar' ? 'rtl' : 'ltr'
})
</script>

<style scoped>
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--border);
}
.brand {
  font-weight: 700;
}
.controls {
  display: flex;
  gap: 0.6rem;
  align-items: center;
}
.lang-select {
  padding: 0.3rem;
}
.link {
  padding: 0.4rem 0.6rem;
  border-radius: 6px;
  text-decoration: none;
}
.icon-btn {
  padding: 0.4rem 0.6rem;
}
</style>
