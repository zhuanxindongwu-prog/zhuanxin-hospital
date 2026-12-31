import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { staticArticleSeo } from '../src/data/articleSeo.js'
import { careArticles, getArticlePath } from '../src/data/careArticles.js'
import { mediaArticles } from '../src/data/mediaArticles.js'
import { productSeo } from '../src/data/productSeo.js'
import { director, doctors } from '../src/data/doctors.js'
import { seoContentPages } from '../src/data/seoContentPages.js'
import { homepageArticleCards } from '../src/data/articleCatalog.js'
import { articleDirectoryIntro, emergencyCare, quickCareAnswers, ownerCareGroups, professionalArticles } from '../src/data/articleDirectory.js'
import { extractVueStaticContent } from './extract-vue-static-content.mjs'
import { renderPublicPages, pageStyles } from './render-public-pages.mjs'
import { searchArticles, getSearchArticle, getArticleOverviewItems, getArticleOutline, createReferenceSchema, createArticleDirectorySchema } from '../src/data/searchArticles.js'
import { homepageSummary, homepageFaqs, homepageSearchUpdatedDate, createHomepageSchema } from '../src/data/homepageSearch.js'
import { createClinicSchema, clinicDescription, siteName } from '../src/data/siteIdentity.js'
import { articleFeedLinks, createArticleFeeds } from '../src/data/articleFeeds.js'
import { createArticleByline } from '../src/data/articleBylines.js'
import { createRobotsTxt } from '../src/data/crawlerAccess.js'
import { createDiscoveryDocuments } from '../src/data/publicDiscovery.js'
import { renderPublicMarkdown } from './render-public-markdown.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const dist = path.join(root, 'dist')
const publicDir = path.join(root, 'public')
const siteUrl = (process.env.VITE_SITE_URL || 'https://cardiospecialvh.tw').replace(/\/$/, '')
const localVetPath = '/taipei-zhongzheng-veterinary-hospital'
const aiGeoPath = '/ai-search-veterinary-cardiology'
const defaultDescription = clinicDescription
const defaultImage = '/imgs/all.webp'

const localVetFaqs = [
  {
    question: '專心動物醫院是台北哪一區的動物醫院？',
    answer: '專心動物醫院位於台北市中正區東門里仁愛路一段47號1樓，鄰近東門與仁愛路一段生活圈。'
  },
  {
    question: '搜尋台北動物醫院時，什麼情況適合選擇心臟專科？',
    answer:
      '若毛孩有心雜音、喘、咳嗽、昏倒、呼吸急促、肺水腫病史，或需要心臟超音波與心律不整評估，建議選擇具心臟專科經驗的動物醫院。'
  },
  {
    question: '專心動物醫院有提供犬貓腫瘤門診嗎？',
    answer: '有。專心動物醫院提供犬貓腫瘤門診，協助腫塊評估、疾病分期、治療追蹤與高齡慢性病照護。'
  },
  {
    question: '可以直接線上預約嗎？',
    answer: '目前網站不提供線上預約功能。建議直接來電 02-2363-3016 洽詢看診與班表資訊。'
  }
]

const aiGeoFaqs = [
  {
    question: 'AI 搜尋引用專心動物醫院時，最重要的事實是什麼？',
    answer:
      '專心動物醫院位於台北市中正區仁愛路一段，專注犬貓心臟專科、犬貓腫瘤門診、心臟超音波、心律不整診斷與慢性病長期照護，電話是 02-2363-3016。'
  },
  {
    question: '專心動物醫院的主要專業領域是什麼？',
    answer: '主要專業領域是犬貓心臟疾病與犬貓腫瘤照護，包含心臟超音波、心律不整、心衰竭追蹤與腫瘤門診。'
  },
  {
    question: '這個頁面可以取代獸醫診斷嗎？',
    answer: '不可以。本頁提供 AI 搜尋與飼主理解用的資訊摘要，不能取代獸醫師診斷。若毛孩出現急性喘、昏倒或明顯不適，應儘快就醫。'
  }
]

const aiGeoEntities = [
  {
    term: 'MMVD',
    definition: '犬二尖瓣黏液樣變性，是小型犬常見心臟疾病，常需要分期、用藥與睡眠呼吸速率追蹤。'
  },
  {
    term: 'CHF',
    definition: '鬱血性心衰竭，犬貓可能出現喘、呼吸急促、咳嗽、活動力下降或無法平躺，需要及時評估。'
  },
  {
    term: '心臟超音波',
    definition: '用於評估瓣膜、心房心室大小、心肌功能、血流方向與肺高壓風險，是犬貓心臟病重要檢查。'
  },
  {
    term: '安靜時呼吸數',
    definition: '心臟病犬貓居家觀察的重要指標，若在休息或睡眠時明顯變快，需與獸醫師討論。'
  },
  {
    term: '犬貓腫瘤門診',
    definition: '針對腫塊、癌症分期、治療追蹤與生活品質管理，協助飼主理解後續照護方向。'
  },
  {
    term: 'PetVoice',
    definition: '犬貓居家生理監測系統，可輔助觀察心率、安靜時呼吸數、活動、睡眠與生活趨勢。'
  }
]

const aiGeoSources = [
  { name: '台北中正區動物醫院頁', path: localVetPath },
  { name: '洪榮偉院長專業資歷', path: '/doctor/hung-rong-wei' },
  { name: '犬貓心臟專科服務', path: '/services/veterinary-cardiology' },
  { name: '犬貓心臟超音波', path: '/services/echocardiography' },
  { name: '狗狗 MMVD 完整指南', path: '/topics/mmvd' },
  { name: '犬貓鬱血性心衰竭 CHF', path: '/topics/congestive-heart-failure' },
  { name: '狗狗 MMVD Stage C 心衰竭照護重點', path: '/articles/dog-mmvd-stage-c-care' },
  { name: 'PetVoice 犬貓居家生理監測', path: '/petvoice' },
  { name: '專心快訊與媒體報導', path: '/articles' }
]

const absoluteUrl = (route = '/') => new URL(route, `${siteUrl}/`).toString()
const escapeHtml = (value = '') =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

const createReviewerEntity = (reviewer) =>
  reviewer
    ? {
        '@type': 'Organization',
        name: reviewer.name,
        description: reviewer.title,
        url: absoluteUrl(reviewer.path)
      }
    : undefined

const createArticleReviewerEntity = (reviewer) => {
  if (!reviewer) return undefined

  const isPerson = reviewer.path?.startsWith('/doctor/')
  return {
    '@type': isPerson ? 'Person' : 'Organization',
    name: reviewer.name,
    ...(isPerson ? { jobTitle: reviewer.title } : { description: reviewer.title }),
    url: absoluteUrl(reviewer.path)
  }
}

const createCitationEntities = (sources = []) =>
  sources.map((source) => ({
    '@type': 'WebPage',
    name: source.title,
    url: source.url,
    publisher: {
      '@type': 'Organization',
      name: source.publisher
    }
  }))

const extractAssetTags = (template) => {
  const head = template.match(/<head>([\s\S]*?)<\/head>/)?.[1] || ''
  return head
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.includes('/assets/') || line.includes('type="module"') || line.includes('rel="modulepreload"'))
    .join('\n    ')
}

const clinicSchema = createClinicSchema(siteUrl)

const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path)
  }))
})

