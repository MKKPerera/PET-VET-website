<script setup lang="ts">
import { business, services } from '~/data/site'

const { siteName, siteUrl, gaId, gtmId } = useRuntimeConfig().public
const fullAddress = `${business.streetAddress}, ${business.locality}, Sri Lanka`

const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: siteName,
      inLanguage: 'en-LK',
      publisher: { '@id': `${siteUrl}/#business` }
    },
    {
      '@type': ['VeterinaryCare', 'PetStore'],
      '@id': `${siteUrl}/#business`,
      name: business.name,
      legalName: business.legalName,
      description: business.description,
      url: `${siteUrl}/`,
      logo: `${siteUrl}/favicon.svg`,
      image: [`${siteUrl}/images/hero.jpg`, `${siteUrl}/images/vet-checkup.jpg`, `${siteUrl}/images/about.jpg`],
      telephone: business.phone,
      email: business.email,
      priceRange: business.priceRange,
      currenciesAccepted: 'LKR',
      paymentAccepted: 'Cash, Credit Card, Debit Card, Bank Transfer',
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.streetAddress,
        addressLocality: business.locality,
        addressRegion: business.region,
        postalCode: business.postalCode,
        addressCountry: business.country
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
      areaServed: business.areaServed.map(name => ({ '@type': 'Place', name })),
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '20:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '09:00', closes: '14:00' }
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: business.phone,
        contactType: 'customer service',
        areaServed: 'LK',
        availableLanguage: ['English', 'Sinhala', 'Tamil']
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Veterinary services',
        itemListElement: services.map(s => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.text, url: `${siteUrl}/services#service-${s.slug}` }
        }))
      },
      ...(business.sameAs.length ? { sameAs: business.sameAs } : {})
    }
  ]
}

useHead({
  titleTemplate: (title?: string) => (title && title !== siteName ? `${title} | ${siteName}` : `${siteName} | Vet Clinic & Pet Shop in Colombo 3`),
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(siteSchema) },
    ...(gtmId
      ? [{ innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`, tagPriority: 'critical' as const }]
      : []),
    ...(gaId
      ? [
          { src: `https://www.googletagmanager.com/gtag/js?id=${gaId}`, async: true, tagPriority: 'high' as const },
          { innerHTML: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`, tagPriority: 'high' as const }
        ]
      : [])
  ],
  noscript: gtmId
    ? [{ innerHTML: `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`, tagPosition: 'bodyOpen' as const }]
    : []
})
</script>

<template>
  <div>
    <AppHeader />
    <main>
      <NuxtPage />
    </main>
    <AppFooter />
  </div>
</template>
