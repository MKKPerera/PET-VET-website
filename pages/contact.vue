<script setup lang="ts">
usePageSeo({
  title: 'Contact Our Vet Clinic in Colombo 3',
  description: 'Visit PawCare vet clinic and pet shop at 123 Galle Road, Colombo 3. Call +94 11 234 5678 or send us a message. Open Monday to Saturday 8am–8pm, Sunday 9am–2pm.',
  breadcrumb: 'Contact',
  path: '/contact',
  image: '/images/retriever.jpg'
})

const address = '123 Galle Road, Colombo 03, Sri Lanka'
const mapQuery = encodeURIComponent(address)

const form = reactive({ name: '', email: '', topic: 'General question', message: '' })
const sent = ref(false)

const departments = [
  { icon: '🩺', title: 'Vet clinic', text: 'Appointments, test results and medical questions.', link: '/appointment', linkText: 'Book an appointment', id: 'contact-dept-clinic-link' },
  { icon: '🛍️', title: 'Pet shop', text: 'Product availability, orders and delivery.', link: '/shop', linkText: 'Visit the shop', id: 'contact-dept-shop-link' },
  { icon: '✂️', title: 'Grooming & boarding', text: 'Grooming slots and boarding reservations.', link: '/services', linkText: 'See services', id: 'contact-dept-services-link' }
]

const faqs = [
  { q: 'Where is PawCare located?', a: 'We are at 123 Galle Road, Colombo 03, Sri Lanka, on the main Galle Road and easy to reach by car, tuk-tuk or bus.' },
  { q: 'Is there parking at the clinic?', a: 'Yes. Free customer parking is available in front of the clinic, with extra street parking nearby.' },
  { q: 'What are your opening hours?', a: 'The clinic and shop are open Monday to Saturday 8:00 am – 8:00 pm and Sunday 9:00 am – 2:00 pm. Emergency vet care is available 24 hours a day.' },
  { q: 'How quickly do you reply to messages?', a: 'We reply to emails and contact form messages within one working day. For anything urgent, please call us.' },
  { q: 'Can I contact you on WhatsApp?', a: 'Yes. Send a message to +94 11 234 5678 on WhatsApp for product questions and appointment requests.' }
]
</script>

<template>
  <div>
    <section class="page-hero" style="background-image: url('/images/retriever.jpg')">
      <h1>Contact Our Vet Clinic & Pet Shop in Colombo 3</h1>
      <p>Questions about products or your pet's health? We'd love to hear from you.</p>
    </section>

    <section class="section">
      <div class="container grid grid-2">
        <div class="card box">
          <div v-if="sent" class="notice">✅ Thanks {{ form.name }}, we'll reply to {{ form.email }} within one working day!</div>
          <form v-else id="contact-form" class="form" @submit.prevent="sent = true">
            <h2>Send us a message</h2>
            <label>Name <input id="contact-name" v-model="form.name" required></label>
            <label>Email <input id="contact-email" v-model="form.email" type="email" required></label>
            <label>Topic
              <select id="contact-topic" v-model="form.topic">
                <option>General question</option>
                <option>Vet clinic</option>
                <option>Pet shop order</option>
                <option>Grooming or boarding</option>
              </select>
            </label>
            <label>Message <textarea id="contact-message" v-model="form.message" rows="5" required /></label>
            <button id="contact-submit-btn" class="btn btn-primary" type="submit">Send Message</button>
          </form>
        </div>
        <div class="info">
          <div class="card item">
            <span>📍</span>
            <div>
              <h3>Address</h3>
              <p>{{ address }}</p>
              <a id="contact-directions-link" :href="`https://www.google.com/maps/search/?api=1&query=${mapQuery}`" target="_blank" rel="noopener">Get directions →</a>
            </div>
          </div>
          <div class="card item">
            <span>📞</span>
            <div>
              <h3>Phone & WhatsApp</h3>
              <a id="contact-phone-link" href="tel:+94112345678">+94 11 234 5678</a>
            </div>
          </div>
          <div class="card item">
            <span>✉️</span>
            <div>
              <h3>Email</h3>
              <a id="contact-email-link" href="mailto:hello@pawcare.lk">hello@pawcare.lk</a>
            </div>
          </div>
          <div class="card item">
            <span>🕒</span>
            <div>
              <h3>Opening hours</h3>
              <p>Mon–Sat 8:00 am – 8:00 pm · Sun 9:00 am – 2:00 pm</p>
              <p class="emergency">🚑 24/7 emergency vet care</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Find us</span>
          <h2>Visit our pet shop and vet clinic in Colombo 03</h2>
          <p>We're on Galle Road with free customer parking. Bring your pet along: everyone is welcome!</p>
        </div>
        <iframe
          class="map"
          title="Map showing PawCare Pet & Vet location"
          :src="`https://www.google.com/maps?q=${mapQuery}&output=embed`"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">Who to contact</span>
          <h2>How can we help?</h2>
        </div>
        <div class="grid grid-3">
          <div v-for="d in departments" :key="d.title" class="card dept">
            <span class="icon">{{ d.icon }}</span>
            <h3>{{ d.title }}</h3>
            <p>{{ d.text }}</p>
            <NuxtLink :id="d.id" :to="d.link">{{ d.linkText }} →</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <FaqSection id="contact" title="Visiting and contact questions" :items="faqs" />
  </div>
</template>

<style scoped>
.box { padding: 32px; }
.box:hover, .item:hover, .dept:hover { transform: none; }
.info { display: grid; gap: 16px; align-content: start; }
.item { display: flex; gap: 16px; align-items: center; padding: 20px; }
.item > span { font-size: 1.8rem; width: 56px; height: 56px; border-radius: 50%; background: #e3f5ef; display: grid; place-items: center; flex-shrink: 0; }
.item p { color: var(--muted); }
.item a, .dept a { color: var(--primary); font-weight: 700; }
.emergency { color: var(--accent) !important; font-weight: 700; }
.map { width: 100%; height: 400px; border: 0; border-radius: var(--radius); box-shadow: var(--shadow); }
.dept { padding: 26px; }
.icon { font-size: 2rem; display: block; margin-bottom: 10px; }
.dept h3 { margin-bottom: 6px; }
.dept p { color: var(--muted); margin-bottom: 12px; }
</style>