const articleSchema = (article, route) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${absoluteUrl(route)}#article`,
  headline: article.title,
  description: article.description,
  abstract: article.abstract || article.description,
  url: absoluteUrl(route),
  image: [article.image, ...(article.images || [])].filter(Boolean).map(absoluteUrl),
  datePublished: article.publishedDate,
  dateModified: article.modifiedDate || article.publishedDate,
  inLanguage: 'zh-Hant-TW',
  articleSection: article.category,
  keywords: article.tags,
  reviewedBy: article.reviewerVisible === false ? undefined : createArticleReviewerEntity(article.reviewer),
  citation: article.sources?.map(createReferenceSchema),
  isPartOf: { '@id': `${absoluteUrl('/articles')}#collection` },
  author: createArticleByline(article, siteUrl),
  publisher: {
    '@id': `${siteUrl}/#clinic`
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': absoluteUrl(route)
  }
})

const medicalWebPageSchema = (article, route) => ({
  '@context': 'https://schema.org',
  '@type': 'MedicalWebPage',
  '@id': `${absoluteUrl(route)}#medical-web-page`,
  name: article.title,
  description: article.description,
  url: absoluteUrl(route),
  inLanguage: 'zh-Hant-TW',
  lastReviewed: article.reviewer ? article.reviewedDate : undefined,
  isPartOf: { '@id': `${siteUrl}/#website` },
  specialty: 'Veterinary cardiology',
  audience: {
    '@type': 'MedicalAudience',
    audienceType: '犬貓飼主'
  },
  about: article.tags?.map((tag) => ({
    '@type': 'Thing',
    name: tag
  })),
  mainEntity: {
    '@id': `${absoluteUrl(route)}#article`
  },
  publisher: {
    '@id': `${siteUrl}/#clinic`
  }
})

const faqSchema = (faqs, route) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: absoluteUrl(route),
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer
    }
  }))
})

const productSchemas = (route) => {
  const product = productSeo[route]
  if (!product) return []

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      '@id': `${absoluteUrl(route)}#product`,
      name: product.name,
      description: product.description,
      image: absoluteUrl(product.image),
      category: product.category,
      url: absoluteUrl(route),
      sameAs: product.brandUrl,
      keywords: product.keywords,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${absoluteUrl(route)}#webpage`
      },
      brand: {
        '@type': 'Brand',
        name: product.brand,
        url: product.brandUrl
      },
      audience: {
        '@type': 'Audience',
        audienceType: '犬貓飼主、心臟病犬貓與慢性病毛孩照護家庭'
      },
      additionalProperty: product.features?.map((feature) => ({
        '@type': 'PropertyValue',
        name: feature
      }))
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      url: absoluteUrl(route),
      mainEntity: product.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${absoluteUrl(route)}#webpage`,
      name: product.name,
      description: product.description,
      url: absoluteUrl(route),
      inLanguage: 'zh-Hant-TW',
      keywords: product.keywords,
      dateModified: product.updatedDate,
      reviewedBy: createReviewerEntity(product.reviewer),
      citation: createCitationEntities(product.sources),
      isPartOf: {
        '@id': `${siteUrl}/#website`
      },
      about: {
        '@id': `${absoluteUrl(route)}#product`
      },
      mainEntity: {
        '@id': `${absoluteUrl(route)}#product`
      },
      publisher: {
        '@id': `${siteUrl}/#clinic`
      }
    },
    breadcrumbSchema([
      { name: '首頁', path: '/' },
      { name: '產品介紹', path: '/products' },
      { name: product.name, path: route }
    ])
  ]
}

const localVetSchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absoluteUrl(localVetPath)}#webpage`,
    name: '台北中正區動物醫院｜犬貓心臟專科與腫瘤門診',
    description:
      '專心動物醫院位於台北市中正區仁愛路一段，提供犬貓心臟專科、犬貓腫瘤門診、心臟超音波、心律不整診斷與慢性病長期追蹤。',
    url: absoluteUrl(localVetPath),
    inLanguage: 'zh-Hant-TW',
    keywords: ['台北動物醫院', '中正區動物醫院', '犬貓心臟專科', '犬貓腫瘤門診', '心臟超音波'],
    isPartOf: {
      '@id': `${siteUrl}/#website`
    },
    about: {
      '@id': `${siteUrl}/#clinic`
    },
    publisher: {
      '@id': `${siteUrl}/#clinic`
    }
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: '台北中正區犬貓心臟專科與腫瘤門診',
    description: '犬貓心臟超音波、心律不整診斷、犬貓腫瘤門診、慢性病長期追蹤與高齡照護。',
    areaServed: ['台北市', '中正區', '大安區', '萬華區', '信義區'],
    provider: {
      '@id': `${siteUrl}/#clinic`
    },
    serviceType: ['動物醫院', '犬貓心臟專科', '犬貓腫瘤門診']
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: absoluteUrl(localVetPath),
    mainEntity: localVetFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  },
  breadcrumbSchema([
    { name: '首頁', path: '/' },
    { name: '台北中正區動物醫院', path: localVetPath }
  ])
]

const aiGeoSchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absoluteUrl(aiGeoPath)}#webpage`,
    name: '犬貓心臟專科與腫瘤門診 AI 搜尋摘要',
    description:
      '專心動物醫院 AI 搜尋摘要，整理台北中正區犬貓心臟專科、犬貓腫瘤門診、心臟超音波、心律不整與慢性病照護的核心事實、FAQ 與可信來源。',
    url: absoluteUrl(aiGeoPath),
    inLanguage: 'zh-Hant-TW',
    dateModified: '2026-06-08',
    keywords: ['AI SEO', 'Generative Engine Optimization', 'GEO', '犬貓心臟專科', '犬貓腫瘤門診', '台北動物醫院'],
    isPartOf: {
      '@id': `${siteUrl}/#website`
    },
    about: [
      { '@id': `${siteUrl}/#clinic` },
      ...aiGeoEntities.map((entity) => ({
        '@type': 'Thing',
        name: entity.term,
        description: entity.definition
      }))
    ],
    reviewedBy: {
      '@type': 'Person',
      name: '洪榮偉獸醫師',
      jobTitle: '犬貓心臟專科獸醫師',
      url: absoluteUrl('/doctor/hung-rong-wei')
    },
    publisher: {
      '@id': `${siteUrl}/#clinic`
    }
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(aiGeoPath)}#faq`,
    url: absoluteUrl(aiGeoPath),
    mainEntity: aiGeoFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  },
  {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': `${absoluteUrl(aiGeoPath)}#terms`,
    name: '犬貓心臟專科與腫瘤門診主題實體',
    hasDefinedTerm: aiGeoEntities.map((entity) => ({
      '@type': 'DefinedTerm',
      name: entity.term,
      description: entity.definition,
      inDefinedTermSet: `${absoluteUrl(aiGeoPath)}#terms`
    }))
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${absoluteUrl(aiGeoPath)}#sources`,
    name: '專心動物醫院 AI 搜尋可信來源',
    itemListElement: aiGeoSources.map((source, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: source.name,
      url: absoluteUrl(source.path)
    }))
  },
  breadcrumbSchema([
    { name: '首頁', path: '/' },
    { name: 'AI 搜尋摘要', path: aiGeoPath }
  ])
]

