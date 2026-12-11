<template>
  <main class="care-library">
    <section class="library-masthead">
      <div class="container">
        <h1>專心犬貓心臟病照護秘笈</h1>
        <p class="masthead-lead">{{ articleDirectoryIntro }}</p>
        <nav class="audience-nav" aria-label="選擇閱讀內容">
          <a href="#owner-care"><i class="bi bi-house-heart" aria-hidden="true"></i> 飼主照護速查</a>
          <a href="#professional-reading"><i class="bi bi-journal-text" aria-hidden="true"></i> 專業文章</a>
        </nav>
      </div>
    </section>

    <section id="owner-care" class="owner-care" aria-labelledby="owner-care-heading">
      <div class="container">
        <h2 id="owner-care-heading">飼主照護速查</h2>
        <aside class="emergency-note" aria-labelledby="emergency-note-heading">
          <i class="bi bi-exclamation-triangle" aria-hidden="true"></i>
          <div>
            <h3 id="emergency-note-heading">{{ emergencyCare.title }}</h3>
            <p>{{ emergencyCare.description }}</p>
          </div>
          <a :href="emergencyCare.link">{{ emergencyCare.linkLabel }} <i class="bi bi-arrow-up-right" aria-hidden="true"></i></a>
        </aside>

        <div class="quick-care-grid">
          <details v-for="topic in quickCareAnswers" :key="topic.link" class="quick-care-card">
            <summary>
              <i :class="['bi', topic.icon, 'quick-care-icon']" aria-hidden="true"></i>
              <span><strong>{{ topic.title }}</strong><small>{{ topic.hint }}</small></span>
              <i class="bi bi-chevron-down quick-care-chevron" aria-hidden="true"></i>
            </summary>
            <div class="quick-care-answer">
              <p>{{ topic.answer }}</p>
              <RouterLink :to="topic.link">{{ topic.linkLabel }} <i class="bi bi-arrow-right" aria-hidden="true"></i></RouterLink>
              <p class="quick-care-source">參考 <a :href="topic.source.url">{{ topic.source.name }}</a></p>
            </div>
          </details>
        </div>

        <div class="owner-care-groups">
          <details v-for="group in ownerCareGroups" :key="group.title" class="owner-care-group">
            <summary>{{ group.title }} <i class="bi bi-chevron-down" aria-hidden="true"></i></summary>
            <ul>
              <li v-for="article in group.cards" :key="article.link">
                <RouterLink :to="article.link">{{ article.title }} <i class="bi bi-arrow-right" aria-hidden="true"></i></RouterLink>
              </li>
            </ul>
          </details>
        </div>
      </div>
    </section>

    <section id="professional-reading" class="professional-library" aria-labelledby="professional-heading">
      <div class="container professional-intro">
        <h2 id="professional-heading">專業文章</h2>
        <p>深入閱讀疾病分期、檢查判讀、治療證據、臨床案例與媒體專題。</p>
      </div>

      <section class="library-tools" aria-label="專業文章搜尋與分類">
        <div class="container tools-layout">
          <label class="search-field">
            <i class="bi bi-search" aria-hidden="true"></i>
            <span class="visually-hidden">搜尋專業文章</span>
            <input
              v-model.trim="query"
              type="search"
              placeholder="搜尋專業文章，例如 MMVD、心臟超音波"
            />
          </label>

          <nav class="category-nav" aria-label="專業文章分類">
            <button
              v-for="category in categories"
              :key="category"
              type="button"
              :class="{ active: selectedCategory === category }"
              :aria-pressed="selectedCategory === category"
              @click="selectedCategory = category"
            >
              {{ category }}
            </button>
          </nav>
        </div>
      </section>

      <section v-if="latestArticle && !query && selectedCategory === '全部'" class="editorial-overview" aria-labelledby="latest-article-heading">
        <div class="container editorial-layout">
          <div class="latest-story">
            <p class="section-kicker">最新文章</p>
            <RouterLink :to="latestArticle.link" class="editorial-feature">
              <div class="feature-media">
                <img
                  :src="latestArticle.image"
                  :alt="latestArticle.title"
                  width="720"
                  height="480"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="feature-copy">
                <div class="article-meta">
                  <span>{{ latestArticle.category }}</span>
                  <time v-if="latestArticle.date" :datetime="latestArticle.date">
                    {{ formatDate(latestArticle.date) }}
                  </time>
                </div>
                <h3 id="latest-article-heading">{{ latestArticle.title }}</h3>
                <p>{{ latestArticle.description }}</p>
                <span class="text-link">閱讀文章 <i class="bi bi-arrow-right" aria-hidden="true"></i></span>
              </div>
            </RouterLink>
          </div>

          <aside class="monthly-focus" aria-labelledby="monthly-focus-heading">
            <p id="monthly-focus-heading" class="section-kicker">延伸閱讀</p>
            <RouterLink v-for="article in monthlyFocus" :key="article.link" :to="article.link">
              <div class="focus-image">
                <img
                  :src="article.image"
                  :alt="article.title"
                  width="180"
                  height="120"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="focus-copy">
                <h4>{{ article.title }}</h4>
                <div class="article-meta">
                  <span>{{ article.category }}</span>
                  <time v-if="article.date" :datetime="article.date">{{ formatDate(article.date) }}</time>
                </div>
              </div>
            </RouterLink>
          </aside>
        </div>
      </section>

      <section id="article-library" class="guide-section" aria-labelledby="article-library-heading">
        <div class="container">
          <header class="section-heading">
            <div>
              <h3 id="article-library-heading">
                {{ selectedCategory === '全部' ? '全部專業文章' : selectedCategory }}
              </h3>
            </div>
            <p role="status">共 {{ filteredArticles.length }} 篇</p>
          </header>

          <div v-if="filteredArticles.length" class="article-list">
            <RouterLink v-for="article in filteredArticles" :key="article.link" :to="article.link" class="article-row">
              <div class="article-thumb">
                <img
                  :src="article.image"
                  :alt="article.title"
                  width="300"
                  height="200"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="article-row-copy">
                <div class="article-meta">
                  <span>{{ article.category }}</span>
                  <time v-if="article.date" :datetime="article.date">{{ formatDate(article.date) }}</time>
                </div>
                <h4>{{ article.title }}</h4>
                <p>{{ article.description }}</p>
              </div>
              <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
            </RouterLink>
          </div>

          <div v-else class="empty-state">
            <h4>找不到符合的專業文章</h4>
            <p>請嘗試其他關鍵字，或選擇不同分類。</p>
            <button type="button" @click="resetFilters">清除搜尋條件</button>
          </div>
        </div>
      </section>
    </section>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { articleDirectoryIntro, emergencyCare, quickCareAnswers, ownerCareGroups, professionalArticles } from '../data/articleDirectory.js'

