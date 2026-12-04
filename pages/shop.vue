<script setup lang="ts">
import { products } from '~/data/site'

const { siteUrl } = useRuntimeConfig().public

usePageSeo({
  title: 'Pet Shop in Colombo 3 – Pet Food, Toys & Supplies',
  breadcrumb: 'Pet Shop',
  description: 'Shop vet-approved pet food, toys, clothing and health products for dogs, cats, birds, rabbits and hamsters. Free delivery on orders over Rs. 10,000.',
  path: '/shop',
  image: '/images/dog-food.jpg'
})

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: p.name,
          image: `${siteUrl}${p.image}`,
          category: p.category,
          offers: { '@type': 'Offer', price: p.price, priceCurrency: 'LKR', availability: 'https://schema.org/InStock' }
        }
      }))
    })
  }]
})

const categories = ['All', 'Food', 'Toys', 'Clothing', 'Health']
const pets = ['All pets', 'Dog', 'Cat', 'Bird', 'Small Pet']
const category = ref('All')
const pet = ref('All pets')
const search = ref('')
const sort = ref('featured')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  const list = products.filter(p =>
    (category.value === 'All' || p.category === category.value) &&
    (pet.value === 'All pets' || p.pet === pet.value) &&
    (!q || p.name.toLowerCase().includes(q))
  )
  if (sort.value === 'low') return [...list].sort((a, b) => a.price - b.price)
  if (sort.value === 'high') return [...list].sort((a, b) => b.price - a.price)
  return list
})

const guides = [
  { icon: '🍖', title: 'Pet Food', text: 'Dry and wet food for puppies, adult dogs, kittens and senior cats, plus seed mixes for birds and hay for rabbits. Our vets help choose the right diet for your pet\'s age, breed and health.' },
  { icon: '🧸', title: 'Toys & Enrichment', text: 'Chew toys, plush toys, cat teasers and puzzle feeders that keep pets active and reduce boredom. Every toy is checked for safe, pet-friendly materials.' },
  { icon: '🧥', title: 'Clothing & Accessories', text: 'Soft sweaters, hoodies, collars and leashes in all sizes. Ideal for small breeds, air-conditioned homes and rainy-season walks.' },
  { icon: '💊', title: 'Health & Care', text: 'Flea and tick treatments, dental chews, paw balm and grooming supplies recommended by our veterinary team for everyday care.' }
]

const perks = [
  { icon: '🚚', title: 'Island-wide delivery', text: 'Colombo same or next day, other areas in 2–4 working days. Free over Rs. 10,000.' },
  { icon: '🩺', title: 'Vet approved', text: 'Products are selected and recommended by our own veterinarians.' },
  { icon: '💳', title: 'Easy payment', text: 'Cash on delivery, bank transfer or card payment in store.' },
  { icon: '↩️', title: 'Easy returns', text: 'Unopened products can be exchanged within 7 days.' }
]

const faqs = [
  { q: 'Do you deliver pet food and supplies across Sri Lanka?', a: 'Yes. We deliver island-wide. Orders in Colombo usually arrive the same or next day, and other areas take 2–4 working days. Delivery is free for orders over Rs. 10,000.' },
  { q: 'How do I choose the right food for my dog or cat?', a: 'It depends on your pet\'s age, size, breed and any health conditions. Our vets can recommend a diet during a checkup, or you can call us for free advice before you buy.' },
  { q: 'Are your products safe for puppies and kittens?', a: 'Yes. We stock special puppy and kitten formulas, and every toy and accessory is checked for safe, non-toxic materials suitable for young pets.' },
  { q: 'Can I buy in store as well as online?', a: 'Yes. Visit our shop at 123 Galle Road, Colombo 03, open Monday to Saturday 8am–8pm and Sunday 9am–2pm.' },
  { q: 'Do you sell supplies for birds, rabbits and hamsters?', a: 'Yes. We carry seed blends for birds, timothy hay for rabbits and food and treat mixes for hamsters and other small pets.' }
]
</script>