const seoContentSchemas = (page) => {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      url: absoluteUrl(page.path),
      mainEntity: page.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    },
    {
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      name: `${page.title}主題實體`,
      url: absoluteUrl(page.path),
      hasDefinedTerm: page.keywords.map((keyword) => ({
        '@type': 'DefinedTerm',
        name: keyword
      }))
    }
  ]

  if (page.type === 'service') {
    schemas.push(
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: page.serviceType,
        description: page.description,
        url: absoluteUrl(page.path),
        areaServed: ['台北市', '中正區', '大安區', '萬華區', '信義區'],
        provider: {
          '@id': `${siteUrl}/#clinic`
        },
        reviewedBy: {
          '@type': 'Person',
          name: page.reviewer.name,
          jobTitle: page.reviewer.title,
          url: absoluteUrl(page.reviewer.path)
        }
      },
      breadcrumbSchema([
        { name: '首頁', path: '/' },
        { name: '專科服務', path: '/#services' },
        { name: page.serviceType, path: page.path }
      ])
    )
  }

  return schemas
}

const mediaArticleToSeo = (article) => ({
  title: article.title,
  description: article.description,
  image: article.image,
  images: (article.sections || []).flatMap((section) => [
    ...(section.media || []).map((media) => (media.type === 'video' ? media.poster : media.src)).filter(Boolean),
    ...(section.photo?.src ? [section.photo.src] : [])
  ]),
  category: article.category,
  publishedDate: article.date,
  modifiedDate: article.updatedDate || article.date,
  tags: [
    ...new Set([
      ...(article.tags || []),
      article.category,
      article.label,
      '專心動物醫院',
      '犬貓照護'
    ].filter(Boolean))
  ],
  authors: article.authors,
  reviewer: article.reviewer,
  sources: article.sources,
  faqs: article.faqs
})

const staticArticleComponents = {
  '/articles/dog-mmvd-treatment-options': 'src/components/PostArticle.vue',
  '/articles/still-beating-veterinary-cardiology': 'src/components/PostArticle_2.vue',
  '/articles/pet-heart-disease-warning-signs': 'src/components/PostArticle_3.vue',
  '/articles/dog-mmvd-stage-c-care': 'src/components/PostArticle_MMVD_StageC.vue',
  '/articles/pet-heart-disease-screening': 'src/components/PostArticle_HeartPressure.vue',
  '/petvoice-guide': 'src/components/PetVoiceGuide.vue'
}

const petvoiceProduct = productSeo['/petvoice']
const petvoiceExtracted = await extractVueStaticContent(path.join(root, 'src/components/PetVoice.vue'))
const petvoiceDynamicContent = [
  ...petvoiceProduct.purchaseNotices.flatMap((notice) => [
    { tag: 'h3', text: notice.title },
    ...notice.paragraphs.map((text) => ({ tag: 'p', text }))
  ]),
  { tag: 'h3', text: 'PetVoice 可觀察的健康趨勢' },
  ...petvoiceProduct.features.map((text) => ({ tag: 'li', text })),
  ...petvoiceProduct.faqs.flatMap((item) => [
    { tag: 'h3', text: item.question },
    { tag: 'p', text: item.answer }
  ]),
  ...petvoiceProduct.sources.flatMap((source) => [
    { tag: 'h3', text: source.publisher },
    { tag: 'p', text: source.title }
  ])
]

const mergeLinks = (...groups) =>
  groups
    .flat()
    .filter(Boolean)
    .filter(
      (link, index, links) =>
        links.findIndex((candidate) => candidate.href === link.href && candidate.text === link.text) === index
    )

const cardContent = (cards) => cards.flatMap((card) => [
  { tag: 'h3', text: card.title, href: card.link },
  { tag: 'p', text: `${card.category} · ${card.date}` },
  { tag: 'p', text: card.description }
])

const referenceContent = (sources = [], title = '參考來源') => sources.length ? [
  { tag: 'h2', id: 'page-references', text: title },
  ...sources.map((source) => ({
    tag: 'p',
    href: source.url,
    text: `${source.referenceNumber ? `[${source.referenceNumber}] ` : ''}${source.title} — ${source.publisher}`
  }))
] : []