const query = ref('')
const selectedCategory = ref('全部')

const categories = ['全部', ...new Set(professionalArticles.map(article => article.category))]
const latestArticle = professionalArticles[0]
const monthlyFocus = professionalArticles.slice(1, 4)

const filteredArticles = computed(() => {
  const keyword = query.value.toLocaleLowerCase('zh-TW')

  return professionalArticles.filter((article) => {
    const matchesCategory = selectedCategory.value === '全部' || article.category === selectedCategory.value
    const searchable = `${article.title} ${article.category} ${article.description}`.toLocaleLowerCase('zh-TW')
    return matchesCategory && (!keyword || searchable.includes(keyword))
  })
})

const resetFilters = () => {
  query.value = ''
  selectedCategory.value = '全部'
}

const formatDate = (date) => date?.replaceAll('-', '.') || ''
</script>

<style scoped>
.care-library {
  --ink: var(--brand-ink);
  --muted: var(--brand-muted);
  --line: var(--brand-line);
  overflow-x: clip;
  background: #fff;
  color: var(--ink);
  text-align: left;
}

.care-library,
.care-library * {
  box-sizing: border-box;
  min-width: 0;
}

.care-library a {
  color: inherit;
  text-decoration: none;
}

.library-masthead {
  padding: 2rem 0 1.35rem;
  border-bottom: 1px solid var(--line);
}