<template>
  <div>
    <section class="page-hero" style="background-image: url('/images/plush-toy.jpg')">
      <h1>Pet Shop in Colombo 3 – Food, Toys & Accessories</h1>
      <p>Vet-approved food, toys, clothing and health products, chosen by our vet clinic team.</p>
    </section>

    <section class="section intro-wrap">
      <div class="container intro">
        <h2>Vet-approved pet supplies in Colombo</h2>
        <p>
          PawCare is a pet shop and veterinary clinic under one roof, so everything on our shelves is chosen by people who
          care for animals every day. Whether you have a playful puppy, an indoor cat, a talking parrot or a pair of
          hamsters, you'll find quality food, toys, clothing and health products at fair prices, with island-wide delivery.
        </p>
        <p>
          Not sure what your pet needs? <NuxtLink id="shop-intro-services-link" to="/services">Our vets</NuxtLink> are happy to help,
          or you can <NuxtLink id="shop-intro-appointment-link" to="/appointment">book a nutrition checkup</NuxtLink>.
        </p>
      </div>
    </section>

    <section id="products" class="section">
      <div class="container">
        <div class="toolbar">
          <div class="chips">
            <button
              v-for="c in categories"
              :id="`shop-filter-${c.toLowerCase()}`"
              :key="c"
              :class="['chip', { active: category === c }]"
              @click="category = c"
            >
              {{ c }}
            </button>
          </div>
          <div class="filters">
            <input id="shop-search-input" v-model="search" type="search" placeholder="Search products…" aria-label="Search products">
            <select id="shop-pet-select" v-model="pet" aria-label="Filter by pet">
              <option v-for="p in pets" :key="p">{{ p }}</option>
            </select>
            <select id="shop-sort-select" v-model="sort" aria-label="Sort products">
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <p class="count">{{ filtered.length }} product{{ filtered.length === 1 ? '' : 's' }}</p>

        <div v-if="filtered.length" class="grid grid-4">
          <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
        </div>
        <p v-else class="empty">No products match your filters. 🐾</p>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Shopping guide</span>
          <h2>What we stock for your pet</h2>
        </div>
        <div class="grid grid-4">
          <div v-for="g in guides" :key="g.title" class="card guide">
            <span class="icon">{{ g.icon }}</span>
            <h3>{{ g.title }}</h3>
            <p>{{ g.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid grid-4">
        <div v-for="p in perks" :key="p.title" class="perk">
          <span class="icon">{{ p.icon }}</span>
          <div>
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <FaqSection id="shop" title="Pet shop questions" :items="faqs" />

    <section class="section cta">
      <div class="container cta-inner">
        <h2>Need advice before you buy?</h2>
        <p>Our vets can recommend the right food and care products for your pet.</p>
        <div class="cta-btns">
          <NuxtLink id="shop-cta-appointment-btn" to="/appointment" class="btn btn-accent">Book a Checkup</NuxtLink>
          <NuxtLink id="shop-cta-contact-btn" to="/contact" class="btn btn-outline">Ask Us a Question</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro-wrap { padding-bottom: 0; }
.intro { max-width: 820px; text-align: center; }
.intro h2 { font-size: clamp(1.6rem, 3.5vw, 2.2rem); margin-bottom: 14px; }
.intro p { color: var(--muted); margin-bottom: 12px; }
.intro a { color: var(--primary); font-weight: 700; text-decoration: underline; }
.toolbar { display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.chips { display: flex; gap: 8px; flex-wrap: wrap; }
.chip { border: 1.5px solid var(--line); background: #fff; padding: 8px 18px; border-radius: 999px; font: 700 .9rem 'Nunito', sans-serif; cursor: pointer; color: var(--ink); }
.chip.active, .chip:hover { background: var(--primary); border-color: var(--primary); color: #fff; }
.filters { display: flex; gap: 10px; flex-wrap: wrap; }
.filters input, .filters select { font: inherit; padding: 9px 14px; border: 1.5px solid var(--line); border-radius: 999px; background: #fff; color: var(--ink); }
.count { color: var(--muted); margin-bottom: 20px; font-weight: 600; }
.empty { text-align: center; padding: 60px 0; color: var(--muted); font-size: 1.1rem; }
.guide { padding: 26px; }
.guide:hover { transform: none; }
.icon { font-size: 2rem; display: block; margin-bottom: 10px; }
.guide h3, .perk h3 { margin-bottom: 6px; }
.guide p, .perk p { color: var(--muted); font-size: .95rem; }
.perk { display: flex; gap: 14px; align-items: flex-start; }
.perk .icon { margin: 0; }
.cta { text-align: center; }
.cta-inner h2 { font-size: clamp(1.6rem, 3.5vw, 2.2rem); margin-bottom: 8px; }
.cta-inner p { color: var(--muted); margin-bottom: 22px; }
.cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
</style>