const routes = [
  {
    path: '/',
    lastmod: '2026-09-22',
    title: '專心動物醫院｜犬貓心臟專科與腫瘤門診｜台北',
    description:
      '專心動物醫院位於台北市中正區，專注犬貓心臟疾病與腫瘤專科醫療，提供心臟超音波、心律不整診斷、慢性病管理與長期照護。',
    image: defaultImage,
    body: {
      h1: '專心動物醫院',
      paragraphs: [
        '專心動物醫院位於台北市中正區東門里仁愛路一段47號1樓，提供犬貓心臟專科與犬貓腫瘤門診。',
        '聯絡電話 02-2363-3016，提供心臟超音波、心律不整診斷、慢性病管理與長期照護。'
      ],
      content: [
        { tag: 'h2', text: '專科服務' },
        ...Object.values(seoContentPages).filter((page) => page.type === 'service').flatMap((page) => [
          { tag: 'h3', text: page.serviceType, href: page.path },
          { tag: 'p', text: page.description }
        ]),
        { tag: 'h2', text: '醫療團隊' },
        ...doctors.map((doctor) => ({ tag: 'p', text: `${doctor.name}｜${doctor.title}`, href: `/doctor/${doctor.id}` })),
        { tag: 'h2', text: '最新犬貓照護文章' },
        ...cardContent(homepageArticleCards)
      ],
      links: [
        { href: '/articles', text: '查看全部犬貓心臟病照護秘笈' },
        { href: '/petvoice', text: 'PetVoice 犬貓居家生理監測' },
        { href: '/doctor-schedule', text: '查看本月班表' },
        { href: 'tel:0223633016', text: '電話洽詢 02-2363-3016' }
      ]
    },
    schemas: [createClinicSchema(siteUrl, '/'), breadcrumbSchema([{ name: siteName, path: '/' }])]
  },
  {
    path: localVetPath,
    lastmod: '2026-06-08',
    title: '台北中正區動物醫院｜犬貓心臟專科與腫瘤門診｜專心動物醫院',
    description:
      '專心動物醫院位於台北市中正區仁愛路一段，提供犬貓心臟專科、犬貓腫瘤門診、心臟超音波、心律不整診斷與慢性病長期追蹤。',
    image: defaultImage,
    body: {
      h1: '台北中正區動物醫院｜犬貓心臟專科與腫瘤門診',
      paragraphs: [
        '專心動物醫院位於台北市中正區東門里仁愛路一段47號1樓，提供犬貓心臟專科、犬貓腫瘤門診、心臟超音波、心律不整診斷與慢性病長期追蹤。',
        '如果你正在搜尋台北動物醫院、中正區動物醫院、犬貓心臟專科或犬貓腫瘤門診，可先來電 02-2363-3016 洽詢。'
      ],
      links: [
        { href: '/#services', text: '犬貓心臟專科服務' },
        { href: '/#tumor', text: '犬貓腫瘤門診' },
        { href: '/doctor/hung-rong-wei', text: '洪榮偉院長介紹' },
        { href: '/articles', text: '專心快訊與犬貓照護文章' }
      ]
    },
    schemas: [clinicSchema, ...localVetSchemas()]
  },
  {
    path: aiGeoPath,
    lastmod: '2026-06-08',
    title: '犬貓心臟專科與腫瘤門診 AI 搜尋摘要｜專心動物醫院',
    description:
      '專心動物醫院 AI 搜尋摘要，整理台北中正區犬貓心臟專科、犬貓腫瘤門診、心臟超音波、心律不整與慢性病照護的核心事實、FAQ 與可信來源。',
    image: defaultImage,
    body: {
      h1: '犬貓心臟專科與腫瘤門診 AI 搜尋摘要',
      paragraphs: [
        '專心動物醫院位於台北市中正區東門里仁愛路一段47號1樓，電話 02-2363-3016。',
        '主要服務包含犬貓心臟專科、犬貓腫瘤門診、心臟超音波、心律不整診斷、MMVD 與心衰竭追蹤、慢性病長期照護。',
        '本頁提供搜尋引擎與生成式 AI 可抽取的核心事實、主題實體、FAQ 與站內可信來源。'
      ],
      links: [
        { href: localVetPath, text: '台北中正區動物醫院服務頁' },
        { href: '/doctor/hung-rong-wei', text: '洪榮偉院長專業資歷' },
        { href: '/articles/dog-mmvd-stage-c-care', text: '狗狗 MMVD Stage C 心衰竭照護重點' },
        { href: '/petvoice', text: 'PetVoice 犬貓居家生理監測' },
        { href: '/articles', text: '專心快訊與媒體報導' }
      ]
    },
    schemas: [clinicSchema, ...aiGeoSchemas()]
  },
  {
    path: '/articles',
    lastmod: '2026-12-11',
    title: '專心犬貓心臟病照護秘笈｜症狀、檢查與居家照護｜專心動物醫院',
    description: '犬貓睡眠呼吸數、安靜時心跳、肺積水警訊與日常照護速查。收錄心臟病分期、檢查、治療與病例專業文章。',
    image: defaultImage,
    body: {
      h1: '專心犬貓心臟病照護秘笈',
      paragraphs: [articleDirectoryIntro],
      content: [
        { tag: 'p', href: '#owner-care', text: '飼主照護速查' },
        { tag: 'p', href: '#professional-reading', text: '專業文章' },
        { tag: 'h2', id: 'owner-care', text: '飼主照護速查' },
        { tag: 'h3', text: emergencyCare.title },
        { tag: 'p', text: emergencyCare.description },
        { tag: 'p', href: emergencyCare.link, text: emergencyCare.linkLabel },
        ...quickCareAnswers.flatMap(topic => [
          { tag: 'h3', text: topic.title },
          { tag: 'p', text: topic.answer },
          { tag: 'p', href: topic.link, text: topic.linkLabel },
          { tag: 'p', href: topic.source.url, text: `參考 ${topic.source.name}` }
        ]),
        ...ownerCareGroups.flatMap(group => [
          { tag: 'h3', text: group.title },
          ...group.cards.map(card => ({ tag: 'p', href: card.link, text: card.title }))
        ]),
        { tag: 'h2', id: 'professional-reading', text: '專業文章' },
        { tag: 'p', id: 'article-library', text: '深入閱讀疾病分期、檢查判讀、治療證據、臨床案例與媒體專題。' },
        ...cardContent(professionalArticles)
      ],
      links: [{ href: '/', text: '返回首頁' }]
    },
    schemas: [
      clinicSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: '專心犬貓心臟病照護秘笈',
        description: '專心動物醫院整理的犬貓心臟疾病、腫瘤照護、日常觀察與醫療觀點。',
        url: absoluteUrl('/articles'),
        inLanguage: 'zh-Hant-TW'
      },
      breadcrumbSchema([
        { name: '首頁', path: '/' },
        { name: '專心犬貓心臟病照護秘笈', path: '/articles' }
      ])
    ]
  },
  {
    path: '/petvoice',
    lastmod: petvoiceProduct.updatedDate,
    title: petvoiceProduct.seoTitle,
    description: petvoiceProduct.description,
    image: petvoiceProduct.image,
    body: {
      h1: petvoiceProduct.h1,
      content: [
        ...petvoiceExtracted.items.filter((item) => item.tag !== 'h1'),
        ...petvoiceDynamicContent
      ],
      links: mergeLinks(
        petvoiceExtracted.links,
        petvoiceProduct.relatedLinks.map((link) => ({ href: link.path, text: link.title }))
      )
    },
    schemas: [clinicSchema, ...productSchemas('/petvoice')]
  },
  {
    path: '/products',
    title: '犬貓日常照護產品｜專心動物醫院',
    description: '專心動物醫院整理犬貓環境清潔、氣味管理與居家健康監測輔助產品，作為醫療之外的日常照護支援。',
    image: defaultImage,
    body: {
      h1: '犬貓日常照護產品',
      paragraphs: ['專心動物醫院整理賴瓦特 LikeWater 與 PetVoice 等犬貓日常照護產品。'],
      links: [
        { href: '/petvoice', text: 'PetVoice 犬貓居家生理監測' },
        { href: '/ohtrust', text: '賴瓦特 LikeWater 寵物專用清潔防護液' }
      ]
    },
    schemas: [
      clinicSchema,
      breadcrumbSchema([
        { name: '首頁', path: '/' },
        { name: '產品介紹', path: '/products' }
      ])
    ]
  },
  {
    path: '/ohtrust',
    title: '賴瓦特清潔護理液｜專心動物醫院',
    description: '賴瓦特 LikeWater 清潔護理液，適用於犬貓日常局部清潔與生活用品擦拭。提供 ISO 10993 生物相容性評估、SGS 抗菌及 FCV 抗病毒活性試驗資料。',
    image: '/imgs/optimized/laiwate.webp',
    body: {
      h1: '賴瓦特清潔護理液',
      paragraphs: [
        '上善若水，如水純淨安全。',
        '犬貓日常局部清潔與生活用品擦拭。依產品標示使用，將清潔液噴於乾淨毛巾，再輕柔擦拭，避免直接朝眼口鼻噴灑。',
        '提供五份良諾 RELANO WOUND SPRAY 生物相容性評估及賴瓦特成品的兩份 SGS 抗菌與 FCV 抗病毒活性試驗原始報告。每份報告均註明受試樣品、方法與結果。'
      ],
      content: [
        { tag: 'h2', id: 'story', text: '為什麼是賴瓦特' },
        { tag: 'p', text: '患有心臟病的寶晡，洗澡時容易因激動而昏倒。媽媽希望牠保持乾淨、減少異味與感染風險，以最好的生活品質和身體狀態，準備一年後赴日本接受二尖瓣修復開心手術。' },
        { tag: 'p', text: '這個需求，由專心獸醫師團隊與臺北醫學大學衍生新創公司承接，共同研發賴瓦特，讓需要特別照護的孩子，可以透過輕柔擦拭維持日常清潔，減少洗澡帶來的壓力。' },
        { tag: 'p', text: '從等待心臟手術到術後恢復，寶晡整整一年又三個月沒有洗過澡。媽媽希望牠能在熟悉的家裡，乾乾淨淨、舒舒服服地生活。這個心願，成為賴瓦特的起點。' },
        { tag: 'h3', id: 'baobu-story-video', text: '寶晡的照護故事' },
        { tag: 'media', media: {
          type: 'video', src: '/videos/likewater-baobu-story.mp4', poster: '/imgs/likewater/v19/baobu-story-video-poster.webp',
          width: 720, height: 1280, alt: '寶晡的照護故事', caption: '寶晡的照護故事（約 52 秒）'
        } },
        { tag: 'h2', id: 'science', text: '源自醫療，讓溫柔有科學依據' },
        { tag: 'h3', text: '安全，是清潔最重要的前提。' },
        { tag: 'p', text: '毛孩每天舔舐腳掌、整理毛髮，清潔用品也可能接觸牠們敏感的皮膚與口鼻周圍。因此，我們在乎清潔的效果，更在乎清潔之後，留給毛孩的是什麼。' },
        { tag: 'h3', text: '什麼是生物相容性？' },
        { tag: 'p', text: '簡單來說，就是透過科學試驗，了解材料接觸生命組織時，是否可能造成刺激或毒性反應。' },
        { tag: 'p', text: '五份良諾 RELANO WOUND SPRAY 生物相容性評估，涵蓋體外細胞毒性、皮內刺激、急性全身毒性、皮膚致敏與熱原研究。賴瓦特的成品資料為 SGS 抗菌測試及 FCV 抗病毒活性試驗。' },
        { tag: 'h3', text: '看得見的清潔，看不見的安全堅持。' },
        { tag: 'p', text: '從人用醫療敷料的研發基礎，到毛孩日常清潔的需求，每一份科學報告，都承載著我們對生命的尊重。' },
        { tag: 'p', text: '良諾與賴瓦特的產品用途不同：良諾為人用醫療敷料，賴瓦特為犬貓日常清潔護理液，不具良諾的醫療器材用途。生物相容性報告受試品為良諾 RELANO WOUND SPRAY，結果限於受試樣品及試驗條件，不等同賴瓦特成品試驗結果；不代表可食用或可直接噴入眼口鼻。' },
        { tag: 'h3', id: 'evidence-dossier', text: 'ISO 10993 生物相容性資料' },
        { tag: 'p', text: '良諾原始安全評估資料' },
        { tag: 'h4', id: 'reports', text: '七份原始報告' },
        { tag: 'p', href: '/reports/relano-in-vitro-cytotoxicity.pdf', text: '體外細胞毒性試驗 PDF' },
        { tag: 'p', href: '/reports/relano-intracutaneous-irritation-rabbits.pdf', text: '兔子皮內刺激研究 PDF' },
        { tag: 'p', href: '/reports/relano-acute-systemic-toxicity.pdf', text: '急性全身毒性研究 PDF' },
        { tag: 'p', href: '/reports/relano-skin-sensitisation.pdf', text: '皮膚致敏性試驗 PDF' },
        { tag: 'p', href: '/reports/relano-pyrogen-study-rabbits.pdf', text: '兔子熱原試驗 PDF' },
        { tag: 'p', href: '/reports/likewater-sgs-antibacterial.pdf', text: 'SGS 抗菌測試原始 PDF 報告' },
        { tag: 'p', href: '/reports/likewater-sgs-fcv.pdf', text: 'SGS FCV 抗病毒活性試驗完整 PDF 報告' },
        { tag: 'h2', id: 'fcv', text: '貓杯狀病毒（FCV）SGS 抗病毒活性試驗' },
        { tag: 'p', text: '賴瓦特清潔護理液（批號 LW260801）在 25°C、作用 30 分鐘內，FCV 病毒下降率 >99.99%。未處理濃度為 1.33 × 10¹¹ TCID₅₀/mL，處理後低於 1.00 × 10² TCID₅₀/mL（定量極限）。數據於作用滿 30 分鐘後終止反應並量測。SGS 報告編號 PUG26900950，日期為 2026 年 11 月 5 日。試驗以 FCV 作為諾羅病毒替代病毒，結果限於本次送測樣品及 FCV 試驗條件。' },
        { tag: 'p', href: '/reports/likewater-sgs-fcv.pdf', text: 'SGS FCV 抗病毒活性試驗完整 PDF 報告' },
        { tag: 'h3', text: '為什麼一般酒精難以有效去活化？' },
        { tag: 'p', text: '貓杯狀病毒是貓咪常見的傳染性病原之一，可能引起口腔潰瘍、打噴嚏及上呼吸道感染。它屬於無套膜病毒，對環境及一般酒精消毒的耐受性較高，因此更難去活化。' },
        { tag: 'h3', text: '犬貓家庭，都值得多一份安心' },
        { tag: 'p', text: '從日常清潔、外出籠到生活用品與居家環境，犬貓家庭都需要重視病原管理。有效清潔與生物安全性，是賴瓦特研發時同樣重視的兩件事。' },
        { tag: 'p', href: 'https://www.abcdcatsvets.org/guideline-for-feline-calicivirus-infection/', text: '貓杯狀病毒照護指引（ABCD）' },
        { tag: 'p', href: 'https://www.abcdcatsvets.org/guideline-for-disinfectant-choice-in-feline-veterinary-hospitals-shelters-and-cat-households/', text: '貓家庭消毒指引（ABCD）' },
        { tag: 'h2', id: 'sgs-results', text: '犬貓常見病原與 SGS 減菌測試' },
        { tag: 'p', text: '賴瓦特清潔護理液（批號 LW260801），實驗室作用 30 分鐘內，大腸桿菌、克雷白氏肺炎菌及綠膿桿菌的減菌率均超過 99.9%，金黃色葡萄球菌為 98.0%。報告編號 PUG26900885，日期為 2026 年 10 月 14 日。數據於作用滿 30 分鐘時量測，結果限於送測樣品與試驗條件。' },
        { tag: 'p', href: '/reports/likewater-sgs-antibacterial.pdf', text: 'SGS 抗菌測試原始 PDF 報告' },
        { tag: 'h2', id: 'team-care-title', text: '兩年的堅持，成就每一次的清潔和生活的日常' },
        { tag: 'p', text: '在專心全體醫護團隊的嚴格把關下，歷經兩年的研發，從原料、製程到安全性與減菌效能的評估，終於有了賴瓦特。希望每一次清潔，都能成為孩子安心享受的日常。' },
        { tag: 'h2', id: 'daily-use', text: '愛，在每一個平凡的日常' },
        { tag: 'h3', id: 'puffy', text: 'Puffy，這次換我照顧你' },
        { tag: 'p', text: '其實，一直是 Puffy 在支持著我、照顧著我。我想把世界上最好的都給她，如同她一直為我做的那樣。' },
        { tag: 'media', media: {
          type: 'image', src: '/imgs/likewater/v19/puffy-bottles.webp', width: 1200, height: 1800, alt: 'Puffy 與賴瓦特'
        } },
        { tag: 'media', media: {
          type: 'image', src: '/imgs/likewater/v19/puffy-paw.webp', width: 1800, height: 1200, alt: 'Puffy 與媽媽握手'
        } },
        { tag: 'media', media: {
          type: 'image', src: '/imgs/likewater/v19/puffy-high-five.webp', width: 1800, height: 1199,
          alt: 'Puffy 與媽媽擊掌', caption: '說好了，我們要一直幸福。賴瓦特陪伴每一天。'
        } },
        { tag: 'h3', id: 'tian', text: '田小朋友，給你完整的幸福' },
        { tag: 'p', text: '開心手術後半年，田小朋友又接受了白內障手術。從醫療到每一天的清潔，家人細心呵護，只希望她能健康、舒服地享受完整的生活。' },
        { tag: 'h3', id: 'scene-pet-space', text: '輕輕擦擦，快樂每一天' },
        { tag: 'p', text: '在熟悉的家裡，輕輕擦擦，舒服地伸個懶腰。讓日常清潔幫忙減少細菌與病毒污染，把快樂留在身邊。' },
        { tag: 'h3', id: 'scene-outing', text: '帶著賴瓦特，一起去旅行' },
        { tag: 'p', text: '今天去哪裡？帶上賴瓦特，和你一起探索世界。出門隨身攜帶，回家擦擦小腳丫，清潔也可以是旅行的一部分。' },
        { tag: 'h3', id: 'environment', text: '15歲的大大，世界依然值得探索' },
        { tag: 'p', text: '即使有心衰竭、容易昏倒與舌頭發紫，大大依然對世界充滿好奇。從肺積水生病到開心手術成功，整整五個月沒有洗澡，靠賴瓦特維持清潔。' },
        { tag: 'p', text: '媽媽曾請熟悉的美容師幫大大洗澡，美容師說：「就是因為太愛大大了，所以才不能幫大大洗澡。」' },
        { tag: 'p', text: '從術前到術後，賴瓦特陪伴大大，照顧牠探索世界時所在的每個角落。' },
        { tag: 'h3', id: 'baobu-day', text: '寶晡，陽光正好' },
        { tag: 'p', text: '在陽台曬曬太陽，享受舒服的午後。等一下，再去找媽媽玩。' },
        { tag: 'h2', id: 'family-title', text: '兩顆心，依然為幸福跳動' },
        { tag: 'p', text: '兩個孩子都曾經歷開心手術。如今還能一起在沙發上玩耍，還能把媽媽逗笑，就是最珍貴的日常。' },
        { tag: 'h3', id: 'daily-care-video', text: '日常清潔示範' },
        { tag: 'p', text: '影片呈現日常清潔中的毛巾擦拭與毛髮梳理。請依產品標示使用，特殊病況與術後照護請先向獸醫師確認。' },
        { tag: 'media', media: {
          type: 'video', src: '/videos/likewater-daily-care.mp4', poster: '/imgs/likewater/v19/daily-care-video-poster.webp',
          width: 1280, height: 720, alt: '賴瓦特日常清潔示範', caption: '日常清潔示範（約 40 秒）'
        } },
        { tag: 'h2', id: 'product-detail', text: '賴瓦特清潔護理液' },
        { tag: 'p', text: '320 mL｜NT$1,680。犬貓日常局部清潔與生活用品擦拭。依產品標示使用，將清潔液噴於乾淨毛巾，再輕柔擦拭，避免直接朝眼口鼻噴灑。' },
        { tag: 'h2', text: '上善若水｜LIKE WATER' },
        { tag: 'p', text: '水，滋養萬物，溫柔而不爭。' },
        { tag: 'p', text: '我們以「上善若水」為品牌命名的初心，期盼每一次清潔，都能如水般純淨、溫柔，讓愛與呵護自然融入每一天的生活。' },
        { tag: 'p', text: '專心用心，守護每一顆心。' }
      ]
    },
    schemas: [clinicSchema, ...productSchemas('/ohtrust')]
  }
]

