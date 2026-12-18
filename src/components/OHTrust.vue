<template>
  <div class="ohtrust-page" :style="{ '--lw-anchor-offset': `${storyOffset + 6}px` }">
    <a class="skip-product-link" href="#main-content">跳至主要內容</a>
    <header ref="pageHeader" class="lw-header">
      <div class="lw-header-inner">
        <RouterLink to="/" class="lw-wordmark" aria-label="專心動物醫院首頁">專心動物醫院</RouterLink>
        <nav aria-label="賴瓦特頁面導覽">
          <a href="#story">品牌故事</a>
          <a href="#evidence-dossier">安心實證</a>
          <a href="#daily-use">日常照護</a>
          <a href="#product-detail">產品資訊</a>
        </nav>
      </div>
    </header>

    <main id="main-content" tabindex="-1">
      <section id="product-overview" class="hero" aria-labelledby="product-title">
        <figure class="hero-photo" data-photo-tone="hero">
          <img src="/imgs/likewater/v19/hero.webp" srcset="/imgs/likewater/v19/hero-640.webp 640w, /imgs/likewater/v19/hero.webp 1280w"
            sizes="(max-width: 767px) 100vw, min(58vw, clamp(590px, 93svh - 67px, 820px))" width="1280" height="1926" fetchpriority="high" decoding="async"
            alt="媽媽抱著貴賓犬，手持賴瓦特與清潔毛巾" />
        </figure>
        <div class="hero-inner">
          <div class="hero-copy">
            <h1 id="product-title">賴瓦特 <span>LikeWater</span></h1>
            <p class="hero-slogan">把用心，<br />留在牠的日常。</p>
            <p class="hero-description">犬貓生活空間與用品的清潔護理液。</p>
            <div class="button-row">
              <RouterLink to="/#contact" class="product-button">詢問產品使用 <i class="bi bi-arrow-up-right" aria-hidden="true"></i></RouterLink>
              <a href="#story" class="text-link">往下看品牌故事 <i class="bi bi-arrow-down" aria-hidden="true"></i></a>
            </div>
          </div>
        </div>
      </section>
      <div class="brand-ribbon">
        <p>生活空間・外出用品・日常接觸表面</p>
        <a href="#daily-use" class="text-link">看日常照護 <i class="bi bi-arrow-down" aria-hidden="true"></i></a>
      </div>

      <section id="evidence-dossier" class="report-section" aria-labelledby="report-title">
        <span id="reports" class="legacy-anchor" aria-hidden="true"></span>
        <div class="evidence-dossier-layout">
          <aside class="evidence-summary">
            <p class="section-kicker">原始檢測報告</p>
            <h2 id="report-title">六份原始報告</h2>
            <p>共六份原始報告，包含五份生物相容性評估與一份 SGS 抗菌測試。結果限於各自載明的試驗條件、樣品、模型與觀察時間。</p>
            <a href="#use-and-limits" class="text-link">閱讀報告的適用範圍 <i class="bi bi-arrow-right" aria-hidden="true"></i></a>
          </aside>
          <div class="report-records">
            <p class="report-guide">展開查看方法與結果，或直接開啟完整 PDF。</p>
            <article v-for="report in reports" :key="report.reportNumber" class="report-record">
              <details class="report-details">
                <summary>
                  <span class="report-sequence">{{ report.sequence }}</span>
                  <span class="report-heading"><strong>{{ report.name }}</strong><span>{{ report.englishName }}</span></span>
                  <i class="bi bi-plus-lg" aria-hidden="true"></i>
                </summary>
                <div class="report-content">
                  <dl class="report-meta-grid">
                    <div><dt>報告編號</dt><dd>{{ report.reportNumber }}</dd></div>
                    <div><dt>標準</dt><dd>{{ report.standard }}</dd></div>
                    <div><dt>模型與方法</dt><dd>{{ report.model }}</dd></div>
                  </dl>
                  <div class="report-result"><strong>報告結果</strong><p>{{ report.finding }}</p></div>
                </div>
              </details>
              <a :href="report.link" class="report-link" target="_blank" rel="noopener noreferrer"
                :aria-label="`開啟 ${report.name}（${report.englishName}）PDF 報告`">開啟 PDF <i class="bi bi-arrow-up-right" aria-hidden="true"></i></a>
            </article>
          </div>
        </div>
      </section>

      <section id="science" class="science" aria-labelledby="science-title">
        <div class="lw-wrap">
          <div class="split lab-intro">
            <div>
              <p class="section-kicker">TWO YEARS OF CARE</p>
              <h2 id="science-title">兩年的研發<br />從日常需求到實驗室檢測</h2>
              <p>五份生物相容性評估與一份 SGS 抗菌測試，附上試驗方法、結果與原始報告。</p>
            </div>
            <figure class="photo bottle-photo"><img src="/imgs/likewater/v19/bottle.webp" width="900" height="1352"
              loading="lazy" decoding="async" alt="賴瓦特清潔護理液的正面瓶身" /></figure>
          </div>

          <ul class="proof-list">
            <li><strong>細胞毒性</strong><span>體外細胞反應評估</span></li>
            <li><strong>皮內刺激</strong><span>觀察紅斑與水腫反應</span></li>
            <li><strong>皮膚致敏</strong><span>評估試驗模型的皮膚反應</span></li>
          </ul>
          <p class="note">生物相容性試驗各有特定樣品、模型與觀察時間，使用仍須依產品標示。</p>

          <div class="split lab-results">
            <div>
              <p class="section-kicker">LABORATORY EVIDENCE</p>
              <p class="lab-value" aria-hidden="true">&gt;99.9%</p>
              <h3>SGS 抗菌試驗</h3>
              <p>送測樣品在實驗室作用 30 分鐘後，以下三種試驗菌的減菌率均超過 99.9%。</p>
              <table class="lab-table">
                <thead><tr><th scope="col">SGS 檢測項目</th><th scope="col">減菌率</th></tr></thead>
                <tbody>
                  <tr><th scope="row">大腸桿菌</th><td>&gt;99.9%</td></tr>
                  <tr><th scope="row">克雷白氏肺炎菌</th><td>&gt;99.9%</td></tr>
                  <tr><th scope="row">綠膿桿菌</th><td>&gt;99.9%</td></tr>
                  <tr><th scope="row">金黃色葡萄球菌</th><td>98.0%</td></tr>
                </tbody>
              </table>
              <p class="note">SGS 報告 PUG26900885，結果限於送測樣品與試驗條件。</p>
              <a href="#evidence-dossier" class="text-link">查閱六份原始 PDF <i class="bi bi-arrow-up" aria-hidden="true"></i></a>
            </div>
            <figure class="photo"><img src="/imgs/likewater/v19/cat-bottles.webp" width="1200" height="800"
              loading="lazy" decoding="async" alt="貓咪躺在三瓶賴瓦特清潔護理液旁邊" /></figure>
          </div>
        </div>
      </section>

      <section id="story" class="lw-wrap origin" aria-labelledby="story-title">
        <div class="split">
          <div>
            <p class="section-kicker">BAOBU · THE BEGINNING</p>
            <p class="story-number" aria-hidden="true">15 <span>個月</span></p>
            <h2 id="story-title">15 個月，<br />媽媽的溫柔堅持</h2>
            <p>患有心臟病的寶晡，洗澡時容易因激動而昏倒。從等待心臟手術到術後恢復，整整一年又三個月沒有洗過澡。</p>
            <p>媽媽希望寶晡能在熟悉的家裡，乾乾淨淨、舒舒服服地生活。這個心願，成為賴瓦特的起點。</p>
          </div>
          <div class="origin-photos">
            <figure class="photo" data-photo-tone="warm"><img src="/imgs/likewater/v19/baobu-play.webp" width="1200" height="800"
              loading="lazy" decoding="async" alt="媽媽陪寶晡與 Bui 兒在沙發上玩玩具" /></figure>
            <figure class="photo origin-portrait"><img src="/imgs/likewater/v19/baobu-portrait.webp" width="880" height="1320"
              loading="lazy" decoding="async" alt="陽光下微笑的寶晡，身旁有賴瓦特與清潔毛巾" /></figure>
          </div>
        </div>
      </section>

      <section id="everyday-scenes" ref="storySection" class="story-section" :class="{ 'is-scroll-enhanced': scrollEnhanced }"
        :style="{ '--story-progress': storyProgress, '--story-offset': `${storyOffset}px` }" aria-labelledby="story-scenes-title">
        <div class="lw-wrap">
          <div class="story-intro">
            <div>
              <p class="section-kicker">牠們的日常</p>
              <h2 id="story-scenes-title">陪伴牠的每一天</h2>
            </div>
            <a href="#daily-use" class="text-link">直接看使用方式 <i class="bi bi-arrow-down" aria-hidden="true"></i></a>
          </div>
          <div class="story-layout">
            <div class="story-track">
              <article v-for="(scene, index) in storyScenes" :id="scene.id" :key="scene.id" class="story-step"
                :class="{ 'is-active': activeScene === index }">
                <span v-if="scene.id === 'environment'" id="scene-carrier" class="legacy-anchor" aria-hidden="true"></span>
                <div class="story-step-copy">
                  <h3>{{ scene.title }}</h3>
                  <p>{{ scene.description }}</p>
                  <p class="scene-note">{{ scene.note }}</p>
                </div>
                <figure class="story-inline-photo photo" :data-photo-tone="scene.photoTone">
                  <img :src="scene.image" :width="scene.width" :height="scene.height" :alt="scene.alt"
                    loading="lazy" decoding="async" />
                </figure>
              </article>
            </div>
            <div v-if="scrollEnhanced" class="story-stage" aria-hidden="true">
              <figure v-for="(scene, index) in storyScenes" :key="scene.id" class="story-frame" :data-photo-tone="scene.photoTone"
                :class="{ 'is-active': activeScene === index }">
                <img :src="scene.image" :width="scene.width" :height="scene.height" alt="" decoding="async" loading="lazy" />
              </figure>
              <div class="story-stage-caption">
                <span>{{ activeScene + 1 }} / {{ storyScenes.length }}</span>
                <span>{{ storyScenes[activeScene].name }}</span>
              </div>
              <div class="story-progress"><span></span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="daily-use" class="daily" aria-labelledby="daily-title">
        <div class="lw-wrap">
          <p class="section-kicker">EVERYDAY MOMENTS</p>
          <h2 id="daily-title">愛玩，就盡情玩吧！</h2>
          <div class="staggered-photos">
            <figure>
              <div class="photo"><img src="/imgs/likewater/v19/cat-bottles.webp" width="1200" height="800"
                loading="lazy" decoding="async" alt="貓咪在沙發上休息，旁邊擺著賴瓦特清潔護理液" /></div>
              <figcaption><h3>貓咪也有自己的潔癖</h3><p>清潔睡墊與日常用品時，保持環境通風。</p></figcaption>
            </figure>
            <figure>
              <div class="photo stroller-photo" data-photo-tone="warm"><img src="/imgs/likewater/v19/stroller.webp" width="1000" height="1500"
                loading="lazy" decoding="async" alt="長毛臘腸犬坐在外出推車裡，旁邊放著賴瓦特與毛巾" /></div>
              <figcaption><h3>把快樂帶回家</h3><p>散步回家後，擦拭毛孩常用的外出用品。</p></figcaption>
            </figure>
          </div>
          <span id="scene-pet-space" class="legacy-anchor" aria-hidden="true"></span>
          <div id="use-and-limits" class="care-note">
            <h3>使用與注意事項</h3>
            <p>請依產品標示使用，避免直接朝眼、口、鼻噴灑。術後、患有皮膚病或心肺疾病的毛孩，請先向獸醫師確認適合的照護方式。</p>
            <details class="boundary-details">
              <summary>檢測結果的適用範圍 <i class="bi bi-plus-lg" aria-hidden="true"></i></summary>
              <div class="evidence-boundary-grid">
                <div><h4>報告可以支持</h4><ul><li v-for="claim in supportedClaims" :key="claim">{{ claim }}</li></ul></div>
                <div><h4>報告不能代表</h4><ul><li v-for="claim in unsupportedClaims" :key="claim">{{ claim }}</li></ul></div>
              </div>
              <p class="note">頁面摘要如與原始資料不同，以原始 PDF 報告為準。</p>
            </details>
          </div>
        </div>
      </section>

      <section id="scene-surfaces" class="fresh" aria-labelledby="fresh-title">
        <figure class="photo"><img src="/imgs/likewater/v19/spray.webp" width="1200" height="799"
          loading="lazy" decoding="async" alt="賴瓦特瓶身和噴頭的特寫" /></figure>
        <div class="fresh-copy">
          <p class="section-kicker">FRESH EVERY DAY</p>
          <h2 id="fresh-title">清潔・除臭<br />把清新留在日常</h2>
          <p>從睡墊、推車到常接觸的生活用品，依產品標示擦拭，讓整理毛孩的生活空間更方便。</p>
        </div>
      </section>

      <section class="family" aria-labelledby="family-title">
        <div class="lw-wrap">
          <p class="section-kicker">BAOBU &amp; BUI</p>
          <h2 id="family-title">兩顆心，<br />依然為幸福跳動</h2>
          <p>兩個孩子都曾經歷開心手術。午後的陽光、沙發上的玩耍、媽媽的懷抱，都是格外珍惜的幸福。</p>
        </div>
        <figure class="photo family-photo" data-photo-tone="warm"><img src="/imgs/likewater/v19/family.webp" width="1600" height="1064"
          loading="lazy" decoding="async" alt="媽媽與寶晡、Bui 兒一起在沙發上玩耍" /></figure>
        <p class="verse">願每一個平凡的今天，都有你們在。</p>
      </section>

      <section id="product-detail" class="lw-wrap split product" aria-labelledby="detail-title">
        <figure class="photo bottle-photo"><img src="/imgs/likewater/v19/bottle.webp" width="900" height="1352"
          loading="lazy" decoding="async" alt="320 毫升的賴瓦特清潔護理液" /></figure>
        <div>
          <p class="section-kicker">LIKE WATER</p>
          <h2 id="detail-title">賴瓦特 清潔護理液</h2>
          <p class="product-spec">犬貓日常環境清潔｜320 mL</p>
          <p class="product-price">NT$1,680</p>
          <p>適用於生活空間、外出用品與適合擦拭的日常接觸表面，作為清潔及異味管理的輔助。</p>
          <div class="button-row">
            <RouterLink to="/#contact" class="product-button">購買洽詢 <i class="bi bi-arrow-up-right" aria-hidden="true"></i></RouterLink>
            <a href="#use-and-limits" class="text-link">使用說明</a>
          </div>
        </div>
      </section>

      <section id="product-faq" class="lw-wrap faq-section" aria-labelledby="faq-title">
        <h2 id="faq-title">你可能想知道</h2>
        <div class="faq-list">
          <details v-for="item in faqs" :key="item.question" class="faq-item">
            <summary>{{ item.question }} <i class="bi bi-plus-lg" aria-hidden="true"></i></summary>
            <p>{{ item.answer }}</p>
          </details>
        </div>
      </section>
    </main>

    <footer class="lw-footer">
      <p class="section-kicker">LIKE WATER × 專心動物醫院</p>
      <p class="footer-title">專心用心，守護每一顆心。</p>
      <div class="button-row">
        <RouterLink to="/#contact" class="product-button">詢問產品使用 <i class="bi bi-arrow-up-right" aria-hidden="true"></i></RouterLink>
        <RouterLink to="/products" class="text-link">查看所有照護產品</RouterLink>
        <RouterLink to="/" class="text-link">回專心動物醫院</RouterLink>
      </div>
    </footer>

    <svg class="photo-tone-definitions" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <filter id="likewater-photo-hero" color-interpolation-filters="sRGB">
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0 .294 .555 .788 1" />
            <feFuncG type="table" tableValues="0 .278 .536 .773 1" />
            <feFuncB type="table" tableValues="0 .266 .520 .762 1" />
          </feComponentTransfer>
          <feConvolveMatrix order="3" kernelMatrix="0 -.07 0 -.07 1.28 -.07 0 -.07 0" preserveAlpha="true" />
        </filter>
        <filter id="likewater-photo-warm" color-interpolation-filters="sRGB">
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0 .271 .520 .764 1" />
            <feFuncG type="table" tableValues="0 .285 .544 .782 1" />
            <feFuncB type="table" tableValues="0 .294 .548 .792 1" />
          </feComponentTransfer>
          <feConvolveMatrix order="3" kernelMatrix="0 -.07 0 -.07 1.28 -.07 0 -.07 0" preserveAlpha="true" />
        </filter>
        <filter id="likewater-photo-neutral" color-interpolation-filters="sRGB">
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0 .280 .536 .771 1" />
            <feFuncG type="table" tableValues="0 .280 .536 .771 1" />
            <feFuncB type="table" tableValues="0 .280 .536 .771 1" />
          </feComponentTransfer>
          <feConvolveMatrix order="3" kernelMatrix="0 -.07 0 -.07 1.28 -.07 0 -.07 0" preserveAlpha="true" />
        </filter>
      </defs>
    </svg>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { productSeo } from '../data/productSeo'

