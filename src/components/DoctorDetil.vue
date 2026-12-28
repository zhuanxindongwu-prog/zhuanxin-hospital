<template>
  <main class="doctor-detail-page editorial-brand">
    <div class="doctor-wrap">
      <template v-if="doctor">
        <section class="doctor-hero" aria-labelledby="doctor-name">
          <div class="doctor-hero-content">
            <p class="doctor-role">{{ doctor.role }}</p>
            <h1 id="doctor-name">{{ doctor.name }}</h1>
            <p v-if="doctor.subtitleParts" class="doctor-subtitle">
              <span v-for="part in doctor.subtitleParts" :key="part">{{ part }}</span>
            </p>
            <h2>{{ doctor.title }}</h2>
            <p class="doctor-intro">{{ doctor.intro }}</p>
            <ul v-if="doctor.specialties?.length" class="doctor-tags">
              <li v-for="tag in doctor.specialties" :key="tag">{{ tag }}</li>
            </ul>
          </div>

          <figure class="doctor-photo-wrap" :class="{
            'half-length': doctor.halfLength,
            'landscape': doctor.landscape,
            'framed': doctor.portraitStyle
          }">
            <img :src="doctor.image" :alt="doctor.imageAlt" :style="doctor.portraitStyle"
              class="doctor-photo" fetchpriority="high" />
          </figure>
        </section>

        <section class="doctor-about">
          <h2>{{ doctor.aboutTitle }}</h2>
          <div>
            <p v-for="paragraph in doctor.about" :key="paragraph">{{ paragraph }}</p>
          </div>
        </section>

        <section v-if="doctor.credentials?.length" class="doctor-about credentials-section">
          <h2>專業經歷與認證</h2>
          <ul>
            <li v-for="credential in doctor.credentials" :key="credential">{{ credential }}</li>
          </ul>
        </section>
      </template>
      <h1 v-else>找不到這位獸醫師</h1>

      <RouterLink to="/#doctors" class="back-link">
        <i class="bi bi-arrow-left" aria-hidden="true"></i> 返回獸醫師團隊
      </RouterLink>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { doctors } from '../data/doctors.js'

const route = useRoute()
const doctor = computed(() => doctors.find(item => item.id === route.params.id))
</script>

<style scoped>
.doctor-detail-page {
  background: var(--ed-paper);
  color: var(--ed-forest);
  font-family: var(--ed-sans);
  padding: 144px 56px 88px;
}

.doctor-wrap {
  max-width: 1280px;
  margin-inline: auto;
}

.doctor-hero {
  display: grid;
  align-items: center;
  gap: clamp(36px, 5vw, 72px);
  padding-bottom: 72px;
}

.doctor-role {
  color: #59684c;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.8;
  letter-spacing: .14em;
  text-transform: uppercase;
  margin: 0 0 22px;
}

h1, h2, .doctor-subtitle {
  font-family: var(--ed-serif);
  font-weight: 500;
  letter-spacing: .035em;
  margin: 0;
}

h1, .doctor-subtitle {
  font-size: clamp(36px, 4vw, 56px);
  line-height: 1.4;
  text-wrap: balance;
}

.doctor-subtitle span { display: inline-block; }

.doctor-hero h2 {
  margin-top: 16px;
  color: #637249;
  font-size: clamp(22px, 2vw, 28px);
  line-height: 1.5;
}

.doctor-intro, .doctor-about p, .credentials-section li {
  color: var(--ed-muted);
  font-size: 16px;
  letter-spacing: .015em;
  line-height: 2.1;
}

.doctor-intro {
  margin: 26px 0 0;
  max-width: 580px;
}

.doctor-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  list-style: none;
  margin: 26px 0 0;
  padding: 0;
  font-size: 14px;
  color: #59684c;
}

.doctor-tags li {
  border-bottom: 1px solid var(--ed-line);
  padding-bottom: 6px;
}

.doctor-photo-wrap {
  width: 100%;
  max-width: 460px;
  margin: 0;
  justify-self: center;
  overflow: hidden;
  background: #e4e3df;
}

.doctor-photo {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: center 15%;
}

.framed .doctor-photo {
  aspect-ratio: 1 / 1.05;
  object-position: center var(--portrait-y, 23%);
}

.landscape .doctor-photo { aspect-ratio: 4 / 3; }
.half-length { max-width: 350px; }
.half-length .doctor-photo { aspect-ratio: 2 / 3; object-position: center top; }

.doctor-about {
  border-top: 1px solid var(--ed-line);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.65fr);
  gap: 40px;
  padding-block: 56px;
}

.doctor-about h2 {
  font-size: clamp(28px, 2.6vw, 38px);
  line-height: 1.5;
}

.doctor-about p { margin: 0; }
.doctor-about p + p { margin-top: 16px; }
.credentials-section ul { padding: 0; margin: 0; list-style: none; }
.credentials-section li + li {
  border-top: 1px solid var(--ed-line);
  padding-top: 12px;
  margin-top: 12px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  min-height: 56px;
  padding: 16px 24px;
  background: var(--ed-forest);
  color: var(--ed-paper);
  font-size: 14px;
  font-weight: 500;
  border-radius: 3px;
  text-decoration: none;
}

.back-link:hover { background: #365b49; }
.back-link:focus-visible { outline: 3px solid #9a542f; outline-offset: 5px; }

@media (min-width: 768px) {
  .doctor-hero { grid-template-columns: minmax(0, 1fr) minmax(0, 1.16fr); }
  .doctor-photo-wrap { grid-area: 1 / 1; }
}

@media (max-width: 1023px) {
  .doctor-detail-page { padding: 124px 40px 72px; }
  .doctor-hero { gap: 32px; padding-bottom: 48px; }
  .doctor-about { gap: 28px; padding-block: 40px; }
}

@media (max-width: 767px) {
  .doctor-detail-page { padding: 108px 20px 56px; }
  .doctor-hero, .doctor-about { grid-template-columns: 1fr; }
  .doctor-hero { gap: 28px; padding-bottom: 36px; }
  .doctor-role { margin-bottom: 14px; font-size: 11px; }
  h1, .doctor-subtitle { font-size: clamp(31px, 8.6vw, 40px); }
  .doctor-hero h2 { margin-top: 8px; }
  .doctor-intro, .doctor-tags { margin-top: 18px; }
  .doctor-about { gap: 18px; padding-block: 32px; }
  .doctor-photo-wrap { max-width: 380px; }
  .half-length { max-width: 280px; }
}
</style>
