export interface Product {
  id: number
  name: string
  category: 'Food' | 'Toys' | 'Clothing' | 'Health'
  pet: string
  price: number
  image: string
  rating: number
}

export const products: Product[] = [
  { id: 1, name: 'Premium Dry Dog Food 5kg', category: 'Food', pet: 'Dog', price: 6500, image: '/images/dog-food.jpg', rating: 5 },
  { id: 2, name: 'Plush Squeaky Elephant Toy', category: 'Toys', pet: 'Dog', price: 1850, image: '/images/plush-toy.jpg', rating: 4 },
  { id: 3, name: 'Cozy Knit Pet Sweater', category: 'Clothing', pet: 'Dog', price: 2900, image: '/images/pet-sweater.jpg', rating: 5 },
  { id: 4, name: 'Sunny Yellow Dog Hoodie', category: 'Clothing', pet: 'Dog', price: 3400, image: '/images/dog-hoodie.jpg', rating: 4 },
  { id: 5, name: 'Grain-Free Kitten Formula 2kg', category: 'Food', pet: 'Cat', price: 4200, image: '/images/kitten.jpg', rating: 5 },
  { id: 6, name: 'Hamster Seed & Treat Mix', category: 'Food', pet: 'Small Pet', price: 950, image: '/images/hamster.jpg', rating: 4 },
  { id: 7, name: 'Tropical Bird Seed Blend', category: 'Food', pet: 'Bird', price: 1350, image: '/images/bird.jpg', rating: 5 },
  { id: 8, name: 'Flea & Tick Care Kit', category: 'Health', pet: 'Dog', price: 3800, image: '/images/retriever.jpg', rating: 4 },
  { id: 9, name: 'Rabbit Timothy Hay 1kg', category: 'Food', pet: 'Small Pet', price: 1200, image: '/images/rabbit.jpg', rating: 5 },
  { id: 10, name: 'Paw Balm Moisturiser', category: 'Health', pet: 'Cat', price: 1600, image: '/images/paw.jpg', rating: 4 },
  { id: 11, name: 'Feather Wand Cat Teaser', category: 'Toys', pet: 'Cat', price: 1100, image: '/images/cat-green.jpg', rating: 5 },
  { id: 12, name: 'Dental Chew Sticks (30 pack)', category: 'Health', pet: 'Dog', price: 2250, image: '/images/schnauzer.jpg', rating: 4 }
]

export const services = [
  {
    title: 'Veterinary Checkups',
    slug: 'checkup',
    image: '/images/vet-checkup.jpg',
    price: 'From Rs. 2,500',
    text: 'Full wellness exams, diagnostics and treatment by our licensed veterinarians.',
    details: 'Regular checkups catch problems early, when they are easier and cheaper to treat. We recommend a wellness exam once a year for adult pets and twice a year for seniors. Our vets check weight, heart, lungs, eyes, ears, skin, teeth and joints, and can run blood, urine and stool tests in our in-house lab.',
    points: ['Physical examination', 'Blood & lab tests', 'Dental assessment']
  },
  {
    title: 'Vaccinations',
    slug: 'vaccination',
    image: '/images/vaccination.jpg',
    price: 'From Rs. 1,800',
    text: 'Core and lifestyle vaccines to keep puppies, kittens and adults protected.',
    details: 'Puppies and kittens usually start vaccinations at 6–8 weeks, with boosters every 3–4 weeks until 16 weeks, then yearly boosters. We follow international guidelines for rabies, distemper, parvovirus, leptospirosis and feline vaccines, and give you a vaccination card to keep your pet\'s records up to date.',
    points: ['Puppy & kitten schedules', 'Rabies & DHPP', 'Vaccination records']
  },
  {
    title: 'Grooming & Spa',
    slug: 'grooming',
    image: '/images/grooming.jpg',
    price: 'From Rs. 3,000',
    text: 'Bath, brush, haircut and nail trims in a calm, stress-free environment.',
    details: 'Sri Lanka\'s heat and humidity make regular grooming important for skin and coat health. Our groomers bathe, dry, brush and trim using gentle, pet-safe products, clean ears, trim nails and check for ticks, fleas and skin problems, which are passed to our vets if needed.',
    points: ['Breed-specific cuts', 'Nail & ear care', 'Flea treatment bath']
  },
  {
    title: 'Pet Boarding',
    slug: 'boarding',
    image: '/images/boarding.jpg',
    price: 'Rs. 3,500 / night',
    text: 'Safe, supervised stays with daily play time while you are away.',
    details: 'Travelling for work or a holiday? Your pet stays in a clean, air-conditioned room with daily walks, play time and their usual food. Because we are also a vet clinic, a veterinarian is always nearby, and pets on medication receive it on schedule. Vaccinations must be up to date before boarding.',
    points: ['Air-conditioned rooms', 'Daily walks & play', 'Photo updates']
  }
]

export const categories = [
  { name: 'Dogs', image: '/images/dog.jpg' },
  { name: 'Cats', image: '/images/cat.jpg' },
  { name: 'Birds', image: '/images/bird.jpg' },
  { name: 'Small Pets', image: '/images/hamster.jpg' },
  { name: 'Rabbits', image: '/images/rabbit.jpg' }
]

export const gallery = [
  '/images/puppy.jpg',
  '/images/pug.jpg',
  '/images/kitten.jpg',
  '/images/schnauzer.jpg',
  '/images/retriever.jpg',
  '/images/cat-green.jpg',
  '/images/cavalier.jpg',
  '/images/paw.jpg'
]

export const testimonials = [
  { name: 'Nadeesha R.', pet: 'Owner of Bruno (Beagle)', text: 'The vets are so gentle and patient. Bruno actually enjoys his checkups now!' },
  { name: 'Ashan P.', pet: 'Owner of Luna (Persian cat)', text: 'Great selection of food and toys, and the grooming service is excellent.' },
  { name: 'Dilini S.', pet: 'Owner of Max (Golden Retriever)', text: 'Boarded Max for a week – got daily photos and he came home happy.' }
]

export const vets = ['Dr. Kasun Fernando – General Practice', 'Dr. Ishara Perera – Surgery', 'Dr. Malith Silva – Exotic Pets']

export const business = {
  name: 'PawCare Pet & Vet',
  legalName: 'PawCare Pet & Vet Clinic',
  description: 'Vet clinic and pet shop in Colombo 3, Sri Lanka, offering veterinary checkups, vaccinations, grooming, pet boarding, 24/7 emergency care and vet-approved pet food and supplies.',
  phone: '+94112345678',
  email: 'hello@pawcare.lk',
  streetAddress: '123 Galle Road',
  locality: 'Colombo 3',
  region: 'Western Province',
  postalCode: '00300',
  country: 'LK',
  priceRange: 'Rs. 950 – Rs. 6,500',
  areaServed: ['Colombo 3', 'Kollupitiya', 'Colombo', 'Western Province'],
  sameAs: [] as string[]
}

export const formatPrice =(n: number) => `Rs. ${n.toLocaleString('en-LK')}`
