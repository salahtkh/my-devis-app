<template>
<div>
<h2>{{ $t('app.catalog') }}</h2>
<div class="filters">
<label>{{$t('catalog.filter_nature')}}
<select v-model="filter">
<option value="all">All</option>
<option value="it">IT</option>
<option value="consulting">Consulting</option>
</select>
</label>
</div>


<div class="grid">
<div v-for="s in filteredServices" :key="s.id" class="card service-card">
<h3>{{ s.name }}</h3>
<p>{{ s.description }}</p>
<button @click="addToRequest(s)">{{ $t('catalog.add_to_request') }}</button>
</div>
</div>


<router-link to="/request" class="btn-request">{{ $t('app.request_quote') }} ({{ requestCount }})</router-link>
</div>
</template>


<script setup>
import { ref, computed } from 'vue'
const filter = ref('all')
const services = ref([
{ id:1, name:'Service 1', description:'Description 1', nature:'it' },
{ id:2, name:'Service 2', description:'Description 2', nature:'consulting' },
{ id:3, name:'Service 3', description:'Description 3', nature:'it' }
])
const request = ref([])
function addToRequest(s){ if(!request.value.includes(s)) request.value.push(s) }
const filteredServices = computed(()=> services.value.filter(s => filter.value==='all' ? true : s.nature===filter.value))
const requestCount = computed(()=> request.value.length)
</script>


<style scoped>
.grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
  gap:1rem;
  margin-top:1rem;
}

.service-card{
  padding:1rem;
  border:1px solid var(--border);
  border-radius:8px;
  background: var(--card);
}

.btn-request{
  display:inline-block;
  margin-top:1rem;
  padding:0.6rem 1rem;
  border-radius:8px;
  border:1px solid var(--border);
  background: transparent;
  color: var(--fg);
  cursor:pointer;
}
</style>