.library-masthead h1 {
  margin: 0;
  font-size: clamp(1.85rem, 5vw, 3.1rem);
  font-weight: 900;
  line-height: 1.15;
}

.masthead-lead,
.professional-intro p {
  margin: 0.6rem 0 0;
  color: var(--muted);
  line-height: 1.65;
}

.audience-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 0.95rem;
}

.audience-nav a,
.emergency-note a {
  display: inline-flex;
  width: fit-content;
  min-height: 44px;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.85rem;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: white;
  color: var(--brand-secondary-dark);
  font-size: 0.9rem;
  font-weight: 800;
}

.audience-nav a:first-child {
  background: var(--brand-secondary-dark);
  color: white;
}

.audience-nav a:hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.owner-care,
.professional-library,
.guide-section {
  scroll-margin-top: 98px;
}

.owner-care {
  padding: 1.5rem 0 2rem;
  background: #f4f7f3;
}

.owner-care h2,
.professional-intro h2 {
  margin: 0;
  font-size: clamp(1.45rem, 3vw, 2rem);
  font-weight: 900;
}

.emergency-note {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.65rem 0.95rem;
  margin: 0.8rem 0;
  padding: 0.9rem 1rem;
  border: 1px solid #efc9bf;
  border-left: 4px solid #ae4933;
  border-radius: 8px;
  background: #fff5f0;
  color: #722b1e;
}

.emergency-note > i {
  align-self: start;
  font-size: 1.15rem;
}

.emergency-note h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 900;
}

.emergency-note p {
  margin: 0.2rem 0 0;
  font-size: 0.92rem;
  line-height: 1.55;
}

.emergency-note a {
  border-color: #efc9bf;
  color: inherit;
}

.emergency-note a:hover {
  background: #fbe6dd;
}

.quick-care-grid,
.owner-care-groups {
  display: grid;
  align-items: start;
  gap: 0.65rem;
}

.quick-care-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.owner-care-groups {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-top: 0.65rem;
}

.quick-care-card,
.owner-care-group {
  border: 1px solid var(--line);
  border-radius: 8px;
  background: white;
}

.quick-care-card summary,
.owner-care-group summary {
  display: grid;
  align-items: center;
  gap: 0.75rem;
  padding: 0.8rem 0.9rem;
  cursor: pointer;
  list-style: none;
}

.quick-care-card summary::-webkit-details-marker,
.owner-care-group summary::-webkit-details-marker {
  display: none;
}

.quick-care-card summary {
  grid-template-columns: auto minmax(0, 1fr) auto;
  min-height: 72px;
}

.quick-care-card summary:hover,
.owner-care-group summary:hover {
  background: var(--brand-primary-soft);
  border-radius: 7px;
}

.quick-care-card[open] .quick-care-chevron,
.owner-care-group[open] summary > i {
  transform: rotate(180deg);
}

.quick-care-icon {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border-radius: 8px;
  background: var(--brand-primary-soft);
  color: var(--brand-secondary-dark);
  font-size: 1.1rem;
}

.quick-care-card summary strong,
.quick-care-card summary small {
  display: block;
}

.quick-care-card summary strong {
  font-size: 1.05rem;
  font-weight: 900;
}

.quick-care-card summary small {
  margin-top: 0.1rem;
  color: var(--muted);
  font-size: 0.82rem;
}

.quick-care-answer {
  padding: 0.15rem 0.9rem 0.75rem;
  line-height: 1.65;
}

.quick-care-answer p {
  margin: 0;
}

