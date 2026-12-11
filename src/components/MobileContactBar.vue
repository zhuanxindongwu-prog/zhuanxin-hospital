<template>
  <nav class="contact-action-bar" aria-label="行動聯絡工具">
    <a :href="phoneHref">電話</a>
    <a :href="lineAddFriendUrl" target="_blank" rel="noopener noreferrer" @click="handleLine">LINE</a>
    <a :href="mapsSearchUrl" target="_blank" rel="noopener noreferrer">導航</a>
    <a :href="emergencyMapsUrl" class="emergency-action">
      <i class="bi bi-plus-circle" aria-hidden="true"></i> 找急診
    </a>
  </nav>
</template>

<script setup>
import { emergencyMapsUrl, lineAddFriendUrl, mapsSearchUrl, phoneHref } from '../siteContact.js'
import { createLineAddFriendClickHandler } from '../lineNavigation.js'

const handleLine = createLineAddFriendClickHandler(lineAddFriendUrl)
</script>

<style scoped>
.contact-action-bar {
  display: none;
}

@media (max-width: 599px) {
  .contact-action-bar {
    position: fixed;
    inset: auto 0 0;
    z-index: 1000;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    background: #263e34;
  }

  .contact-action-bar a {
    display: flex;
    min-height: calc(56px + env(safe-area-inset-bottom, 0px));
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 6px 4px calc(6px + env(safe-area-inset-bottom, 0px));
    color: #f8f7f2;
    font-size: 14px;
    font-weight: 700;
    line-height: 1.3;
    text-decoration: none;
    white-space: nowrap;
  }

  .contact-action-bar a + a {
    border-left: 1px solid rgb(255 255 255 / 15%);
  }

  .contact-action-bar a:focus-visible {
    outline: 2px solid #f8f7f2;
    outline-offset: -4px;
  }

  .contact-action-bar .emergency-action {
    background: #803e2e;
  }

  :global(html:has(.contact-action-bar)) {
    scroll-padding-bottom: calc(76px + env(safe-area-inset-bottom, 0px));
  }
}
</style>
