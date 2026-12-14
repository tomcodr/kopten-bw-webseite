<template>
  <section class="page-hero"><div class="wrap"><span class="eyebrow light">EINBLICKE & ERINNERUNGEN</span><h1>Unsere <em>Galerie</em></h1><p>Bilder aus unserem Gemeindeleben, unserer Tradition und unseren gemeinsamen Festen.</p></div></section>
  <section class="wrap section">
    <div v-if="loading" class="notice">Galerie wird geladen …</div>
    <div class="gallery-grid">
      <figure v-for="item in images" :key="item.id"><img :src="item.url" :alt="item.title || 'Einblick in das Gemeindeleben'" loading="lazy"><figcaption>{{ item.title || 'Aus unserem Gemeindeleben' }}</figcaption></figure>
      <figure v-for="item in placeholders" :key="item.file" class="gallery-placeholder">
        <IconImage :src="item.src" :title="item.caption" :ratio="item.ratio" />
        <figcaption>{{ item.caption }}</figcaption>
      </figure>
    </div>
  </section>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import IconImage from '../components/IconImage.vue'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db, firebaseConfigured } from '../firebase'
const images = ref([])
const loading = ref(true)
const placeholders = [
  // Nur Bilder, die wirklich unter public/images liegen. Neue Bilder hier ergänzen.
  { file: 'st-georg-interior.jpg', src: '/images/churches/st-georg-interior.jpg', ratio: '4 / 3', caption: 'Kirche St. Georg' },
  { file: 'hero-gemeinde.jpg', src: '/images/hero/hero-gemeinde.jpg', ratio: '4 / 3', caption: 'Altarraum' },
  { file: 'gemeindefest.jpg', src: '/images/gallery/gemeindefest.jpg', ratio: '4 / 3', caption: 'Gemeindefest' },
]
onMounted(async () => {
  try {
    if (firebaseConfigured && db) {
      const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'))
      images.value = (await getDocs(q)).docs.map(d => ({ id: d.id, ...d.data() }))
    }
  } catch (e) {
    console.warn('Galerie konnte nicht aus Firestore geladen werden:', e)
  } finally {
    loading.value = false
  }
})
</script>