const faqs = productSeo['/ohtrust'].faqs

const storyScenes = [
  {
    id: 'puffy',
    name: 'Puffy',
    photoTone: 'warm',
    title: 'Puffy，這次換我照顧你',
    description: '其實，一直是 Puffy 在支持著我、照顧著我。我想把世界上最好的都給她，如同她一直為我做的那樣。',
    note: '說好了，我們要一直幸福。',
    image: '/imgs/likewater/v19/puffy-high-five.webp',
    width: 1600,
    height: 1066,
    alt: 'Puffy 在沙發旁和媽媽擊掌'
  },
  {
    id: 'tian',
    name: '田小朋友',
    photoTone: 'warm',
    title: '田小朋友，今天也要舒服一點',
    description: '心臟手術後半年，田小朋友又接受了白內障手術。需要格外細心的日子裡，輕柔的擦拭，是媽媽給牠的溫柔呵護。',
    note: '特殊病況與術後照護，請先詢問獸醫師。',
    image: '/imgs/likewater/v19/tian-ear.webp',
    width: 1600,
    height: 1067,
    alt: '田小朋友在媽媽的懷抱裡接受耳廓外側清潔'
  },
  {
    id: 'environment',
    name: '大大',
    title: '15 歲的大大，依然喜歡出門',
    description: '2026 年初，大大接受了心臟手術。等待手術的日子裡，保持外出箱、推車和睡墊乾淨，是家人照顧牠的一部分。',
    note: '清潔箱內時，先讓毛孩離開，待表面乾燥後再使用。',
    image: '/imgs/likewater/v19/dada.webp',
    width: 880,
    height: 1320,
    alt: '大大在熟悉的透明外出籠裡休息'
  }
]

