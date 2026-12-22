<template>
  <div class="ohtrust-page" :style="{ '--lw-anchor-offset': `${storyOffset + 6}px` }">
    <a class="skip-product-link" href="#main-content">跳至主要內容</a>
    <header ref="pageHeader" class="lw-header">
      <div class="lw-header-inner">
        <RouterLink to="/" class="lw-wordmark" aria-label="專心動物醫院首頁">專心動物醫院 × Like Water</RouterLink>
        <nav aria-label="賴瓦特頁面導覽">
          <a href="#story">品牌故事</a>
          <a href="#science">安心實證</a>
          <a href="#daily-use">日常照護</a>
          <a href="#product-detail">產品資訊</a>
        </nav>
      </div>
    </header>

    <main id="main-content" tabindex="-1">
      <section id="product-overview" class="hero" aria-labelledby="product-title">
        <div class="hero-inner">
          <article class="poster-main">
            <div class="poster-head">
              <p class="poster-eyebrow">CARDIOSPECIAL × LIKE WATER</p>
              <h1 id="product-title">賴瓦特清潔護理液</h1>
              <p class="hero-philosophy">上善若水，如水純淨安全。</p>

              <p class="hero-slogan">給需要清潔的孩子，<br />最安全溫柔的呵護</p>
            </div>
            <figure class="poster-photo photo" data-photo-tone="hero">
              <img src="/imgs/likewater/v19/hero.webp"
                srcset="/imgs/likewater/v19/hero-640.webp 640w, /imgs/likewater/v19/hero.webp 1595w"
                sizes="(max-width: 767px) 92vw, (max-width: 1360px) 44vw, 600px" width="1595" height="2400"
                fetchpriority="high" decoding="async" alt="媽媽抱著貴賓犬，手持賴瓦特與清潔毛巾" />
              <figcaption class="poster-overlay">
                <strong>Like Water</strong>
                <span>像水一樣純淨無毒<br />滋潤清潔每一種需求</span>
              </figcaption>
            </figure>
            <p class="poster-foot">讓毛孩清潔時不怕怕，愛上賴瓦特</p>
          </article>
          <article class="poster-product">
            <p class="poster-ribbon">專心的堅持 ＋ 北醫的專業 ＋ 媽媽的溫柔</p>
            <figure class="poster-product-photo">
              <img src="/imgs/likewater/v19/product-desk.webp" width="1194" height="795" decoding="async"
                alt="書架旁的賴瓦特清潔護理液，完整瓶身與噴頭" />
              <figcaption class="poster-cert">
                <strong>ISO 13485</strong>
                <span>認證醫材廠製造</span>
              </figcaption>
            </figure>
            <div class="poster-product-footer">
              <div class="poster-trust">
                <span>獨家專利純水</span>
                <span>國泰 1,000 萬元產品責任險</span>
              </div>
              <a class="poster-link" href="#science">ISO 10993 生物相容性資料 <i class="bi bi-arrow-up-right"
                  aria-hidden="true"></i></a>
            </div>
          </article>
        </div>
      </section>

      <section id="story" class="lw-wrap origin" aria-labelledby="story-title">
        <span id="origin" class="legacy-anchor" aria-hidden="true"></span>
        <p class="section-kicker">01 / THE BEGINNING</p>
        <h2 id="story-title">為什麼是賴瓦特</h2>
        <div class="origin-layout split">
          <div class="origin-narrative">
            <p class="story-number">15 <span>個月，</span></p>
            <h3>媽媽的溫柔堅持</h3>
            <p>患有心臟病的寶晡，洗澡時容易因激動而昏倒。媽媽希望牠保持乾淨、減少異味與感染風險，以最好的生活品質和身體狀態，準備一年後赴日本接受二尖瓣修復開心手術。</p>
            <p>這個需求，由專心獸醫師團隊與臺北醫學大學衍生新創公司承接，共同研發賴瓦特，讓需要特別照護的孩子，可以透過輕柔擦拭維持日常清潔，減少洗澡帶來的壓力。</p>
            <p>從等待心臟手術到術後恢復，寶晡整整一年又三個月沒有洗過澡。媽媽希望牠能在熟悉的家裡，乾乾淨淨、舒舒服服地生活。這個心願，成為賴瓦特的起點。</p>
          </div>
          <figure class="photo origin-photo" data-photo-tone="warm"><img src="/imgs/likewater/v19/baobu-play.webp"
              width="1800" height="1200" loading="lazy" decoding="async" alt="媽媽陪寶晡與 Bui 兒在沙發上玩玩具" /></figure>
        </div>
        <div class="story-video-row split">
          <div class="story-video-intro">
            <h3 id="baobu-video-title">寶晡的照護故事</h3>
            <p class="story-quote">猜猜寶晡多久沒洗澡？</p>
            <p class="story-quote">和東京青山頂級寵物美容師一起猜猜看</p>
          </div>
          <figure id="baobu-story-video" class="lw-video story-video">
            <div class="video-frame">
              <video ref="baobuVideo" class="video-player" aria-labelledby="baobu-video-title" width="720" height="1280"
                poster="/imgs/likewater/v19/baobu-story-video-poster.webp" controls playsinline preload="none"
                @play="onBaobuVideoPlay">
                <source src="/videos/likewater-baobu-story.mp4" type="video/mp4" />
                <a href="/videos/likewater-baobu-story.mp4">開啟寶晡的照護故事影片</a>
              </video>
              <button v-if="pageReady && !baobuVideoStarted" type="button" class="video-play" aria-label="播放寶晡的照護故事"
                @click="startVideo(baobuVideo)">
                <i class="bi bi-play-fill" aria-hidden="true"></i>
              </button>
            </div>
          </figure>
        </div>
      </section>

      <section id="science" class="science" aria-labelledby="science-title">
        <div class="lw-wrap">
          <div class="lab-intro">
            <p class="section-kicker">02 / SCIENCE &amp; SAFETY</p>
            <h2 id="science-title">源自醫療，讓溫柔有科學依據</h2>
            <div class="standard-panel"><strong>ISO 10993</strong><span>／ BIOCOMPATIBILITY</span></div>
            <h3>安全，是清潔最重要的前提。</h3>
            <p>毛孩每天舔舐腳掌、整理毛髮，清潔用品也可能接觸牠們敏感的皮膚與口鼻周圍。因此，我們在乎清潔的效果，更在乎清潔之後，留給毛孩的是什麼。</p>
            <p>賴瓦特使用與人用醫療敷料「良諾」相同的原料與製程，由 ISO 13485 認證醫材廠製造，並以良諾依 ISO 10993 系列標準進行的生物相容性評估作為安全性參考。</p>
            <h3>什麼是生物相容性？</h3>
            <p>簡單來說，就是透過科學試驗，了解材料接觸生命組織時，是否可能造成刺激或毒性反應。</p>
          </div>
          <ul class="proof-list">
            <li><strong>毛孩舔到了怎麼辦？</strong><span class="proof-test">經口毒性評估</span>
              <p>犬貓天生有舔舐習慣。評估物質意外經口進入體內可能造成的毒性風險，是清潔照護的重要考量。</p>
            </li>
            <li><strong>接觸敏感部位呢？</strong><span class="proof-test">黏膜刺激性評估</span>
              <p>口鼻周圍的組織尤其敏感，透過試驗了解材料可能造成的刺激反應。</p>
            </li>
            <li><strong>每天清潔，皮膚能安心嗎？</strong><span class="proof-test">皮膚安全性評估</span>
              <p>評估材料與皮膚接觸時可能造成的不良反應，對高齡、敏感及需要頻繁清潔的孩子尤其重要。</p>
            </li>
          </ul>
          <p class="note proof-scope">上列為清潔照護需考量的評估方向。本頁公開的良諾試驗涵蓋體外細胞毒性、皮內刺激、急性全身毒性、皮膚致敏及熱原研究。經口毒性及黏膜刺激性個別試驗報告仍待提供。</p>
          <h3>看得見的清潔，看不見的安全堅持。</h3>
          <p>從人用醫療敷料的研發基礎，到毛孩日常清潔的需求，每一份科學報告，都承載著我們對生命的尊重。</p>
          <p class="note evidence-context">良諾與賴瓦特的產品用途不同：良諾為人用醫療敷料，賴瓦特為犬貓日常清潔護理液，不具良諾的醫療器材用途。生物相容性報告受試品為良諾 RELANO WOUND
            SPRAY，結果限於受試樣品及試驗條件，不等同賴瓦特成品試驗結果；不代表可食用或可直接噴入眼口鼻。</p>
          <span id="reports" class="legacy-anchor" aria-hidden="true"></span>
          <details id="evidence-dossier" ref="reportDossier" class="bio-reference">
            <summary class="bio-reference-summary">
              <i class="bi bi-file-earmark-check" aria-hidden="true"></i>
              <span class="bio-reference-copy">
                <strong>ISO 10993 生物相容性資料</strong>
                <small>良諾原始安全評估資料</small>
              </span>
              <i class="bi bi-chevron-down bio-disclosure-icon" aria-hidden="true"></i>
            </summary>
            <div class="evidence-dossier-layout">
              <div class="evidence-summary">
                <h3 id="report-title">七份原始報告</h3>
                <p>五份良諾 RELANO WOUND SPRAY 生物相容性評估，以及賴瓦特成品的兩份 SGS 抗菌與 FCV 抗病毒活性試驗報告。每份報告均註明受試樣品、方法與結果。</p>
              </div>
              <div class="report-records">
                <p class="report-guide">開啟 PDF 查看完整原始報告。</p>
                <article v-for="report in reports" :key="report.link" class="report-record">
                  <span class="report-sequence">{{ report.sequence }}</span>
                  <div class="report-heading">
                    <strong>{{ report.name }}</strong><span>{{ report.englishName }}</span>
                  </div>
                  <a :href="report.link" class="report-link" target="_blank" rel="noopener noreferrer"
                    :aria-label="`開啟 ${report.name}（${report.englishName}）PDF 報告`">開啟 PDF <i
                      class="bi bi-arrow-up-right" aria-hidden="true"></i></a>
                </article>
              </div>
            </div>
          </details>

          <section id="fcv" class="fcv-poster" aria-labelledby="fcv-title">
            <div class="fcv-head">
              <p class="section-kicker">FCV / FELINE CALICIVIRUS</p>
              <h3 id="fcv-title">連難以對付的<br />貓杯狀病毒</h3>
              <p>賴瓦特的病毒降低率試驗資料</p>
            </div>
            <figure class="photo fcv-photo">
              <img src="/imgs/likewater/v19/cat-bottles.webp" width="1800" height="1200" loading="lazy" decoding="async"
                alt="貓咪在三瓶賴瓦特清潔護理液旁休息" />
            </figure>
            <div class="fcv-result">
              <strong class="fcv-value">&gt;99.99%</strong>
              <p>貓杯狀病毒降低率｜30 分鐘內</p>
            </div>
            <div class="fcv-body">
              <h4>為什麼一般酒精難以有效去活化？</h4>
              <p>貓杯狀病毒是貓咪常見的傳染性病原之一，可能引起口腔潰瘍、打噴嚏及上呼吸道感染。它屬於無套膜病毒，對環境及一般酒精消毒的耐受性較高，因此更難去活化。</p>
              <h4>犬貓家庭，都值得多一份安心</h4>
              <p>從日常清潔、外出籠到生活用品與居家環境，犬貓家庭都需要重視病原管理。有效清潔與生物安全性，是賴瓦特研發時同樣重視的兩件事。</p>
              <div class="fcv-report">
                <h4>SGS FCV 抗病毒活性試驗</h4>
                <p>報告 PUG26900950 ｜ 2026 年 11 月 5 日</p>
                <details class="fcv-test-details">
                  <summary>查看完整試驗資訊 <i class="bi bi-plus-lg" aria-hidden="true"></i></summary>
                  <p>病毒濃度（TCID₅₀/mL）</p>
                  <dl class="fcv-concentrations">
                    <div>
                      <dt>未處理</dt>
                      <dd>1.33 × 10<sup>11</sup></dd>
                    </div>
                    <div>
                      <dt>處理後</dt>
                      <dd>&lt;1.00 × 10<sup>2</sup></dd>
                    </div>
                  </dl>
                  <p class="note">受試樣品為賴瓦特清潔護理液（批號 LW260801），於 25°C 反應滿 30 分鐘後終止反應並測定病毒濃度。定量極限為 1.00 × 10² TCID₅₀/mL。
                  </p>
                </details>
                <p class="note">試驗以 FCV 作為諾羅病毒替代病毒，結果限於本次送測樣品及 FCV 實驗室試驗條件。實驗室結果不代表臨床感染預防或治療效果，亦不代表對所有無套膜病毒有效。</p>
                <a href="/reports/likewater-sgs-fcv.pdf" target="_blank" rel="noopener noreferrer"
                  class="fcv-report-link">查閱 SGS FCV 原始報告 <i class="bi bi-arrow-up-right" aria-hidden="true"></i></a>
              </div>
              <div class="fcv-source-links">
                <a href="https://www.abcdcatsvets.org/guideline-for-feline-calicivirus-infection/" target="_blank"
                  rel="noopener noreferrer" class="text-link">貓杯狀病毒照護指引（ABCD） <i class="bi bi-arrow-up-right"
                    aria-hidden="true"></i></a>
                <a href="https://www.abcdcatsvets.org/guideline-for-disinfectant-choice-in-feline-veterinary-hospitals-shelters-and-cat-households/"
                  target="_blank" rel="noopener noreferrer" class="text-link">貓家庭消毒指引（ABCD） <i
                    class="bi bi-arrow-up-right" aria-hidden="true"></i></a>
              </div>
            </div>
          </section>

          <section id="sgs-results" class="lab-results" aria-labelledby="sgs-title">
            <h3 id="sgs-title">犬貓常見病原與 SGS 減菌測試</h3>
            <div class="lab-table-panel">
              <table class="lab-table">
                <caption class="visually-hidden">實驗室作用 30 分鐘內的減菌率</caption>
                <thead>
                  <tr>
                    <th scope="col">病原</th>
                    <th scope="col">可能相關感染</th>
                    <th scope="col">30 分鐘內減菌率</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">大腸桿菌</th>
                    <td>泌尿道、部分腸道感染</td>
                    <td>&gt;99.9%</td>
                  </tr>
                  <tr>
                    <th scope="row">克雷白氏肺炎菌</th>
                    <td>呼吸道、泌尿道感染</td>
                    <td>&gt;99.9%</td>
                  </tr>
                  <tr>
                    <th scope="row">綠膿桿菌</th>
                    <td>外耳炎、傷口感染</td>
                    <td>&gt;99.9%</td>
                  </tr>
                  <tr>
                    <th scope="row">金黃色葡萄球菌</th>
                    <td>皮膚、傷口感染</td>
                    <td>98.0%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="note">SGS PUG26900885，2026/10/14。實驗室結果不等於臨床感染預防或治療效果。送測樣品為賴瓦特清潔護理液（批號 LW260801），數據於作用滿 30
              分鐘時量測，結果限於送測樣品與試驗條件。</p>
            <div class="button-row">
              <a href="/reports/likewater-sgs-antibacterial.pdf" class="product-button" target="_blank"
                rel="noopener noreferrer">查看 SGS 原始報告</a>
            </div>
          </section>
        </div>
      </section>

      <section class="care-team" aria-labelledby="team-care-title">
        <div class="lw-wrap">
          <p class="section-kicker">03 / TWO YEARS OF CARE</p>
          <h2 id="team-care-title">兩年的堅持，<br />成就每一次的清潔和生活的日常</h2>
          <p class="team-lead">在專心全體醫護團隊的嚴格把關下，歷經兩年的研發，從原料、製程到安全性與減菌效能的評估，終於有了賴瓦特。希望每一次清潔，都能成為孩子安心享受的日常。</p>
          <figure class="photo team-photo">
            <img src="/imgs/likewater/v19/team-care.webp" width="1290" height="831" decoding="async" loading="lazy"
              alt="專心醫療團隊於活動現場的合照" />
          </figure>
          <p class="note">專心醫護團隊</p>
        </div>
      </section>

      <section id="daily-use" class="story-section" aria-labelledby="story-scenes-title">
        <span id="life" class="legacy-anchor" aria-hidden="true"></span>
        <span id="everyday-scenes" class="legacy-anchor" aria-hidden="true"></span>
        <div class="lw-wrap">
          <div class="story-intro">
            <div>
              <p class="section-kicker">04 / LIFE WITH LIKE WATER</p>
              <h2 id="story-scenes-title">愛，在每一個平凡的日常</h2>
            </div>
            <a href="#daily-care-video" class="text-link">觀看日常清潔示範 <i class="bi bi-play-circle"
                aria-hidden="true"></i></a>
          </div>
          <article v-for="scene in storyScenes" :id="scene.id" :key="scene.id" class="story-step">
            <span v-if="scene.id === 'environment'" id="scene-carrier" class="legacy-anchor" aria-hidden="true"></span>
            <div class="story-step-copy">
              <h3>{{ scene.title }}</h3>
              <p class="story-quote">{{ scene.description }}</p>
              <p v-if="scene.note" class="note">{{ scene.note }}</p>
            </div>
            <figure class="story-inline-photo photo" :data-photo-tone="scene.photoTone">
              <img :src="scene.image" :width="scene.width" :height="scene.height" :alt="scene.alt" loading="lazy"
                decoding="async" />
            </figure>
            <figure v-for="detail in scene.details" :key="detail.image" class="photo story-detail-photo" :data-photo-tone="scene.photoTone">
              <img :src="detail.image" :width="detail.width" :height="detail.height"
                :alt="detail.alt" loading="lazy" decoding="async" />
              <figcaption v-if="detail.caption">{{ detail.caption }}</figcaption>
            </figure>
          </article>
          <section class="family" aria-labelledby="family-title">
            <p class="section-kicker">BAOBU &amp; BUI</p>
            <h2 id="family-title">兩顆心，依然為幸福跳動</h2>
            <p class="story-quote">兩個孩子都曾經歷開心手術。如今還能一起在沙發上玩耍，<br />還能把媽媽逗笑，就是最珍貴的日常。</p>
            <figure class="photo family-photo" data-photo-tone="warm"><img src="/imgs/likewater/v19/family.webp"
                width="1800" height="1197" loading="lazy" decoding="async" alt="媽媽與寶晡、Bui 兒一起在沙發上玩耍" /></figure>
            <p class="verse">願每一個平凡的今天，都有你們在。</p>
          </section>
          <figure id="daily-care-video" class="lw-video care-video">
            <figcaption class="video-caption">
              <div>
                <p class="section-kicker">LIKE WATER IN DAILY LIFE</p>
                <h3 id="daily-video-title">日常清潔示範</h3>
                <p>毛巾輕柔擦拭、毛髮梳理，讓日常照護更從容。</p>
              </div>
              <span class="video-duration">0:40</span>
            </figcaption>
            <div class="video-frame">
              <video ref="dailyCareVideo" class="video-player" aria-labelledby="daily-video-title" width="1280"
                height="720" poster="/imgs/likewater/v19/daily-care-video-poster.webp" controls playsinline
                preload="none" @play="onDailyCareVideoPlay">
                <source src="/videos/likewater-daily-care.mp4" type="video/mp4" />
                <a href="/videos/likewater-daily-care.mp4">開啟日常清潔示範影片</a>
              </video>
              <button v-if="pageReady && !dailyCareVideoStarted" type="button" class="video-play" aria-label="播放日常清潔示範"
                @click="startVideo(dailyCareVideo)">
                <i class="bi bi-play-fill" aria-hidden="true"></i>
              </button>
            </div>
          </figure>
          <span id="scene-surfaces" class="legacy-anchor" aria-hidden="true"></span>
          <div id="use-and-limits" class="care-note">
            <h3>使用與注意事項</h3>
            <p>請依產品標示使用，避免直接朝眼、口、鼻噴灑。術後、患有皮膚病或心肺疾病的毛孩，請先向獸醫師確認適合的照護方式。</p>
            <details class="boundary-details">
              <summary>檢測結果的適用範圍 <i class="bi bi-plus-lg" aria-hidden="true"></i></summary>
              <div class="evidence-boundary-grid">
                <div>
                  <h4>報告可以支持</h4>
                  <ul>
                    <li v-for="claim in supportedClaims" :key="claim">{{ claim }}</li>
                  </ul>
                </div>
                <div>
                  <h4>報告不能代表</h4>
                  <ul>
                    <li v-for="claim in unsupportedClaims" :key="claim">{{ claim }}</li>
                  </ul>
                </div>
              </div>
              <p class="note">頁面摘要如與原始資料不同，以原始 PDF 報告為準。</p>
            </details>
          </div>
        </div>
      </section>

      <section id="product-detail" class="product-section" aria-labelledby="detail-title">
        <span id="product" class="legacy-anchor" aria-hidden="true"></span>
        <div class="lw-wrap product">
          <p class="section-kicker">05 / LIKE WATER</p>
          <div class="split product-overview">
            <figure class="photo bottle-photo"><img src="/imgs/likewater/v19/product-portrait.webp" width="1015"
                height="1500" loading="lazy" decoding="async" alt="320 毫升的賴瓦特清潔護理液" /></figure>
            <div>
              <h2 id="detail-title">賴瓦特清潔護理液</h2>
              <p class="product-spec">320 mL｜NT$1,680</p>
              <p>犬貓日常局部清潔與生活用品擦拭。依產品標示使用，將清潔液噴於乾淨毛巾，再輕柔擦拭，避免直接朝眼口鼻噴灑。</p>
              <p>獨家專利純水・ISO 13485 認證醫材廠製造<br />國泰 1,000 萬元產品責任險</p>
              <div class="button-row">
                <RouterLink to="/#contact" class="product-button">產品與購買洽詢 <i class="bi bi-arrow-up-right"
                    aria-hidden="true"></i></RouterLink>
                <a href="#daily-care-video" class="text-link">觀看清潔示範 <i class="bi bi-play-circle"
                    aria-hidden="true"></i></a>
                <a href="#use-and-limits" class="text-link">使用說明</a>
              </div>
            </div>
          </div>
        </div>
        <div class="product-gallery lw-wrap">
          <figure class="photo"><img src="/imgs/likewater/v19/product-books.webp" width="1001" height="1500"
              loading="lazy" decoding="async" alt="賴瓦特瓶身與書本的產品靜物照" /></figure>
          <figure class="photo"><img src="/imgs/likewater/v19/product-minimal.webp" width="1008" height="1500"
              loading="lazy" decoding="async" alt="自然光下賴瓦特瓶身與花枝" /></figure>
          <figure class="photo"><img src="/imgs/likewater/v19/bottle.webp" width="1198" height="1800" loading="lazy"
              decoding="async" alt="賴瓦特瓶身完整正面特寫" /></figure>
          <figure class="photo"><img src="/imgs/likewater/v19/spray.webp" width="1800" height="1198" loading="lazy"
              decoding="async" alt="賴瓦特噴頭細節與使用情境" /></figure>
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
      <p class="section-kicker">LIKE WATER × CARDIOSPECIAL</p>
      <h2 class="footer-philosophy">上善若水｜LIKE WATER</h2>
      <p class="footer-verse">水，滋養萬物，溫柔而不爭。</p>
      <p class="footer-copy">我們以「上善若水」為品牌命名的初心，期盼每一次清潔，都能如水般純淨、溫柔，讓愛與呵護自然融入每一天的生活。</p>
      <p class="footer-title">專心用心，守護每一顆心。</p>
      <div class="button-row">
        <RouterLink to="/#contact" class="product-button">詢問產品使用 <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
        </RouterLink>
        <RouterLink to="/products" class="text-link">查看所有照護產品</RouterLink>
        <RouterLink to="/" class="text-link">專心動物醫院</RouterLink>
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