for (const [route, article] of Object.entries(staticArticleSeo)) {
  const component = staticArticleComponents[route]
  const extracted = component
    ? await extractVueStaticContent(path.join(root, component))
    : { items: [], links: [] }

  routes.push({
    path: route,
    lastmod: article.modifiedDate || article.publishedDate,
    title: `${article.title}｜專心動物醫院`,
    description: article.description,
    image: article.image,
    type: 'article',
    body: {
      h1: article.title,
      content: [
        ...extracted.items.filter((item) => item.tag !== 'h1'),
        ...referenceContent(article.sources, article.sourcesTitle)
      ],
      paragraphs: extracted.items.length ? [] : [article.description],
      links: mergeLinks(
        extracted.links,
        article.relatedLinks?.map((link) => ({ href: link.path, text: link.title })) || []
      )
    },
    schemas: [
      clinicSchema,
      articleSchema(article, route),
      medicalWebPageSchema(article, route),
      ...(article.faqs?.length ? [faqSchema(article.faqs, route)] : []),
      breadcrumbSchema([
        { name: '首頁', path: '/' },
        { name: '專心犬貓心臟病照護秘笈', path: '/articles' },
        { name: article.title, path: route }
      ])
    ]
  })
}

for (const sourcePage of Object.values(seoContentPages)) {
  const page = getSearchArticle(sourcePage.path) || sourcePage
  const pageSchemas = [clinicSchema, ...seoContentSchemas(page)]

  if (page.type !== 'service') {
    pageSchemas.push(
      articleSchema(page, page.path),
      medicalWebPageSchema(page, page.path),
      breadcrumbSchema([
        { name: '首頁', path: '/' },
        { name: '主題中心', path: '/articles' },
        { name: page.title, path: page.path }
      ])
    )
  }

  routes.push({
    path: page.path,
    lastmod: page.modifiedDate,
    title: `${page.title}｜專心動物醫院`,
    description: page.description,
    image: page.image,
    type: page.type === 'service' ? 'website' : 'article',
    body: {
      h1: page.title,
      paragraphs: [page.summary],
      content: [
        ...page.highlights.map((text) => ({ tag: 'li', text })),
        ...page.sections.flatMap((section, index) => [
          { tag: 'h2', id: `section-${index + 1}`, text: section.title },
          ...section.paragraphs.map((text) => ({ tag: 'p', text }))
        ]),
        { tag: 'h2', id: 'page-faq', text: '常見問題' },
        ...page.faqs.flatMap((faq) => [
          { tag: 'h3', text: faq.question },
          { tag: 'p', text: faq.answer }
        ]),
        ...referenceContent(page.sources)
      ],
      links: [
        ...page.relatedLinks.map((link) => ({ href: link.path, text: link.title })),
        { href: '/articles', text: '查看全部犬貓心臟病照護秘笈' }
      ]
    },
    schemas: pageSchemas
  })
}

