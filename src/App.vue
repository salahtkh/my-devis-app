<template>
<div :class="['app', theme]">
<Navbar @toggle-theme="toggleTheme" />
<main class="container">
<router-view />
</main>
<footer class="footer">© {{ new Date().getFullYear() }} - {{ $t('app.title') }}</footer>
</div>
</template>


<script setup>
import { ref } from 'vue'
import Navbar from './components/Navbar.vue'


const theme = ref('light')
function toggleTheme() {
theme.value = theme.value === 'light' ? 'dark' : 'light'
}
</script>


<style>
/* nothing here; global CSS in assets */
</style>
