<template>
<section class="hero">
<h1>{{ $t('home.hero') }}</h1>
<p class="lead">{{ $t('app.title') }}</p>
<router-link to="/catalog" class="cta">{{ $t('home.cta') }}</router-link>
</section>
</template>


<script setup>
</script>


<style scoped>
.hero{
  padding:3rem 1rem;
  text-align:center;
}

.lead{
  opacity:0.8;
}

.cta{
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