const baobuVideo = ref(null)
const dailyCareVideo = ref(null)
const pageReady = ref(false)
const baobuVideoStarted = ref(false)
const dailyCareVideoStarted = ref(false)

function startVideo(video) {
  if (!video) return
  video.focus({ preventScroll: true })
  video.play().catch(() => video.focus({ preventScroll: true }))
}

function onBaobuVideoPlay() {
  baobuVideoStarted.value = true
  dailyCareVideo.value?.pause()
}

function onDailyCareVideoPlay() {
  dailyCareVideoStarted.value = true
  baobuVideo.value?.pause()
}

const storyScenes = [
  {
    id: 'puffy',
    photoTone: 'warm',
    title: 'Puffy，這次換我照顧你',
    description: '其實，一直是 Puffy 在支持著我、照顧著我。\n我想把世界上最好的都給她，\n如同她一直為我做的那樣。',
    image: '/imgs/likewater/v19/puffy-bottles.webp',
    width: 1200,
    height: 1800,
    alt: 'Puffy 與賴瓦特',
    details: [
      {
        image: '/imgs/likewater/v19/puffy-paw.webp', width: 1800, height: 1200,
        alt: 'Puffy 與媽媽握手'
      },
      {
        image: '/imgs/likewater/v19/puffy-high-five.webp', width: 1800, height: 1199,
        alt: 'Puffy 與媽媽擊掌',
        caption: '說好了，我們要一直幸福。賴瓦特陪伴每一天。'
      }
    ]
  },
  {
    id: 'tian',
    photoTone: 'warm',
    title: '田小朋友，給你完整的幸福',
    description: '開心手術後半年，田小朋友又接受了白內障手術。從醫療到每一天的清潔，家人細心呵護，只希望她能健康、舒服地享受完整的生活。',
    image: '/imgs/likewater/v19/tian.webp',
    width: 1200,
    height: 1800,
    alt: '家人抱著田小朋友，準備日常清潔用的毛巾',
    details: [{
      image: '/imgs/likewater/v19/tian-ear.webp', width: 1800, height: 1200,
      alt: '田小朋友在媽媽的懷抱裡接受耳廓外側清潔'
    }]
  },
  {
    id: 'scene-pet-space',
    title: '輕輕擦擦，快樂每一天',
    description: '在熟悉的家裡，輕輕擦擦，舒服地伸個懶腰。讓日常清潔幫忙減少細菌與病毒污染，把快樂留在身邊。',
    image: '/imgs/likewater/v19/cat-bottles.webp',
    width: 1800,
    height: 1200,
    alt: '貓咪在沙發上休息，旁邊擺著賴瓦特清潔護理液'
  },
  {
    id: 'scene-outing',
    photoTone: 'warm',
    title: '帶著賴瓦特，一起去旅行',
    description: '今天去哪裡？帶上賴瓦特，和你一起探索世界。出門隨身攜帶，回家擦擦小腳丫，清潔也可以是旅行的一部分。',
    note: '清潔籠內時先讓毛孩離開，待表面乾燥再使用。',
    image: '/imgs/likewater/v19/stroller.webp',
    width: 1200,
    height: 1800,
    alt: '長毛臘腸犬坐在外出推車裡，旁邊放著賴瓦特與毛巾'
  },
  {
    id: 'environment',
    title: '15歲的大大，世界依然值得探索',
    description: '即使有心衰竭、容易昏倒與舌頭發紫，大大依然對世界充滿好奇。從肺積水生病到開心手術成功，整整五個月沒有洗澡，靠賴瓦特維持清潔。\n媽媽曾請熟悉的美容師幫大大洗澡，美容師說：「就是因為太愛大大了，所以才不能幫大大洗澡。」\n從術前到術後，賴瓦特陪伴大大，照顧牠探索世界時所在的每個角落。',
    note: '心衰竭或術後照護請遵循主治獸醫師建議。',
    image: '/imgs/likewater/v19/dada.webp',
    width: 1200,
    height: 1800,
    alt: '大大在熟悉的透明外出籠裡休息',
    details: [{
      image: '/imgs/likewater/v19/carrier.webp', width: 1200, height: 1800,
      alt: '清潔大大的透明外出籠的攝影情境'
    }]
  },
  {
    id: 'baobu-day',
    title: '寶晡，陽光正好',
    description: '在陽台曬曬太陽，享受舒服的午後。等一下，再去找媽媽玩。',
    image: '/imgs/likewater/v19/baobu-portrait.webp',
    width: 1200,
    height: 1800,
    alt: '寶晡在陽台的自然光下休息，身旁有賴瓦特與毛巾'
  }
]

