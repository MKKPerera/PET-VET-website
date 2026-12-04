<script setup lang="ts">
import { services, vets } from '~/data/site'

usePageSeo({
  title: 'Book a Vet Clinic Appointment in Colombo 3',
  description: 'Book a vet checkup, vaccination, grooming or boarding appointment online at PawCare vet clinic, Colombo 3. Same-day appointments and 24/7 emergency care available.',
  breadcrumb: 'Book Appointment',
  path: '/appointment',
  image: '/images/vaccination.jpg'
})

const route = useRoute()
const today = new Date().toISOString().slice(0, 10)

const form = reactive({
  owner: '',
  phone: '',
  email: '',
  petName: '',
  petType: 'Dog',
  service: (route.query.service as string) || services[0].title,
  vet: vets[0],
  date: '',
  time: '09:00',
  notes: ''
})
const submitted = ref(false)

const submit = () => {
  submitted.value = true
}

const steps = [
  { n: 1, title: 'Fill in the form', text: 'Tell us about you, your pet and the service you need, and choose a date and time that suits you.' },
  { n: 2, title: 'We confirm by phone', text: 'Our team calls you within 2 working hours to confirm the time, or to suggest the nearest available slot.' },
  { n: 3, title: 'Visit the clinic', text: 'Arrive 10 minutes early at 123 Galle Road, Colombo 03. Your vet will be ready for you.' }
]

const bring = [
  'Previous vaccination card and medical records',
  'A list of any medicines your pet is taking',
  'Dogs on a leash, cats and small pets in a secure carrier',
  'A fresh stool sample if your pet has stomach problems',
  'Notes on symptoms: when they started and how often'
]

const hours = [
  { day: 'Monday – Friday', time: '8:00 am – 8:00 pm' },
  { day: 'Saturday', time: '8:00 am – 8:00 pm' },
  { day: 'Sunday', time: '9:00 am – 2:00 pm' },
  { day: 'Emergencies', time: '24 hours, every day' }
]

const faqs = [
  { q: 'Can I get a same-day vet appointment?', a: 'Often, yes. Book online or call us in the morning and we will fit you in as soon as possible. Emergencies are seen immediately without an appointment.' },
  { q: 'How do I cancel or change my appointment?', a: 'Call us on +94 11 234 5678 at least 2 hours before your visit and we will move it to a new time, free of charge.' },
  { q: 'Is the online booking confirmed straight away?', a: 'Your request is sent to our team, who call you to confirm the exact time. This usually happens within 2 working hours.' },
  { q: 'How long does a checkup take?', a: 'A routine checkup takes about 20–30 minutes. Vaccinations are quicker, and grooming takes 1–3 hours depending on the breed and coat.' },
  { q: 'What payment methods do you accept?', a: 'We accept cash, debit and credit cards, and bank transfers.' }
]
</script>

