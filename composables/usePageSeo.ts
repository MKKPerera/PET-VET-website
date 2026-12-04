interface PageSeo {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
  breadcrumb?: string
}

export const usePageSeo = ({ title, description, path, image = '/images/hero.jpg', noindex = false, breadcrumb }: PageSeo) => {
  const { siteUrl, siteName } = useRuntimeConfig().public
  const url = `${siteUrl}${path}`
  const imageUrl = `${siteUrl}${image}`

  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
    ...(breadcrumb ? [{ '@type': 'ListItem', position: 2, name: breadcrumb, item: url }] : [])
  ]

  useHead({
    title,
    link: [{ rel: 'canonical', href: url }],
    script: noindex
      ? []
      : [{
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: `${title} | ${siteName}`,
                description,
                inLanguage: 'en-LK',
                primaryImageOfPage: imageUrl,
                isPartOf: { '@id': `${siteUrl}/#website` },
                about: { '@id': `${siteUrl}/#business` },
                breadcrumb: { '@id': `${url}#breadcrumb` }
              },
              { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs }
            ]
          })
        }]
  })

  useSeoMeta({
    description,
    robots: noindex ? 'noindex, follow' : 'index, follow',
    ogType: 'website',
    ogSiteName: siteName,
    ogLocale: 'en_LK',
    ogTitle: title,
    ogDescription: description,
    ogUrl: url,
    ogImage: imageUrl,
    ogImageAlt: title,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: imageUrl
  })
}
