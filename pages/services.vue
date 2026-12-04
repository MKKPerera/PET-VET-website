<script setup lang="ts">
import { services, vets } from '~/data/site'

const { siteUrl } = useRuntimeConfig().public

usePageSeo({
  title: 'Vet Clinic in Colombo 3 – Checkups & Vaccinations',
  description: 'Vet clinic in Colombo 3 offering wellness checkups, puppy and kitten vaccinations, grooming and pet boarding. Experienced vets and 24/7 emergency care.',
  breadcrumb: 'Vet Services',
  path: '/services',
  image: '/images/vet-checkup.jpg'
})

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': services.map(s => ({
        '@type': 'Service',
        name: s.title,
        description: s.details,
        image: `${siteUrl}${s.image}`,
        '@id': `${siteUrl}/services#service-${s.slug}`,
        serviceType: s.title,
        areaServed: { '@type': 'Place', name: 'Colombo 3, Sri Lanka' },
        provider: { '@id': `${siteUrl}/#business` }
      }))
    })
  }]
})

const reasons = [
  { icon: '👩‍⚕️', title: 'Experienced vets', text: 'Licensed veterinarians covering general practice, surgery and exotic pets.' },
  { icon: '🔬', title: 'In-house lab & X-ray', text: 'Blood tests and digital X-rays on site, so you get results the same day.' },
  { icon: '🚑', title: '24/7 emergency care', text: 'Call our hotline any time, day or night, for urgent help.' },
  { icon: '🏪', title: 'Shop on site', text: 'Pick up prescribed food and medicine from our pet shop after your visit.' }
]

const emergencySigns = [
  'Difficulty breathing or choking',
  'Heavy bleeding or a deep wound',
  'Suspected poisoning (rat poison, chocolate, medicines)',
  'Hit by a vehicle or a bad fall',
  'Seizures or collapse',
  'Repeated vomiting or a swollen, painful belly'
]

const faqs = [
  { q: 'How often should my pet see a vet?', a: 'Adult dogs and cats should have a wellness checkup once a year. Puppies, kittens and senior pets (over 7 years) should be checked every 6 months.' },
  { q: 'When should my puppy or kitten get vaccinated?', a: 'Vaccinations usually start at 6–8 weeks, with boosters every 3–4 weeks until about 16 weeks old, then yearly boosters. Bring any previous records to your first visit.' },
  { q: 'Do you treat birds, rabbits and other exotic pets?', a: 'Yes. Dr. Malith Silva specialises in exotic pets, including birds, rabbits, hamsters, guinea pigs and turtles.' },
  { q: 'Do I need an appointment, or can I walk in?', a: 'Walk-ins are welcome, but booking online means shorter waiting times. Emergencies are always seen immediately.' },
  { q: 'How much does a vet checkup cost in Colombo at PawCare?', a: 'A standard checkup starts from Rs. 2,500. Tests, X-rays and treatment are charged separately, and we always explain costs before we start.' },
  { q: 'What do I need before boarding my pet?', a: 'Your pet\'s vaccinations must be up to date. Please bring their usual food, any medication with instructions, and a favourite toy or blanket.' }
]
</script>