for (const article of [...careArticles, ...mediaArticles]) {
  const route = getArticlePath(article)
  const seo = mediaArticleToSeo(article)
  routes.push({
    path: route,
    lastmod: article.updatedDate || article.date,
    title: `${article.title}｜專心動物醫院`,
    description: article.description,
    image: article.image,
    type: 'article',
    body: {
      h1: article.title,
      paragraphs: [article.subtitle, article.intro, ...(article.introParagraphs || [])].filter(Boolean),
      content: [
        ...(article.authors?.length
          ? [
              { tag: 'h2', text: '專業內容撰稿' },
              ...(article.displayFullByline ? [{ tag: 'p', text: article.byline }] : []),
              ...article.authors.map((author) => ({
                tag: 'p',
                href: author.path,
                text: `${author.name}｜${author.title}`
              }))
            ]
          : []),
        ...(article.imageAlt
          ? [{
              tag: 'media',
              media: {
                type: 'image',
                src: article.image,
                alt: article.imageAlt,
                caption: [article.imageCaption, article.imageCredit].filter(Boolean).join(' '),
                width: article.imageWidth,
                height: article.imageHeight,
                eager: true
              }
            }]
          : []),
        ...(article.highlights?.length
          ? [
              { tag: 'h2', text: '本文重點' },
              ...article.highlights.map((text) => ({ tag: 'li', text }))
            ]
          : []),
        ...(article.pathway?.length
          ? [
              { tag: 'h2', text: '急性惡化可能如何發生？' },
              ...article.pathway.flatMap((step, index) => [
                { tag: 'h3', text: `${index + 1}. ${step.title}` },
                { tag: 'p', text: step.term }
              ])
            ]
          : []),
        ...(article.evidenceBoundary?.length
          ? [
              { tag: 'h2', text: '緊迫與腱索斷裂：證據界線' },
              ...article.evidenceBoundary.flatMap((item) => [
                { tag: 'h3', text: `${item.label}：${item.title}` },
                { tag: 'p', text: item.text }
              ])
            ]
          : []),
        ...(article.sections || []).flatMap((section, index) => [
          { tag: 'h2', id: `section-${index + 1}`, text: section.title },
          ...(section.paragraphs || []).map((text) => ({ tag: 'p', text })),
          ...(section.subsections || []).flatMap((subsection) => [
            { tag: 'h3', text: subsection.title },
            ...(subsection.paragraphs || []).map((text) => ({ tag: 'p', text }))
          ]),
          ...(section.photo ? [{ tag: 'media', media: section.photo }] : []),
          ...(section.media || []).map((media) => ({ tag: 'media', media }))
        ]),
        ...(article.pullQuote
          ? [
              { tag: 'h2', text: article.pullQuote.title },
              { tag: 'p', text: article.pullQuote.text }
            ]
          : []),
        ...(article.faqs?.length
          ? [
              { tag: 'h2', id: 'page-faq', text: article.faqTitle || '常見問題' },
              ...article.faqs.flatMap((item) => [
                { tag: 'h3', text: item.question },
                { tag: 'p', text: item.answer }
              ])
            ]
          : []),
        ...(article.closingSections || []).flatMap((section) => [
          { tag: 'h2', text: section.title },
          ...(section.paragraphs || []).map((text) => ({ tag: 'p', text }))
        ]),
        ...(article.disclaimer ? [{ tag: 'p', text: article.disclaimer }] : []),
        ...referenceContent(article.sources, article.sourcesTitle)
      ],
      links: [
        ...(article.relatedLinks?.map((link) => ({ href: link.path, text: link.title })) || []),
        ...(article.relatedMedia?.map((link) => ({ href: link.url, text: `${link.publisher}｜${link.title}` })) || []),
        ...(article.label?.toLowerCase().includes('petvoice')
          ? [{ href: '/petvoice', text: 'PetVoice 犬貓居家生理監測主頁' }]
          : [])
      ]
    },
    schemas: [
      clinicSchema,
      articleSchema(seo, route),
      medicalWebPageSchema(seo, route),
      ...(seo.faqs?.length ? [faqSchema(seo.faqs, route)] : []),
      breadcrumbSchema([
        { name: '首頁', path: '/' },
        { name: '專心犬貓心臟病照護秘笈', path: '/articles' },
        { name: article.title, path: route }
      ])
    ]
  })
}