const pageHeader = ref(null)
const reportDossier = ref(null)
const storyOffset = ref(67)
let headerObserver

function measureStoryOffset() {
  if (pageHeader.value) storyOffset.value = Math.ceil(pageHeader.value.getBoundingClientRect().height + 12)
}

function openReportDossierForHash() {
  if (['#reports', '#evidence-dossier'].includes(window.location.hash) && reportDossier.value) {
    reportDossier.value.open = true
  }
}

onMounted(() => {
  pageReady.value = true
  openReportDossierForHash()
  window.addEventListener('hashchange', openReportDossierForHash)
  measureStoryOffset()
  window.addEventListener('resize', measureStoryOffset, { passive: true })
  if (typeof ResizeObserver !== 'undefined') {
    headerObserver = new ResizeObserver(measureStoryOffset)
    headerObserver.observe(pageHeader.value)
  }
})

onUnmounted(() => {
  headerObserver?.disconnect()
  window.removeEventListener('resize', measureStoryOffset)
  window.removeEventListener('hashchange', openReportDossierForHash)
})

const reports = [
  {
    sequence: '01',
    name: '體外細胞毒性試驗',
    englishName: 'In Vitro Cytotoxicity Test',
    link: '/reports/relano-in-vitro-cytotoxicity.pdf',
  },
  {
    sequence: '02',
    name: '兔子皮內刺激研究',
    englishName: 'Intracutaneous Irritation Study in Rabbits',
    link: '/reports/relano-intracutaneous-irritation-rabbits.pdf',
  },
  {
    sequence: '03',
    name: '急性全身毒性研究',
    englishName: 'Acute Systemic Toxicity Study',
    link: '/reports/relano-acute-systemic-toxicity.pdf',
  },
  {
    sequence: '04',
    name: '皮膚致敏測試',
    englishName: 'Skin Sensitisation Test (Guinea Pig Maximisation Test)',
    link: '/reports/relano-skin-sensitisation.pdf',
  },
  {
    sequence: '05',
    name: '兔子熱原研究',
    englishName: 'Pyrogen Study in Rabbits',
    link: '/reports/relano-pyrogen-study-rabbits.pdf',
  },
  {
    sequence: '06',
    name: 'SGS 抗菌測試',
    englishName: 'Antimicrobial Effectiveness Testing',
    link: '/reports/likewater-sgs-antibacterial.pdf',
  },
  {
    sequence: '07',
    name: 'SGS 貓杯狀病毒（FCV）抗病毒活性試驗',
    englishName: 'Feline Calicivirus (FCV) Antiviral Activity Testing',
    link: '/reports/likewater-sgs-fcv.pdf',
  },
]

const supportedClaims = [
  '五份生物相容性報告的受試品為良諾 RELANO WOUND SPRAY。賴瓦特 SGS 成品抗菌測試記錄樣品對四種試驗菌株作用 30 分鐘內達到的減菌率，數據於試驗終點量測。',
  '賴瓦特 SGS FCV 抗病毒活性試驗記錄樣品在 25°C、作用 30 分鐘內達到的病毒下降率，數據於試驗終點量測。',
  '七份報告的結果均限於各自報告所載的樣品與試驗條件。',
  '原始 PDF 可用於查核試驗方法、模型、觀察時間與報告結論。',
]

const unsupportedClaims = [
  '不代表疾病治療效果或可取代獸醫診療。',
  '不代表醫療級消毒、所有接觸部位或所有暴露途徑皆適用。',
  '不代表每一隻動物在任何情境下皆為零風險。',
]
</script>

<style scoped src="./ohtrust.css"></style>
