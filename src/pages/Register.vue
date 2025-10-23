<template>
<div class="card form-card">
<h2>{{ $t('app.register') }}</h2>
<form @submit.prevent="submit">
<label>{{ $t('auth.first_name') }}<input v-model="firstName" /></label>
<label>{{ $t('auth.last_name') }}<input v-model="lastName" /></label>
<label>{{ $t('auth.phone') }}<input v-model="phone" /></label>
<label>{{ $t('auth.email') }}<input v-model="email" /></label>
<label>{{ $t('auth.password') }}<input type="password" v-model="password" /></label>
<button type="submit">{{ $t('auth.submit') }}</button>
</form>
</div>
</template>


<script setup>
import { ref } from 'vue'
const firstName = ref('')
const lastName = ref('')
const phone = ref('')
const email = ref('')
const password = ref('')
function submit(){ alert('Demo: registered') }
</script>


<style scoped>
.form-card{max-width:520px;margin:2rem auto;padding:1.2rem;border-radius:8px}
label{display:block;margin:0.6rem 0}
input{width:100%;padding:0.5rem;margin-top:0.2rem}
button{margin-top:1rem;padding:0.6rem 1rem}
</style>