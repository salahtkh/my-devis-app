<template>
<div class="card form-card">
<h2>{{ $t('app.login') }}</h2>
<form @submit.prevent="submit">
<label>{{ $t('auth.email') }}<input v-model="email" /></label>
<label>{{ $t('auth.password') }}<input type="password" v-model="password" /></label>
<button type="submit">{{ $t('auth.submit') }}</button>
</form>
</div>
</template>


<script setup>
import { ref } from 'vue'
const email = ref('')
const password = ref('')
function submit(){
alert('Demo: login submitted')
}
</script>


<style scoped>
.form-card{
  max-width:520px;
  margin:2rem auto;
  padding:1.2rem;
  border-radius:8px;
  background: var(--card);
}

label{
  display:block;
  margin:0.6rem 0;
}

input, select, button{
  width:100%;
  padding:0.5rem;
  margin-top:0.2rem;
  border:1px solid var(--border);
  border-radius:6px;
  background: transparent;
  color: var(--fg);
}

button{
  margin-top:1rem;
  cursor:pointer;
}
</style>