const pageHeader = ref(null)
const storySection = ref(null)
const activeScene = ref(0)
const storyProgress = ref(0)
const storyOffset = ref(67)
const scrollEnhanced = ref(false)
let animationFrame = 0
let motionQuery
let storyTrack
let storySteps
let headerObserver

function updateStory() {
  animationFrame = 0
  if (!scrollEnhanced.value || !storyTrack) return

  const track = storyTrack.getBoundingClientRect()
  const viewportHeight = window.innerHeight - storyOffset.value
  const viewportCenter = storyOffset.value + viewportHeight / 2
  const travel = Math.max(1, track.height - viewportHeight)
  storyProgress.value = Math.min(1, Math.max(0, (storyOffset.value - track.top) / travel))

  let nearest = 0
  let nearestDistance = Infinity
  for (const [index, step] of storySteps.entries()) {
    const bounds = step.getBoundingClientRect()
    const distance = Math.abs(bounds.top + bounds.height / 2 - viewportCenter)
    if (distance < nearestDistance) {
      nearest = index
      nearestDistance = distance
    }
  }
  activeScene.value = nearest
}

function scheduleStoryUpdate() {
  if (scrollEnhanced.value && !animationFrame) animationFrame = requestAnimationFrame(updateStory)
}

function measureStoryOffset() {
  storyOffset.value = Math.ceil(pageHeader.value.getBoundingClientRect().height + 12)
  scheduleStoryUpdate()
}