.quick-care-answer > a {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  color: var(--brand-secondary-dark);
  font-weight: 800;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.quick-care-source {
  color: var(--muted);
  font-size: 0.78rem;
}

.quick-care-source a {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.owner-care-group summary {
  grid-template-columns: 1fr auto;
  min-height: 48px;
  color: var(--brand-secondary-dark);
  font-size: 0.92rem;
  font-weight: 900;
}

.owner-care-group ul {
  margin: 0;
  padding: 0 0.9rem 0.25rem;
  list-style: none;
}

.owner-care-group li {
  border-top: 1px solid var(--line);
}

.owner-care-group li a {
  display: flex;
  min-height: 44px;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  padding: 0.42rem 0;
  font-size: 0.9rem;
  line-height: 1.45;
}

.owner-care-group li a:hover {
  color: var(--brand-secondary-dark);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.professional-library {
  border-top: 1px solid var(--line);
}

.professional-intro {
  padding-top: 1.5rem;
  padding-bottom: 0.9rem;
}

.section-kicker {
  margin: 0 0 0.55rem;
  color: var(--brand-secondary);
  font-size: 0.8rem;
  font-weight: 900;
}

.care-library :is(a, button, summary):focus-visible,
.search-field:focus-within {
  outline: 2px solid var(--brand-secondary-dark);
  outline-offset: 3px;
}

.library-tools {
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.98);
}

.tools-layout {
  display: grid;
  grid-template-columns: minmax(320px, 0.75fr) minmax(0, 1.25fr);
  gap: 1rem;
  align-items: center;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.search-field {
  display: flex;
  gap: 0.7rem;
  align-items: center;
  min-height: 44px;
  padding: 0 0.9rem;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
}

.search-field i {
  color: var(--brand-secondary);
}

.search-field input {
  width: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--ink);
  font-size: 0.87rem;
}

.category-nav {
  display: flex;
  gap: 0.25rem;
  flex-wrap: wrap;
  justify-content: flex-start;
  overflow-x: auto;
}

.category-nav button {
  flex: 0 0 auto;
  min-height: 44px;
  padding: 0.52rem 0.65rem;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 800;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.category-nav button:hover,
.category-nav button.active {
  border-color: var(--line);
  background: var(--brand-primary-soft);
  color: var(--brand-secondary-dark);
}

.editorial-overview {
  padding: 2.4rem 0 2rem;
}

.editorial-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(330px, 0.65fr);
  gap: 2.5rem;
}

.latest-story>.section-kicker,
.monthly-focus>.section-kicker {
  margin-bottom: 0.8rem;
}

.editorial-feature {
  display: grid;
  grid-template-columns: minmax(300px, 0.96fr) minmax(0, 1.04fr);
  gap: 1.55rem;
  align-items: center;
}

.feature-media,
.focus-image,
.article-thumb {
  overflow: hidden;
  border-radius: 8px;
  background: var(--brand-primary-soft);
}

.feature-media {
  aspect-ratio: 3 / 2;
}

.feature-media img,
.focus-image img,
.article-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.25s ease;
}

.editorial-feature:hover img,
.monthly-focus a:hover img,
.article-row:hover img {
  transform: scale(1.025);
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 0.8rem;
  align-items: center;
  color: var(--muted);
  font-size: 0.73rem;
  line-height: 1.35;
}

.article-meta span {
  color: var(--brand-secondary);
  font-weight: 900;
}

.feature-copy h3 {
  margin: 0.65rem 0 0;
  font-size: clamp(1.45rem, 2.6vw, 2rem);
  font-weight: 900;
  line-height: 1.35;
}

.feature-copy p {
  margin: 0.8rem 0 0;
  color: var(--muted);
  line-height: 1.7;
}

.text-link {
  display: inline-flex;
  gap: 0.55rem;
  align-items: center;
  margin-top: 1rem;
  color: var(--brand-secondary);
  font-size: 0.84rem;
  font-weight: 900;
}

.monthly-focus {
  padding-left: 2rem;
  border-left: 1px solid var(--line);
}

.monthly-focus a {
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr);
  gap: 0.85rem;
  align-items: center;
  padding: 0.8rem 0;
  border-bottom: 1px solid var(--line);
}

.focus-image {
  aspect-ratio: 3 / 2;
}

