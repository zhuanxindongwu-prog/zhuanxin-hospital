import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { staticArticleSeo } from '../src/data/articleSeo.js'
import { editorialArticleCards } from '../src/data/articleCatalog.js'
import { careArticles, getArticlePath } from '../src/data/careArticles.js'
import { mediaArticles } from '../src/data/mediaArticles.js'
import { seoContentPages } from '../src/data/seoContentPages.js'
import { clinicAddress, mapsPlaceUrl } from '../src/siteContact.js'
import { searchArticles } from '../src/data/searchArticles.js'
import { homepageFaqs, homepageSummary } from '../src/data/homepageSearch.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8')
const routeHtmlPath = (route) => path.join('dist', route.replace(/^\//, ''), 'index.html')
const stripMarkup = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[^;]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const readTitle = (html) => html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim() || ''
const readDescription = (html) =>
  html.match(/<meta\s+name="description"\s+content="([^"]*)"\s*\/?>/i)?.[1]?.trim() || ''
const readCanonical = (html) =>
  html.match(/<link\s+rel="canonical"\s+href="([^"]*)"\s*\/?>/i)?.[1]?.trim() || ''
const readH1 = (html) => stripMarkup(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '')
const readSchemas = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]))
    .flatMap((schema) => schema['@graph'] || [schema])

const staticArticleRoutes = Object.keys(staticArticleSeo)
const readMain = (html) => html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || ''

test('initial homepage has truthful maintenance metadata and links the same existing hospital identities', () => {
  const html = read('dist/index.html')
  assert.equal(readH1(html), '專心動物醫院')
  const schemas = readSchemas(html)
  const webpage = schemas.find(schema => schema['@type'] === 'WebPage')
  const clinic = schemas.find(schema => schema['@id'] === 'https://cardiospecialvh.tw/#clinic')
  assert.equal(webpage.dateModified, '2026-11-03')
  assert.equal(webpage.publisher['@id'], clinic['@id'])
  assert.match(html, /首頁資訊整理與網站維護：/)
  assert.equal(webpage.author?.['@id'], clinic['@id'])
  assert.equal(clinic.openingHoursSpecification?.length, 6)
  assert.match(html, /datetime="2026-11-03"/)
  assert.ok(clinic.sameAs.includes('https://www.facebook.com/cardiospecial/'))
  assert.ok(clinic.sameAs.includes('https://zh.wikipedia.org/wiki/專心動物醫院'))
  assert.ok(clinic.sameAs.includes(mapsPlaceUrl))
  assert.equal(clinic.hasMap, mapsPlaceUrl)
  assert.ok(html.includes(`href="${mapsPlaceUrl}"`))
})

test('subscribers can discover both real XML feeds from initial homepage and article HTML', () => {
  for (const route of ['/', '/articles/dog-mmvd-medication-safety', '/guides/dog-cough']) {
    const html = read(routeHtmlPath(route))
    assert.match(html, /<link rel="alternate" type="application\/rss\+xml"[^>]*href="https:\/\/cardiospecialvh.tw\/feed.xml"/)
    assert.match(html, /<link rel="alternate" type="application\/atom\+xml"[^>]*href="https:\/\/cardiospecialvh.tw\/atom.xml"/)
  }
  for (const filename of ['feed.xml', 'atom.xml']) {
    assert.ok(read('dist/' + filename).startsWith('<?xml'))
    assert.ok(!read('dist/index.html').includes('href="/' + filename + '"'))
  }
})

test('initial article authors reference the same existing profile identities and preserve original credentials', () => {
  for (const article of [...careArticles, ...mediaArticles].filter(article => article.authors?.length)) {
    const html = read(routeHtmlPath(getArticlePath(article)))
    const schema = readSchemas(html).find(schema => schema['@type'] === 'Article')
    assert.equal(schema.author.length, article.authors.length)
    for (const [index, author] of article.authors.entries()) {
      assert.equal(schema.author[index]['@id'], 'https://cardiospecialvh.tw' + author.path + '#person')
      assert.equal(schema.author[index].name, author.name)
      assert.equal(schema.author[index].jobTitle, author.title)
    }
  }
})

