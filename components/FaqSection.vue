<script setup lang="ts">
const props = defineProps<{
  id: string
  title: string
  items: { q: string, a: string }[]
}>()

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: props.items.map(i => ({
        '@type': 'Question',
        name: i.q,
        acceptedAnswer: { '@type': 'Answer', text: i.a }
      }))
    })
  }]
})
</script>

<template>
  <section class="section section-alt">
    <div class="container faq">
      <div class="section-head">
        <span class="eyebrow">FAQ</span>
        <h2>{{ title }}</h2>
      </div>
      <details v-for="(item, i) in items" :id="`${id}-faq-${i + 1}`" :key="item.q" class="card">
        <summary>{{ item.q }}</summary>
        <p>{{ item.a }}</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
.faq { max-width: 820px; display: grid; gap: 14px; }
details { padding: 0; }
details:hover { transform: none; }
summary { cursor: pointer; padding: 20px 24px; font-weight: 700; font-size: 1.05rem; list-style: none; display: flex; justify-content: space-between; gap: 16px; }
summary::-webkit-details-marker { display: none; }
summary::after { content: '+'; color: var(--primary); font-size: 1.4rem; line-height: 1; }
details[open] summary::after { content: '−'; }
details p { padding: 0 24px 20px; color: var(--muted); }
</style>