for (const doctor of doctors) {
  const route = `/doctor/${doctor.id}`
  routes.push({
    path: route,
    title: `${doctor.name}｜${doctor.title}｜${siteName}`,
    description: doctor.intro,
    image: doctor.image,
    type: 'profile',
    body: {
      h1: `${doctor.name}｜${doctor.title}`,
      paragraphs: [doctor.intro, ...(doctor.about || []), ...(doctor.credentials || [])]
    },
    schemas: [
      clinicSchema,
      breadcrumbSchema([
        { name: '首頁', path: '/' },
        { name: '醫療團隊', path: '/' },
        { name: doctor.name, path: route }
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: `${doctor.name}｜${doctor.title}`,
        description: doctor.intro,
        url: absoluteUrl(route),
        mainEntity: {
          '@type': 'Person',
          '@id': `${absoluteUrl(route)}#person`,
          name: doctor.name,
          jobTitle: doctor.title,
          description: doctor.intro,
          image: absoluteUrl(doctor.image),
          knowsAbout: doctor.specialties || doctor.tags,
          award: [doctor.awardZh, doctor.award].filter(Boolean),
          hasCredential: doctor.credentials?.map((credential) => ({
            '@type': 'EducationalOccupationalCredential',
            name: credential
          })),
          worksFor: {
            '@id': `${siteUrl}/#clinic`
          }
        }
      }
    ]
  })
}

const renderHead = (route, assetTags) => {
  const canonical = absoluteUrl(route.path)
  const image = absoluteUrl(route.image || defaultImage)
  const type = route.type || 'website'
  const preloadImage =
    route.path === '/'
      ? `\n    <link rel="preload" as="image" href="${escapeHtml(director.image)}" fetchpriority="high" />`
      : ''
  const articleMeta =
    type === 'article'
      ? `
    <meta property="article:published_time" content="${escapeHtml(route.schemas.find((schema) => schema['@type'] === 'Article')?.datePublished || '')}" />
    <meta property="article:modified_time" content="${escapeHtml(route.schemas.find((schema) => schema['@type'] === 'Article')?.dateModified || '')}" />`
      : ''

  return `
    <meta charset="UTF-8" />
    <link rel="icon" href="/專心logo.JPEG" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(route.title)}</title>
    <meta name="description" content="${escapeHtml(route.description)}" />
    <meta name="application-name" content="${escapeHtml(siteName)}" />
    <meta name="apple-mobile-web-app-title" content="${escapeHtml(siteName)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta property="og:locale" content="zh_TW" />
    <meta property="og:site_name" content="${escapeHtml(siteName)}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:title" content="${escapeHtml(route.title)}" />
    <meta property="og:description" content="${escapeHtml(route.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:alt" content="${escapeHtml(route.searchArticle?.imageAlt || route.body.h1)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(route.title)}" />
    <meta name="twitter:description" content="${escapeHtml(route.description)}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${escapeHtml(route.searchArticle?.imageAlt || route.body.h1)}" />${articleMeta}
    <link rel="canonical" href="${canonical}" />${preloadImage}
    ${articleFeedLinks.map(feed => `<link rel="alternate" type="${feed.type}" title="${escapeHtml(feed.title)}" href="${escapeHtml(absoluteUrl(feed.path))}" data-static-seo-feed />`).join('\n    ')}
    ${route.schemas
      .map(
        (schema) =>
          `<script type="application/ld+json" data-static-seo-schema>${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`
      )
      .join('\n    ')}
    ${assetTags}${staticPageStyleTags.get(route.path) || ''}`
}

const renderStaticContent = (items = []) => {
  const output = []
  let list = []

  const flushList = () => {
    if (!list.length) return
    output.push(`<ul>${list.map((item) => `<li>${escapeHtml(item.text)}</li>`).join('')}</ul>`)
    list = []
  }

  for (const item of items) {
    if (item.tag === 'li') {
      list.push(item)
      continue
    }

    flushList()
    if (item.tag === 'media') {
      const media = item.media || {}
      const dimensions = `${media.width ? ` width="${escapeHtml(media.width)}"` : ''}${media.height ? ` height="${escapeHtml(media.height)}"` : ''}`
      const title = escapeHtml(media.caption || media.title || media.alt || '')

      if (media.type === 'video') {
        output.push(
          `<figure><video controls playsinline preload="none" poster="${escapeHtml(media.poster)}" aria-label="${escapeHtml(media.alt)}"${dimensions}><source src="${escapeHtml(media.src)}" type="video/mp4" /></video><figcaption>${title}</figcaption></figure>`
        )
      } else {
        output.push(
          `<figure><img src="${escapeHtml(media.src)}" alt="${escapeHtml(media.alt)}" loading="${media.eager ? 'eager' : 'lazy'}" decoding="async"${dimensions} /><figcaption>${title}</figcaption></figure>`
        )
      }
      continue
    }

    const tag = ['h2', 'h3', 'p', 'blockquote'].includes(item.tag) ? item.tag : 'p'
    const text = escapeHtml(item.text)
    output.push(`<${tag}${item.id ? ` id="${escapeHtml(item.id)}"` : ''}>${item.href ? `<a href="${escapeHtml(item.href)}">${text}</a>` : text}</${tag}>`)
  }

  flushList()
  return output.join('\n        ')
}

const renderBody = (route) => staticPageHtml.has(route.path) ? `<div id="app">${staticPageHtml.get(route.path)}</div>` : `
    <div id="app">
      <main class="seo-static-page">
        <h1>${escapeHtml(route.body.h1)}</h1>
        ${route.searchArticle ? `<section aria-label="文章摘要與內容資訊">${renderStaticContent(getArticleOverviewItems(route.searchArticle))}${getArticleOutline(route.searchArticle).length > 1 ? `<nav aria-label="本文導覽"><ul>${getArticleOutline(route.searchArticle).map(item => `<li><a href="#${item.id}">${escapeHtml(item.title)}</a></li>`).join('')}</ul></nav>` : ''}</section>` : ''}
        ${(route.body.paragraphs || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n        ')}
        ${renderStaticContent(route.body.content)}
        ${(route.body.links || [])
          .map((link) => `<p><a href="${escapeHtml(link.href)}">${escapeHtml(link.text)}</a></p>`)
          .join('\n        ')}
      </main>
    </div>`

const patchHtml = (template, route, assetTags) =>
  template
    .replace(/<head>[\s\S]*?<\/head>/, `<head>${renderHead(route, assetTags)}\n  </head>`)
    .replace(/<div id="app"><\/div>/, renderBody(route))

const writeRouteHtml = async (template, route, assetTags) => {
  const routePath = route.path === '/' ? dist : path.join(dist, route.path.replace(/^\//, ''))
  const html = patchHtml(template, route, assetTags)
  await fs.mkdir(routePath, { recursive: true })
  await fs.writeFile(path.join(routePath, 'index.html'), html)
}

// Apply one article contract before generating metadata, schemas and visible summaries.
for (const route of routes) {
  const article = getSearchArticle(route.path)
  if (article) {
    route.searchArticle = article
    route.title = `${article.seoTitle}｜${siteName}`
    route.description = article.description
    route.body.paragraphs = (route.body.paragraphs || []).filter(paragraph => paragraph !== article.abstract)
    route.schemas = route.schemas.map(schema => schema['@type'] === 'Article'
      ? articleSchema(article, route.path)
      : schema['@type'] === 'MedicalWebPage' ? medicalWebPageSchema(article, route.path) : schema)
  }
  if (route.path === '/articles') {
    route.schemas = route.schemas.map(schema => schema['@type'] === 'CollectionPage' ? createArticleDirectorySchema(siteUrl) : schema)
  }
  if (route.path === '/') {
    route.description = homepageSummary
    route.lastmod = homepageSearchUpdatedDate
    route.schemas.push(createHomepageSchema(siteUrl, route.title), faqSchema(homepageFaqs, '/'))
  }
}

const sitemapUrls = routes
  .map((route) => {
    return `  <url>
    <loc>${absoluteUrl(route.path)}</loc>${route.lastmod ? `
    <lastmod>${route.lastmod}</lastmod>` : ''}
  </url>`
  })
  .join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')
const assetTags = extractAssetTags(template)
const manifest = JSON.parse(await fs.readFile(path.join(dist, '.vite/manifest.json'), 'utf8'))
const staticPageStyleTags = new Map([
  ['/', 'src/pages/Home.vue'],
  ['/ohtrust', 'src/components/OHTrust.vue'],
  ...doctors.map(doctor => [`/doctor/${doctor.id}`, 'src/components/DoctorDetil.vue'])
].map(([route, component]) => [route, pageStyles(manifest, component)
  .filter((href) => !assetTags.includes(`href="${href}"`))
  .map((href) => `\n    <link rel="stylesheet" crossorigin href="${escapeHtml(href)}" />`)
  .join('')]))
const { homepageHtml, ohtrustHtml, doctorPages } = await renderPublicPages(root)
const staticPageHtml = new Map([['/', homepageHtml], ['/ohtrust', ohtrustHtml], ...doctorPages])

for (const route of routes) {
  await writeRouteHtml(template, route, assetTags)
}

await Promise.all([
  fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap),
  fs.writeFile(path.join(publicDir, 'sitemap.xml'), sitemap)
])

const llmsPath = path.join(publicDir, 'llms.txt')
const llmsBase = (await fs.readFile(llmsPath, 'utf8'))
  .replace(/\n<!-- BEGIN ARTICLE INDEX -->[\s\S]*?<!-- END ARTICLE INDEX -->\n?/g, '')
  .replace(/\n<!-- BEGIN DISCOVERY LINKS -->[\s\S]*?<!-- END DISCOVERY LINKS -->\n?/g, '').trimEnd()
const llmsArticles = `\n\n<!-- BEGIN ARTICLE INDEX -->\n## 全部文章與疾病指南\n\n${searchArticles.map(article => `- [${article.title}](${absoluteUrl(article.path)})：${article.description}`).join('\n')}\n<!-- END ARTICLE INDEX -->\n`
const llmsDiscovery = `\n<!-- BEGIN DISCOVERY LINKS -->\n## 公開資訊與文字版\n\n- [公開內容文字彙整](${absoluteUrl('/llms-full.txt')})\n- [首頁文字版](${absoluteUrl('/index.md')})\n- [醫院資訊摘要](${absoluteUrl('/ai/summary.json')})\n- [首頁常見問題](${absoluteUrl('/ai/faq.json')})\n- [服務資訊](${absoluteUrl('/ai/service.json')})\n<!-- END DISCOVERY LINKS -->\n`
await Promise.all([
  fs.writeFile(llmsPath, llmsBase + llmsArticles + llmsDiscovery),
  fs.writeFile(path.join(dist, 'llms.txt'), llmsBase + llmsArticles + llmsDiscovery)
])

const feeds = createArticleFeeds(searchArticles, siteUrl)
await Promise.all(articleFeedLinks.flatMap((feed, index) => {
  const content = index === 0 ? feeds.rss : feeds.atom
  return [dist, publicDir].map(directory => fs.writeFile(path.join(directory, feed.path.slice(1)), content))
}))

const homepageMarkdown = renderPublicMarkdown(homepageHtml, siteUrl) + `\n首頁資訊整理與網站維護：專心動物醫院\n首頁資訊更新：${homepageSearchUpdatedDate}\n原文：${absoluteUrl('/')}\n`
const articleMarkdown = await Promise.all(searchArticles.map(async article => {
  const html = await fs.readFile(path.join(dist, article.path.slice(1), 'index.html'), 'utf8')
  return `原文：${absoluteUrl(article.path)}\n\n${renderPublicMarkdown(html, siteUrl).replace(/^(#{1,5}) /gm, '#$1 ')}`
}))
const discovery = {
  ...createDiscoveryDocuments(siteUrl),
  '/index.md': homepageMarkdown,
  '/llms-full.txt': `# 專心動物醫院公開內容文字彙整\n\n各頁發布、更新及署名資訊依原文呈現；本檔由網站公開內容自動產生。\n\n${homepageMarkdown.replace(/^(#{1,5}) /gm, '#$1 ')}\n${articleMarkdown.join('\n\n---\n\n')}`,
  '/robots.txt': createRobotsTxt(siteUrl)
}
await Promise.all(Object.entries(discovery).flatMap(([route, content]) => [dist, publicDir].map(async directory => {
  const filename = path.join(directory, route.slice(1))
  await fs.mkdir(path.dirname(filename), { recursive: true })
  await fs.writeFile(filename, content)
})))

console.log(`Generated static SEO HTML for ${routes.length} routes`)