test('AI discovery exports match existing public facts and preserve all canonical article dates and source links', () => {
  assert.equal(JSON.parse(read('dist/ai/summary.json')).description, homepageSummary)
  assert.deepEqual(JSON.parse(read('dist/ai/faq.json')).faqs, homepageFaqs)
  assert.equal(JSON.parse(read('dist/ai/service.json')).onlineBooking, false)
  assert.ok(read('dist/.well-known/ai.txt').includes('/robots.txt'))
  const homeText = read('dist/index.md')
  assert.match(homeText, /^# 專心動物醫院/)
  assert.ok(homeText.includes('目前未提供線上預約功能'))
  assert.doesNotMatch(homeText, /<script|doctor-pet|adminAppointments/)
  const full = read('dist/llms-full.txt')
  const links = [...full.matchAll(/^原文：(https:\/\/cardiospecialvh.tw\/(?:articles\/|guides\/|topics\/|petvoice-guide)[^\n]*)$/gm)].map(match => match[1])
  assert.equal(links.length, 49)
  assert.equal(new Set(links).size, 49)
  for (const article of searchArticles) {
    assert.ok(links.includes('https://cardiospecialvh.tw' + article.path))
    assert.ok(full.includes(article.title))
    assert.ok(full.includes(article.publishedDate))
    for (const source of article.sources || []) {
      // Markdown destinations encode parentheses so DOI paths cannot close the link early.
      const destination = new URL(source.url).href.replaceAll('(', '%28').replaceAll(')', '%29')
      assert.ok(full.includes(destination), article.path + ': ' + source.url)
    }
  }
  assert.equal((read('dist/llms.txt').match(/<!-- BEGIN DISCOVERY LINKS -->/g) || []).length, 1)
})

test('redesigned services and topics preserve full initial content and SEO contracts', () => {
  const paths = ['/services/veterinary-cardiology', '/services/echocardiography',
    '/services/veterinary-oncology', '/topics/mmvd', '/topics/congestive-heart-failure']
  for (const route of paths) {
    const page = seoContentPages[route]
    const html = read(routeHtmlPath(route))
    const main = readMain(html)
    assert.equal(readH1(html), page.title)
    assert.equal(readTitle(html), page.title + '｜專心動物醫院')
    assert.equal(readDescription(html), page.description)
    assert.equal(readCanonical(html), 'https://cardiospecialvh.tw' + route)
    for (const section of page.sections) {
      for (const text of [section.title, ...section.paragraphs]) assert.ok(main.includes(text), route + ': ' + text)
    }
    for (const faq of page.faqs) {
      assert.ok(main.includes(faq.question))
      assert.ok(main.includes(faq.answer))
    }
    for (const source of page.sources) assert.ok(main.includes(source.url.replaceAll('&', '&amp;')))
    for (const link of page.relatedLinks) assert.ok(main.includes('href="' + link.path + '"'))
    const types = readSchemas(html).flatMap(schema => schema['@type'])
    for (const type of ['VeterinaryCare', 'FAQPage', 'BreadcrumbList', ...(page.type === 'service' ? ['Service'] : ['Article', 'MedicalWebPage'])]) {
      assert.ok(types.includes(type), route + ' missing ' + type)
    }
  }
})

test('production homepage renders the approved design and its matching CSS before JavaScript', () => {
  const html = read('dist/index.html')
  assert.match(html, /<p class="hero-message"[^>]*>把每一次心跳，/, 'Static homepage must retain the visible slogan')
  assert.equal((html.match(/class="team-doctor/g) || []).length, 8)
  assert.doesNotMatch(html, /僅本機預覽|首頁設計提案/)
  assert.match(html, /<link[^>]*rel="preload"[^>]*href="\/imgs\/DRH.webp"/)
  const stylesheetPaths = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map(match => match[1])
  const css = stylesheetPaths.map(file => read(`dist${file}`)).join('\n')
  const scopes = [...new Set(html.match(/\bdata-v-[a-f\d]{8}\b/g))]
  assert.ok(scopes.length > 0, 'Homepage styles must be isolated from other pages')
  for (const scope of scopes) assert.ok(css.includes(scope), `Missing initial CSS for ${scope}`)
  assert.match(html, /<meta name="robots" content="index, follow(?:, [^"]+)?"/)
})

test('homepage initial HTML lets visitors reach services, the team, and articles without JavaScript', () => {
  const main = readMain(read('dist/index.html'))
  for (const route of ['/services/veterinary-cardiology', '/services/echocardiography', '/doctor/hung-rong-wei', '/articles']) {
    assert.ok(main.includes(`href="${route}"`), `homepage is missing ${route}`)
  }
  assert.match(main, /href="tel:0223633016"/)
})

test('article index offers urgent owner answers before professional reading and keeps every article reachable', () => {
  const main = readMain(read(routeHtmlPath('/articles')))
  const ownerStart = main.indexOf('id="owner-care"')
  const professionalStart = main.indexOf('id="professional-reading"')
  assert.ok(ownerStart >= 0 && professionalStart > ownerStart)
  assert.ok(main.includes('href="#owner-care"'))
  assert.ok(main.includes('href="#professional-reading"'))

  const ownerCare = main.slice(ownerStart, professionalStart)
  assert.match(ownerCare, /立即就近急診/)
  assert.match(ownerCare, /怎麼數呼吸？/)
  assert.match(ownerCare, /怎麼量心跳？/)
  assert.match(ownerCare, /可能是肺積水嗎？/)
  assert.ok(ownerCare.includes('href="/guides/breathing-difficulty"'))
  assert.ok(ownerCare.includes('href="/articles/dog-heart-disease-activity-assessment"'))
  assert.ok(!ownerCare.includes('href="/articles/dog-mmvd-b1-b2-staging-treatment-evidence"'))
  assert.ok(main.slice(professionalStart).includes('href="/articles/dog-mmvd-b1-b2-staging-treatment-evidence"'))

  for (const { link } of editorialArticleCards) {
    assert.ok(main.includes(`href="${link}"`), `article index is missing ${link}`)
  }
})

test('restored articles are discoverable in initial HTML and have canonical pages and sitemap entries', () => {
  const routes = [
    ...['dog-cough', 'breathing-difficulty', 'pet-syncope', 'cat-hindlimb-emergency',
      'cardiac-physical-exam', 'chest-xray', 'pet-ecg', 'nt-probnp', 'feline-hcm',
      'canine-dcm', 'canine-heartworm', 'pet-arrhythmia', 'congenital-heart-disease',
      'pulmonary-hypertension', 'cardiorenal-syndrome', 'cardiac-medication'].map((slug) => `/guides/${slug}`),
    ...['young-dog-bradyarrhythmia-ecg-case', 'dog-cough-heart-disease-guide',
      'feline-transient-myocardial-thickening', 'euthyroid-sick-syndrome-heart-disease',
      'pet-fainting-first-aid'].map((slug) => `/articles/media/${slug}`)
  ]
  const index = readMain(read(routeHtmlPath('/articles')))
  const sitemap = read('dist/sitemap.xml')
  for (const route of routes) {
    assert.ok(index.includes(`href="${route}"`), `article index is missing ${route}`)
    assert.ok(fs.existsSync(path.join(root, routeHtmlPath(route))), `${route} was not generated`)
    const html = read(routeHtmlPath(route))
    assert.equal(readCanonical(html), `https://cardiospecialvh.tw${route}`)
    assert.ok(sitemap.includes(`<loc>https://cardiospecialvh.tw${route}</loc>`))
    assert.ok(stripMarkup(readMain(html)).length > 400, `${route} lacks article content`)
    assert.ok(readSchemas(html).some((schema) => schema['@type'] === 'Article'), `${route} lacks Article schema`)
  }
})

test('medical reference links and guide FAQs are available before JavaScript', () => {
  const entries = [
    ...Object.entries(staticArticleSeo),
    ...Object.values(seoContentPages).map((page) => [page.path, page]),
    ...[...careArticles, ...mediaArticles].map((article) => [getArticlePath(article), article])
  ]
  for (const [route, article] of entries) {
    const main = readMain(read(routeHtmlPath(route)))
    for (const source of article.sources || []) {
      const escapedUrl = source.url.replaceAll('&', '&amp;')
      assert.ok(main.includes(`href="${escapedUrl}"`), `${route} hides reference ${source.url}`)
    }
    if (route.startsWith('/guides/')) {
      for (const faq of article.faqs) assert.ok(main.includes(faq.answer), `${route} hides FAQ answers`)
    }
    assert.ok(!main.includes('undefined'), `${route} leaks an absent optional field`)
  }
})

test('static homepage exposes the canonical full address', () => {
  const homepage = read('dist/index.html')

  assert.ok(homepage.includes(clinicAddress))
})

test('public and production sitemaps come from one generated source', () => {
  const publicSitemap = read('public/sitemap.xml')
  const productionSitemap = read('dist/sitemap.xml')

  assert.equal(publicSitemap, productionSitemap)
  assert.ok(!productionSitemap.includes('<priority>'))
  assert.match(
    productionSitemap,
    /<loc>https:\/\/cardiospecialvh\.tw\/<\/loc>\s*<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/
  )
})

test('static SEO routes use clean directory URLs without duplicate html copies', () => {
  for (const route of staticArticleRoutes) {
    const duplicatePath = path.join(root, 'dist', `${route.replace(/^\//, '')}.html`)
    assert.equal(fs.existsSync(duplicatePath), false, `${route}.html should not be emitted`)
  }
})

test('important article routes expose substantial initial HTML and internal links', () => {
  for (const route of staticArticleRoutes) {
    const html = read(routeHtmlPath(route))
    const main = html.match(/<main class="seo-static-page">([\s\S]*?)<\/main>/)?.[1] || ''
    const internalLinks = [...main.matchAll(/<a href="\/(?!\/)/g)]

    assert.ok(stripMarkup(main).length >= 600, `${route} initial HTML is too thin`)
    assert.ok(internalLinks.length >= 2, `${route} needs at least two internal links`)
    assert.match(main, /<h2>/, `${route} needs semantic section headings`)
  }
})

test('article data exposes named authors or a reviewer, sources, dates, and related links', () => {
  const articles = [...Object.values(staticArticleSeo), ...careArticles, ...mediaArticles]

  for (const article of articles) {
    const label = article.slug || article.title
    const hasReviewer = Boolean(article.reviewer?.name && article.reviewer?.path)
    const hasAuthors = Boolean(article.authors?.length)
    assert.ok(hasReviewer || hasAuthors, `${label} needs named authors or a reviewer`)
    for (const author of article.authors || []) {
      assert.ok(author.name && author.title && author.path, `${label} has an incomplete author`)
      assert.match(author.path, /^\/doctor\/[^/]+$/, `${label} author must link to a doctor profile`)
    }
    if (article.reviewer) {
      assert.ok(hasReviewer, `${label} has an incomplete reviewer`)
    }
    assert.ok(article.sources?.length > 0, `${label} sources are missing`)
    assert.ok(article.relatedLinks?.length >= 2, `${label} related links are missing`)
    assert.ok(article.modifiedDate || article.updatedDate || article.date, `${label} update date is missing`)

    for (const source of article.sources) {
      assert.ok(source.publisher && source.title && source.url, `${label} has an incomplete source`)
      assert.match(source.url, /^https:\/\//, `${label} source URL must use HTTPS`)
    }
  }
})

test('product image loading keeps the first image eager and defers later images', () => {
  const products = read('src/components/Products.vue')
  const card = read('src/components/products/ProductComparisonCard.vue')

  assert.ok(products.includes("loading: 'eager'"))
  assert.ok(products.includes("loading: 'lazy'"))
  assert.ok(card.includes(':loading="product.loading"'))
  assert.ok(card.includes(':fetchpriority="product.fetchpriority"'))
})

test('LikeWater initial HTML includes the styled product page and native media controls', () => {
  const html = read(routeHtmlPath('/ohtrust'))
  const main = readMain(html)
  const stylesheet = html.match(/href="(\/assets\/OHTrust-[^"]+\.css)"/)?.[1]
  assert.match(html, /class="ohtrust-page"/)
  assert.ok(stylesheet, 'LikeWater style must load with the initial document')
  const scope = html.match(/class="ohtrust-page"[^>]*\b(data-v-[\da-f]+)/)?.[1]
  assert.ok(scope && read('dist' + stylesheet).includes(`[${scope}]`), 'Initial markup must use the compiled CSS scope')
  assert.equal((main.match(/<img\b/g) || []).length, 21)
  assert.equal((main.match(/<video\b[^>]*\bcontrols\b/g) || []).length, 2)
  assert.equal((main.match(/class="report-link"/g) || []).length, 7)
  assert.match(main, /<details\b[^>]*id="evidence-dossier"/)
  assert.doesNotMatch(main, /class="video-play"/)
  assert.match(html, /vite:preloadError/)
})

test('PetVoice product page exposes substantial initial HTML for Taiwan product intent', () => {
  const html = read(routeHtmlPath('/petvoice'))
  const main = html.match(/<main class="seo-static-page">([\s\S]*?)<\/main>/)?.[1] || ''
  const h2Count = [...main.matchAll(/<h2>/g)].length
  const internalLinks = [...main.matchAll(/<a href="\/(?!\/)/g)]

  assert.ok(stripMarkup(main).length >= 1200, 'PetVoice initial HTML is too thin')
  assert.ok(h2Count >= 5, `PetVoice needs at least five H2 headings, found ${h2Count}`)
  assert.ok(internalLinks.length >= 3, 'PetVoice needs at least three internal links')
  assert.match(main, /PetVoice 台灣購買與保固說明/)
  assert.match(main, /台灣地區由專心動物醫院代理/)
  assert.match(main, /一年保固/)
  assert.match(main, /2026 年內購買採一次性買斷制/)
})

test('PetVoice product and media article keep distinct intent and self-referencing canonicals', () => {
  const productHtml = read(routeHtmlPath('/petvoice'))
  const mediaPath = '/articles/media/petvoice-home-monitoring'
  const mediaHtml = read(routeHtmlPath(mediaPath))

  assert.match(readTitle(productHtml), /^PetVoice 台灣/)
  assert.match(readH1(productHtml), /^PetVoice 台灣/)
  assert.equal(readCanonical(productHtml), 'https://cardiospecialvh.tw/petvoice')

  assert.match(readTitle(mediaHtml), /專心動物醫院導入 PetVoice/)
  assert.match(readH1(mediaHtml), /專心動物醫院導入 PetVoice/)
  assert.equal(
    readCanonical(mediaHtml),
    'https://cardiospecialvh.tw/articles/media/petvoice-home-monitoring'
  )

  assert.notEqual(readTitle(productHtml), readTitle(mediaHtml))
  assert.notEqual(readH1(productHtml), readH1(mediaHtml))
  assert.notEqual(readDescription(productHtml), readDescription(mediaHtml))
})

test('PetVoice product schema exposes product, trust, FAQ, and breadcrumb entities', () => {
  const schemas = readSchemas(read(routeHtmlPath('/petvoice')))
  const product = schemas.find((schema) => schema['@type'] === 'Product')
  const webpage = schemas.find((schema) => schema['@type'] === 'WebPage')

  assert.ok(product, 'PetVoice Product schema is missing')
  assert.ok(webpage, 'PetVoice WebPage schema is missing')
  assert.ok(schemas.some((schema) => schema['@type'] === 'FAQPage'), 'PetVoice FAQPage schema is missing')
  assert.ok(
    schemas.some((schema) => schema['@type'] === 'BreadcrumbList'),
    'PetVoice BreadcrumbList schema is missing'
  )
  assert.equal(webpage.dateModified, '2026-08-08')
  assert.equal(webpage.reviewedBy?.name, '專心動物醫院醫療團隊')
  assert.ok(webpage.citation?.length >= 2, 'PetVoice WebPage needs at least two official citations')
  assert.ok(product.additionalProperty?.length >= 5, 'PetVoice Product needs visible feature properties')
})

test('PetVoice media article exposes article-specific FAQ, citations, and product link', () => {
  const route = '/articles/media/petvoice-home-monitoring'
  const html = read(routeHtmlPath(route))
  const schemas = readSchemas(html)
  const article = schemas.find((schema) => schema['@type'] === 'Article')
  const main = html.match(/<main class="seo-static-page">([\s\S]*?)<\/main>/)?.[1] || ''

  assert.ok(article, 'PetVoice media Article schema is missing')
  assert.ok(schemas.some((schema) => schema['@type'] === 'FAQPage'), 'PetVoice media FAQPage schema is missing')
  assert.equal(article.reviewedBy?.['@type'], 'Organization')
  assert.equal(article.reviewedBy?.name, '專心動物醫院醫療團隊')
  assert.ok(article.citation?.length >= 5, 'PetVoice media article needs its authorized media citations')
  assert.ok((main.match(/<h2\b/g) || []).length >= 5, 'PetVoice media article needs semantic section headings')
  assert.match(main, /href="\/petvoice"/)
  assert.match(main, /為什麼專心動物醫院導入 PetVoice/)
})