<template>
  <div>
    <section class="page-hero" style="background-image: url('/images/vaccination.jpg')">
      <h1>Book a Vet Clinic Appointment in Colombo 3</h1>
      <p>Choose a service, pick a time and we'll take care of the rest.</p>
    </section>

    <section class="section">
      <div class="container layout">
        <div class="card box">
          <div v-if="submitted" class="notice">
            🎉 Thanks {{ form.owner }}! {{ form.petName }}'s {{ form.service.toLowerCase() }} is requested for {{ form.date }} at {{ form.time }}. We'll call {{ form.phone }} to confirm.
          </div>
          <form v-else id="appointment-form" class="form" @submit.prevent="submit">
            <h2>Appointment details</h2>
            <div class="form-row">
              <label>Your name <input id="appointment-owner" v-model="form.owner" required></label>
              <label>Phone <input id="appointment-phone" v-model="form.phone" type="tel" required></label>
            </div>
            <label>Email <input id="appointment-email" v-model="form.email" type="email"></label>
            <div class="form-row">
              <label>Pet's name <input id="appointment-pet-name" v-model="form.petName" required></label>
              <label>Pet type
                <select id="appointment-pet-type" v-model="form.petType">
                  <option>Dog</option><option>Cat</option><option>Bird</option><option>Rabbit</option><option>Small Pet</option>
                </select>
              </label>
            </div>
            <div class="form-row">
              <label>Service
                <select id="appointment-service" v-model="form.service">
                  <option v-for="s in services" :key="s.title">{{ s.title }}</option>
                </select>
              </label>
              <label>Preferred vet
                <select id="appointment-vet" v-model="form.vet">
                  <option v-for="v in vets" :key="v">{{ v }}</option>
                </select>
              </label>
            </div>
            <div class="form-row">
              <label>Date <input id="appointment-date" v-model="form.date" type="date" :min="today" required></label>
              <label>Time <input id="appointment-time" v-model="form.time" type="time" min="08:00" max="20:00" required></label>
            </div>
            <label>Notes / symptoms <textarea id="appointment-notes" v-model="form.notes" rows="4" /></label>
            <button id="appointment-submit-btn" class="btn btn-accent" type="submit">Request Appointment</button>
          </form>
        </div>

        <aside class="side">
          <img src="/images/cavalier.jpg" alt="Puppy waiting for a vet checkup" width="700" height="525" loading="lazy">
          <div class="card info">
            <h3>🚑 Emergency?</h3>
            <p>Don't wait for a booking. Call our 24/7 hotline right away:</p>
            <a id="appointment-emergency-call-btn" href="tel:+94112345678" class="btn btn-primary">+94 11 234 5678</a>
          </div>
          <div class="card info">
            <h3>🕒 Clinic hours</h3>
            <table>
              <tr v-for="h in hours" :key="h.day"><td>{{ h.day }}</td><td>{{ h.time }}</td></tr>
            </table>
          </div>
        </aside>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">How it works</span>
          <h2>Booking a vet visit in 3 easy steps</h2>
        </div>
        <div class="grid grid-3">
          <div v-for="s in steps" :key="s.n" class="card step">
            <span class="num">{{ s.n }}</span>
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container bring">
        <img src="/images/puppy.jpg" alt="Golden retriever puppy ready for its first vet visit" width="700" height="525" loading="lazy">
        <div>
          <span class="eyebrow">Be prepared</span>
          <h2>What to bring to your appointment</h2>
          <ul>
            <li v-for="b in bring" :key="b">✅ {{ b }}</li>
          </ul>
          <p>
            Not sure which service you need? Read about our
            <NuxtLink id="appointment-services-link" to="/services">vet services</NuxtLink> or
            <NuxtLink id="appointment-contact-link" to="/contact">contact us</NuxtLink> for advice.
          </p>
        </div>
      </div>
    </section>

    <FaqSection id="appointment" title="Appointment questions" :items="faqs" />
  </div>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: 2fr 1fr; gap: 32px; align-items: start; }
.box { padding: 32px; }
.box:hover, .info:hover, .step:hover { transform: none; }
.box h2 { margin-bottom: 4px; }
.side { display: grid; gap: 20px; }
.side img { border-radius: var(--radius); aspect-ratio: 4 / 3; object-fit: cover; width: 100%; }
.info { padding: 24px; display: grid; gap: 10px; }
.info p { color: var(--muted); }
table { width: 100%; border-collapse: collapse; font-size: .95rem; }
td { padding: 6px 0; border-bottom: 1px solid var(--line); }
td:last-child { text-align: right; font-weight: 700; }
.step { padding: 28px; }
.num { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: var(--primary); color: #fff; font: 700 1.2rem 'Fredoka', sans-serif; margin-bottom: 14px; }
.step h3 { margin-bottom: 6px; }
.step p { color: var(--muted); }
.bring { display: grid; grid-template-columns: 1fr 1.2fr; gap: 48px; align-items: center; }
.bring img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 24px; box-shadow: var(--shadow); }
.bring .eyebrow { color: var(--accent); font-weight: 700; text-transform: uppercase; letter-spacing: .12em; font-size: .8rem; }
.bring h2 { font-size: clamp(1.6rem, 3.5vw, 2.2rem); margin: 8px 0 14px; }
.bring ul { list-style: none; display: grid; gap: 8px; margin-bottom: 18px; font-weight: 600; }
.bring p { color: var(--muted); }
.bring a { color: var(--primary); font-weight: 700; text-decoration: underline; }
@media (max-width: 860px) { .layout, .bring { grid-template-columns: 1fr; } }
</style>