.focus-copy h4 {
  display: -webkit-box;
  overflow: hidden;
  margin: 0 0 0.5rem;
  font-size: 0.96rem;
  font-weight: 900;
  line-height: 1.4;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.guide-section {
  padding: 2rem 0 3.6rem;
}

.section-heading {
  display: flex;
  gap: 2rem;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--line);
}

.section-heading h3 {
  margin: 0;
  font-size: clamp(1.7rem, 3vw, 2.35rem);
  font-weight: 900;
  line-height: 1.2;
}

.section-heading>p {
  max-width: 510px;
  margin: 0 0 0.15rem;
  color: var(--muted);
  line-height: 1.6;
}

.article-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 2.5rem;
}

.article-row {
  position: relative;
  display: grid;
  grid-template-columns: 142px minmax(0, 1fr) 20px;
  gap: 1rem;
  align-items: center;
  min-height: 140px;
  padding: 1.05rem 0;
  border-bottom: 1px solid var(--line);
}

.article-thumb {
  aspect-ratio: 3 / 2;
}

.article-row-copy h4 {
  display: -webkit-box;
  overflow: hidden;
  margin: 0.45rem 0 0;
  font-size: 1.02rem;
  font-weight: 900;
  line-height: 1.4;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.article-row-copy p {
  display: -webkit-box;
  overflow: hidden;
  margin: 0.45rem 0 0;
  color: var(--muted);
  font-size: 0.84rem;
  line-height: 1.55;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.article-row>i {
  color: var(--brand-secondary);
  font-size: 0.9rem;
}

.empty-state {
  padding: 3rem 0;
  text-align: center;
}

.empty-state h4 {
  margin: 0;
  font-size: 1.3rem;
}

.empty-state p {
  margin: 0.55rem 0 0;
  color: var(--muted);
}

.empty-state button {
  margin-top: 1rem;
  padding: 0.7rem 1rem;
  border: 1px solid var(--brand-secondary);
  border-radius: 8px;
  background: #fff;
  color: var(--brand-secondary);
  font-weight: 900;
}

@media (max-width: 1100px) {
  .tools-layout,
  .editorial-layout {
    grid-template-columns: 1fr;
  }

  .monthly-focus {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
    padding: 1.4rem 0 0;
    border-top: 1px solid var(--line);
    border-left: 0;
  }

  .monthly-focus > .section-kicker {
    grid-column: 1 / -1;
    margin: 0;
  }

  .monthly-focus a {
    grid-template-columns: 84px minmax(0, 1fr);
    align-items: start;
  }
}

@media (max-width: 780px) {
  .quick-care-grid,
  .editorial-feature,
  .monthly-focus,
  .article-list {
    grid-template-columns: 1fr;
  }

  .emergency-note {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .emergency-note a {
    grid-column: 2;
  }

  .section-heading {
    align-items: start;
    gap: 0.65rem;
  }
}

@media (max-width: 520px) {
  .library-masthead {
    padding: 1.15rem 0 1rem;
  }

  .masthead-lead {
    font-size: 0.9rem;
  }

  .owner-care {
    padding: 0.95rem 0 1.25rem;
  }

  .emergency-note {
    padding: 0.65rem 0.72rem;
  }

  .emergency-note p {
    font-size: 0.86rem;
  }

  .quick-care-card summary {
    min-height: 59px;
    padding: 0.45rem 0.72rem;
  }

  .owner-care-groups {
    grid-template-columns: 1fr;
  }

  .tools-layout {
    gap: 0.45rem;
  }

  .category-nav {
    flex-wrap: nowrap;
    padding: 4px;
  }

  .editorial-overview {
    padding: 1.4rem 0;
  }

  .monthly-focus a {
    grid-template-columns: 92px minmax(0, 1fr);
    padding: 0.75rem 0;
  }

  .guide-section {
    padding: 1.15rem 0 3rem;
  }

  .article-row {
    grid-template-columns: 100px minmax(0, 1fr) 16px;
    gap: 0.75rem;
    min-height: 108px;
    padding: 0.8rem 0;
  }

  .article-row-copy h4 {
    font-size: 0.94rem;
  }

  .article-row-copy p {
    display: none;
  }
}
</style>