<template>
  <div>
    <section class="page-hero" style="background-image: url('/images/vet-checkup.jpg')">
      <h1>Vet Clinic in Colombo 3 – Veterinary Services</h1>
      <p>Compassionate, modern care for dogs, cats, birds and exotic pets.</p>
    </section>

    <section class="section intro-wrap">
      <div class="container intro">
        <h2>Complete care for your pet, from puppyhood to senior years</h2>
        <p>
          The PawCare veterinary clinic in Colombo 03 offers preventive care, diagnosis, treatment and grooming in one
          place. Our team treats dogs, cats, birds, rabbits and other small pets with patience and kindness, and we take
          time to explain every step, so you always know what is happening and what it costs.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container list">
        <article v-for="(s, i) in services" :id="`service-${s.slug}`" :key="s.title" :class="['row', { flip: i % 2 }]">
          <img :src="s.image" :alt="`${s.title} for pets at PawCare`" width="900" height="675" loading="lazy">
          <div>
            <h2>{{ s.title }}</h2>
            <p>{{ s.text }}</p>
            <p>{{ s.details }}</p>
            <ul>
              <li v-for="pt in s.points" :key="pt">🐾 {{ pt }}</li>
            </ul>
            <div class="foot">
              <strong>{{ s.price }}</strong>
              <NuxtLink
                :id="`book-${s.slug}-btn`"
                :to="{ path: '/appointment', query: { service: s.title } }"
                class="btn btn-primary btn-sm"
              >
                Book this service
              </NuxtLink>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Why PawCare</span>
          <h2>Why pet owners choose our clinic</h2>
        </div>
        <div class="grid grid-4">
          <div v-for="r in reasons" :key="r.title" class="card reason">
            <span class="icon">{{ r.icon }}</span>
            <h3>{{ r.title }}</h3>
            <p>{{ r.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container emergency">
        <div>
          <span class="eyebrow">24/7 Emergency</span>
          <h2>When to call the emergency vet</h2>
          <p>Call us straight away, day or night, if your pet shows any of these signs:</p>
          <ul>
            <li v-for="sign in emergencySigns" :key="sign">⚠️ {{ sign }}</li>
          </ul>
          <a id="services-emergency-call-btn" href="tel:+94112345678" class="btn btn-accent">📞 Call +94 11 234 5678</a>
        </div>
        <img src="/images/cavalier.jpg" alt="Puppy waiting calmly at the vet clinic" width="700" height="525" loading="lazy">
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Our team</span>
          <h2>Meet the Vets</h2>
        </div>
        <div class="grid grid-3">
          <div v-for="v in vets" :key="v" class="card vet">
            <div class="avatar">🩺</div>
            <h3>{{ v.split(' – ')[0] }}</h3>
            <p>{{ v.split(' – ')[1] }}</p>
          </div>
        </div>
      </div>
    </section>

    <FaqSection id="services" title="Vet clinic questions" :items="faqs" />

    <section class="section cta">
      <div class="container">
        <h2>Ready to book a visit?</h2>
        <p>Same-day appointments are often available. Pick up food and supplies from our <NuxtLink id="services-cta-shop-link" to="/shop">pet shop</NuxtLink> on the way out.</p>
        <NuxtLink id="services-cta-appointment-btn" to="/appointment" class="btn btn-accent">Book an Appointment</NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro-wrap { padding-bottom: 0; }
.intro { max-width: 820px; text-align: center; }
.intro h2 { font-size: clamp(1.6rem, 3.5vw, 2.2rem); margin-bottom: 14px; }
.intro p { color: var(--muted); }
.list { display: grid; gap: 64px; }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; scroll-margin-top: 120px; }
.row.flip img { order: 2; }
.row img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 24px; box-shadow: var(--shadow); }
.row h2 { font-size: 2rem; margin-bottom: 10px; }
.row p { color: var(--muted); margin-bottom: 14px; }
.row ul { list-style: none; display: grid; gap: 6px; margin-bottom: 20px; font-weight: 600; }
.foot { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
.foot strong { color: var(--accent); font-size: 1.2rem; }
.reason { padding: 26px; }
.reason:hover { transform: none; }
.icon { font-size: 2rem; display: block; margin-bottom: 10px; }
.reason h3 { margin-bottom: 6px; }
.reason p { color: var(--muted); font-size: .95rem; }
.emergency { display: grid; grid-template-columns: 1.2fr 1fr; gap: 48px; align-items: center; }
.emergency .eyebrow { color: var(--accent); font-weight: 700; text-transform: uppercase; letter-spacing: .12em; font-size: .8rem; }
.emergency h2 { font-size: clamp(1.6rem, 3.5vw, 2.2rem); margin: 8px 0 12px; }
.emergency p { color: var(--muted); margin-bottom: 12px; }
.emergency ul { list-style: none; display: grid; gap: 8px; margin-bottom: 24px; font-weight: 600; }
.emergency img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 24px; box-shadow: var(--shadow); }
.vet { padding: 32px; text-align: center; }
.avatar { width: 80px; height: 80px; margin: 0 auto 14px; border-radius: 50%; background: #e3f5ef; display: grid; place-items: center; font-size: 2rem; }
.vet p { color: var(--muted); }
.cta { text-align: center; }
.cta h2 { font-size: clamp(1.6rem, 3.5vw, 2.2rem); margin-bottom: 8px; }
.cta p { color: var(--muted); margin-bottom: 22px; }
.cta p a { color: var(--primary); font-weight: 700; text-decoration: underline; }
@media (max-width: 760px) {
  .row, .emergency { grid-template-columns: 1fr; gap: 20px; }
  .row.flip img { order: 0; }
}
</style>