function syncMotionMode() {
  scrollEnhanced.value = motionQuery.matches
  measureStoryOffset()
}

onMounted(() => {
  storyTrack = storySection.value.querySelector('.story-track')
  storySteps = Array.from(storyTrack.children)
  motionQuery = matchMedia('(min-width: 960px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)')
  syncMotionMode()
  motionQuery.addEventListener('change', syncMotionMode)
  window.addEventListener('scroll', scheduleStoryUpdate, { passive: true })
  window.addEventListener('resize', measureStoryOffset, { passive: true })

  if (typeof ResizeObserver !== 'undefined') {
    headerObserver = new ResizeObserver(measureStoryOffset)
    headerObserver.observe(pageHeader.value)
  }
})

onUnmounted(() => {
  cancelAnimationFrame(animationFrame)
  headerObserver?.disconnect()
  motionQuery?.removeEventListener('change', syncMotionMode)
  window.removeEventListener('scroll', scheduleStoryUpdate)
  window.removeEventListener('resize', measureStoryOffset)
})

const reports = [
    {
        sequence: '01',
        name: '體外細胞毒性試驗',
        englishName: 'In Vitro Cytotoxicity Test',
        reportNumber: '23S186CE-01-R01',
        standard: 'ISO 10993-5:2009 and EN ISO 10993-5:2009',
        model: 'mouse fibroblast L929 cells; qualitative morphology assessment and quantitative MTT assay after 24-hour treatment with the test article extract.',
        finding: '定性與定量結果均為零反應，未觀察到體外細胞毒性；在研究條件下，測試品萃取液未觀察到體外細胞毒性。',
        link: '/reports/relano-in-vitro-cytotoxicity.pdf',
    },
    {
        sequence: '02',
        name: '兔子皮內刺激研究',
        englishName: 'Intracutaneous Irritation Study in Rabbits',
        reportNumber: 'TW025-23020L01',
        standard: 'ISO 10993-23:2021',
        model: 'three rabbits; polar and non-polar extracts injected intracutaneously, with erythema and edema assessed at 24, 48, and 72 hours.',
        finding: '未觀察到紅斑或水腫，反應評定為可忽略；試驗組與對照組平均分數差異為 0.0。',
        link: '/reports/relano-intracutaneous-irritation-rabbits.pdf',
    },
    {
        sequence: '03',
        name: '急性全身毒性研究',
        englishName: 'Acute Systemic Toxicity Study',
        reportNumber: '23S186T04-01-R01',
        standard: 'ISO 10993-11:2017',
        model: 'mice receiving polar and non-polar test article extracts, with systemic responses assessed through 72 hours.',
        finding: '在研究條件下，測試品萃取液未造成毒性反應或死亡；處置動物未顯示高於對照組的生物反應。',
        link: '/reports/relano-acute-systemic-toxicity.pdf',
    },
    {
        sequence: '04',
        name: '皮膚致敏測試',
        englishName: 'Skin Sensitisation Test (Guinea Pig Maximisation Test)',
        reportNumber: 'TW025-23021L01',
        standard: 'ISO 10993-10:2021',
        model: 'guinea pig maximisation test using polar and non-polar extracts, with dermal reactions scored 24 and 48 hours after challenge-patch removal.',
        finding: '在研究條件下，兩種萃取液均未產生皮膚致敏反應；本試驗中測試品未被視為致敏劑。',
        link: '/reports/relano-skin-sensitisation.pdf',
    },
    {
        sequence: '05',
        name: '兔子熱原研究',
        englishName: 'Pyrogen Study in Rabbits',
        reportNumber: '23S186T09-01-R01',
        standard: 'USP 45/NF40:2022 <151> and ISO/TR 21582:2021',
        model: 'three New Zealand White rabbits receiving a single intravenous dose of the test article extract; body temperature measured five times after dosing.',
        finding: '體溫上升分別為 0.12°C、0.04°C 與 0.09°C；熱原反應為陰性，且萃取液符合報告所列無熱原要求。',
        link: '/reports/relano-pyrogen-study-rabbits.pdf',
    },
    {
        sequence: '06',
        name: 'SGS 抗菌測試',
        englishName: 'Antimicrobial Effectiveness Testing',
        reportNumber: 'PUG26900885',
        standard: '參考 USP-NF Official as of 1-May-2018 <51> Antimicrobial Effectiveness Testing',
        model: '報告日期：2026-10-14。送測樣品：LIKE WATER 賴瓦特清潔護理液（批號 LW260801）；四種試驗菌株，作用時間均為 30 分鐘。',
        finding: '在本次送測樣品與 30 分鐘試驗條件下，大腸桿菌、克雷白氏肺炎菌、綠膿桿菌的減菌率均 >99.9%；金黃色葡萄球菌的減菌率為 98.0%。',
        link: '/reports/likewater-sgs-antibacterial.pdf',
    },
]

const supportedClaims = [
    '五份生物相容性報告分別評估特定生物反應；SGS 抗菌測試記錄送測樣品對四種試驗菌株作用 30 分鐘後的減菌率。',
    '六份報告的結果均限於各自報告所載的樣品與試驗條件。',
    '原始 PDF 可用於查核試驗方法、模型、觀察時間與報告結論。',
]

const unsupportedClaims = [
    '不代表疾病治療效果或可取代獸醫診療。',
    '不代表醫療級消毒、所有接觸部位或所有暴露途徑皆適用。',
    '不代表每一隻動物在任何情境下皆為零風險。',
]
</script>

<style scoped src="./ohtrust.css"></style>
